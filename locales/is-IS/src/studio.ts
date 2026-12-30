import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** "Configuration issue" header */
  'about-dialog.configuration-issue.header': 'Uppsetningarvandamál greint',
  /** Message shown if sanity.cli.ts is missing deployment.appId */
  'about-dialog.configuration-issue.missing-appid':
    'Sjálfvirkar uppfærslur eru virkjaðar, en engin <code>deployment.appId</code> stillt í <code>sanity.cli.ts</code>. Þetta Studio er að uppfæra gegn <strong>latest</strong>-rásinni.',
  /** "View documentation" link for auto-updating studios */
  'about-dialog.configuration-issue.missing-appid.view-documentation': 'Skoða skjölun',
  /** "Disabled" status for auto-updates in About-dialog */
  'about-dialog.version-info.auto-updates.disabled': 'Óvirkt',
  /** "Enabled" status for auto-updates in About-dialog */
  'about-dialog.version-info.auto-updates.enabled': 'Virkjað',
  /** @deprecated "Auto Updates" status header in About-dialog */
  'about-dialog.version-info.auto-updates.header': 'Sjálfvirkar uppfærslur',
  /** "How to enable" next to Disabled state for Auto updates in version info dialog */
  'about-dialog.version-info.auto-updates.how-to-enable': 'Hvernig á að virkja',
  /** "Manage version" link text */
  'about-dialog.version-info.auto-updates.manage-version': 'Stjórna útgáfu',
  /** Text displayed on the "Copy to clipboard"-button after clicked */
  'about-dialog.version-info.copy-to-clipboard-button.copied-text':
    'Afritað á klippiborð. Gleðilega límingu!',
  /** "Copy to Clipboard" button text for copying version details from About-dialog */
  'about-dialog.version-info.copy-to-clipboard-button.text': 'Afrita á klippiborð',
  /** "Current version" header in version info dialog  */
  'about-dialog.version-info.current-version.header': 'Núverandi útgáfa',
  /** Deprecation warning in About-dialog: the running (or pinned) version is deprecated */
  'about-dialog.version-info.deprecated.current':
    'v{{version}} hefur verið úrelt og ætti ekki lengur að nota.',
  /** Deprecation warning in About-dialog: header */
  'about-dialog.version-info.deprecated.header': 'Úrelt útgáfa',
  /** Deprecation warning in About-dialog: what to do when the studio is auto-updating but pinned to the deprecated version */
  'about-dialog.version-info.deprecated.next-step.pinned':
    'Þetta Studio er fest við úrelta útgáfu. Veldu aðra útgáfu í Manage.',
  /** Deprecation warning in About-dialog: what to do when the studio is not auto-updating */
  'about-dialog.version-info.deprecated.next-step.upgrade':
    'Uppfærðu sanity pakkann í nýrri útgáfu og settu Studio upp aftur (redeploy).',
  /** Deprecation warning in About-dialog: link to the upgrade guide for studios that are not auto-updating */
  'about-dialog.version-info.deprecated.next-step.upgrade.learn-how': 'Lærðu hvernig á að uppfæra',
  /** Deprecation warning in About-dialog: the reason given when the version was deprecated */
  'about-dialog.version-info.deprecated.reason': 'Ástæða: {{reason}}',
  /** @deprecated "How to upgrade" link text */
  'about-dialog.version-info.how-to-upgrade': 'Hvernig á að uppfæra?',
  /** "Latest version" header in version info dialog */
  'about-dialog.version-info.latest-version.header': 'Nýjasta útgáfa',
  /** Info text when auto updates is enabled and a new version is available */
  'about-dialog.version-info.new-auto-update-version-available': 'Ný útgáfa í boði',
  /** "New version" header in version info dialog - Note that this is not necessary a *higher* version compared to current:
   *  It's a new version configured for auto updates which in some cases could even be a version below current  */
  'about-dialog.version-info.new-version.text': 'Ný útgáfa',
  /** "Reload"-button when auto updates is enabled and a new version is available */
  'about-dialog.version-info.reload': 'Endurhlaða',
  /** "Reload to update"-tooltip when auto updates is enabled and a new version is available */
  'about-dialog.version-info.reload-to-update': 'Endurhlaða Studio til að uppfæra',
  /** "Deprecated" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.deprecated': 'Úrelt',
  /** "Development" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.development': 'Þróun',
  /** "New version available" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.new-version-available': 'Ný útgáfa í boði',
  /** "Prerelease" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.prerelease': 'Forútgáfa',
  /** "Up to date" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.up-to-date': 'Uppfært',
  /** @deprecated "Up to date" status in About-dialog */
  'about-dialog.version-info.up-to-date': 'Uppfært',
  /** "Upgrade"-button text */
  'about-dialog.version-info.update-button.text': 'Uppfæra',
  /** "Upgrade"-button tooltip text */
  'about-dialog.version-info.update-button.tooltip': 'Lærðu hvernig á að uppfæra Sanity Studio',
  /** "User agent" header in About-dialog */
  'about-dialog.version-info.user-agent.header': 'Notandaaðili',
  /** "View on GitHub" link from version info dialog */
  'about-dialog.version-info.view-on-github': 'Skoða á GitHub',

  /** The text used in the tooltip shown in the dialog close button */
  'announcement.dialog.close': 'Loka',
  /** Aria label to be used in the dialog close button */
  'announcement.dialog.close-label': 'Loka glugga',
  /**Text to be used in the tooltip in the button in the studio announcement card */
  'announcement.floating-button.dismiss': 'Loka',
  /**Aria label to be used in the floating button in the studio announcement card, to dismiss the card */
  'announcement.floating-button.dismiss-label': 'Hafna tilkynningum',
  /**Aria label to be used in the floating button in the studio announcement card */
  'announcement.floating-button.open-label': 'Opna tilkynningar',

  /** Menu item for deleting the asset */
  'asset-source.asset-list.menu.delete': 'Eyða',
  /** Menu item for showing where a particular asset is used */
  'asset-source.asset-list.menu.show-usage': 'Sýna notkun',
  /** Header in usage dialog for file assets */
  'asset-source.asset-usage-dialog.header_file': 'Skjöl sem nota skrá',
  /** Header in usage dialog for image assets */
  'asset-source.asset-usage-dialog.header_image': 'Skjöl sem nota mynd',
  /** Text shown in usage dialog when loading documents using the selected asset */
  'asset-source.asset-usage-dialog.loading': 'Hleður…',
  /** Browse button text */
  'asset-source.browse-button.text': 'Velja',
  /** Text for cancel action in delete-asset dialog */
  'asset-source.delete-dialog.action.cancel': 'Hætta við',
  /** Text for "confirm delete" action in delete-asset dialog */
  'asset-source.delete-dialog.action.delete': 'Eyða',
  /** Dialog header for delete-asset dialog when deleting a file */
  'asset-source.delete-dialog.header_file': 'Eyða skrá',
  /** Dialog header for delete-asset dialog when deleting an image */
  'asset-source.delete-dialog.header_image': 'Eyða mynd',
  /** Text shown in delete dialog when loading documents using the selected asset */
  'asset-source.delete-dialog.loading': 'Hleður…',
  /** Message confirming to delete *named* file */
  'asset-source.delete-dialog.usage-list.confirm-delete-file_named':
    'Þú ert að fara að eyða skránni <strong>{{filename}}}</strong> og gögnum hennar. Ertu viss?',
  /** Message confirming to delete *unnamed* file */
  'asset-source.delete-dialog.usage-list.confirm-delete-file_unnamed':
    'Þú ert að fara að eyða skránni og gögnum hennar. Ertu viss?',
  /** Message confirming to delete *named* image */
  'asset-source.delete-dialog.usage-list.confirm-delete-image_named':
    'Þú ert að fara að eyða myndinni <strong>{{filename}}</strong> og gögnum hennar. Ertu viss?',
  /** Message confirming to delete *unnamed* image */
  'asset-source.delete-dialog.usage-list.confirm-delete-image_unnamed':
    'Þú ert að fara að eyða myndinni og gögnum hennar. Ertu viss?',
  /** Alt text showing on image preview in delete asset dialog  */
  'asset-source.delete-dialog.usage-list.image-preview-alt': 'Forskoðun myndar',
  /** Warning message showing when *named* file can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-file-is-in-use_named':
    '{{filename}} er ekki hægt að eyða því að hún er í notkun. Til að eyða þessari skrá verður þú fyrst að fjarlægja alla notkun hennar.',
  /** Warning message showing when *unnamed* file can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-file-is-in-use_unnamed':
    'Þessari skrá er ekki hægt að eyða því að hún er í notkun. Til að eyða henni verður þú fyrst að fjarlægja alla notkun hennar.',
  /** Warning message showing when *named* image can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-image-is-in-use_named':
    '{{filename}} er ekki hægt að eyða því að hún er í notkun. Til að eyða þessari mynd verður þú fyrst að fjarlægja alla notkun hennar.',
  /** Warning message showing when *unnamed* image can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-image-is-in-use_unnamed':
    'Þessari mynd er ekki hægt að eyða því að hún er í notkun. Til að eyða henni verður þú fyrst að fjarlægja alla notkun hennar.',
  /** Text shown when the list of assets only include a specific set of types */
  'asset-source.dialog.accept-message':
    'Aðeins sýndar eignir af samþykktum gerðum: <strong>{{acceptTypes}}</strong>',
  /** Select asset dialog cancel-button */
  'asset-source.dialog.button.cancel': 'Hætta við',
  /** Select asset dialog select-button */
  'asset-source.dialog.button.select': 'Velja',
  /** Fallback title of the select asset dialog for files, when the input provides none */
  'asset-source.dialog.default-title_file': 'Veldu skrá',
  /** Fallback title of the select asset dialog for images, when the input provides none */
  'asset-source.dialog.default-title_image': 'Veldu mynd',
  /** Fallback title of the select asset dialog for videos, when the input provides none */
  'asset-source.dialog.default-title_video': 'Veldu myndband',
  /** Keys shared between both image asset source and file asset source */
  /** Insert asset error */
  'asset-source.dialog.insert-asset-error':
    'Villa við að setja inn eign. Sjá stjórnborðið fyrir frekari upplýsingar.',
  /** Toast title shown when the list of assets failed to load */
  'asset-source.dialog.load-error': 'Tókst ekki að hlaða inn eignum',
  /** Select asset dialog load more items */
  'asset-source.dialog.load-more': 'Hlaða meira',
  /** Text shown when selecting a file but there's no files to select from
   * @deprecated no longer in use
   */
  'asset-source.dialog.no-assets_file': 'Engar skrár',
  /** Text shown when selecting an image but there's no images to select from
   * @deprecated no longer in use
   */
  'asset-source.dialog.no-assets_image': 'Engar myndir',
  'asset-source.file.asset-list.action.delete.disabled-cannot-delete-current-file':
    'Ekki er hægt að eyða valinni skrá núna',
  'asset-source.file.asset-list.action.delete.text': 'Eyða',
  'asset-source.file.asset-list.action.delete.title': 'Eyða skrá',
  'asset-source.file.asset-list.action.select-file.title': 'Veldu skrána {{filename}}',
  'asset-source.file.asset-list.action.show-usage.title': 'Sýna notkun',
  'asset-source.file.asset-list.delete-failed': 'Ekki tókst að eyða skránni',
  'asset-source.file.asset-list.delete-successful': 'Skrá var eytt',
  'asset-source.file.asset-list.header.date-added': 'Dagsetningu bætt við',
  /** File asset source */
  'asset-source.file.asset-list.header.filename': 'Skráarnafn',
  'asset-source.file.asset-list.header.size': 'Stærð',
  'asset-source.file.asset-list.header.type': 'Tegund',
  /** Text displayed on button or menu invoking the file asset source */
  'asset-source.file.title': 'Upphlaðnar skrár',
  'asset-source.image.asset-list.delete-failed': 'Ekki tókst að eyða myndinni',
  /** Image asset source */
  'asset-source.image.asset-list.delete-successful': 'Mynd var eytt',
  /** Text displayed on button or menu invoking the image asset source */
  'asset-source.image.title': 'Upphlaðnar myndir',
  /** Built in asset source usage texts */
  'asset-source.usage-list.documents-using-file_named_one':
    'Eitt skjal er að nota skrána <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-file_named_other':
    '{{count}} skjöl eru að nota skrána <code>{{filename}}</code>',
  /** Text shown in usage dialog for a file asset when there are zero, one or more documents using the *named* file **/
  'asset-source.usage-list.documents-using-file_named_zero':
    'Engin skjöl eru að nota skrána <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-file_unnamed_one': 'Eitt skjal er að nota þessa skrá',
  'asset-source.usage-list.documents-using-file_unnamed_other':
    '{{count}} skjöl eru að nota þessa skrá',
  /** Text shown in usage dialog for a file asset when there are zero, one or more documents using the *unnamed* file **/
  'asset-source.usage-list.documents-using-file_unnamed_zero': 'Engin skjöl eru að nota þessa skrá',
  'asset-source.usage-list.documents-using-image_named_one':
    'Eitt skjal er að nota myndina <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-image_named_other':
    '{{count}} skjöl eru að nota myndina <code>{{filename}}</code>',
  /** Text shown in usage dialog for an image asset when there are zero, one or more documents using the *named* image **/
  'asset-source.usage-list.documents-using-image_named_zero':
    'Engin skjöl eru að nota myndina <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-image_unnamed_one': 'Eitt skjal er að nota þessa mynd',
  'asset-source.usage-list.documents-using-image_unnamed_other':
    '{{count}} skjöl eru að nota þessa mynd',
  /** Text shown in usage dialog for an image asset when there are zero, one or more documents using the *unnamed* image **/
  'asset-source.usage-list.documents-using-image_unnamed_zero':
    'Engin skjöl eru að nota þessa mynd',

  /** Common (all) Asset Source texts. Note that all translation keys starting with 'asset-source.' is for the built in asset source. */
  'asset-sources.common.uploader.upload-failed.description':
    'Sjá stjórnborðið fyrir frekari upplýsingar.',
  'asset-sources.common.uploader.upload-failed.title': 'Upphleðsla mistókst',
  /** Warning shown when an uploaded file already exists in the selected asset source */
  'asset-sources.common.warning.file-already-exist.description':
    'Notar skrána sem þegar er til í þessari uppsprettu.',
  'asset-sources.common.warning.file-already-exist.title': "Skráin '{{filename}}' er þegar til",
  /** Menu Items for Dataset Asset Source (will be replaced with workspace name by default) */
  'asset-sources.dataset.file.title': 'Vinnusvæðisskrár',
  'asset-sources.dataset.image.title': 'Vinnusvæðismyndir',
  /** Accessible label for the button that closes a federated (workbench-brokered) asset source dialog */
  'asset-sources.federated.dialog.close-label': 'Loka glugga',
  /** Error message shown when a federated (workbench-brokered) asset source view fails to load */
  'asset-sources.federated.error.unavailable':
    'Ekki tókst að hlaða þessari uppsprettu efnis. Lokaðu glugganum og reyndu aftur.',
  /** Error messages for the Media Library Asset Source  */
  'asset-sources.media-library.error.library-could-not-be-resolved':
    'Eitthvað fór úrskeiðis við að leysa úr fjölmiðlabókasafninu fyrir þetta verkefni.',
  /** Error message shown when no media library has been provisioned for the current organization */
  'asset-sources.media-library.error.no-media-library-provisioned':
    'Engin miðlasafn hafa verið útveguð fyrir þessa stofnun.',
  /** Menu Items for Media Library Asset Source */
  'asset-sources.media-library.file.title': 'Fjölmiðlabókasafn',
  'asset-sources.media-library.image.title': 'Fjölmiðlabókasafn',
  /** Done button text */
  'asset-sources.media-library.open-in-source-dialog.button.done': 'Lokið',
  /** Select new asset button text with target title */
  'asset-sources.media-library.open-in-source-dialog.button.select-new-asset':
    'Veldu nýja eign fyrir „{{targetTitle}}“',
  'asset-sources.media-library.open-in-source-dialog.button.select-new-asset-fallback':
    'Veldu nýja eign',
  /** Title for the open in source dialog */
  'asset-sources.media-library.open-in-source-dialog.title': 'Breyta eign',
  /** Fallback title of the Media Library select dialog for files, when the input provides none */
  'asset-sources.media-library.select-dialog.title_file': 'Velur skrá fyrir {{targetTitle}}',
  /** Fallback title of the Media Library select dialog for images, when the input provides none */
  'asset-sources.media-library.select-dialog.title_image': 'Velur mynd fyrir {{targetTitle}}',
  /** Fallback title of the Media Library select dialog for videos, when the input provides none */
  'asset-sources.media-library.select-dialog.title_video': 'Velur myndband fyrir {{targetTitle}}',
  /** Title for the upload dialog (component mode) */
  'asset-sources.media-library.upload-dialog.title': 'Hlaða upp í Media Library',

  /** Banner shown on a document when the selected release has been archived */
  'banners.archived-release-banner.text':
    "Útgáfunni '<strong>{{title}}</strong>' hefur verið safnað í skjalasafn.",
  /** Label when a release has been deleted by a different user */
  'banners.deleted-bundle-banner.text': "Útgáfan '<strong>{{title}}</strong>' hefur verið eytt.",

  /** Action message for navigating to next month */
  'calendar.action.go-to-next-month': 'Fara í næsta mánuð',
  /** Action message for navigating to next year */
  'calendar.action.go-to-next-year': 'Fara í næsta ár',
  /** Action message for navigating to previous month */
  'calendar.action.go-to-previous-month': 'Fara í fyrri mánuð',
  /** Action message for navigating to previous year */
  'calendar.action.go-to-previous-year': 'Fara í fyrri ár',
  'calendar.action.go-to-today': 'Í dag',
  'calendar.action.go-to-today-aria-label': 'Fara í dag',
  'calendar.action.go-to-tomorrow': 'Á morgun',
  'calendar.action.go-to-yesterday': 'Í gær',
  /** Label for switch that controls whether or not to include time in given timestamp */
  'calendar.action.include-time-label': 'Innifalið tíma',
  /** Action message for selecting the time */
  'calendar.action.select-time': 'Veldu tíma',
  /** Action message for setting to the current time */
  'calendar.action.set-to-current-time': 'Stilltu á núverandi tíma',
  /** Label for selecting an hour preset. Receives a `time` param as a string on hh:mm format and a `date` param as a Date instance denoting the preset date */
  'calendar.action.set-to-time-preset': '{{time}} á {{date, datetime}}',
  /** Aria label for button to open date picker */
  'calendar.button.aria-label': 'Opna dagatal',
  /** Tooltip content for button to open datetime input */
  'calendar.button.tooltip-text': 'Veldu dagsetningu',
  /** Error message displayed in calendar when entered date is not the correct format */
  'calendar.error.must-be-in-format':
    'Verður að vera á sniðinu <Emphasis>{{exampleDate}}</Emphasis>',
  /** Month name for April */
  'calendar.month-names.april': 'Apríl',
  /** Month name for August */
  'calendar.month-names.august': 'Ágúst',
  /** Month name for December */
  'calendar.month-names.december': 'Desember',
  /** Month name for February */
  'calendar.month-names.february': 'Febrúar',
  /** Month name for January */
  'calendar.month-names.january': 'Janúar',
  /** Month name for July */
  'calendar.month-names.july': 'Júlí',
  /** Month name for June */
  'calendar.month-names.june': 'Júní',
  /** Month name for March */
  'calendar.month-names.march': 'Mars',
  /** Month name for May */
  'calendar.month-names.may': 'Maí',
  /** Month name for November */
  'calendar.month-names.november': 'Nóvember',
  /** Month name for October */
  'calendar.month-names.october': 'Október',
  /** Month name for September */
  'calendar.month-names.september': 'September',
  /** Short weekday name for Friday */
  'calendar.weekday-names.short.friday': 'Fös',
  /** Short weekday name for Monday */
  'calendar.weekday-names.short.monday': 'Mán',
  /** Short weekday name for Saturdayday */
  'calendar.weekday-names.short.saturday': 'Lau',
  /** Short weekday name for Sunday */
  'calendar.weekday-names.short.sunday': 'Sun',
  /** Short weekday name for Thursday */
  'calendar.weekday-names.short.thursday': 'Fim',
  /** Short weekday name for Tuesday */
  'calendar.weekday-names.short.tuesday': 'Þri',
  /** Short weekday name for Wednesday */
  'calendar.weekday-names.short.wednesday': 'Mið',

  /** Label for the close button label in Review Changes pane */
  'changes.action.close-label': 'Loka endurskoðun breytinga',
  /** Cancel label for revert button prompt action */
  'changes.action.revert-all-cancel': 'Hætta við',
  /** Revert all confirm label for revert button action - used on prompt button + review changes pane */
  'changes.action.revert-all-confirm': 'Afturkalla allt',
  /** Prompt for reverting all changes in document in Review Changes pane. Includes a count of changes. */
  'changes.action.revert-all-description': undefined, // 'Are you sure you want to revert all {{count}} changes?'
  /** Prompt for confirming revert change (singular) label for field change action */
  'changes.action.revert-changes-confirm-change_one': 'Afturkalla breytingu',
  /** Revert for confirming revert (plural) label for field change action */
  'changes.action.revert-changes-confirm-change_other': 'Afturkalla breytingar',
  /** Prompt for reverting changes for a field change */
  'changes.action.revert-changes-description':
    'Ertu viss um að þú viljir afturkalla breytingarnar?',
  /** Prompt for reverting changes for a group change, eg multiple changes */
  'changes.action.revert-changes-description_one':
    'Ertu viss um að þú viljir afturkalla breytinguna?',
  /** Label for when the action of the change was to set something that was previously empty, eg a field was given a value, an array item was added, an asset was selected or similar */
  'changes.added-label': 'Bætt við',
  /** Array diff: An item was added in a given position (`{{position}}`) */
  'changes.array.item-added-in-position': 'Bætt við í stöðu {{position}}',
  'changes.array.item-moved_down_one': 'Færð {{count}} sæti niður',
  'changes.array.item-moved_down_other': 'Færð {{count}} sæti niður',
  /**
   * Array diff: An item was moved within the array.
   * Receives `{{count}}` representing number of positions it moved.
   * Context is the direction of the move, either `up` or `down`.
   */
  'changes.array.item-moved_up_one': 'Færð {{count}} sæti upp',
  'changes.array.item-moved_up_other': 'Færð {{count}} sæti upp',
  /** Array diff: An item was removed from a given position (`{{position}}`) */
  'changes.array.item-removed-from-position': 'Fjarlægt úr stöðu {{position}}',
  /** Accessibility label for the "change bar" shown when there are edits on a field-level */
  'changes.change-bar.aria-label': 'Endurskoða breytingar',
  /** Label for when the action of the change was _not_ an add/remove, eg a text field changed value, an image was changed from one asset to another or similar */
  'changes.changed-label': 'Breytt',
  /** Label and text for tooltip that indicates the authors of the changes */
  'changes.changes-by-author': 'Breytingar eftir',
  /** Additional text shown in development mode when a diff component crashes during rendering */
  'changes.error-boundary.developer-info': 'Athugaðu þróunarvalmyndina fyrir frekari upplýsingar',
  /** Text shown when a diff component crashes during rendering, triggering the error boundary */
  'changes.error-boundary.title': 'Það kom upp villa við að sýna breytingarnar á þessu sviði',
  'changes.error-description': 'Við getum ekki hlaðið inn breytingunum fyrir þetta skjal.',
  /** Error title when changes could not be loaded */
  'changes.error-title': 'Eitthvað fór úrskeiðis',
  /** Error message shown when the value of a field is not the expected one */
  'changes.error.incorrect-type-message':
    'Gildisvilla: Gildið er af gerðinni "<code>{{actualType}}</code>", búist var við "<code>{{expectedType}}</code>"',
  /** File diff: Fallback title for the meta info section when there is no original filename to use  */
  'changes.file.meta-info-fallback-title': 'Titilllaus',
  /** The base-variant mark's tooltip, before the chips naming the base variant and the compared version: "Differs from [Default] [Draft]" */
  'changes.from-base-variant.differs-from': 'Er frábrugðið',
  /** The label displayed to indicate a document's value is different to its base variant. */
  'changes.from-base-variant.label': 'Breytt frá grunnútgáfu',
  /** In the comparison view, the field mark's tooltip chip naming the version the field is compared with: "Differs from [Reference]" */
  'changes.from-reference.reference': 'Viðmið',
  /** Image diff: Text shown in tooltip when hovering hotspot that has changed in diff view */
  'changes.image.crop-changed': 'Útskurður breytt',
  /** Image diff: Text shown if the previous image asset was deleted (shouldn't theoretically happen) */
  'changes.image.deleted': 'Mynd eytt',
  /** Image diff: Text shown if the image failed to be loaded when previewing it */
  'changes.image.error-loading-image': 'Villa við að hlaða mynd',
  /** Image diff: Text shown in tooltip when hovering hotspot that has changed in diff view */
  'changes.image.hotspot-changed': 'Brennidepli breytt',
  /** Image diff: Fallback title for the meta info section when there is no original filename to use  */
  'changes.image.meta-info-fallback-title': 'Titilllaus',
  /** Image diff: Text shown if no asset has been set for the field (but has metadata changes) */
  'changes.image.no-asset-set': 'Engin mynd sett',
  /** Image diff: Text shown when the from/to state has/had no image */
  'changes.image.no-image-placeholder': '(engin mynd)',
  /** Label for the "from" value in the change inspector */
  'changes.inspector.from-label': 'Frá',
  /** Label for the "meta" (field path, action etc) information in the change inspector */
  'changes.inspector.meta-label': 'Meta',
  /** Label for the "to" value in the change inspector */
  'changes.inspector.to-label': 'Til',
  /** Loading author of change in the differences tooltip in the review changes pane */
  'changes.loading-author': 'Hleður…',
  /** Loading changes in Review Changes Pane */
  'changes.loading-changes': 'Hleður breytingum…',
  /** Error message shown when the document revision could not be found */
  'changes.missing-since-document-error':
    'Við fundum ekki útgáfu skjalsins með auðkenni: <code>{{revisionId}}</code> sem þú ert að reyna að bera saman. <Break/> Þetta stafar líklega af varðveislustefnu áskriftarleiðar þinnar. <Break/> Veldu aðra <strong>Frá</strong>-færslu.',
  /** No Changes description in the Review Changes pane */
  'changes.no-changes-description':
    'Breyttu skjalinu eða veldu eldri útgáfu í tímalínunni til að sjá lista yfir breytingar birtast á þessum glugga.',
  /** No Changes title in the Review Changes pane */
  'changes.no-changes-title': 'Engar breytingar eru til staðar',
  'changes.not-selectable': 'Ekki er hægt að velja þennan atburð',
  /** Portable Text diff: An annotation was added */
  'changes.portable-text.annotation_added': 'Bætti við skýringu',
  /** Portable Text diff: An annotation was changed */
  'changes.portable-text.annotation_changed': 'Breytti skýringu',
  /** Portable Text diff: An annotation was removed */
  'changes.portable-text.annotation_removed': 'Fjarlægði skýringu',
  /** Portable Text diff: An annotation was left unchanged */
  'changes.portable-text.annotation_unchanged': 'Óbreytt skýring',
  /** Portable Text diff: A block changed from one style to another (eg `normal` to `h1` or similar) */
  'changes.portable-text.block-style-changed':
    'Breytti blokkstíl frá "{{fromStyle}}" til "{{toStyle}}"',
  /** Portable Text diff: Change formatting of text (setting/unsetting marks, eg bold/italic etc) */
  'changes.portable-text.changed-formatting': 'Breytt snið',
  /** Portable Text diff: An empty inline object is part of a change */
  'changes.portable-text.empty-inline-object': 'Tómt {{inlineObjectType}}',
  /** Portable Text diff: An empty object is the result of adding/removing an annotation */
  'changes.portable-text.empty-object-annotation': 'Tómt {{annotationType}}',
  /** Portable Text diff: Added a block containing no text (eg empty block) */
  'changes.portable-text.empty-text_added': 'Bætti við tómum texta',
  /** Portable Text diff: Changed a block that contained no text (eg empty block) */
  'changes.portable-text.empty-text_changed': 'Breytti tómum texta',
  /** Portable Text diff: Removed a block containing no text (eg empty block) */
  'changes.portable-text.empty-text_removed': 'Fjarlægði tóman texta',
  /** Portable Text diff: An inline object was added */
  'changes.portable-text.inline-object_added': 'Bætti við innlínu hlut',
  /** Portable Text diff: An inline object was changed */
  'changes.portable-text.inline-object_changed': 'Breytti innlínu hlut',
  /** Portable Text diff: An inline object was removed */
  'changes.portable-text.inline-object_removed': 'Fjarlægði innlínu hlut',
  /** Portable Text diff: An inline object was left unchanged */
  'changes.portable-text.inline-object_unchanged': 'Óbreyttur innlínu hlutur',
  /** Portable Text diff: Added a chunk of text */
  'changes.portable-text.text_added': 'Bætti við texta',
  /** Portable Text diff: Removed a chunk of text */
  'changes.portable-text.text_removed': 'Fjarlægði texta',
  /** Portable Text diff: Annotation has an unknown schema type */
  'changes.portable-text.unknown-annotation-schema-type': 'Óþekkt skema týpa',
  /** Portable Text diff: Inline object has an unknown schema type */
  'changes.portable-text.unknown-inline-object-schema-type': 'Óþekkt skema týpa',
  /** Label for when the action of the change was a removal, eg a field was cleared, an array item was removed, an asset was deselected or similar */
  'changes.removed-label': 'Fjarlægt',
  /** Same Revision Selected description in the Review Changes pane */
  'changes.same-revision-selected-description':
    'Þú hefur valið sömu <strong>frá</strong> og <strong>til</strong> útgáfuna, vinsamlegast veldu mismunandi útgáfur til að bera saman breytingarnar á milli þeirra.',
  /** Same Revision Selected title in the Review Changes pane */
  'changes.same-revision-selected-title': 'Sama útgáfa valin',
  /** Title for the Review Changes pane */
  'changes.title': 'Endurskoða breytingar',
  /** Shown above raw JSON diff for document fields that are not defined in the schema */
  'changes.unknown-schema-field.description':
    'Þetta svæði er ekki skilgreint í skemanu. Gildi eru sýnd sem JSON.',
  /**The title that will be shown in the badge inside the events when the item is a draft */
  'changes.versions.draft': 'Drög',

  /** --- Common components --- */
  /** Tooltip text for context menu buttons */
  'common.context-menu-button.tooltip': 'Sýna meira',
  /** Default text for dialog cancel button */
  'common.dialog.cancel-button.text': 'Hætta við',
  /** Default text for dialog confirm button */
  'common.dialog.confirm-button.text': 'Staðfesta',
  /** Default text in shared error text */
  'common.error': 'Villa',
  /** Default text in shared loader text / spinner lockup */
  'common.loading': 'Hleður',
  /** The description of the reconnecting toast, explaining why documents can't be edited */
  'common.reconnecting.toast.description':
    'Skjöl eru skrifvarin þar til tengingin er komin aftur á.',
  /** The title of the reconnecting toast */
  'common.reconnecting.toast.title': 'Reyni að tengjast…',

  /** Tooltip when a variant has more than one condition that is not in the configured list. */
  'conditions.mismatch.multiple':
    'Þetta afbrigði notar skilyrði sem eru ekki lengur stillt. Breyttu afbrigðinu til að laga það.',
  /** Tooltip when a stored condition key is not in the configured list. */
  'conditions.mismatch.unknown-key':
    'Skilyrðið "{{key}}" er ekki á stilltum lista. Breyttu afbrigðinu til að laga það.',
  /** Tooltip when a stored condition value is not in the configured list for that key. */
  'conditions.mismatch.unknown-value':
    'Gildið "{{value}}" er ekki gilt fyrir "{{key}}". Breyttu afbrigðinu til að laga það.',

  /** --- Configuration issues --- */
  /** Default label text on configuration issues button */
  'configuration-issues.button.label': 'Stillingarvandamál',
  /** Tooltip displayed on configuration issues button */
  'configuration-issues.button.tooltip': 'Fundin stillingarvandamál',

  /** The name of Content Agent, the product. */
  'content-agent': 'Content Agent',

  /** --- Content Variants open beta feedback --- */
  /** The label and tooltip for the icons that open the Content Variants feedback dialog */
  'content-variants.feedback.action': 'Senda Sanity endurgjöf',
  /** The question in the Content Variants feedback dialog that asks how easy the feature is to use */
  'content-variants.feedback.sentiment-label':
    'Hversu auðvelt eða erfitt er að búa til og stjórna útgáfum og afbrigðum skjala?',
  /** The title of the Content Variants feedback dialog */
  'content-variants.feedback.title': 'Deildu endurgjöf með Sanity um útgáfur og afbrigði',

  /** The fallback title for an ordering menu item if no localized titles are provided. */
  'default-menu-item.fallback-title': 'Raða eftir {{title}}',

  /** Title for the default ordering/SortOrder if no orderings are provided and the caption field is found */
  'default-orderings.caption': 'Raða eftir Yfirskrift',
  /** Title for the default ordering/SortOrder if no orderings are provided and the description field is found */
  'default-orderings.description': 'Raða eftir Lýsingu',
  /** Title for the default ordering/SortOrder if no orderings are provided and the header field is found */
  'default-orderings.header': 'Raða eftir Haus',
  /** Title for the default ordering/SortOrder if no orderings are provided and the heading field is found */
  'default-orderings.heading': 'Raða eftir Fyrirsögn',
  /** Title for the default ordering/SortOrder if no orderings are provided and the label field is found */
  'default-orderings.label': 'Raða eftir Merki',
  /** Title for the default ordering/SortOrder if no orderings are provided and the name field is found */
  'default-orderings.name': 'Raða eftir Nafni',
  /** Title for the default ordering/SortOrder if no orderings are provided and the title field is found */
  'default-orderings.title': 'Raða eftir Titli',

  /** Toast shown when the command that registers a self-hosted studio is copied */
  'deploy-studio-command.copied': 'Skipun afrituð',
  /** Button that copies the command that registers a self-hosted studio */
  'deploy-studio-command.copy': 'Afrita skipun',
  /** Toast shown when the command that registers a self-hosted studio fails to copy */
  'deploy-studio-command.copy-failed': 'Ekki tókst að afrita skipunina',
  /** Description of the toast shown when the command that registers a self-hosted studio fails to copy */
  'deploy-studio-command.copy-failed.description': 'Veldu skipunina og afritaðu hana sjálf(ur).',

  /** Menu item that opens Studio diagnostics */
  'diagnostics.menu-item': 'Greiningar',

  /** Label for action that closes divergence inspector */
  'divergence.action.close.label': 'Loka',
  /** Label for action that marks divergence as resolved */
  'divergence.action.markResolved.label': 'Hunsa',
  /** Label for action that moves inspector to the next divergence in the document */
  'divergence.action.next.label': 'Næsta',
  /** Label for action that moves inspector to the previous divergence in the document */
  'divergence.action.previous.label': 'Fyrra',
  /** Label for action that replaces the node's value in the current version with its latest value in the upstream version */
  'divergence.action.takeFromUpstream.label': 'Afrita frá grunni',
  /** Verb to describe the node's value changed */
  'divergence.effect.changed': 'breyttist',
  /** Summary of the change that occurred */
  'divergence.effect.summary': '{{title}} {{effect}} í {{versionName}} útgáfu',
  /** Description of the position of the current divergence being inspected, compared to the total count of divergences */
  'divergence.pagination': undefined, // '{{position}} of {{count}}'
  /** Label for divergence in a single node */
  'divergence.unresolved-divergence_one': 'Óleyst breyting í {{versionName}} útgáfu',
  /** Label for divergences in multiple nodes */
  'divergence.unresolved-divergence_other':
    '{{count}} óleystar breytingar í {{versionName}} útgáfu',

  /** --- Document inventory --- */
  /** The label for the button that opens the document group inventory */
  'document-group-inventory.action.manage-versions': 'Stjórna útgáfum',
  /**
   * The label used in the feedback dialog asking how easy the document group inventory is to use
   * @deprecated no longer in use
   */
  'document-group-inventory.feedback.sentiment-label':
    'Hversu auðvelt eða erfitt er að nota nýju útgáfubirgðirnar?',
  /** The question in the version inventory's feedback dialog in a studio without Content Variants */
  'document-group-inventory.feedback.versions-sentiment-label':
    'Hversu auðvelt eða erfitt er að búa til og stjórna útgáfum skjala?',
  /** The title of the version inventory's feedback dialog in a studio without Content Variants */
  'document-group-inventory.feedback.versions-title': 'Deildu endurgjöf með Sanity um útgáfur',
  /** The label for the input that filters the variants in the document group inventory */
  'document-group-inventory.filter-string.label': 'Sía {{subject}}',
  /** The title of the document group inventory panel, in its header */
  'document-group-inventory.panel-title': 'Skjalaskrá',
  /** The document inventory title (singular) */
  'document-group-inventory.title': undefined, // '{{count}} {{subject}}'
  /** The document inventory title (plural) */
  'document-group-inventory.title_one': '{{count}} {{subject}}',
  /** The document inventory title (plural) */
  'document-group-inventory.title_other': '{{count}} {{subject}}',
  /** The label text that indicates an item in the document group inventory is currently being viewed */
  'document-group-inventory.viewing-item-label': 'skoðar',

  /** --- Document group --- */
  /** The label given to a document group's base variant */
  'document-group.base-variant': 'Allir notendur (Sjálfgefið)',
  /** The button in the inventory's action bar that clears the selection */
  'document-group.clear-selection': 'Hreinsa',
  /** The text of the actions that open the variant creation form and confirm the creation */
  'document-group.create-variant': 'Búa til afbrigði',
  /**
   * Describes the variant creation form's picker for the version the new variant starts from
   * @deprecated no longer in use
   */
  'document-group.create-variant.base-description': 'Það sem það byrjar á',
  /**
   * The label of the variant creation form's picker for the version the new variant starts from
   * @deprecated no longer in use
   */
  'document-group.create-variant.base-label': 'Skjal',
  /** An option of the variant creation form's picker for the version to start from, while Content Variants is switched on: the version's variant and the draft, release or published bundle it is in */
  'document-group.create-variant.base-option': '{{variantName}} · {{bundleName}}',
  /**
   * The default option of the variant creation form's picker for the version to start from, listed first: the version nearest to the picked variant and target, resolved when the version is created
   * @deprecated no longer in use
   */
  'document-group.create-variant.base-option-nearest': 'Nánasta útgáfa',
  /** The text of the button that closes the variant creation form without creating anything */
  'document-group.create-variant.cancel-button.text': 'Hætta við',
  /**
   * The text of the button that creates the variant picked in the variant creation form
   * @deprecated no longer in use: the form's confirm button reads `document-group.create-variant`
   */
  'document-group.create-variant.confirm': 'Búa til afbrigði',
  /** The header of the variant creation form. `<DocumentTitle/>` is the title of the document the variant is created for */
  'document-group.create-variant.description': 'Nýtt afbrigði af <DocumentTitle/>',
  /** Placeholder of the filter input in the variant creation form's pickers */
  'document-group.create-variant.filter-placeholder': 'Leita…',
  /** The tooltip of the info button after the "Start from" title in the variant creation form: what the new version copies */
  'document-group.create-variant.form.base-info':
    'Veldu útgáfu til að afrita og breyttu síðan aðeins því sem á að vera öðruvísi',
  /** The accessible name of the info button after the "Start from" title in the variant creation form */
  'document-group.create-variant.form.base-info-label': 'Um „Byrja á“',
  /** The title of the variant creation form's picker for the version the new variant starts from */
  'document-group.create-variant.form.base-label': 'Byrja á',
  /** The second line of the Drafts row in the variant creation form's "Add to" picker when the picked variant already has a draft, so Drafts cannot be picked */
  'document-group.create-variant.form.drafts-taken': 'Er nú þegar með uppkast',
  /** The second line of the Published row in the variant creation form's "Add to" picker (a workspace with drafts off) when the picked variant is already published, so Published cannot be picked */
  'document-group.create-variant.form.published-taken': 'Þegar útgefið',
  /** The hint of the variant creation form's picker for the draft or release, shown while nothing is picked */
  'document-group.create-variant.form.target-hint': 'Veldu hvert það fer',
  /** The tooltip of the info button after the "Add to" title in the variant creation form: where the new version goes and when it is published */
  'document-group.create-variant.form.target-info':
    'Uppkastið eða útgáfupakkinn sem þessi útgáfa tilheyrir',
  /** The accessible name of the info button after the "Add to" title in the variant creation form */
  'document-group.create-variant.form.target-info-label': 'Um Bæta við',
  /** The tooltip of the info button after the "Add to" title in a studio with content releases off */
  'document-group.create-variant.form.target-info-no-releases':
    'Uppkastið sem þessi útgáfa sameinast',
  /** The tooltip of the info button after the "Add to" title in a studio with drafts off, where the new version is published */
  'document-group.create-variant.form.target-info-published':
    'Birt, eða útgáfupakkinn sem þessi útgáfa sameinast',
  /** The tooltip of the info button after the "Add to" title in a studio with drafts and content releases off */
  'document-group.create-variant.form.target-info-published-no-releases': 'Þessi útgáfa er birt',
  /** The title of the variant creation form's picker for the draft or release to create the variant in */
  'document-group.create-variant.form.target-label': 'Bæta við',
  /** The hint of the variant creation form's picker for the variant definition, shown while nothing is picked */
  'document-group.create-variant.form.variant-hint': 'Veldu hverjir sjá hana',
  /** The tooltip of the info button after the "Variant" title in the variant creation form: who sees the new version */
  'document-group.create-variant.form.variant-info': 'Markhópurinn sem þessi útgáfa er fyrir',
  /** The accessible name of the info button after the "Variant" title in the variant creation form */
  'document-group.create-variant.form.variant-info-label': 'Um afbrigði',
  /**
   * Describes the variant creation form's picker for the draft or release to create the variant in
   * @deprecated no longer in use
   */
  'document-group.create-variant.target-description': 'Hvar það er vistað',
  /**
   * The label of the variant creation form's picker for the draft or release to create the variant in
   * @deprecated no longer in use
   */
  'document-group.create-variant.target-label': 'Markmið',
  /**
   * Describes the variant creation form's picker for the variant definition to create
   * @deprecated no longer in use
   */
  'document-group.create-variant.variant-description': 'Hverjir sjá þetta afbrigði',
  /** The label of the variant creation form's picker for the variant definition to create */
  'document-group.create-variant.variant-label': 'Afbrigði',
  /** The text in the "Cancel" button in the confirm delete dialog that cancels the action */
  'document-group.delete.cancel-button.text': 'Hætta við',
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_one': '1 skjal',
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_other': '{{count}} skjöl',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_one': 'Dataset: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_other': 'Datasets: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_one': 'Óaðgengilegt dataset',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_other': 'Óaðgengileg datasets',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (singular) */
  'document-group.delete.cdr-summary.title_one': '{{documentCount}} í öðru dataset',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'document-group.delete.cdr-summary.title_other': '{{documentCount}} í {{count}} datasets',
  /** Appears when hovering over the copy button to copy */
  'document-group.delete.cdr-table.copy-id-button.tooltip': 'Afrita auðkenni á klippiborð',
  /** The header for the dataset column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.dataset.label': 'Dataset',
  /** The header for the document ID column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.document-id.label': 'Skjalaauðkenni',
  /** The toast title when the copy button has been clicked but copying failed */
  'document-group.delete.cdr-table.id-copied-toast.title-failed':
    'Mistókst að afrita skjalaauðkenni',
  /** The header for the project ID column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.project-id.label': 'Verkefnisauðkenni',
  /** The label given to the delete action */
  'document-group.delete.confirm-button.text': 'Eyða',
  /** The message shown after deletion fails */
  'document-group.delete.error.message':
    'Villa kom upp við tilraun til að eyða þessu skjali. Þetta þýðir venjulega að önnur skjöl vísa í það.',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_one': '1 önnur tilvísun ekki sýnd',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_other':
    '{{count}} aðrar tilvísanir ekki sýndar',
  /** Text in the tooltip of this component if hovering over the info icon */
  'document-group.delete.other-reference-count.tooltip':
    'Við getum ekki birt lýsigögn fyrir þessar tilvísanir vegna þess að aðgangslykill vantar fyrir tengdar datasets.',
  /** Appears when unable to render a document preview in the referring document list */
  'document-group.delete.preview-item.preview-unavailable.subtitle': 'Auðkenni: {{documentId}}',
  /** Appears when unable to render a document preview in the referring document list */
  'document-group.delete.preview-item.preview-unavailable.title': 'Forskoðun ekki tiltæk',
  /** Tells the user the count of how many other referring documents there are before listing them. (singular) */
  'document-group.delete.referring-document-count.text_one': '1 skjal vísar í „<DocumentTitle/>"',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'document-group.delete.referring-document-count.text_other':
    '{{count}} skjöl vísa í „<DocumentTitle/>"',
  /** Describes the list of documents that refer to the one trying to be deleted (delete) */
  'document-group.delete.referring-documents-descriptor.text':
    'Þú gætir ekki getað eytt „<DocumentTitle/>" vegna þess að eftirfarandi skjöl vísa í það:',
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (singular) */
  'document-group.delete.title_one': 'Eyða {{count}} {{subject}}',
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (plural) */
  'document-group.delete.title_other': 'Eyða {{count}} {{subject}}',
  /** The label for the action that clears every selected variant in the document group inventory */
  'document-group.deselect-all': 'Afvelja allt',
  /** An audience row in the versions flyout, detail: when the audience was last edited, for one that was never published ("edited 2 hr ago") */
  'document-group.flyout.audience.detail.edited': 'breytt {{date}}',
  /** An audience row in the versions flyout, detail: the unscheduled release the audience is waiting in, for one that was never published */
  'document-group.flyout.audience.detail.in-release': 'í {{releaseTitle}}',
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (singular) */
  'document-group.flyout.audience.detail.more-releases_one': '+{{count}} útgáfa',
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (plural) */
  'document-group.flyout.audience.detail.more-releases_other': '+{{count}} útgáfur',
  /** An audience row in the versions flyout, detail: the release the audience is waiting in has no publish time */
  'document-group.flyout.audience.detail.no-date-set': 'engin dagsetning valin',
  /** An audience row in the versions flyout, detail: the audience also has a draft, which does not go out with the scheduled release */
  'document-group.flyout.audience.detail.unpublished-edits': 'óbirtar breytingar',
  /** An audience row in the versions flyout, lead: the audience was never published and goes live for the first time when a scheduled release publishes. `date` is the release's publish time */
  'document-group.flyout.audience.lead.first-publish-scheduled': 'Fyrsta birting áætluð {{date}}',
  /** An audience row in the versions flyout, lead: nothing is live for this audience yet */
  'document-group.flyout.audience.lead.not-published-yet': 'Ekki birt enn',
  /** An audience row in the versions flyout, lead: published, nothing pending. `date` is a relative time ("3 wk ago") */
  'document-group.flyout.audience.lead.published': 'Birt {{date}}',
  /** An audience row in the versions flyout, lead: a draft that is not published yet */
  'document-group.flyout.audience.lead.unpublished-edits': 'Óbirtar breytingar',
  /** An audience row in the versions flyout, lead: what is published changes when a scheduled release publishes. `date` is the release's publish time */
  'document-group.flyout.audience.lead.update-scheduled': 'Uppfærsla áætluð {{date}}',
  /** An audience row in the versions flyout, lead: a published audience has an update in a release with no publish time */
  'document-group.flyout.audience.lead.update-waiting': 'Uppfærsla bíður í {{releaseTitle}}',
  /** An audience row in the versions flyout, lead: a scheduled release with this audience in it has gone out. `date` is a relative time ("2 hr ago") */
  'document-group.flyout.audience.lead.updated': 'Uppfært {{date}}',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: one person is editing that audience */
  'document-group.flyout.avatars.one': '{{displayName}} er að breyta',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (singular) */
  'document-group.flyout.avatars.other_one': '{{displayName}} og {{count}} annar eru að breyta',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (plural) */
  'document-group.flyout.avatars.other_other': '{{displayName}} og {{count}} aðrir eru að breyta',
  /** The count at the end of the versions flyout's last row, when the flyout lists only its first audiences: how many it does not show */
  'document-group.flyout.footer.hidden-count': undefined, // '+{{count}}'
  /** The accessible name of that count (singular) */
  'document-group.flyout.footer.hidden-count.aria-label_one': '{{count}} til viðbótar',
  /** The accessible name of that count (plural) */
  'document-group.flyout.footer.hidden-count.aria-label_other': '{{count}} til viðbótar',
  /** The last row of the versions flyout on a document list row, when the inventory has more than the flyout shows: opens the document group inventory */
  'document-group.flyout.manage-all-versions': 'Stjórna öllum útgáfum',
  /** Accessible name of the versions flyout on a document list row */
  'document-group.flyout.title': 'Útgáfur',
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (one version) */
  'document-group.marks.label_one': '{{count}} útgáfa',
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (several versions) */
  'document-group.marks.label_other': '{{count}} útgáfur',
  /** The action in the header of a scheduled release's set in the inventory: opens a dialog that unschedules the release */
  'document-group.release.unschedule.action': 'Afturkalla áætlun',
  /** The confirm button of that dialog */
  'document-group.release.unschedule.confirm': 'Afturkalla áætlun útgáfupakka',
  /** The text of that dialog: unscheduling acts on every document in the release */
  'document-group.release.unschedule.description':
    'Áætlun allra skjala í þessum útgáfupakka er afturkölluð, ekki aðeins þessa skjals. Þú getur áætlað útgáfupakkann aftur undir Útgáfur.',
  /** The toast when unscheduling a release from the inventory fails. `title` is the release's title */
  'document-group.release.unschedule.error': 'Tókst ekki að afturkalla áætlun {{title}}',
  /** The title of the dialog that unschedules a release from the inventory. `title` is the release's title */
  'document-group.release.unschedule.title': 'Afturkalla áætlun {{title}}?',
  /** The tooltip of that action */
  'document-group.release.unschedule.tooltip':
    'Afturkalla áætlun útgáfupakkans svo hægt sé að breyta útgáfum hans',
  /** The action in the header of a scheduled draft's set in the inventory: opens a dialog that pauses its schedule, as Studio calls unscheduling a scheduled draft */
  'document-group.scheduled-draft.pause.action': 'Setja í bið',
  /** The confirm button of that dialog */
  'document-group.scheduled-draft.pause.confirm': 'Setja áætlun í bið',
  /** The text of that dialog: only this document is affected, and the publish date is kept */
  'document-group.scheduled-draft.pause.description':
    'Þetta skjal er ekki lengur á áætlun. Útgáfudagsetningin helst, svo þú getur áætlað það aftur undir Tímasett drög.',
  /** The toast when pausing a scheduled draft from the inventory fails */
  'document-group.scheduled-draft.pause.error': 'Tókst ekki að setja áætlaða útgáfu í bið',
  /** The title of the dialog that pauses a scheduled draft from the inventory */
  'document-group.scheduled-draft.pause.title': 'Setja áætlaða útgáfu í bið?',
  /** The tooltip of that action */
  'document-group.scheduled-draft.pause.tooltip':
    'Settu áætlunina í bið svo hægt sé að breyta þessu skjali',
  /** The action in the header of a paused scheduled draft's set in the inventory: opens the schedule dialog to schedule it again */
  'document-group.scheduled-draft.schedule.action': 'Áætla',
  /** The toast when scheduling a paused scheduled draft from the inventory fails */
  'document-group.scheduled-draft.schedule.error': 'Tókst ekki að áætla útgáfuna',
  /** The tooltip of that action */
  'document-group.scheduled-draft.schedule.tooltip': 'Tímasetja þetta skjal til birtingar aftur',
  /** The tooltip of that action while the version has validation errors, which keep it from being scheduled */
  'document-group.scheduled-draft.schedule.validation-errors':
    'Lagaðu villurnar í sannprófuninni í þessari útgáfu áður en þú tímasetur hana',
  /** The number of variants currently selected in the document group inventory */
  /** Accessible name of a group checkbox in the document group inventory, which selects every version in the group */
  'document-group.select-group': 'Velja allt í {{name}}',
  /** Accessible name of a version's checkbox in the document group inventory */
  'document-group.select-version': 'Velja {{name}}',
  /** Why a version in a scheduled draft (a release of one document) cannot be selected for deletion in the document group inventory */
  'document-group.select.blocked.scheduled-draft':
    'Tímasett til birtingar · settu tímasetninguna á bið til að breyta þessari útgáfu',
  /** The tooltip on the lock of a set header whose scheduled draft is scheduled, so none of its versions can be selected */
  'document-group.select.blocked.scheduled-draft-group':
    'Tímasett til birtingar · settu tímasetninguna á bið til að breyta þessum útgáfum',
  /** Why a version in a scheduled release cannot be selected for deletion in the document group inventory */
  'document-group.select.blocked.scheduled-release':
    'Tímasett · afturkallaðu tímasetningu útgáfupakkans til að breyta þessari útgáfu',
  /** The tooltip on the lock of a set header whose release is scheduled, so none of its versions can be selected */
  'document-group.select.blocked.scheduled-release-group':
    'Tímasett · afturkallaðu tímasetningu útgáfunnar til að breyta þessum útgáfum',
  /**
   * The second line of a set header in the document group inventory when none of its versions can be selected because its release is scheduled. Short, so it fits the narrow panel; the checkbox's tooltip has the full reason
   * @deprecated no longer in use
   */
  'document-group.select.blocked.scheduled-release-note': 'Tímasett, því er ekki hægt að breyta',
  /** The number of variants currently selected in the document group inventory */
  'document-group.selected-count': undefined, // '{{count}} selected'
  /** Last line of the document versions popover, counting the versions it does not list (singular) */
  'document-group.status.more_one': 'og {{count}} útgáfa til viðbótar',
  /** Last line of the document versions popover, counting the versions it does not list (plural) */
  'document-group.status.more_other': 'og {{count}} útgáfur til viðbótar',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (singular) */
  'document-group.subject.variant_one': 'afbrigði',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.variant_other': 'afbrigði',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (singular) */
  'document-group.subject.version_one': 'útgáfa',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  'document-group.subject.version_other': 'útgáfur',
  /** A version that was never published: its status line, with `status` the usual edited text, followed by a note */
  'document-group.version.not-published-yet': '{{status}} · ekki birt enn',
  /**
   * The second line of the inventory's ghost row: in Drafts, the open audience has no draft yet, and
   * the first edit in the form creates it
   */
  'document-group.version.pending-draft': 'Ekki búið til enn',
  /** The tooltip on the inventory's ghost row, which says how its draft gets created */
  'document-group.version.pending-draft.tooltip':
    'Breyttu eyðublaðinu til að búa til þetta uppkast',
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (singular) */
  'document-group.version.presence_one': '{{names}} er með þessa útgáfu opna',
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (plural) */
  'document-group.version.presence_other': '{{names}} eru með þessa útgáfu opna',
  /** The label text that indicates a version in the document group is served for the selected perspective and variant */
  'document-group.version.served': 'Afgreidd',
  /** The label text that indicates a base version in the document group is served because the selected variant has no version */
  'document-group.version.served-instead': 'Afgreidd í staðinn',
  /** The tooltip for the badges that indicate which version in the document group is served for the selected perspective and variant */
  'document-group.version.served.tooltip':
    'Gestur sem samsvarar völdu perspective mun sjá þessa útgáfu.',

  /** Label to show in the document footer indicating the creation date of the document */
  'document-status.created': 'Búið til {{date}}',
  /** Label to show in the document status indicating the date of the status */
  'document-status.date': '{{date}}',
  /** Label to show in the document footer indicating the last edited date of the document */
  'document-status.edited': 'Breytt {{date}}',
  /** Label to show in the document footer status line when a document was last published */
  'document-status.last-published': 'Síðast birt',
  /** Label to show in the document footer indicating the document is not published*/
  'document-status.not-published': 'Óbirt',
  /** Label to show in the document footer indicating the published date of the document */
  'document-status.published': 'Birt {{date}}',
  /** Label to show in document versions status for a published (non-live-edit) document */
  'document-status.published-at': 'Birt {{date}}',
  /** Label to show in the document footer indicating the revision from date of the document */
  'document-status.revision-from': 'Endurskoðun frá <em>{{date}}</em>',
  /** Label to show in the document footer indicating that the revision was not found */
  'document-status.revision-not-found': 'Útgáfa fannst ekki',
  /** Accessible label of the outline diamond on a document list row: the document has no version for the selected variant, so its status marks describe the Default version. `variant` is the variant's title */
  'document-status.variant-mark.no-version': 'Engin {{variant}} útgáfa, sýni sjálfgefna',
  /** Accessible label of the filled diamond on a document list row: the status marks describe the document's version for the selected variant. `variant` is the variant's title */
  'document-status.variant-mark.version': '{{variant}} útgáfa',

  /** Toast description shown when saving changes is taking longer than expected */
  'document-store.slow-commit.description': 'Enn er verið að vista breytingarnar þínar.',
  /** Toast title shown when saving changes is taking longer than expected */
  'document-store.slow-commit.title': 'Vistun tekur lengri tíma en búist var við',

  /**
   * Toast description shown when a document's initial value could not be
   * resolved. Includes the underlying error message.
   */
  'document.initial-value.error.description': 'Skjalið opnaðist með tómt gildi. {{errorMessage}}',
  /** Toast title shown when a document's initial value could not be resolved */
  'document.initial-value.error.title': 'Tókst ekki að leysa upphafsgildi',
  /** Label to indicate that a document type was not found */
  'document.type.not-found': 'Skjaltýpa "{{type}}" fannst ekki',

  /** Error message shown when an action cannot be performed */
  'errors.unable-to-perform-action': 'Ekki hægt að framkvæma þessa aðgerð',

  /** The value of the <code>_key</code> property must be a unique string. */
  'form.error.duplicate-keys-alert.details.additional-description':
    'Gildi <code>_key</code> eiginleikans verður að vera einstakt strengur.',
  /** This usually happens when items are created using an API client, and the <code>_key</code> property of each elements has been generated non-uniquely. */
  'form.error.duplicate-keys-alert.details.description':
    'Þetta gerist venjulega þegar atriði eru búin til með API viðskiptavinar, og <code>_key</code> eiginleiki hvers elements hefur verið búið til ekki einstakt.',
  /** Developer info */
  'form.error.duplicate-keys-alert.details.title': 'Upplýsingar fyrir þróunaraðila',
  /** Generate unique keys */
  'form.error.duplicate-keys-alert.generate-button.text': 'Búa til einstaka lykla',
  /** Several items in this list share the same identifier (key). Every item must have an unique identifier. */
  'form.error.duplicate-keys-alert.summary':
    'Mörg atriði í þessum lista deila sama auðkenni (lykli). Hvert atriði verður að hafa einstakt auðkenni.',
  /** Non-unique keys */
  'form.error.duplicate-keys-alert.title': 'Ekki einstakir lyklar',
  /** Error text shown when a field with a given name cannot be found in the schema or is conditionally hidden but explicitly told to render  */
  'form.error.field-not-found':
    'Reitur "{{fieldName}}" fannst ekki meðal meðlima – staðfestu að hann sé skilgreindur í skemanu og að hann hafi ekki verið skilyrðisbundið falinn.',
  /** Add missing keys */
  'form.error.missing-keys-alert.add-button.text': 'Bæta við lyklum sem vantar',
  /** The value of the <code>_key</code> property must be a unique string. */
  'form.error.missing-keys-alert.details.additional-description':
    'Gildi <code>_key</code> eiginleikans verður að vera einstakur strengur.',
  /** This usually happens when items are created using an API client, and the <code>_key</code> property has not been included. */
  'form.error.missing-keys-alert.details.description':
    'Þetta gerist venjulega þegar atriði eru búin til með API viðskiptavinar, og <code>_key</code> eigninleikinn hefur ekki verið innifalin.',
  /** Developer info */
  'form.error.missing-keys-alert.details.title': 'Upplýsingar fyrir þróunaraðila',
  /** Some items in the list are missing their keys. This must be fixed in order to edit the list. */
  'form.error.missing-keys-alert.summary':
    'Sumum atriðum í listanum vantar lykla. Þetta verður að laga til að geta breytt listanum.',
  /** Missing keys */
  'form.error.missing-keys-alert.title': 'Vantar lykla',
  /** This usually happens when items are created using an API client, or when a custom input component has added invalid data to the list. */
  'form.error.mixed-array-alert.details.description':
    'Þetta gerist venjulega þegar atriði eru búin til með API viðskiptavinar, eða þegar sérsniðinn inntaksþáttur hefur bætt ógildum gögnum við listann.',
  /** Developer info */
  'form.error.mixed-array-alert.details.title': 'Upplýsingar fyrir þróunaraðila',
  /**  Remove non-object values */
  'form.error.mixed-array-alert.remove-button.text': 'Fjarlægja gildi sem eru ekki hlutir',
  /** Some items in this list are not objects. This must be fixed in order to edit the list. */
  'form.error.mixed-array-alert.summary':
    'Sum atriði í þessum lista eru ekki hlutir. Þetta verður að laga til að geta breytt listanum.',
  /** Invalid list values */
  'form.error.mixed-array-alert.title': 'Ógild gildi í lista',
  /** Error text shown when form is unable to find an array item at a given indexed path */
  'form.error.no-array-item-at-index':
    'Engin atriði í fylki fundust á sæti <code>{{index}}</code> á slóð <code>{{path}}</code>',
  /** Error text shown when form is unable to find an array item at a given keyed path */
  'form.error.no-array-item-at-key':
    'Engin atriði í fylki með `_key` <code>"{{key}}"</code> fundust á slóð <code>{{path}}</code>',
  /** The title above the error call stack output related to the crash */
  'form.error.unhandled-runtime-error.call-stack.title': 'Kalla Stafla:',
  /** The title above the error component stack provided by React's underlying ErrorBoundary component */
  'form.error.unhandled-runtime-error.component-stack.title': 'Íhlutastafla:',
  /** The error message for the unhandled error that crashed the Input component during render */
  'form.error.unhandled-runtime-error.error-message': 'Villa: {{message}}',
  /** The title for the error card rendered inside a field in place of a crashing input */
  'form.error.unhandled-runtime-error.title': 'Ómeðhöndluð Keyrsluvilla',
  /** Tooltip / accessible label for the field actions overflow menu button */
  'form.field.actions-menu.title': 'Aðgerðir fyrir svæði',
  /** Form field deprecated label */
  'form.field.deprecated-label': 'úrelt',
  /** Fallback title shown above field if it has no defined title */
  'form.field.untitled-field-label': 'Án titils',
  /** Accessibility label for the icon that indicates the field has a validation error */
  'form.validation.has-error-aria-label': 'Inniheldur villu',
  /** Accessibility label for the icon that indicates the field has validation information */
  'form.validation.has-info-aria-label': 'Inniheldur upplýsingar',
  /** Accessibility label for the icon that indicates the field has a validation warning */
  'form.validation.has-warning-aria-label': 'Inniheldur viðvörun',
  /** Text shown when summarizing validation information, when the field has one or more errors */
  'form.validation.summary.errors-count_one': '{{count}} villa',
  'form.validation.summary.errors-count_other': '{{count}} villur',
  /** Text shown when summarizing validation information, when the field has one or more warnings */
  'form.validation.summary.warnings-count_one': '{{count}} viðvörun',
  'form.validation.summary.warnings-count_other': '{{count}} viðvaranir',

  /** Tooltip for free trial navbar button indicating remaining days */
  'free-trial.tooltip.days-count_one': '{{count}} dagur eftir af prufutímanum',
  'free-trial.tooltip.days-count_other': '{{count}} dagar eftir af prufutímanum',
  /** Tooltip for free trial navbar button, once trial has ended */
  'free-trial.tooltip.trial-finished': 'Uppfærðu verkefnið þitt',

  /**
   * Label for "contact sales" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.contact-sales': 'Hafðu samband við söludeild',
  /**
   * Label for "help and support" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.help-and-support': 'Hjálp og stuðningur',
  /**
   * Label for "join our community" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.join-our-community': 'Vertu með í samfélagi okkar',
  /** Information for what the latest sanity version is */
  'help-resources.latest-sanity-version': 'Nýjasta útgáfan er {{latestVersion}}',
  /** Text for link to register a studio */
  'help-resources.register-studio': 'Skrá stúdíó',
  /** Explains the command in the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.description':
    'Keyrðu þessa skipun úr verkefnamöppu studio. Hún skráir studio hjá verkefninu þínu, bætir því við Dashboard og setur skema þess í notkun.',
  /** Link to the docs from the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.learn-more': 'Lærðu um skráningu studio',
  /** Title of the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.title': 'Skrá þetta studio',
  /** Name of the sanity studio */
  'help-resources.studio': 'Sanity Studio',
  /** Menu item for registered studios (i.e. copies app id) */
  'help-resources.studio-app-id': 'Forritsauðkenni',
  /** Menu item for reloading Studio to update */
  'help-resources.studio-auto-update-now': 'Endurhlaða til að uppfæra í v{{newVersion}}',
  /** Information for what studio version the current studio is running */
  'help-resources.studio-version': 'Útgáfa af Sanity Studio {{studioVersion}}',
  /** Subtitle for the studio version menu item when the running or pinned version is deprecated */
  'help-resources.studio-version-deprecated': 'v{{version}} er úrelt',
  /** Title for help and resources menus */
  'help-resources.title': 'Hjálp og auðlindir',
  /** Label for studio's which are up to date */
  'help-resources.up-to-date': 'Uppfært',
  /** Version text */
  'help-resources.version': 'útgáfa {{version}}',

  /** Accessibility label for the close button of the incoming references inspector */
  'incoming-references.close-button-aria-label': 'Loka móttöknum tilvísunum',
  /**Incoming references inspector title */
  'incoming-references.title': 'Innkomandi tilvísanir',

  /** Text for button to cancel an ongoing upload */
  'input.files.common.cancel-upload': 'Hætta við',
  /** Text for menuitem upload button default asset source */
  'input.files.common.upload-placeholder.file-input-button.default-source.badge': 'Sjálfgefið',
  /** Text for file input button in upload placeholder */
  'input.files.common.upload-placeholder.file-input-button.text': 'Hlaða upp',
  /** Uploading <FileName/> */
  'input.files.common.upload-progress': 'Hleður upp <FileName/>',
  /** The referenced document cannot be opened, because the URL failed to be resolved */
  'input.reference.document-cannot-be-opened.failed-to-resolve-url':
    'Ekki er hægt að opna þetta skjal (ekki er hægt að leysa úr hlekk til Studio)',

  /** Label for adding item after a specific array item */
  'inputs.array.action.add-after': 'Bæta við atriði á eftir',
  /** Label for adding item before a specific array item */
  'inputs.array.action.add-before': 'Bæta við atriði á undan',
  /** Label for adding array item action when the schema allows for only one schema type */
  'inputs.array.action.add-item': 'Bæta við atriði',
  /**
   * Label for adding one array item action when the schema allows for multiple schema types,
   * eg. will prompt the user to select a type once triggered
   */
  'inputs.array.action.add-item-select-type': 'Bæta við atriði...',
  /** Label for copying an array item  */
  'inputs.array.action.copy': 'Afrita',
  /** Array drag handle button tooltip */
  'inputs.array.action.drag.tooltip': 'Dragðu til að raða',
  /** Label for duplicating an array item  */
  'inputs.array.action.duplicate': 'Tvöfalda',
  /** Label for editing the item of a specific type, eg "Edit Person" */
  'inputs.array.action.edit': 'Breyta {{itemTypeTitle}}',
  /** Tooltip text explaining why adding items is disabled when array max is reached */
  'inputs.array.action.max-reached': 'Hámarksfjölda atriða náð',
  /** Label for removing an array item action  */
  'inputs.array.action.remove': 'Fjarlægja',
  /** Label for removing action when an array item has an error  */
  'inputs.array.action.remove-invalid-item': 'Fjarlægja',
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_one': 'Sýna {{count}} atriði',
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_other': 'Sýna öll {{count}} atriðin',
  /** Label for collapsing an expanded array back to a limited number of items */
  'inputs.array.action.show-fewer-items': 'Sýna færri atriði',
  /** Label for viewing the item of a specific type, eg "View Person" */
  'inputs.array.action.view': 'Skoða {{itemTypeTitle}}',
  /** Error description for the array item tooltip that explains that the current item can still be moved or deleted but not edited since the schema definition is not found */
  'inputs.array.error.can-delete-but-no-edit-description':
    'Þú getur enn fært eða eytt þessu atriði, en það er ekki hægt að breyta því þar sem skilgreining á gerð þess í skema finnst hvergi.',
  /** Error description for toast when array could not resolve the initial value */
  'inputs.array.error.cannot-resolve-initial-value-description':
    'Ekki tókst að leysa upphafsgildi fyrir gerð: {{schemaTypeTitle}}: {{errorMessage}}.',
  /** Error label for toast when array could not resolve the initial value */
  'inputs.array.error.cannot-resolve-initial-value-title':
    'Ekki er hægt að leysa úr upphaflegu gildi fyrir gerð: {{schemaTypeTitle}}: {{errorMessage}}.',
  /** Error label for toast when trying to upload one array item of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_one':
    'Eftirfarandi atriði er ekki hægt að hlaða upp þar sem engin þekkt umbreyting er frá efni til atriðis í fylki:',
  /** Error label for toast when trying to upload multiple array items of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_other':
    'Eftirfarandi atriði er ekki hægt að hlaða upp þar sem engin þekkt umbreyting er frá efni til atriða í fylki:',
  /** Error description for the array item tooltip that explains that the current type item is not valid for the list  */
  'inputs.array.error.current-schema-not-declare-description':
    'Núverandi skema lýsir ekki atriðum af gerð <code>{{typeName}}</code> sem eru gild fyrir þennan lista. Þetta gæti þýtt að gerðin hefur verið fjarlægð sem gilt atriði, eða að einhver annar hefur bætt henni við sitt eigið staðbundið skema sem er ekki enn útgefið.',
  /** Error description to show how the item is being represented in the json format */
  'inputs.array.error.json-representation-description': 'JSON framsetning á þessu atriði:',
  /** Error description for the array item tooltip that explains what the error means with more context */
  'inputs.array.error.type-is-incompatible-prompt':
    'Atriði af gerð <code>{{typeName}}</code> eru ekki gild fyrir þennan lista',
  /** Error title for when an item type within an array input is incompatible, used in the tooltip */
  'inputs.array.error.type-is-incompatible-title': 'Af hverju er þetta að gerast?',
  /** Error label for unexpected errors in the Array Input */
  'inputs.array.error.unexpected-error': 'Óvænt villa: {{error}}',
  /** Label for the array insert menu all items filter  */
  'inputs.array.insert-menu.filter.all-items': 'Allt',
  /** Label for when the array insert menu search shows no items */
  'inputs.array.insert-menu.search.no-results': 'Engar niðurstöður fundust',
  /** Placeholder for the array insert menu search field */
  'inputs.array.insert-menu.search.placeholder': 'Leita',
  /** Tooltip for the array insert menu grid view toggle */
  'inputs.array.insert-menu.toggle-grid-view.tooltip': 'Skipta yfir í töflusýn',
  /** Tooltip for the array insert menu list view toggle */
  'inputs.array.insert-menu.toggle-list-view.tooltip': 'Skipta yfir í listasýn',
  /** Label for when the array input doesn't have any items */
  'inputs.array.no-items-label': 'Engin atriði',
  /** Label for read only array fields */
  'inputs.array.read-only-label': 'Þetta svæði er aðeins til lesturs',
  /** Label for when the array input is resolving the initial value for the item */
  'inputs.array.resolving-initial-value': 'Leysir úr upphaflegu gildi…',
  /** Tooltip content when boolean input is disabled */
  'inputs.boolean.disabled': 'Óvirkt',
  /** Warning label when selected datetime is in the past */
  'inputs.dateTime.past-date-warning': 'Veldu dagsetningu í framtíðinni.',
  /** Placeholder value for datetime input */
  'inputs.datetime.placeholder': 't.d. {{example}}',
  /** Acessibility label for button to open file options menu */
  'inputs.file.actions-menu.file-options.aria-label': 'Opna valmynd fyrir skráarvalkosti',
  /** Unknown member kind: `{{kind}}` */
  'inputs.file.error.unknown-member-kind': 'Óþekkt tegund meðlims: {{kind}}',
  /** The value of this field is not a valid file. Resetting this field will let you choose a new file. */
  'inputs.file.invalid-file-warning.description':
    'Gildi þessa reits er ekki gild skrá. Endurstilling á þessum reit mun leyfa þér að velja nýja skrá.',
  /** Reset value */
  'inputs.file.invalid-file-warning.reset-button.text': 'Endurstilla gildi',
  /** Invalid file value */
  'inputs.file.invalid-file-warning.title': 'Ógilt skráargildi',
  /** The upload could not be completed at this time. */
  'inputs.file.upload-failed.description': 'Ekki var hægt að ljúka upphleðslu á þessum tíma.',
  /** Upload failed */
  'inputs.file.upload-failed.title': 'Upphleðsla mistókst',
  /** Private access policy badge label */
  'inputs.files.common.access-policy.private.label': 'Einkaeign',
  /** Private access policy badge tooltip */
  'inputs.files.common.access-policy.private.tooltip':
    'Aðgangur að CDN takmarkaður við undirritaðar URL-slóðir',
  /** Clear field */
  'inputs.files.common.actions-menu.clear-field.label': 'Hreinsa reit',
  /** Copy URL */
  'inputs.files.common.actions-menu.copy-url.label': 'Afrita vefslóð',
  /** Download */
  'inputs.files.common.actions-menu.download.label': 'Sækja',
  /** The URL is copied to the clipboard */
  'inputs.files.common.actions-menu.notification.url-copied': 'Vefslóð er afrituð á klippiborð',
  /** Open in source */
  'inputs.files.common.actions-menu.open-in-source.label': 'Opna í {{sourceName}}',
  /** Replace */
  'inputs.files.common.actions-menu.replace.label': 'Skipta út',
  /** Upload */
  'inputs.files.common.actions-menu.upload.label': 'Hlaða upp',
  /** Drop to upload */
  'inputs.files.common.drop-message.drop-to-upload': 'Slepptu til að hlaða upp',
  /** Drop to upload `{{count}}` file */
  'inputs.files.common.drop-message.drop-to-upload-multi_one':
    'Slepptu til að hlaða upp {{count}} skrá',
  /** Drop to upload `{{count}}` files */
  'inputs.files.common.drop-message.drop-to-upload-multi_other':
    'Slepptu til að hlaða upp {{count}} skrár',
  /** Can't upload this file here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_one':
    'Ekki er hægt að hlaða þessari skrá hér',
  /** Can't upload any of these files here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_other':
    'Ekki er hægt að hlaða neinni af þessum skrám hér',
  /** `{{count}}` file can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_one':
    '{{count}} skrá getur ekki verið hlaðið hér upp',
  /** `{{count}}` files can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_other':
    '{{count}} skrár geta ekki verið hlaðnar hér upp',
  /** Cannot upload `{{count}}` files */
  'inputs.files.common.placeholder.cannot-upload-some-files_one': 'Get ekki hlaðið upp skrá',
  'inputs.files.common.placeholder.cannot-upload-some-files_other':
    'Get ekki hlaðið upp {{count}} skrám',
  /** Drag or paste type here */
  'inputs.files.common.placeholder.drag-or-paste-to-upload_file': 'Dragðu eða límdu skrá hér',
  /** Drag or paste image here */
  'inputs.files.common.placeholder.drag-or-paste-to-upload_image': 'Dragðu eða límdu mynd hér',
  /** Drop to upload file */
  'inputs.files.common.placeholder.drop-to-upload_file': 'Slepptu til að hlaða upp skrá',
  /** Drop to upload image */
  'inputs.files.common.placeholder.drop-to-upload_image': 'Slepptu til að hlaða upp mynd',
  /** Read only */
  'inputs.files.common.placeholder.read-only': 'Aðeins til lesturs',
  /** Select asset source destination for files to upload */
  'inputs.files.common.placeholder.select-asset-source-upload-destination': 'Hlaða upp skrám í:',
  /** Can't upload files here */
  'inputs.files.common.placeholder.upload-not-supported': 'Get ekki hlaðið upp skrám hér',
  /** Clear upload */
  'inputs.files.common.stale-upload-warning.clear': 'Hreinsa upphleðslu',
  /** An upload has made no progress for at least `{{staleThresholdMinutes}}` minutes and likely got interrupted. You can safely clear the incomplete upload and try uploading again. */
  'inputs.files.common.stale-upload-warning.description':
    'Upphleðsla hefur ekki miðað neinum framförum í að minnsta kosti {{staleThresholdMinutes}} mínútur og líklega var truflun. Þú getur hreinsað ókláraða upphleðslu og reynt aftur að hlaða upp.',
  /** Incomplete upload */
  'inputs.files.common.stale-upload-warning.title': 'Ókláruð upphleðsla',
  /** Select file */
  'inputs.files.select-dialog.title': 'Veldu skrá fyrir „{{targetTitle}}"',
  /** Tooltip text for action to crop image */
  'inputs.image.actions-menu.crop-image-tooltip': 'Klippa mynd',
  /** Accessibility label for button to open image edit dialog */
  'inputs.image.actions-menu.edit-details.aria-label': 'Opna myndabreytingarglugga',
  /** Accessibility label for button to open image options menu */
  'inputs.image.actions-menu.options.aria-label': 'Opna valmynd myndarvalkosta',
  /** Cannot upload this file here */
  'inputs.image.drag-overlay.cannot-upload-here': 'Get ekki hlaðið þessari skrá hér',
  /** Drop image to upload */
  'inputs.image.drag-overlay.drop-to-upload-image': 'Slepptu mynd til að hlaða upp',
  /** This field is read only */
  'inputs.image.drag-overlay.this-field-is-read-only': 'Þetta svæði er aðeins til lesturs',
  /** Image could not be loaded due to possible access restrictions */
  'inputs.image.error.possible-access-restriction':
    'Gat ekki hlaðið mynd. Þetta gæti verið vegna aðgangstakmarkana.',
  /** Unknown member kind: `{{kind}}` */
  'inputs.image.error.unknown-member-kind': 'Óþekkt tegund meðlims: {{kind}}',
  /** Edit hotspot and crop */
  'inputs.image.hotspot-dialog.title': 'Breyta brennidepli og klippa',
  /** The value of this field is not a valid image. Resetting this field will let you choose a new image. */
  'inputs.image.invalid-image-warning.description':
    'Gildi þessa reits er ekki gild mynd. Endurstilling þessa reits mun leyfa þér að velja nýja mynd.',
  /** Reset value */
  'inputs.image.invalid-image-warning.reset-button.text': 'Endurstilla gildi',
  /** Invalid image value */
  'inputs.image.invalid-image-warning.title': 'Ógild myndagildi',
  /** Preview of uploaded image */
  'inputs.image.preview-uploaded-image': 'Forskoðun á hlaðinni mynd',
  /** Select image */
  'inputs.image.select-dialog.title': 'Veldu mynd fyrir „{{targetTitle}}"',
  /** The upload could not be completed at this time. */
  'inputs.image.upload-error.description': 'Upphleðslan gat ekki verið lokið að þessu sinni.',
  /** Upload failed */
  'inputs.image.upload-error.title': 'Upphleðsla mistókst',
  /** Adjust the rectangle to crop image. Adjust the circle to specify the area that should always be visible. */
  'inputs.imagetool.description':
    'Stilltu ferninginn til að skera myndina. Stilltu hringinn til að tilgreina svæðið sem ætti alltaf að vera sýnilegt.',
  /** Error: `{{errorMessage}}` */
  'inputs.imagetool.load-error': 'Villa: {{errorMessage}}',
  /** Hotspot & Crop */
  'inputs.imagetool.title': 'Hotspot & Crop',
  /** Warnings displayed to developers when using the crop/hotspot tool on vector images, notifying them that crops/hotspot are not respected when serving the image in vector format. For the crop/hotspot to apply, images must be served in a raster format such as JPG or PNG, by appending eg `fm=jpg` to the image url, or calling `format('jpg')` if using `@sanity/image-url` */
  'inputs.imagetool.vector-warning.developer-info':
    "Eignaleiðslan styður ekki heitan reit og afskurð fyrir vektorsnið. Til að virkja heitan reit og afskurð, settu þessa mynd í eitthvað af studdu rastersniðunum. Til dæmis: <code>fm=jpg</code> við <ImageUrlDocumentationLink>myndar-URL</ImageUrlDocumentationLink> eða kallaðu <code>.format('png')</code> með <ImageUrlPackageDocumentationLink>@sanity/image-url</ImageUrlPackageDocumentationLink>.",
  /** See developer info */
  'inputs.imagetool.vector-warning.expand-developer-info': 'Sjá upplýsingar fyrir þróunaraðila',
  /** Gotcha: Serving vector images with hotspot and crop from the Sanity Image API */
  'inputs.imagetool.vector-warning.title':
    'Viðvörun: Heitur reitur og afskurður geta ekki verið beitt á þessa mynd þar sem hún er sýnd.',
  /** Convert to `{{targetType}}` */
  'inputs.invalid-value.convert-button.text': 'Breyta í <code>{{targetType}}</code>',
  /** The current value (<code>`{{actualType}}`</code>) */
  'inputs.invalid-value.current-type': 'Núverandi gildi (<code>{{actualType}}</code>)',
  /** The property value is stored as a value type that does not match the expected type. */
  'inputs.invalid-value.description':
    'Eignagildið er geymt sem gildistegund sem passar ekki við tegund sem var búist við.',
  /** The value of this property must be of type <code>`{{validType}}`</code> according to the schema. */
  'inputs.invalid-value.details.description':
    'Gildi þessarar eignar verður að vera af tegund <code>{{validType}}</code> samkvæmt skemanu.',
  /** Only the following types are valid here according to schema: */
  'inputs.invalid-value.details.multi-type-description':
    'Aðeins eftirfarandi tegundir eru gildar hér samkvæmt skema:',
  /** Mismatching value types typically occur when the schema has recently been changed. */
  'inputs.invalid-value.details.possible-reason':
    'Misræmdar gildistegundir koma yfirleitt fyrir þegar skema hefur nýlega verið breytt.',
  /** Developer info */
  'inputs.invalid-value.details.title': 'Upplýsingar fyrir þróunaraðila',
  /** -- Invalid Value Input -- */
  /** Reset value */
  'inputs.invalid-value.reset-button.text': 'Endurstilla gildi',
  /** Invalid property value */
  'inputs.invalid-value.title': 'Ógilt eignagildi',
  /** Title for the "All fields" field group */
  'inputs.object.field-group-tabs.all-fields-title': 'Allir reitir',
  /** Aria label for the "Field groups" select control on smaller screens */
  'inputs.object.field-group-tabs.aria-label': 'Hópar reita',
  /** Text shown in field group select for a group with error validation */
  'inputs.object.field-group-tabs.validation-error': 'villa',
  /** Text shown in field group select for a group with info validation */
  'inputs.object.field-group-tabs.validation-info': 'upplýsingar',
  /** Text shown in field group select for a group with warning validation */
  'inputs.object.field-group-tabs.validation-warning': 'viðvörun',
  /** Read-only field description */
  'inputs.object.unknown-fields.read-only.description':
    'Þessi reitur er <strong>aðeins til lesturs</strong> samkvæmt skema skjalsins og getur ekki verið óskilgreindur. Ef þú vilt geta óskilgreint þetta í Studio, vertu viss um að fjarlægja <code>readOnly</code> reitinn frá umlykjandi tegund í skemanu.',
  /** Fallback description shown when the unknown reference preview cannot be loaded */
  'inputs.object.unknown-fields.reference.preview.unavailable':
    'Ekki tókst að hlaða forskoðun fyrir tilvísunina „{{documentId}}".',
  /** Remove field */
  'inputs.object.unknown-fields.remove-field-button.text': 'Fjarlægja reit',
  /** Encountered `{{count}}` fields that are not defined in the schema. */
  'inputs.object.unknown-fields.warning.description_one':
    'Rekur sig á reit sem er ekki skilgreindur í skemanu.',
  'inputs.object.unknown-fields.warning.description_other':
    'Rekur sig á {{count}} reiti sem eru ekki skilgreindir í skemanu.',
  /** Detailed description of unknown field warning */
  'inputs.object.unknown-fields.warning.details.description_one':
    'Þessi reitur er ekki skilgreindur í skemanu, sem gæti þýtt að reitaskilgreiningin hefur verið fjarlægð eða að einhver annar hefur bætt henni við sitt eigið staðbundið verkefni og hefur ekki enn útflutt breytingar sínar.',
  'inputs.object.unknown-fields.warning.details.description_other':
    'Þessir reitir eru ekki skilgreindir í skema skjalsins, sem gæti þýtt að reitaskilgreiningin hefur verið fjarlægð eða að einhver annar hefur bætt þeim við sitt eigið staðbundið verkefni og hefur ekki enn útflutt breytingar sínar.',
  /** Developer info */
  'inputs.object.unknown-fields.warning.details.title': 'Upplýsingar fyrir þróunaraðila',
  /** Unknown field found */
  'inputs.object.unknown-fields.warning.title_one': 'Óþekktur reitur fundinn',
  'inputs.object.unknown-fields.warning.title_other': 'Óþekktir reitir fundnir',
  /** Collapse the editor to save screen space  */
  'inputs.portable-text.action.collapse-editor': 'Fella saman ritilinn',
  /** Aria label for action to edit an existing annotation */
  'inputs.portable-text.action.edit-annotation-aria-label': 'Breyta athugasemd',
  /** Expand the editor to give more editing space */
  'inputs.portable-text.action.expand-editor': 'Stækka ritil',
  /** Label label for action to insert a block of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-block': 'Setja inn {{typeName}}',
  /** Accessibility label for action to insert a block of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-block-aria-label': 'Setja inn {{typeName}} (blokk)',
  /** Label for action to insert an inline object of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-inline-object': 'Setja inn {{typeName}}',
  /** Accessibility label for action to insert an inline object of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-inline-object-aria-label': 'Setja inn {{typeName}} (innlína)',
  /** Aria label for action to remove an annotation */
  'inputs.portable-text.action.remove-annotation-aria-label': 'Fjarlægja athugasemd',
  /** Label for activate on focus with context of click and not focused */
  'inputs.portable-text.activate-on-focus-message_click': 'Smelltu til að virkja',
  /** Label for activate on focus with context of click and focused */
  'inputs.portable-text.activate-on-focus-message_click-focused':
    'Smelltu eða ýttu á bil til að virkja',
  /** Label for activate on focus with context of tap and not focused */
  'inputs.portable-text.activate-on-focus-message_tap': 'Ýttu til að virkja',
  /** Aria label for the annotation object */
  'inputs.portable-text.annotation-aria-label': 'Athugasemdahlutur',
  /** Title for dialog that allows editing an annotation */
  'inputs.portable-text.annotation-editor.title': 'Breyta {{schemaType}}',
  /** Title of the default "link" annotation */
  'inputs.portable-text.annotation.link': 'Hlekkur',
  /** Aria label for the block object */
  'inputs.portable-text.block.aria-label': 'Blokka hlutu',
  /** Label for action to edit a block item, in the case where it is editable */
  'inputs.portable-text.block.edit': 'Breyta',
  /** Accessibility label for the button that opens the actions menu on blocks */
  'inputs.portable-text.block.open-menu-aria-label': 'Opna valmynd',
  /** Label for action to open a reference, in the case of block-level reference types */
  'inputs.portable-text.block.open-reference': 'Opna tilvísun',
  /** Label for action to remove a block item */
  'inputs.portable-text.block.remove': 'Fjarlægja',
  /** Label for action to view a block item, in the case where it is read-only and thus cannot be edited */
  'inputs.portable-text.block.view': 'Skoða',
  /** Title of the "code" decorator */
  'inputs.portable-text.decorator.code': 'Kóði',
  /** Title of the "em" (emphasis) decorator */
  'inputs.portable-text.decorator.emphasis': 'Skáletrun',
  /** Title of the "strike-through" decorator */
  'inputs.portable-text.decorator.strike-through': 'Yfirstrika',
  /** Title of the "strong" decorator */
  'inputs.portable-text.decorator.strong': 'Feitletrun',
  /** Title of the "underline" decorator */
  'inputs.portable-text.decorator.underline': 'Undirstrika',
  /** Placeholder text for when the editor is empty */
  'inputs.portable-text.empty-placeholder': 'Tómt',
  /** Aria label for the block object */
  'inputs.portable-text.inline-block.aria-label': 'Innri hlutur',
  /** Label for action to edit an inline object item */
  'inputs.portable-text.inline-object.edit': 'Breyta hlut',
  /** Aria label for icon for action to edit an inline object item */
  'inputs.portable-text.inline-object.edit-aria-label': 'Breyta hlut',
  /** Label for action to remove an inline object item */
  'inputs.portable-text.inline-object.remove': 'Fjarlægja hlut',
  /** Aria label for icon for action to remove an inline object item */
  'inputs.portable-text.inline-object.remove-aria-label': 'Fjarlægja hlut',
  /** Disclaimer text shown on invalid Portable Text value, when an action is available to unblock the user, but it is not guaranteed to be safe */
  'inputs.portable-text.invalid-value.action-disclaimer':
    'ATH: Það er yfirleitt öruggt að framkvæma aðgerðina hér að ofan, en ef þú ert í vafa, hafðu samband við þá sem bera ábyrgð á uppsetningu stúdíóins þíns.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` of type `{{childType}}` which is not allowed by the schema definition */
  'inputs.portable-text.invalid-value.disallowed-child-type.action': 'Fjarlægðu hlutinn',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` of type `{{childType}}` which is not allowed by the schema definition */
  'inputs.portable-text.invalid-value.disallowed-child-type.description':
    'Barn með lykil {{childKey}} í blokk með lykil <code>{{key}}</code> er af gerð <code>{{childType}}</code>, sem er ekki leyft samkvæmt skemanum.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a type (`{{typeName}}`) that is not an allowed block type for this field */
  'inputs.portable-text.invalid-value.disallowed-type.action': 'Fjarlægðu blokkina',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a type (`{{typeName}}`) that is not an allowed block type for this field */
  'inputs.portable-text.invalid-value.disallowed-type.description':
    'Blokk með lykil <code>{{key}}</code> er af gerð <code>{{typeName}}</code>, sem er ekki leyft samkvæmt skemanum.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains no children */
  'inputs.portable-text.invalid-value.empty-children.action': 'Settu inn tóma textaspönn',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains no children */
  'inputs.portable-text.invalid-value.empty-children.description':
    'Textablokk með lykil <code>{{key}}</code> hefur enga textaspönn.',
  /** Label for the button to ignore invalid values in the Portable Text editor */
  'inputs.portable-text.invalid-value.ignore-button.text': 'Hunsa',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a `_type` property that is set to `block`, but the block type defined in schema has a different name (`{{expectedTypeName}}`) */
  'inputs.portable-text.invalid-value.incorrect-block-type.action':
    'Nota gerð <code>{{expectedTypeName}}</code>',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a `_type` property that is set to `block`, but the block type defined in schema has a different name (`{{expectedTypeName}}`) */
  'inputs.portable-text.invalid-value.incorrect-block-type.description':
    'Blokk með lykil <code>{{key}}</code> hefur ógilt gerðarnafn. Samkvæmt skemanum ætti það að vera <code>{{expectedTypeName}}</code>.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a span with key `{{childKey}}` that has a missing or invalid `text` property */
  'inputs.portable-text.invalid-value.invalid-span-text.action': 'Settu tómt textagildi',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a span with key `{{childKey}}` that has a missing or invalid `text` property */
  'inputs.portable-text.invalid-value.invalid-span-text.description':
    'Spönn með lykil {{childKey}} í blokk með lykil <code>{{key}}</code> hefur tóma eða ógilda <code>text</code> eign.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property, but seems to be a block of type `{{expectedTypeName}}` */
  'inputs.portable-text.invalid-value.missing-block-type.action':
    'Nota gerð <code>{{expectedTypeName}}</code>',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property, but seems to be a block of type `{{expectedTypeName}}` */
  'inputs.portable-text.invalid-value.missing-block-type.description':
    'Blokk með lykil <code>{{key}}</code> vantar gerðarnafn. Samkvæmt skemanum ætti það að vera <code>{{expectedTypeName}}</code>.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child at `{{index}}` which is missing `_key` property */
  'inputs.portable-text.invalid-value.missing-child-key.action': 'Úthluta handahófskenndum lykli',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child at `{{index}}` which is missing `_key` property */
  'inputs.portable-text.invalid-value.missing-child-key.description':
    'Barn á sæti <code>{{index}}</code> í blokk með lykil <code>{{key}}</code> vantar <code>_key</code> eign.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` which is missing a `_type` property */
  'inputs.portable-text.invalid-value.missing-child-type.action': 'Fjarlægðu hlutinn',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` which is missing a `_type` property */
  'inputs.portable-text.invalid-value.missing-child-type.description':
    'Barn með lykil {{childKey}} í blokk með lykil <code>{{key}}</code> vantar <code>_type</code> eign.',
  /** Action presented when the Portable Text field value is invalid, when child at `{{index}}` is missing the required `_key` property */
  'inputs.portable-text.invalid-value.missing-key.action': 'Úthluta handahófskenndum lykli',
  /** Text explaining that the Portable Text field value is invalid, when child at `{{index}}` is missing the required `_key` property */
  'inputs.portable-text.invalid-value.missing-key.description':
    'Blokk á sæti <code>{{index}}</code> vantar nauðsynlega <code>_key</code> eign.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `children` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-children.action': 'Fjarlægðu blokkina',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `children` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-children.description':
    'Textablokk með lykil <code>{{key}}</code> hefur ógilda eða tóma `children` eign.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `markDefs` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-markdefs.action': 'Bæta við eign',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `markDefs` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-markdefs.description':
    'Textablokk með lykil <code>{{key}}</code> hefur ógilda eða tóma `markDefs` eign.',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property  */
  'inputs.portable-text.invalid-value.missing-type.action': 'Fjarlægðu blokkina',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property  */
  'inputs.portable-text.invalid-value.missing-type.description':
    'Blokk með lykil <code>{{key}}</code> vantar gerðarnafn.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains a non-object child at index `{{index}}` */
  'inputs.portable-text.invalid-value.non-object-child.action': 'Fjarlægja hlutinn',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains a non-object child at index `{{index}}` */
  'inputs.portable-text.invalid-value.non-object-child.description':
    'Barn í sæti <code>{{index}}</code> blokkar með lykil <code>{{key}}</code> er ekki hlutur.',
  /** Action presented when the Portable Text field value is invalid, when the Portable Text field is not an array, or the array is empty */
  'inputs.portable-text.invalid-value.not-an-array.action': 'Fjarlægja gildið',
  /** Text explaining that the Portable Text field value is invalid, when the Portable Text field is not an array, or the array is empty */
  'inputs.portable-text.invalid-value.not-an-array.description':
    'Gildið verður að vera fylki af Portable Text blokkum, eða óskilgreint.',
  /** Action presented when the Portable Text field value is invalid, when child at `{{index}}` is not an object */
  'inputs.portable-text.invalid-value.not-an-object.action': 'Fjarlægja hlut',
  /** Text explaining that the Portable Text field value is invalid, when child at `{{index}}` is not an object */
  'inputs.portable-text.invalid-value.not-an-object.description':
    'Hlutur í <code>{{index}}</code> er ekki hlutur,.',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains marks (`{{orphanedMarks}}`) that are not supported by the current schema */
  'inputs.portable-text.invalid-value.orphaned-marks.action': 'Fjarlægja óleyfileg merki',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains marks (`{{orphanedMarks}}`) that are not supported by the current schema */
  'inputs.portable-text.invalid-value.orphaned-marks.description':
    'Textablokk með lykil <code>{{key}}</code> inniheldur merki <code>({{orphanedMarks, list}})</code> sem eru ekki leyfð af skemanu.',
  /** Title for the alert indicating that the Portable Text field has an invalid value */
  'inputs.portable-text.invalid-value.title': 'Ógilt Portable Text gildi',
  /** Title of "bulleted" list type */
  'inputs.portable-text.list-type.bullet': 'Punktalisti',
  /** Title of numbered list type */
  'inputs.portable-text.list-type.number': 'Númeraður listi',
  /** Title of the "h1" block style */
  'inputs.portable-text.style.h1': 'Fyrirsögn 1',
  /** Title of the "h2" block style */
  'inputs.portable-text.style.h2': 'Fyrirsögn 2',
  /** Title of the "h3" block style */
  'inputs.portable-text.style.h3': 'Fyrirsögn 3',
  /** Title of the "h4" block style */
  'inputs.portable-text.style.h4': 'Fyrirsögn 4',
  /** Title of the "h5" block style */
  'inputs.portable-text.style.h5': 'Fyrirsögn 5',
  /** Title of the "h6" block style */
  'inputs.portable-text.style.h6': 'Fyrirsögn 6',
  /** Title shown when multiple blocks of varying styles is selected */
  'inputs.portable-text.style.multiple': 'Margir',
  /** Title of fallback when no style is given for a block */
  'inputs.portable-text.style.none': 'Enginn stíll',
  /** Title of the "normal" block style */
  'inputs.portable-text.style.normal': 'Venjulegur',
  /** Title of the "quote" block style */
  'inputs.portable-text.style.quote': 'Tilvitnun',
  /** Label for the table lane that appends a column */
  'inputs.portable-text.table.add-column': 'Bæta við dálki í lok',
  /** Label for the table lane that appends a row */
  'inputs.portable-text.table.add-row': 'Bæta við röð í lok',
  /** Aria label for a table column's drag/select handle */
  'inputs.portable-text.table.column-handle': 'Dálkhandfang',
  /** Label for the trash chip that deletes the selected column */
  'inputs.portable-text.table.delete-column': 'Eyða dálki',
  /** Label for the trash chip that deletes the selected row */
  'inputs.portable-text.table.delete-row': 'Eyða röð',
  /** Label for the table menu item that deletes the table */
  'inputs.portable-text.table.delete-table': 'Eyða töflu',
  /** Label for the table menu's header row toggle */
  'inputs.portable-text.table.header-row': 'Hauslína',
  /** Aria label for the dots that insert a row or column at a boundary */
  'inputs.portable-text.table.insert-here': 'Setja inn hér',
  /** Aria label for the table menu button */
  'inputs.portable-text.table.menu-aria-label': 'Töfluvalkostir',
  /** Aria label for a table row's drag/select handle */
  'inputs.portable-text.table.row-handle': 'Handfang raðar',
  /** Label for the table menu item that selects the whole table */
  'inputs.portable-text.table.select-table': 'Velja töflu',
  /** Tooltip on text whose annotation type is not defined in the schema */
  'inputs.portable-text.unknown-value.annotation': 'Skýring er ekki skilgreind í schema: {{name}}',
  /** Tooltip on a block whose list type is not defined in the schema */
  'inputs.portable-text.unknown-value.list-item': 'Listagerð er ekki skilgreind í schema: {{name}}',
  /** Tooltip on text carrying a mark that is not defined in the schema */
  'inputs.portable-text.unknown-value.mark': 'Mark er ekki skilgreint í schema: {{name}}',
  /** Tooltip on a block whose style is not defined in the schema */
  'inputs.portable-text.unknown-value.style': 'Stíll er ekki skilgreindur í schema: {{name}}',
  /** Label for action to clear the current value of the reference field */
  'inputs.reference.action.clear': 'Hreinsa',
  /** Label for action to copy the current item (used within arrays) */
  'inputs.reference.action.copy': 'Afrita',
  /** Label for action to create a new document from the reference input */
  'inputs.reference.action.create-new-document': 'Búa til nýtt',
  /** Label for action to create a new document from the reference input, when there are multiple templates or document types to choose from */
  'inputs.reference.action.create-new-document-select': 'Búa til nýtt…',
  /** Label for action to duplicate the current item to a new item (used within arrays) */
  'inputs.reference.action.duplicate': 'Tvöfalda',
  /** Label for action that opens the referenced document in a new tab */
  'inputs.reference.action.open-in-new-tab': 'Opna í nýjum flipa',
  /** Label for action to remove the reference from an array */
  'inputs.reference.action.remove': 'Fjarlægja',
  /** Label for action to replace the current value of the field */
  'inputs.reference.action.replace': 'Skipta út',
  /** Label for action to cancel a previously initiated replace action  */
  'inputs.reference.action.replace-cancel': 'Hætta við skipti',
  /** The cross-dataset reference field currently has a reference, but the feature has been disabled since it was created. This explains what can/cannot be done in its current state. */
  'inputs.reference.cross-dataset.feature-disabled-actions':
    'Þú getur ennþá hreinsað tilvísunina í þessum reit, en það er ekki hægt að breyta henni í annað skjal svo lengi sem eiginleikinn er óvirkur.',
  /** A cross-dataset reference field exists but the feature has been disabled. A <DocumentationLink> component is available. */
  'inputs.reference.cross-dataset.feature-disabled-description':
    'Þessi eiginleiki hefur verið óvirkjaður. Lestu hvernig á að virkja hann í <DocumentationLink>skjöluninni</DocumentationLink>.',
  /** Title for a warning telling the user that the current project does not have the "cross dataset references" feature */
  'inputs.reference.cross-dataset.feature-unavailable-title':
    'Ófáanlegur eiginleiki: Tilvísun milli gagnasetta',
  /** The cross-dataset reference points to a document with an invalid type  */
  'inputs.reference.cross-dataset.invalid-type':
    'Tilvísað skjal er af ógildri gerð ({{typeName}}) <JsonValue/>',
  /** The referenced document will open in a new tab (due to external studio) */
  'inputs.reference.document-opens-in-new-tab': 'Þetta skjal opnast í nýjum flipa',
  /** Error title for when the document is unavailable (for any possible reason) */
  'inputs.reference.error.document-unavailable-title': 'Skjal óaðgengilegt',
  /** Error title for when the referenced document failed to be loaded */
  'inputs.reference.error.failed-to-load-document-title': 'Mistókst að hlaða tilvísað skjali',
  /** Error title for when the reference search returned a document that is not an allowed type for the field */
  'inputs.reference.error.invalid-search-result-type-title':
    'Leit skilaði gerð sem er ekki gild fyrir þessa tilvísun: "{{returnedType}}"',
  /** Error description for when the document referenced is not one of the types declared as allowed target types in schema */
  'inputs.reference.error.invalid-type-description':
    'Tilvísað skjal (<code>{{documentId}}</code>) er af gerð <code>{{actualType}}</code>. Samkvæmt skemanu geta tilvísuð skjöl aðeins verið af gerð <AllowedTypes />.',
  /** Error title for when the document referenced is not one of the types declared as allowed target types in schema */
  'inputs.reference.error.invalid-type-title': 'Skjal af ógildri gerð',
  /** Error description for when the user does not have permissions to read the referenced document */
  'inputs.reference.error.missing-read-permissions-description':
    'Ekki var hægt að nálgast tilvísað skjal vegna ófullnægjandi heimilda',
  /** Error title for when the user does not have permissions to read the referenced document */
  'inputs.reference.error.missing-read-permissions-title': 'Ófullnægjandi heimildir',
  /** Error description for when the current reference value points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document-description':
    'Tilvísað skjal er ekki til (ID: <code>{{documentId}}</code>). Þú getur annaðhvort fjarlægt tilvísunina eða skipt henni út fyrir annað skjal.',
  /** Error title for when the current reference value points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document-title': 'Fannst ekki',
  /** Label for button that clears the reference when it points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document.clear-button-label': 'Hreinsa',
  /** Error title for when the search for a reference failed. Note that the message sent by the backend may not be localized. */
  'inputs.reference.error.search-failed-title': 'Leit að tilvísun mistókst',
  /** Label for when the GDR points to an invalid type  */
  'inputs.reference.global.invalid-type':
    'Skjalið sem vísað er til er af ógildri gerð ({{typeName}})',
  /** Alternative text for the image shown in cross-dataset reference input */
  'inputs.reference.image-preview-alt-text': 'Myndforskoðun af tilvísaðu skjali',
  /** Description for alert shown when a reference in a live-edit document is marked as being weak, the referenced document exists, AND the reference is supposed to be have been strengthened on publish */
  'inputs.reference.incomplete-reference.finalize-action-description':
    '<strong>{{referencedDocument}}</strong> er birt og þessi tilvísun ætti nú að vera lokið.',
  /** Title for alert shown when a reference in a live-edit document is marked as being weak, the referenced document exists, AND the reference is supposed to be have been strengthened on publish */
  'inputs.reference.incomplete-reference.finalize-action-title': 'Ljúka tilvísun',
  /** Description for alert shown when a reference in a live-edit document points to a document that exists and has been published, but the reference is still marked as weak */
  'inputs.reference.incomplete-reference.strengthen-action-description':
    '<strong>{{referencedDocument}}</strong> er birt og þessi tilvísun ætti nú að vera breytt í sterkari tilvísun.',
  /** Title for alert shown when a reference in a live-edit document points to a document that exists and has been published, but the reference is still marked as weak */
  'inputs.reference.incomplete-reference.strengthen-action-title': 'Breyta í sterkari tilvísun',
  /** Label for button that triggers the action that strengthen a reference */
  'inputs.reference.incomplete-reference.strengthen-button-label': 'Breyta í sterka tilvísun',
  /** Label for button that triggers a retry attempt for reference metadata  */
  'inputs.reference.metadata-error.retry-button-label': 'Reyna aftur',
  /** Title for alert shown when reference metadata fails to be loaded */
  'inputs.reference.metadata-error.title': 'Ekki hægt að hlaða inn tilvísunarmetagögnum',
  /** Message shown when no documents were found that matched the given search string */
  'inputs.reference.no-results-for-query':
    'Engar niðurstöður fyrir <strong>“{{searchTerm}}”</strong>',
  /** Text for tooltip showing when a document was edited, using relative time (eg "how long ago was it edited?") */
  'inputs.reference.preview.edited-at-time': 'Breytt <RelativeTime/>',
  /** Accessibility label for icon indicating that document does _not_ have any unpublished changes */
  'inputs.reference.preview.has-no-unpublished-changes-aria-label': 'Engar óbirtar breytingar',
  /** Accessibility label for icon indicating that document has unpublished changes */
  'inputs.reference.preview.has-unpublished-changes-aria-label': 'Breytt',
  /** Accessibility label for icon indicating that document does _not_ have a published version */
  'inputs.reference.preview.is-not-published-aria-label': 'Ekki birt',
  /** Accessibility label for icon indicating that document has a published version */
  'inputs.reference.preview.is-published-aria-label': 'Birt',
  /** Text for tooltip indicating that a document has no unpublished edits */
  'inputs.reference.preview.no-unpublished-edits': 'Engar óbirtar breytingar',
  /** Text for tooltip indicating that a document has not yet been published */
  'inputs.reference.preview.not-published': 'Ekki birt',
  /** Text for tooltip showing when a document was published, using relative time (eg "how long ago was it published?") */
  'inputs.reference.preview.published-at-time': 'Birt <RelativeTime/>',
  /** The referenced document no longer exist and might have been deleted (for weak references) */
  'inputs.reference.referenced-document-does-not-exist':
    'Tilvísunarskjalið er ekki lengur til og gæti hafa verið eytt (skjal ID: <code>{{documentId}}</code>).',
  /** The referenced document could not be displayed to the user because of insufficient permissions */
  'inputs.reference.referenced-document-insufficient-permissions':
    'Ekki var hægt að nálgast tilvísunarskjalið vegna ófullnægjandi heimilda',
  /** Label for when the reference input is resolving the initial value for an item */
  'inputs.reference.resolving-initial-value': 'Leysir úr upphafsgildi…',
  /** Placeholder shown in a reference input with no current value */
  'inputs.reference.search-placeholder': 'Sláðu inn til að leita',
  /** Explanation of the consequences of leaving the reference as strong instead of weak */
  'inputs.reference.strength-mismatch.is-strong-consquences':
    'Það verður ekki hægt að eyða tilvísunarskjalinn án þess að fjarlægja þessa tilvísun fyrst eða breyta henni í veika tilvísun.',
  /** Description for alert shown when a reference is supposed to be weak, but the actual value is strong */
  'inputs.reference.strength-mismatch.is-strong-description':
    'Þessi tilvísun er <em>sterk</em>, en samkvæmt núverandi skema ætti hún að vera <em>veik</em>.',
  /** Explanation of the consequences of leaving the reference as weak instead of strong */
  'inputs.reference.strength-mismatch.is-weak-consquences':
    'Þetta gerir það mögulegt að eyða tilvísunarskjalinu án þess að eyða þessari tilvísun fyrst, sem skilur eftir svið sem vísar í ótilvíst skjal.',
  /** Description for alert shown when a reference is supposed to be strong, but the actual value is weak */
  'inputs.reference.strength-mismatch.is-weak-description':
    'Þessi tilvísun er <em>veik</em>, en samkvæmt núverandi skema ætti hún að vera <em>sterk</em>.',
  /** Label for button that triggers the action that strengthens a reference on strength mismatch */
  'inputs.reference.strength-mismatch.strengthen-button-label': 'Breyta í sterka tilvísun',
  /** Title for alert shown when a reference is supposed to be weak/strong, but the actual value is the opposite of what it is supposed to be */
  'inputs.reference.strength-mismatch.title': 'Mismunur á styrkleika tilvísunar',
  /** Label for button that triggers the action that weakens a reference on strength mismatch */
  'inputs.reference.strength-mismatch.weaken-button-label': 'Breyta í veika tilvísun',
  /** Label for action to clear the current value of the select field */
  'inputs.select.action.clear': 'Hreinsa',
  /** Action message for generating the slug */
  'inputs.slug.action.generate': 'Búa til',
  /** Loading message for when the input is actively generating a slug */
  'inputs.slug.action.generating': 'Býr til…',
  /** Error message for when the source to generate a slug from is missing */
  'inputs.slug.error.missing-source':
    'Uppruni vantar. Athugaðu uppruna á tegund {{schemaType}} í skema',
  /** Placeholder for an empty tag input */
  'inputs.tags.placeholder': 'Sláðu inn merki og ýttu á ENTER…',
  /** Placeholder for an empty tag input on touch devices */
  'inputs.tags.placeholder_touch': 'Sláðu inn merki…',
  /** Convert to `{{targetType}}` */
  'inputs.untyped-value.convert-button.text': 'Breyta í <code>{{targetType}}</code>',
  /** Encountered an object value without a <code>_type</code> property. */
  'inputs.untyped-value.description': 'Mætti á hlutgildi án <code>_type</code> eignar.',
  /** Either remove the <code>name</code> property of the object declaration, or set <code>_type</code> property on items. */
  'inputs.untyped-value.details.description':
    'Annaðhvort fjarlægðu <code>name</code> eignina úr hlutlýsingunni, eða settu <code>_type</code> eign á hluti.',
  /** Current value (<code>object</code>): */
  'inputs.untyped-value.details.json-dump-prefix': 'Núverandi gildi (<code>object</code>):',
  /** The following types are valid here according to schema: */
  'inputs.untyped-value.details.multi-type-description':
    'Eftirfarandi tegundir eru gildar hér samkvæmt skema:',
  /** Developer info */
  'inputs.untyped-value.details.title': 'Upplýsingar fyrir þróunaraðila',
  /** Property value missing <code>_type</code> */
  'inputs.untyped-value.title': 'Eign gildis vantar <code>_type</code>',
  /** Unset value */
  'inputs.untyped-value.unset-item-button.text': 'Fjarlægja gildi',
  /** Select video */
  'inputs.video.select-dialog.title': 'Veldu myndband fyrir „{{targetTitle}}"',

  /** The fallback explanation if no context is provided */
  'insufficient-permissions-message.not-authorized-explanation':
    'Þú hefur ekki heimild til að nálgast þessa eiginleika.',
  /** The explanation when unable to create any document at all */
  'insufficient-permissions-message.not-authorized-explanation_create-any-document':
    'Þú hefur ekki heimild til að búa til skjal.',
  /** The explanation when unable to create a particular document */
  'insufficient-permissions-message.not-authorized-explanation_create-document':
    'Þú hefur ekki heimild til að búa til þetta skjal.',
  /** The explanation when unable to create a particular type of document */
  'insufficient-permissions-message.not-authorized-explanation_create-document-type':
    'Þú hefur ekki heimild til að búa til þessa tegund af skjali.',
  /** The explanation when unable to create a new reference in a document */
  'insufficient-permissions-message.not-authorized-explanation_create-new-reference':
    'Þú hefur ekki heimild til að búa til nýja tilvísun.',
  /** The explanation when unable to delete a particular document */
  'insufficient-permissions-message.not-authorized-explanation_delete-document':
    'Þú hefur ekki heimild til að eyða þessu skjali.',
  /** The explanation when unable to delete a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_delete-schedules':
    'Þú hefur ekki heimild til að eyða áætlunum.',
  /** The explanation when unable to discard changes in a particular document */
  'insufficient-permissions-message.not-authorized-explanation_discard-changes':
    'Þú hefur ekki heimild til að henda breytingum í þessu skjali.',
  /** The explanation when unable to duplicate a particular document */
  'insufficient-permissions-message.not-authorized-explanation_duplicate-document':
    'Þú hefur ekki heimild til að tvöfalda þetta skjal.',
  /** The explanation when unable to edit a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_edit-schedules':
    'Þú hefur ekki heimild til að breyta áætlunum.',
  /** The explanation when unable to execute a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_execute-schedules':
    'Þú hefur ekki heimild til að framkvæma áætlanir.',
  /** The explanation when unable to publish a particular document */
  'insufficient-permissions-message.not-authorized-explanation_publish-document':
    'Þú hefur ekki heimild til að birta þetta skjal.',
  /** The explanation when unable to unpublish a particular document */
  'insufficient-permissions-message.not-authorized-explanation_unpublish-document':
    'Þú hefur ekki heimild til að afturkalla birtingu á þessu skjali.',
  /** Appears after the not-authorized message. Lists the current roles. */
  'insufficient-permissions-message.roles': 'Hlutverk þín: <Roles/>',
  /** The title for the insufficient permissions message component */
  'insufficient-permissions-message.title': 'Ófullnægjandi heimildir',

  /** Body of the logged-out banner shown above the login form for an unknown reason */
  'login.logged-out.generic': 'Lota þín er ekki lengur gild. Vinsamlegast skráðu þig inn aftur.',
  /** Body of the logged-out banner shown above the login form when the session expired */
  'login.logged-out.session-expired': 'Lota þín rann út. Vinsamlegast skráðu þig inn aftur.',
  /** Title of the banner shown above the login form after the studio logs the user out */
  'login.logged-out.title': 'Þú hefur verið skráð/ur út',
  /** Shown above the authorization server's reason when it refused the sign-in */
  'login.oauth.authorization-failed': 'Ekki tókst að skrá inn',
  /** Reference below the reason the sign-in was refused, with the OAuth error code the authorization server returned (eg `invalid_target`) */
  'login.oauth.error-code': 'Villukóði: {{code}}',
  /** Shown in place of the authorization server's reason when it refused to sign in to the workspace's project (`invalid_target`) */
  'login.oauth.invalid-target-hint':
    'Þessi reikningur hefur ekki aðgang að þessu verkefni, eða verkefnið leyfir ekki innskráningu í gegnum þetta Studio. Skráðu þig inn með öðrum reikningi eða hafðu samband við stjórnanda verkefnisins.',
  /** Button on the login screen of a Studio that signs in with OAuth */
  'login.oauth.sign-in': 'Skrá inn með Sanity',
  /** Shown above the reason when the Studio could not start signing in with OAuth */
  'login.oauth.sign-in-failed': 'Ekki tókst að hefja innskráningu',
  /** Heading on the login screen of a Studio that signs in with OAuth */
  'login.oauth.title': 'Skráðu þig inn til að halda áfram',

  /** Unexpected error: `{{error}}` */
  'member-field-error.unexpected-error': 'Óvænt villa: {{error}}',

  /** Message shown in the releases and variants menus when the filter matches nothing. `{{filter}}` is the query. */
  'navbar.filter.no-matches': 'Ekkert passar við "{{filter}}"',
  /** Default option label when no variant is selected. */
  'navbar.variant.default': 'Sjálfgefið',
  /** Placeholder for the variant filter input in the dropdown. */
  'navbar.variant.filter-placeholder': 'Leita að skilgreiningum afbrigða…',
  /** New audience option label for the menu item dropdown in the variants selection menu. */
  'navbar.variant.menu.new-audience': 'Nýr markhópur',
  /** View all option label for the menu item dropdown in the variants selection menu. */
  'navbar.variant.menu.view-all': 'Skoða allar skilgreiningar afbrigða',
  /** Tooltip for the link that opens an audience's page from the variants selection menu. */
  'navbar.variant.menu.view-variant': 'Skoða markhóp',
  /** Accessible label for the link that opens an audience's page from the variants selection menu. */
  'navbar.variant.menu.view-variant-aria-label': 'Skoða markhóp {{title}}',

  /** Text shown in warning when browser is using HTTP1 to communicate with the Sanity API */
  'network-check.slow-protocol-warning.description':
    'Vafrinn þinn notar úrelt HTTP-protokoll til að eiga samskipti við Sanity. Þetta gæti leitt til verulega skertrar frammistöðu.',
  /** Text for link that takes the user to the Sanity documentation to learn more about the HTTP1 issue */
  'network-check.slow-protocol-warning.learn-more-button.text': 'Lærðu meira',
  /** Tooltip for the link that takes the user to the Sanity documentation about the HTTP1 issue */
  'network-check.slow-protocol-warning.learn-more-button.tooltip':
    'Opnar Sanity-skjölunina í nýjum flipa',
  /** Text for link that takes the user to the Sanity documentation to learn more about the HTTP1 issue */
  'network-check.slow-protocol-warning.snooze-button.text': 'Ekki sýna aftur í þessari lotu',
  /** Title text for the warning dialog when browser is using HTTP1 to communicate with the Sanity API */
  'network-check.slow-protocol-warning.title': 'Þú ert með bremsurnar á',

  /** Button label for "Create new document" button */
  'new-document.button': 'Búa til',
  /**
   * Tooltip message displayed when hovering/activating the "Create new document" action,
   * when there are templates/types available for creation
   */
  'new-document.create-new-document-label': 'Nýtt skjal…',
  /** Placeholder for the "filter" input within the new document menu */
  'new-document.filter-placeholder': 'Sía',
  /** Loading indicator text within the new document menu */
  'new-document.loading': 'Hleður…',
  /** Accessibility label for the list displaying options in the new document menu */
  'new-document.new-document-aria-label': 'Nýtt skjal',
  /** Message for when there are no document type options in the new document menu */
  'new-document.no-document-types-found': 'Engar skjalategundir fundust',
  /**
   * Tooltip message displayed when hovering/activating the "Create new document" action,
   * when there are no templates/types to create from
   */
  'new-document.no-document-types-label': 'Engar skjalategundir',
  /** Message for when no results are found for a specific search query in the new document menu */
  'new-document.no-results': 'Engar niðurstöður fyrir <strong>{{searchQuery}}</strong>',
  /** Aria label for the button that opens the "Create new document" popover/dialog */
  'new-document.open-dialog-aria-label': 'Búa til nýtt skjal',
  /** Title for "Create new document" dialog */
  'new-document.title': 'Búa til nýtt skjal',

  /** @deprecated Label for button that will make the browser reload when users' studio version is out-of-date */
  'package-version.new-package-available.reload-button': 'Endurhlaða',
  /** @deprecated Title of the alert for studio users when packages in their studio are out-of-date */
  'package-version.new-package-available.title': 'Sanity Studio var uppfært',

  /** Accessible name and tooltip for the button that clears the selected global perspective */
  'perspective.action.clear': 'Hreinsa val',

  /** Label for action to invite members to the current studio project */
  'presence.action.manage-members': 'Stjórna meðlimum',
  /** Accessibility label for presence menu button */
  'presence.aria-label': 'Hver er hér',
  /** Message description for when no one else is currently present */
  'presence.no-one-else-description': 'Bjóddu fólki í verkefnið til að sjá netsögu þeirra.',
  /** Message title for when no one else is currently present */
  'presence.no-one-else-title': 'Enginn annar er hér',
  /** Message for when a user is not in a document (displayed in the global presence menu) */
  'presence.not-in-a-document': 'Ekki í skjali',
  /** Tooltip content text for presence menu button */
  'presence.tooltip-content': 'Hver er hér',
  /** Tooltip text for document previews when one user is editing the document in a release */
  'presence.tooltip.one':
    '{{displayName}} er að breyta þessu skjali í útgáfunni „{{releaseTitle}}“ núna',
  /** Tooltip text for document previews when one user is editing a published or draft document */
  'presence.tooltip.one-without-release': '{{displayName}} er að breyta þessu skjali núna',
  /** Tooltip text for document previews when multiple users are editing the document */
  'presence.tooltip.other': undefined, // '{{count}} people are editing this document right now'
  /** Release title used in the document preview presence tooltip when the release has no title */
  'presence.tooltip.untitled-release': 'Án titils',

  /** Fallback title shown when a preview does not provide a title */
  'preview.default.title-fallback': 'Titill ekki gefinn',
  /** Fallback preview value for types that have "no value" (eg null, undefined) */
  'preview.fallback.no-value': '(engin gildi)',
  /** Alternative text for image being shown while image is being uploaded, in previews */
  'preview.image.file-is-being-uploaded.alt-text': 'Myndin sem er verið að hlaða upp',

  /** Compact relative time in the past, in days, eg "3 days ago" (singular) */
  'relative-time.compact.days-ago_one': 'fyrir {{count}} degi',
  /** Compact relative time in the past, in days, eg "3 days ago" (plural) */
  'relative-time.compact.days-ago_other': 'fyrir {{count}} dögum',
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
  'relative-time.just-now': 'rétt í þessu',

  /** Action message to add document to new release */
  'release.action.add-to-new-release': 'Bæta við útgáfu',
  /** Action message to add document to release */
  'release.action.add-to-release': 'Bæta við {{title}}',
  /** Tooltip message for document that is already added to release */
  'release.action.already-exists-in-release': 'Skjal er nú þegar til í útgáfu',
  /** Action message for when document is already in release  */
  'release.action.already-in-release': 'Nú þegar í útgáfu {{title}}',
  /** Action message for when you click to view all versions you can copy the current document to */
  'release.action.copy-to': 'Afrita útgáfu til',
  /** Action message for creating new releases */
  'release.action.create-new': 'Ný útgáfa',
  /** Description for toast when version creation failed */
  'release.action.create-version.failure': 'Mistókst að búa til útgáfu',
  /** Action message for deleting a scheduled publish */
  'release.action.delete-schedule': 'Eyða tímasetningu',
  /** Action message for when document is already in release  */
  'release.action.discard-version': 'Hafna útgáfu',
  /** Description for toast when version discarding failed */
  'release.action.discard-version.failure': 'Mistókst að hafna útgáfu',
  /** Tooltip/label for the action that opens the release edit dialog on the detail page */
  'release.action.edit-details': 'Breyta upplýsingum',
  /** Action message for editing the schedule of a scheduled publish */
  'release.action.edit-schedule': 'Breyta tímasetningu',
  /** Action message for when a new release is created off an existing version, draft or published document */
  'release.action.new-release': 'Ný útgáfa',
  /** Explanation provided when releases can't be created because the workspace release limit has been reached */
  'release.action.new-release.limit-reached': undefined, // 'This workspace is limited to {{count}} release'
  'release.action.new-release.limit-reached_other':
    'Þetta vinnusvæði er takmarkað við {{count}} útgáfur',
  /** Action message for pausing a scheduled draft so it can be edited */
  'release.action.pause-to-edit': 'Setja á bið til að breyta',
  /** Tooltip message for not having permissions for creating new releases */
  'release.action.permission.error': 'Þú hefur ekki leyfi til að framkvæma þessa aðgerð',
  /** Action message for running a scheduled draft immediately */
  'release.action.publish-now': 'Birta núna',
  /** Error message description for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.failure.description':
    'Vinsamlegast reyndu aftur eða athugaðu tenginguna þína. Skjalið verður enn óbirt við útgáfu.',
  /** Error message title for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.failure.title':
    'Mistókst að afturkalla stillingu á óbirtingu við útgáfu.',
  /** Action message description for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.success.description':
    'Þú getur nú breytt þessari útgáfu.',
  /** Action message title for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.success.title':
    'Tókst að afturkalla stillingu á óbirtingu við útgáfu.',
  /** Action message for scheduling a paused draft */
  'release.action.schedule-publish': 'Áætla birtingu',
  /** Error message for when a version is set to be unpublished */
  'release.action.unpublish-version.failure': 'Mistókst að setja útgáfu til að vera óbirt í útgáfu',
  /** Action message for when a version is set to be unpublished successfully */
  'release.action.unpublish-version.success':
    'Tókst með góðum árangri að setja <strong>{{title}}</strong> til að vera óbirt í útgáfu',
  /** Action message for when the view release is pressed */
  'release.action.view-release': 'Skoða útgáfu',
  /** Action message for when the view scheduled drafts is pressed */
  'release.action.view-scheduled-drafts': 'Skoða tímasett drög',
  /** Label for banner when release is scheduled */
  'release.banner.scheduled-for-publishing-on': 'Áætlað til birtingar á {{date}}',
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_one': '+{{count}} afbrigði',
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_other': '+{{count}} afbrigði',
  /** Label for button to show other versions in the document perspective list*/
  'release.chip.button.other-versions_one': '+{{count}} útgáfa',
  /** Label for button to show other versions in the document perspective list */
  'release.chip.button.other-versions_other': '+{{count}} útgáfur',
  /** Label for Draft chip in document header */
  'release.chip.draft': 'Drög',
  /** Label for Draft chip in global header */
  'release.chip.global.drafts': 'Drög',
  /** Label for Published chip in document header */
  'release.chip.published': 'Birt',
  /** Label for tooltip in chip when document is in an archived release */
  'release.chip.tooltip.archived': 'Þessi útgáfa er í safnvistun og ekki er hægt að breyta henni.',
  /** Label for tooltip in chip with the created date */
  'release.chip.tooltip.created-date': 'Búið til {{date}}',
  /** Label for tooltip in draft chip when it's a live edit document */
  'release.chip.tooltip.draft-disabled.live-edit':
    'Þetta skjal er í beinni ritstillingu, drög eru óvirk',
  /** Label for tooltip in chip with the lasted edited date */
  'release.chip.tooltip.edited-date': 'Breytt {{date}}',
  /** Label for tooltip in chip when document is intended for a future release that hasn't been scheduled */
  'release.chip.tooltip.intended-for-date': 'Ætlað fyrir {{date}}',
  /** Label for tooltip in chip when there is no recent draft edits */
  'release.chip.tooltip.no-edits': 'Engar breytingar',
  /** Label for tooltip in chip when document isn't published */
  'release.chip.tooltip.not-published': 'Óbirt',
  'release.chip.tooltip.other-variants_one': 'Eitt afbrigði',
  'release.chip.tooltip.other-variants_other': '{{count}} afbrigði',
  'release.chip.tooltip.other-versions_one': 'Ein auka útgáfa utan útgáfna',
  'release.chip.tooltip.other-versions_other': '{{count}} auka útgáfur utan útgáfna',
  /** Label for tooltip in chip with the published date */
  'release.chip.tooltip.published-date': 'Birt {{date}}',
  /** Label for tooltip in chip when document is in a release that has been scheduled */
  'release.chip.tooltip.scheduled-for-date': 'Áætlað fyrir {{date}}',
  /** Label for tooltip in scheduled chip without a known date */
  'release.chip.tooltip.unknown-date': 'Óþekkt dagsetning',
  /** Label for tooltip on deleted release */
  'release.deleted-tooltip': 'Þessari útgáfu hefur verið eytt',
  /** Title for copying version to a new release dialog */
  'release.dialog.copy-to-release.title': 'Afrita útgáfu í nýja útgáfu',
  /** Title for action create a release */
  'release.dialog.create.confirm': 'Búa til útgáfu',
  /** Title for creating releases dialog */
  'release.dialog.create.title': 'Ný útgáfa',
  /** Body text when deleting scheduled draft and draft is already up to date */
  'release.dialog.delete-schedule-draft.body-already-current':
    'Eyða þessum áætluðu drögum? Drögin þín eru þegar uppfærð.',
  /** Body text when deleting scheduled draft and changes will be saved to draft */
  'release.dialog.delete-schedule-draft.body-will-save-to-draft':
    'Eyða þessum áætluðu drögum? Breytingarnar þínar verða vistaðar í drögum.',
  /** Body text when deleting scheduled draft with checkbox shown for user choice */
  'release.dialog.delete-schedule-draft.body-with-choice': 'Eyða þessum áætluðu drögum?',
  /** Confirm button text for deleting a scheduled draft */
  'release.dialog.delete-schedule-draft.confirm': 'Já, eyða tímasetningu',
  /** Checkbox label for copying scheduled draft to draft before deletion */
  'release.dialog.delete-schedule-draft.copy-checkbox':
    'Halda í áætlaðar breytingar mínar með því að afrita þær í drög (mælt með því)',
  /** Explanation text shown when scheduled draft has different changes than current draft */
  'release.dialog.delete-schedule-draft.different-changes-explanation':
    'Áætluð drög þín hafa aðrar breytingar en núverandi drög þín.',
  /** Header for the dialog confirming deletion of a scheduled draft */
  'release.dialog.delete-schedule-draft.header': 'Eyða tímasettum drögum',
  /** Explanation text shown when the current draft could not be read */
  'release.dialog.delete-schedule-draft.unresolved-draft-explanation':
    'Ekki tókst að hlaða núverandi drögum þínum. Ef þú afritar tímasettar breytingar þínar verða þau yfirskrifuð.',
  /** Explanation text shown when the scheduled draft could not be read */
  'release.dialog.delete-schedule-draft.unresolved-scheduled-draft-explanation':
    'Ekki tókst að hlaða tímasettum drögum þínum. Ef þú afritar þau gætu drögin þín verið yfirskrifuð með röngu efni.',
  /** Body text for change schedule dialog */
  'release.dialog.edit-schedule.body': 'Veldu nýja dagsetningu og tíma fyrir tímasetta birtingu.',
  /** Confirm button text for change schedule dialog */
  'release.dialog.edit-schedule.confirm': 'Uppfæra tímasetningu',
  /** Header for change schedule dialog */
  'release.dialog.edit-schedule.header': 'Breyta tímasetningu',
  /** Label for the save action in the edit release dialog */
  'release.dialog.edit.confirm': 'Vista',
  /** Field label for the release description in the edit release dialog */
  'release.dialog.edit.description-label': 'Lýsing',
  /** Title for the edit release dialog */
  'release.dialog.edit.title': 'Breyta útgáfu',
  /** Field label for the release title in the edit release dialog */
  'release.dialog.edit.title-label': 'Titill',
  /** Body text for the dialog confirming running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.body':
    'Ertu viss um að þú viljir birta þessi tímasettu drög strax?',
  /** Confirm button text for running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.confirm': 'Já, keyra núna',
  /** Header for the dialog confirming running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.header': 'Birta drög núna',
  /** Label for description in tooltip to explain release types */
  'release.dialog.tooltip.description':
    'Áætlaður útgáfutími er notaður til að búa til betri forskoðanir og vísbendingar um hvort skjöl rekist á.',
  /** Label for noting that a release time is not final */
  'release.dialog.tooltip.note': 'Þú getur alltaf breytt því síðar.',
  /** Title for tooltip to explain release time */
  'release.dialog.tooltip.title': 'Áætlaður útgáfutími',
  /** The placeholder text when the release doesn't have a description */
  'release.form.placeholder-describe-release': 'Lýstu útgáfunni…',
  /** Tooltip for button to hide release visibility */
  'release.layer.hide': 'Fela útgáfu',
  /** Label for the release menu */
  'release.menu.label': 'Valmynd útgáfu',
  /** Menu item label for scheduled drafts */
  'release.menu.scheduled-drafts': 'Skoða tímasett drög',
  /** Menu item label for scheduled drafts, in the releases menu of a studio with the variants beta */
  'release.menu.scheduled-drafts-variants': 'Skoða tímasett drög',
  /** Tooltip for the release menu */
  'release.menu.tooltip': 'Aðgerðir',
  /** Menu item label for viewing content releases */
  'release.menu.view-releases': 'Skoða Efnisútgáfur',
  /** Menu item label for viewing content releases, in the releases menu of a studio with the variants beta */
  'release.menu.view-releases-variants': 'Skoða efnisútgáfur',
  /** Label above a release's title in the navbar perspective chip's tooltip */
  'release.navbar.chip-label.release': 'Útgáfupakki',
  /** Label above "Drafts" or "Published" in the navbar perspective chip's tooltip */
  'release.navbar.chip-label.version': 'Útgáfa',
  /** Label for draft perspective in navbar */
  'release.navbar.drafts': 'Drög',
  /** Placeholder for the releases perspective filter. */
  'release.navbar.filter-placeholder': 'Finna útgáfu eða útgáfupakka',
  /** Placeholder for the perspective filter in a studio with content releases off, where the menu lists no releases. */
  'release.navbar.filter-placeholder-no-releases': 'Leita að útgáfum…',
  /** Placeholder for the releases perspective filter in a studio with the variants beta. */
  'release.navbar.filter-placeholder-variants': 'Leita að útgáfum og útgáfupökkum…',
  /** Accessible name for the chevron that opens the releases menu */
  'release.navbar.open-releases': 'Opna útgáfur',
  /** Label for published releases in navbar */
  'release.navbar.published': 'Birt',
  /** Tooltip for releases navigation in navbar */
  'release.navbar.tooltip': 'Útgáfur',
  /** Accessible label for the link that opens a release's page from the global perspective menu */
  'release.navbar.view-release-aria-label': 'Skoða útgáfu {{title}}',
  /** The placeholder text when the release doesn't have a title */
  'release.placeholder-untitled-release': 'Ónefnd útgáfa',
  /** Description for warning that the published schedule time is in the past */
  'release.schedule-dialog.publish-date-in-past-warning':
    'Tímasettu fyrir framtíðar dagsetningu og tíma.',
  /** Label for date picker when scheduling a release */
  'release.schedule-dialog.select-publish-date-label': 'Birta á',
  /** The toast description that will be shown when the user has a release perspective which is now archived */
  'release.toast.archived-release.description': 'Þessi útgáfa hefur verið losuð.',
  /** The toast title that will be shown when the user has a release perspective which is now archived */
  'release.toast.archived-release.title': "Útgáfunni '{{title}}' hefur verið safnað",
  /** The toast title that will be shown the creating a release fails */
  'release.toast.create-release-error.title': 'Mistókst að búa til útgáfu',
  /** Error toast for deleting a scheduled draft */
  'release.toast.delete-schedule-draft.error':
    'Mistókst að eyða tímasettu drögunum <strong>{{title}}</strong>: {{error}}',
  /** Success toast for deleting a scheduled draft */
  'release.toast.delete-schedule-draft.success':
    'Tímasettu drögunum <strong>{{title}}</strong> hefur verið eytt.',
  /** The toast title shown when saving edits to a release's details fails */
  'release.toast.edit-release-error.title': 'Ekki tókst að vista upplýsingar um útgáfu',
  /** The toast title that will be shown when the user has a release perspective which is now deleted
   * @deprecated – no longer needed
   * */
  'release.toast.not-found-release.title': "Ekki tókst að finna '{{title}}' útgáfuna",
  /** Error toast for pausing a scheduled draft */
  'release.toast.pause-scheduled-draft.error':
    'Mistókst að setja tímasettu drögin <strong>{{title}}</strong> í bið: {{error}}',
  /** Error toast for running a scheduled publish immediately */
  'release.toast.publish-scheduled-draft.error':
    'Mistókst að birta tímasettu drögin <strong>{{title}}</strong>: {{error}}',
  /** Success toast for running a scheduled publish immediately */
  'release.toast.publish-scheduled-draft.success':
    'Tímasettu drögin <strong>{{title}}</strong> hafa verið birt.',
  /** The toast description that will be shown when the user has a release perspective which is now published */
  'release.toast.published-release.description': 'Þessi útgáfa hefur verið losuð.',
  /** The toast title that will be shown when the user has a release perspective which is now published */
  'release.toast.published-release.title': "Útgáfan '{{title}}' var birt",
  /** The toast title shown when a link selects a release in a studio with content releases off. `{{name}}` is the release id from the link */
  'release.toast.releases-off-perspective.title':
    'Útgáfur eru óvirkar í þessu stúdíói, því opnast þessi hlekkur án útgáfunnar',
  /** Error toast for rescheduling a draft */
  'release.toast.reschedule-scheduled-draft.error':
    'Mistókst að endurtímasetja tímasettu drögin <strong>{{title}}</strong>: {{error}}',
  /** Success toast for rescheduling a draft */
  'release.toast.reschedule-scheduled-draft.success':
    'Tímasettu drögin <strong>{{title}}</strong> hafa verið endurtímasett.',
  /** Error toast for scheduling a paused draft */
  'release.toast.schedule-publish.error': 'Tókst ekki að áætla drög: {{error}}',
  /** Success toast for scheduling a paused draft */
  'release.toast.schedule-publish.success': 'Drög áætluð með góðum árangri',
  /** The toast title that will be shown when the user has a scheduled draft perspective which is now published */
  'release.toast.scheduled-draft-published.title': 'Áætluðu drögin voru birt',
  /** Label for when a version of a document has already been added to the release */
  'release.tooltip.already-added': 'Útgáfa af þessu skjali hefur þegar verið bætt við',
  /** Label for when a release is scheduled / scheduling and a user can't add a document version to it */
  'release.tooltip.locked':
    'Þessi útgáfa hefur verið áætluð. Aflýstu henni til að bæta við fleiri skjölum.',
  /** Label for the release type 'as soon as possible' */
  'release.type.asap': 'Eins fljótt og auðið er',
  /** Label for the release type 'at time', meaning it's a release with a scheduled date */
  'release.type.scheduled': 'Á ákveðnum tíma',
  /** Label for the release type 'undecided' */
  'release.type.undecided': 'Óákveðið',
  /** Tooltip for the dropdown to show all versions of document */
  'release.version-list.tooltip': 'Sjá allar útgáfur skjalsins',

  /** Button text for contacting support in the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.contact-support': 'Hafðu samband við þjónustuver',
  /** Header for the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.header': 'Vandamál við stillingar innihaldsútgáfna',
  /** Message shown in the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.message':
    'Innihaldsútgáfur eru virkjaðar fyrir verkefnið þitt, en það virðist vera stillingarvandamál með útgáfumörk þín. Vinsamlegast hafðu samband við þjónustuver til að fá innihaldsútgáfur þínar rétt stilltar.',

  /** Confirm button text for the schedule publish dialog */
  'schedule-publish-dialog.confirm': 'Tímasetja',
  /** Description for the schedule publish dialog */
  'schedule-publish-dialog.description': 'Veldu hvenær þetta skjal ætti að vera birt.',
  /** Header for the schedule publish dialog */
  'schedule-publish-dialog.header': 'Áætlaðu drög til birtingar',

  /** Title for a scheduled draft release */
  'scheduled-drafts.release.title': 'Áætluð birting',

  /** Label for the dataset of the workspace whose schema failed to compile */
  'schema-errors.location.dataset': 'Dataset',
  /** Label for the project ID of the workspace whose schema failed to compile */
  'schema-errors.location.project-id': 'Auðkenni verkefnis',
  /** Label for the source within the workspace whose schema failed to compile
   * @deprecated no longer in use
   */
  'schema-errors.location.source': 'Uppruni',
  /** Title for the section naming the workspace whose schema failed to compile */
  'schema-errors.location.title': 'Staðsetning villu',
  /** Label for the workspace whose schema failed to compile */
  'schema-errors.location.workspace': 'Vinnusvæði',
  /** Title for the schema errors screen */
  'schema-errors.title': 'Skemavillur',

  /** Accessibility label to open search action when the search would go fullscreen (eg on narrower screens) */
  'search.action-open-aria-label': 'Opna leit',
  /** Action label for adding a search filter */
  'search.action.add-filter': 'Bæta við síu',
  /** Action label for clearing search filters */
  'search.action.clear-filters': 'Hreinsa síur',
  /** Label for action to clear recent searches */
  'search.action.clear-recent-searches': 'Hreinsa nýlegar leitir',
  /** Accessibility label for action to clear all currently applied document type filters */
  'search.action.clear-type-filters-aria-label': 'Hreinsa merktar síur',
  /** Label for action to clear all currently applied document type filters */
  'search.action.clear-type-filters-label': 'Hreinsa',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to close the search */
  'search.action.close-search-aria-label': 'Loka leit',
  /** Accessibility label for filtering by document type */
  'search.action.filter-by-document-type-aria-label': 'Sía eftir skjalategund',
  /** Accessibility action label for removing an already applied search filter */
  'search.action.remove-filter-aria-label': 'Fjarlægja síu',
  /**
   * Text displayed when either no document type(s) have been selected, or we need a fallback,
   * eg "Search for all types".
   */
  'search.action.search-all-types': 'Leita í öllum skjölum',
  /**
   * Text displayed when we are able to determine one or more document types that will be used for
   * searching, and can fit within the space assigned by the design.
   */
  'search.action.search-specific-types': 'Leita að {{types, list}}',
  /**
   * Text displayed when we are able to determine one or more document types that will be used for
   * searching, but cannot list them all within the space assigned by the design, so we need an
   * additional "and X more" suffix. Allows using pluralization suffixes, eg `_one`, `_other` etc.
   */
  'search.action.search-specific-types-truncated': undefined, // 'Search for {{types, list}} +{{count}} more'
  /** Dialog title for action to select an asset of unknown type */
  'search.action.select-asset': 'Veldu eign',
  /** Dialog title for action to select a file asset */
  'search.action.select-asset_file': 'Veldu skrá',
  /** Dialog title for action to select an image asset */
  'search.action.select-asset_image': 'Veldu mynd',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to hide filters */
  'search.action.toggle-filters-aria-label_hide': 'Fela síur',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to show filters */
  'search.action.toggle-filters-aria-label_show': 'Sýna síur',
  /** Label for when the search is full screen (on narrow screens) and you want to hide filters */
  'search.action.toggle-filters-label_hide': 'Fela síur',
  /** Label for when the search is full screen (on narrow screens) and you want to show filters */
  'search.action.toggle-filters-label_show': 'Sýna síur',
  /** Tooltip text for the global search button */
  'search.button.tooltip': 'Leita',
  /**
   * A list of provided types (use `list` formatter preferably).
   */
  'search.document-type-list': '{{types, list}}',
  /**
   * In the context of a list of document types - no filtering selection has been done,
   * thus the default is "all types".
   */
  'search.document-type-list-all-types': 'Allar tegundir',
  /**
   * A list of provided types that has been truncated - more types are included but not displayed,
   * thus we need to indicate that there are more. Allows using pluralization suffixes,
   * eg `_one`, `_other` etc.
   */
  'search.document-type-list-truncated': undefined, // '{{types, list}} +{{count}} more'
  /** Accessibility label for list displaying the available document types */
  'search.document-types-aria-label': 'Tegundir skjala',
  /** Label for when no document types matching the filter are found */
  'search.document-types-no-matches-found': 'Engar samsvörun fyrir {{filter}}',
  /** Description for error when a filter cannot be displayed, describes that you should check the schema */
  'search.error.display-filter-description':
    'Þetta gæti bent til ógildra valkosta sem skilgreindir eru í skemanu þínu.',
  /** Title for error when a filter cannot be displayed (mainly a developer-oriented error) */
  'search.error.display-filter-title': 'Villa kom upp við að sýna þennan síu.',
  /** Description for error when no valid asset source is found, describes that you should check the the current studio config */
  'search.error.no-valid-asset-source-check-config-description':
    'Vinsamlegast vertu viss um að það sé virkt í stillingarskrá í stúdíóinu þínu.',
  /** Description for error when no valid asset source is found, describes that only the default asset is supported */
  'search.error.no-valid-asset-source-only-default-description':
    'Aðeins er stutt við sjálfgefna eignauppsprettu í augnablikinu.',
  /** Title for error when no valid asset sources found */
  'search.error.no-valid-asset-source-title': 'Engar gildar eignauppsprettur fundust.',
  /** Helpful description for when search returned an error that we are not able to describe in detail */
  'search.error.unspecified-error-help-description':
    'Vinsamlegast reyndu aftur eða athugaðu tenginguna þína',
  /** Title label for when search returned an error that we are not able to describe in detail */
  'search.error.unspecified-error-title': 'Eitthvað fór úrskeiðis við leitina',
  /**
   * Label for "All fields", a label that appears above the list of available fields when filtering.
   * If one or more document type has been chosen as filter, this label is replaced with a group of
   * fields per selected document type
   */
  'search.filter-all-fields-header': 'Öll svið',
  /** Label for the action of changing from one file to a different file in asset search filter */
  'search.filter-asset-change_file': 'Breyta skrá',
  /** Label for the action of changing from one image to a different image in asset search filter */
  'search.filter-asset-change_image': 'Breyta mynd',
  /** Label for the action of clearing the currently selected asset in an image/file filter */
  'search.filter-asset-clear': 'Hreinsa',
  /** Label for the action of selecting a file in asset search filter */
  'search.filter-asset-select_file': 'Veldu skrá',
  /** Label for the action of selecting an image in asset search filter */
  'search.filter-asset-select_image': 'Veldu mynd',
  /** Label for boolean filter - false */
  'search.filter-boolean-false': 'Ósatt',
  /** Label for boolean filter - true */
  'search.filter-boolean-true': 'Satt',
  /** Accessibility label for list that lets you filter fields by title, when adding a new filter in search */
  'search.filter-by-title-aria-label': 'Sía eftir titli',
  /** Accessibility label for date filter input */
  'search.filter-date-aria-label': 'Dagsetning',
  /** Accessibility label for selecting end date on the date range search filter */
  'search.filter-date-range-end-date-aria-label': 'Lokadagsetning',
  /** Accessibility label for selecting start date on the date range search filter */
  'search.filter-date-range-start-date-aria-label': 'Upphafsdagsetning',
  /**
   * Label for "Days"/"Months"/"Years" when selecting it as unit in "X days ago" search filter.
   * Capitalized, as it would be listed in a dropdown.
   */
  'search.filter-date-unit_days': 'Dagar',
  'search.filter-date-unit_months': 'Mánuðir',
  'search.filter-date-unit_years': 'Ár',
  /** Accessibility label for selecting the unit (day/month/year) when adding "X days ago" search filter */
  'search.filter-date-unit-aria-label': 'Veldu einingu',
  /** Accessibility label for the input value (days/months/years) when adding "X days ago" search filter */
  'search.filter-date-value-aria-label': 'Einingargildi',
  /** Label for "field description" shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-description': 'Lýsing á sviði',
  /** Label for "field name" shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-name': 'Heiti sviðs',
  /** Label for "Used in document types", a list of the document types a field appears in. Shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-used-in-document-types': 'Notað í tegundum skjala',
  /** Label for when no fields/filters are found for the given term */
  'search.filter-no-matches-found': 'Engar samsvörun fyrir {{filter}}',
  /** Placeholder value for maximum numeric value filter */
  'search.filter-number-max-value-placeholder': 'Hámarksgildi',
  /** Placeholder value for minimum numeric value filter */
  'search.filter-number-min-value-placeholder': 'Lágmarksgildi',
  /** Placeholder value for the number filter */
  'search.filter-number-value-placeholder': 'Gildi',
  /** Placeholder for the "Filter" input, when narrowing possible fields/filters */
  'search.filter-placeholder': 'Sía',
  /** Label for the action of clearing the currently selected document in a reference filter */
  'search.filter-reference-clear': 'Hreinsa',
  /**
   * Label for "shared fields", a label that appears above a list of fields that all filtered types
   * have in common, when adding a new filter. For instance, if "book" and "employee" both have a
   * "title" field, this field would be listed under "shared fields".
   * */
  'search.filter-shared-fields-header': 'Sameiginleg svið',
  /** Placeholder value for the string filter */
  'search.filter-string-value-placeholder': 'Gildi',
  /** Label/placeholder prompting user to select one of the predefined, allowed values for a string field */
  'search.filter-string-value-select-predefined-value': 'Veldu…',
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (singular) */
  'search.filters-aria-label_one': 'Sía',
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (plural) */
  'search.filters-aria-label_other': 'Síur',
  /** Label for instructions on how to use the search - displayed when no recent searches are available */
  'search.instructions': 'Notaðu <ControlsIcon/> til að fínstilla leitina þína',
  /** Helpful description for when no search results are found */
  'search.no-results-help-description': 'Prófaðu annað leitarorð eða aðlagaðu síurnar þínar',
  /** Title label for when no search results are found */
  'search.no-results-title': 'Engar niðurstöður fundust',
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
    '<Field/> <Operator>hefur</Operator> <Value>{{count}} hlut</Value>',
  'search.operator.array-count-equal.description_other':
    '<Field/> <Operator>hefur</Operator> <Value>{{count}} hluti</Value>',
  'search.operator.array-count-equal.name': 'magn er',
  'search.operator.array-count-gt.description_one':
    '<Field/> <Operator>hefur ></Operator> <Value>{{count}} hlut</Value>',
  'search.operator.array-count-gt.description_other':
    '<Field/> <Operator>hefur ></Operator> <Value>{{count}} hluti</Value>',
  'search.operator.array-count-gt.name': 'magn meira en',
  'search.operator.array-count-gte.description_one':
    '<Field/> <Operator>hefur ≥</Operator> <Value>{{count}} hlut</Value>',
  'search.operator.array-count-gte.description_other':
    '<Field/> <Operator>hefur ≥</Operator> <Value>{{count}} hluti</Value>',
  'search.operator.array-count-gte.name': 'magn meira en eða jafnt og',
  'search.operator.array-count-lt.description_one':
    '<Field/> <Operator>hefur <</Operator> <Value>{{count}} hlut</Value>',
  'search.operator.array-count-lt.description_other':
    '<Field/> <Operator>hefur <</Operator> <Value>{{count}} hluti</Value>',
  'search.operator.array-count-lt.name': 'magn minna en',
  'search.operator.array-count-lte.description_one':
    '<Field/> <Operator>hefur ≤</Operator> <Value>{{count}} hlut</Value>',
  'search.operator.array-count-lte.description_other':
    '<Field/> <Operator>hefur ≤</Operator> <Value>{{count}} hluti</Value>',
  'search.operator.array-count-lte.name': 'magn minna en eða jafnt og',
  'search.operator.array-count-not-equal.description_one':
    '<Field/> <Operator>hefur ekki</Operator> <Value>{{count}} hlut</Value>',
  'search.operator.array-count-not-equal.description_other':
    '<Field/> <Operator>hefur ekki</Operator> <Value>{{count}} hluti</Value>',
  'search.operator.array-count-not-equal.name': 'magn er ekki',
  /**
   * Array should have a count within the range of given filter values.
   * Gets passed `{{from}}` and `{{to}}` values.
   **/
  'search.operator.array-count-range.description':
    '<Field/> <Operator>hefur á milli</Operator> <Value>{{from}} → {{to}} hluti</Value>',
  'search.operator.array-count-range.name': 'magn er á milli',
  'search.operator.array-list-includes.description':
    '<Field/> <Operator>inniheldur</Operator> <Value>{{value}}</Value>',
  'search.operator.array-list-includes.name': 'inniheldur',
  'search.operator.array-list-not-includes.description':
    '<Field/> <Operator>inniheldur ekki</Operator> <Value>{{value}}</Value>',
  'search.operator.array-list-not-includes.name': 'inniheldur ekki',
  'search.operator.array-reference-includes.description':
    '<Field/> <Operator>inniheldur</Operator> <Value>{{value}}</Value>',
  'search.operator.array-reference-includes.name': 'inniheldur',
  'search.operator.array-reference-not-includes.description':
    '<Field/> <Operator>inniheldur ekki</Operator> <Value>{{value}}</Value>',
  'search.operator.array-reference-not-includes.name': 'inniheldur ekki',
  'search.operator.asset-file-equal.description':
    '<Field/> <Operator>er</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-file-equal.name': 'er',
  'search.operator.asset-file-not-equal.description':
    '<Field/> <Operator>er ekki</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-file-not-equal.name': 'er ekki',
  'search.operator.asset-image-equal.description':
    '<Field/> <Operator>er</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-image-equal.name': 'er',
  'search.operator.asset-image-not-equal.description':
    '<Field/> <Operator>er ekki</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-image-not-equal.name': 'er ekki',
  /**
   * Boolean value should be the given filter value (true/false).
   * Context passed is `true` and `false`, allowing for more specific translations:
   * - `search.operator.boolean-equal.description_true`
   * - `search.operator.boolean-equal.description_false`
   */
  'search.operator.boolean-equal.description':
    '<Field/> <Operator>er</Operator> <Value>{{value}}</Value>',
  'search.operator.boolean-equal.name': 'er',
  'search.operator.date-after.description':
    '<Field/> <Operator>er eftir</Operator> <Value>{{value}}</Value>',
  'search.operator.date-after.name': 'eftir',
  'search.operator.date-before.description':
    '<Field/> <Operator>er fyrir</Operator> <Value>{{value}}</Value>',
  'search.operator.date-before.name': 'fyrir',
  'search.operator.date-equal.description':
    '<Field/> <Operator>er</Operator> <Value>{{value}}</Value>',
  'search.operator.date-equal.name': 'er',
  'search.operator.date-last.description':
    '<Field/> <Operator>er á síðustu</Operator> <Value>{{value}}</Value>',
  'search.operator.date-last.name': 'síðustu',
  'search.operator.date-not-equal.description':
    '<Field/> <Operator>er ekki</Operator> <Value>{{value}}</Value>',
  'search.operator.date-not-equal.name': 'er ekki',
  'search.operator.date-range.description': '<Field/> <Operator>er á milli</Operator> <Value/>',
  'search.operator.date-range.name': 'er á milli',
  'search.operator.date-time-after.description':
    '<Field/> <Operator>er eftir</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-after.name': 'eftir',
  'search.operator.date-time-before.description':
    '<Field/> <Operator>er fyrir</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-before.name': 'fyrir',
  'search.operator.date-time-equal.description':
    '<Field/> <Operator>er</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-equal.name': 'er',
  'search.operator.date-time-last.description':
    '<Field/> <Operator>er á síðustu</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-last.name': 'síðustu',
  'search.operator.date-time-not-equal.description':
    '<Field/> <Operator>er ekki</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-not-equal.name': 'er ekki',
  'search.operator.date-time-range.description':
    '<Field/> <Operator>er á milli</Operator> <Value/>',
  'search.operator.date-time-range.name': 'er á milli',
  'search.operator.defined.description': '<Field/> <Operator>er</Operator> <Value>ekki tóm</Value>',
  'search.operator.defined.name': 'ekki tóm',
  'search.operator.not-defined.description': '<Field/> <Operator>er</Operator> <Value>tóm</Value>',
  'search.operator.not-defined.name': 'tóm',
  'search.operator.number-equal.description':
    '<Field/> <Operator>er</Operator> <Value>{{value}}</Value>',
  'search.operator.number-equal.name': 'er',
  'search.operator.number-gt.description':
    '<Field/> <Operator>></Operator> <Value>{{value}}</Value>',
  'search.operator.number-gt.name': 'stærri en',
  'search.operator.number-gte.description':
    '<Field/> <Operator>≥</Operator> <Value>{{value}}</Value>',
  'search.operator.number-gte.name': 'stærri en eða jafnt og',
  'search.operator.number-lt.description':
    '<Field/> <Operator><</Operator> <Value>{{value}}</Value>',
  'search.operator.number-lt.name': 'minni en',
  'search.operator.number-lte.description':
    '<Field/> <Operator>≤</Operator> <Value>{{value}}</Value>',
  'search.operator.number-lte.name': 'minna en eða jafnt og',
  'search.operator.number-not-equal.description':
    '<Field/> <Operator>er ekki</Operator> <Value>{{value}}</Value>',
  'search.operator.number-not-equal.name': 'er ekki',
  'search.operator.number-range.description':
    '<Field/> <Operator>er á milli</Operator> <Value>{{from}} → {{to}}</Value>',
  'search.operator.number-range.name': 'er á milli',
  'search.operator.portable-text-contains.description':
    '<Field/> <Operator>inniheldur</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-contains.name': 'inniheldur',
  'search.operator.portable-text-equal.description':
    '<Field/> <Operator>er</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-equal.name': 'er',
  'search.operator.portable-text-not-contains.description':
    '<Field/> <Operator>inniheldur ekki</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-not-contains.name': 'inniheldur ekki',
  'search.operator.portable-text-not-equal.description':
    '<Field/> <Operator>er ekki</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-not-equal.name': 'er ekki',
  'search.operator.reference-asset-file.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-asset-file.name': 'skrá',
  'search.operator.reference-asset-image.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-asset-image.name': 'mynd',
  'search.operator.reference-document.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-document.name': 'skjal',
  'search.operator.reference-equal.description':
    '<Field/> <Operator>er</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-equal.name': 'er',
  'search.operator.reference-not-equal.description':
    '<Field/> <Operator>er ekki</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-not-equal.name': 'er ekki',
  'search.operator.slug-contains.description':
    '<Field/> <Operator>inniheldur</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-contains.name': 'inniheldur',
  'search.operator.slug-equal.description':
    '<Field/> <Operator>er</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-equal.name': 'er',
  'search.operator.slug-not-contains.description':
    '<Field/> <Operator>inniheldur ekki</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-not-contains.name': 'inniheldur ekki',
  'search.operator.slug-not-equal.description':
    '<Field/> <Operator>er ekki</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-not-equal.name': 'er ekki',
  'search.operator.string-contains.description':
    '<Field/> <Operator>inniheldur</Operator> <Value>{{value}}</Value>',
  'search.operator.string-contains.name': 'inniheldur',
  'search.operator.string-equal.description':
    '<Field/> <Operator>er</Operator> <Value>{{value}}</Value>',
  'search.operator.string-equal.name': 'er',
  'search.operator.string-list-equal.description':
    '<Field/> <Operator>er</Operator> <Value>{{value}}</Value>',
  'search.operator.string-list-equal.name': 'er',
  'search.operator.string-list-not-equal.description':
    '<Field/> <Operator>er ekki</Operator> <Value>{{value}}</Value>',
  'search.operator.string-list-not-equal.name': 'er ekki',
  'search.operator.string-not-contains.description':
    '<Field/> <Operator>inniheldur ekki</Operator> <Value>{{value}}</Value>',
  'search.operator.string-not-contains.name': 'inniheldur ekki',
  'search.operator.string-not-equal.description':
    '<Field/> <Operator>er ekki</Operator> <Value>{{value}}</Value>',
  'search.operator.string-not-equal.name': 'er ekki',
  /** Label for the "Best match" search ordering type */
  'search.ordering.best-match-label': 'Besti samsvörun',
  /** Label for the "Created: Oldest first" search ordering type */
  'search.ordering.created-ascending-label': 'Búið til: Elst fyrst',
  /** Label for the "Created: Newest first" search ordering type */
  'search.ordering.created-descending-label': 'Búið til: Nýjast fyrst',
  /** Label for the "Updated: Oldest first" search ordering type */
  'search.ordering.updated-ascending-label': 'Uppfært: Elst fyrst',
  /** Label for the "Updated: Newest first" search ordering type */
  'search.ordering.updated-descending-label': 'Uppfært: Nýjast fyrst',
  /** Placeholder text for the global search input field */
  'search.placeholder': 'Leita',
  /** Accessibility label for the recent searches section, shown when no valid search terms has been given */
  'search.recent-searches-aria-label': 'Nýlegar leitir',
  /** Label/heading shown for the recent searches section */
  'search.recent-searches-label': 'Nýlegar leitir',
  /** Accessibility label for the search results section, shown when the user has typed valid terms */
  'search.search-results-aria-label': 'Leitarniðurstöður',

  /** Accessibility label for the navbar status button */
  'status-button.aria-label': 'Stillingarstaða',

  'time-zone.action.search-for-timezone-placeholder': 'Leitaðu að borg eða tímabelti',
  'time-zone.action.select-local-time-zone': 'Veldu staðartímabelti',
  'time-zone.dialog-info.content-releases':
    'Valið tímabelti mun breyta hvernig dagsetningar eru sýndar í efni útgáfum.',
  'time-zone.dialog-info.input':
    'Valið tímabelti mun breyta hvernig dagsetningar eru sýndar aðeins fyrir þetta inntak í þessu skjali.',
  'time-zone.dialog-info.scheduled-publishing':
    'Valið tímabelti mun breyta hvernig dagsetningar eru sýndar í áætlunum.',
  'time-zone.local-time': 'staðartími',
  'time-zone.time-zone': 'Tímabelti',
  /**
   * Tooltip content for the time zone dialog
   * @deprecated no longer in use
   */
  'time-zone.time-zone-tooltip-content-releases':
    'Sýnir útgáfur í {{alternativeName}} GMT{{offset}}',
  'time-zone.time-zone-tooltip-input':
    'Sýnir <em>{{title}}</em> í {{alternativeName}} GMT{{offset}}',
  /**
   * Tooltip content for the time zone dialog
   * @deprecated no longer in use
   */
  'time-zone.time-zone-tooltip-scheduled-publishing':
    'Sýnir áætlanir í {{alternativeName}} GMT{{offset}}',

  /** Title for the changes tooltip in the history inspector*/
  'timeline.changes.title': 'Breytingar eftir',
  /** Description for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-description':
    'Sögufærslur skjalsins hafa ekki orðið fyrir áhrifum.',
  /** Title for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-title': 'Villa kom upp við að sækja breytingar á skjali.',
  /** Description for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-version-description':
    'Virkjaðu atburða API í gegnum Studio stillingarnar til að sjá sögu skjals.',
  /** Title for error when the timeline for the given version document can't be loaded */
  'timeline.error.load-document-changes-version-title':
    'Sagan um útgáfur skjala er aðeins aðgengileg í gegnum Events API.',
  /** Error description for when the document doesn't have history */
  'timeline.error.no-document-history-description':
    'Þegar efni skjalsins er breytt munu útgáfur skjalsins birtast í þessum valmynd.',
  /** Error title for when the document doesn't have history */
  'timeline.error.no-document-history-title': 'Engin skjalasaga',
  /** Error prompt when revision cannot be loaded */
  'timeline.error.unable-to-load-revision': 'Ekki hægt að hlaða endurskoðun',
  /** Label for when the timeline item is the latest in the history */
  'timeline.latest': 'Nýjasta',
  /** Label for latest revision for timeline menu dropdown */
  'timeline.latest-revision': 'Nýjasta endurskoðun',
  /**
   * Label for latest revision for timeline menu dropdown
   * @deprecated as of `v3.47.0` `timeline.latest-revision` should be used instead. Note: _usage_ of this key is deprecated, but Studios on `< v3.47.0` still require this key to be _defined_
   * */
  'timeline.latest-version': 'Nýjasta útgáfa',
  /** The aria-label for the list of revisions in the timeline */
  'timeline.list.aria-label': 'Endurskoðanir skjals',
  /** Label for loading history */
  'timeline.loading-history': 'Hleð sögu…',
  'timeline.no-previous-events': 'Engir fyrri atburðir',
  /** Label shown in review changes timeline when a document has been created */
  'timeline.operation.created': 'Búið til',
  /** Label shown in review changes timeline when a document has been created, with a timestamp */
  'timeline.operation.created_timestamp': 'Búið til: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document was initially created */
  'timeline.operation.created-initial': 'Búið til',
  /** Label shown in review changes timeline when a document was initially created, with a timestamp */
  'timeline.operation.created-initial_timestamp': 'Búið til: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document has been deleted */
  'timeline.operation.deleted': 'Eytt',
  /** Label shown in review changes timeline when a document has been deleted, with a timestamp */
  'timeline.operation.deleted_timestamp': 'Eytt: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft document has been created*/
  'timeline.operation.draft-created': 'Drög búin til',
  /** Label shown in review changes timeline when a draft document has been created, with a timestamp */
  'timeline.operation.draft-created_timestamp': 'Drög búin til: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft has been discarded */
  'timeline.operation.draft-discarded': 'Drögum hent',
  /** Label shown in review changes timeline when a draft has been discarded, with a timestamp */
  'timeline.operation.draft-discarded_timestamp': 'Drögum hent: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft has been edited */
  'timeline.operation.edited-draft': 'Breytt',
  /** Label shown in review changes timeline when a draft has been edited, with a timestamp */
  'timeline.operation.edited-draft_timestamp': 'Breytt: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document has been edited live */
  'timeline.operation.edited-live': 'Breytt í beinni',
  /** Label shown in review changes timeline when a document has been edited live, with a timestamp */
  'timeline.operation.edited-live_timestamp': 'Breytt í beinni: {{timestamp, datetime}}',
  /** Label shown in review changes timeline event when transactions have been deleted by retention policy */
  'timeline.operation.history-cleared': 'Eytt vegna varðveislustefnu',
  /** Label shown in review changes timeline when a document was published */
  'timeline.operation.published': 'Birt',
  /** Label shown in review changes timeline when a document was published, with a timestamp */
  'timeline.operation.published_timestamp': 'Birt: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document was unpublished */
  'timeline.operation.unpublished': 'Óbirt',
  /** Label shown in review changes timeline when a document was unpublished, with a timestamp */
  'timeline.operation.unpublished_timestamp': 'Óbirt: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document version has been created */
  'timeline.operation.version-created': 'Útgáfa búin til',
  /** Label shown in review changes timeline when a document version has been created, with a timestamp */
  'timeline.operation.version-created_timestamp': 'Útgáfa búin til: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document version has been discarded */
  'timeline.operation.version-discarded': 'Útgáfu hafnað',
  /** Label shown in review changes timeline when a document version has been discarded, with a timestamp */
  'timeline.operation.version-discarded_timestamp': 'Útgáfu hafnað: {{timestamp, datetime}}',
  /**
   * Label for determining since which version the changes for timeline menu dropdown are showing.
   * Receives the time label as a parameter (`timestamp`).
   */
  'timeline.since': 'Síðan: {{timestamp, datetime}}',
  /** Label for missing change version for timeline menu dropdown are showing */
  'timeline.since-version-missing': 'Síðan: óþekkt útgáfa',

  /** Aria label for the action buttons in the PTE toolbar */
  'toolbar.portable-text.action-button-aria-label': '{{action}}',

  /** Accessibility label for the breadcrumb menu */
  'tree-editing-dialog.breadcrumbs.menu': 'Valmynd brauðmola',
  /** Title placeholder for search input in array of objects */
  'tree-editing-dialog.search-placeholder': 'Leita',
  /** Menu aria label for the search menu */
  'tree-editing-dialog.search.menu-label': 'Leitarmatseðill',
  /** Title label for when no search results are found on the tree of objects */
  'tree-editing-dialog.search.no-results-title': 'Engar niðurstöður fundust',
  /** Label to close the sidebar */
  'tree-editing-dialog.sidebar.action.close': 'Loka hliðarstiku',
  /** Collapse label the menu item in the sidebar  */
  'tree-editing-dialog.sidebar.action.collapse': 'Fella saman',
  /** Label to close the dialog */
  'tree-editing-dialog.sidebar.action.done': 'Lokið',
  /** Exapnd label the menu item in the sidebar  */
  'tree-editing-dialog.sidebar.action.expand': 'Útvíkka',
  /** Label to open the sidebar */
  'tree-editing-dialog.sidebar.action.open': 'Opna hliðarstiku',

  /** Label for action to claim a project created through unauthenticated provisioning */
  'user-menu.action.claim-project': 'Gera tilkall til þessa verkefnis',
  /** Label for button showing the free trial days left */
  'user-menu.action.free-trial_one': '{{count}} dagur eftir af prufutíma',
  'user-menu.action.free-trial_other': '{{count}} dagar eftir af prufutíma',
  /** Label for the button showed after trial ended */
  'user-menu.action.free-trial-finished': 'Uppfærðu frá ókeypis',
  /** Label for action to invite members to the current sanity project */
  'user-menu.action.invite-members': 'Bjóða meðlimum',
  /** Accessibility label for action to invite members to the current sanity project */
  'user-menu.action.invite-members-aria-label': 'Bjóða meðlimum',
  /** Label for action to manage the current sanity project */
  'user-menu.action.manage-project': 'Stjórna verkefni',
  /** Accessibility label for the action to manage the current project */
  'user-menu.action.manage-project-aria-label': 'Stjórna verkefni',
  /** Tooltip helper text when portable text annotation is disabled for empty block*/
  'user-menu.action.portable-text.annotation-disabled_empty-block':
    'Get ekki beitt {{name}} á tóma blokk',
  /** Tooltip helper text when portable text annotation is disabled for multiple blocks */
  'user-menu.action.portable-text.annotation-disabled_multiple-blocks':
    'Get ekki beitt {{name}} á marga blokka',
  /** Label for action to sign out of the current sanity project */
  'user-menu.action.sign-out': 'Skrá út',
  /** Title for appearance section for the current studio (dark / light / system scheme) */
  'user-menu.appearance-title': 'Útlit',
  /** Label for close menu button for user menu */
  'user-menu.close-menu': 'Loka valmynd',
  /** Description for using the "dark theme" in the appearance user menu */
  'user-menu.color-scheme.dark-description': 'Nota dökkt útlit',
  /** Title for using the "dark theme" in the appearance user menu */
  'user-menu.color-scheme.dark-title': 'Dökkur',
  /** Description for using the "light theme" in the appearance user menu */
  'user-menu.color-scheme.light-description': 'Nota ljóst útlit',
  /** Title for using the "light theme" in the appearance user menu */
  'user-menu.color-scheme.light-title': 'Ljós',
  /** Description for using "system apparence" in the appearance user menu */
  'user-menu.color-scheme.system-description': 'Nota kerfisútlit',
  /** Title for using system apparence in the appearance user menu */
  'user-menu.color-scheme.system-title': 'Kerfi',
  /** Title for locale section for the current studio */
  'user-menu.locale-title': 'Tungumál',
  /** Label for tooltip to show which provider the currently logged in user is using */
  'user-menu.login-provider': 'Skráður inn með {{providerTitle}}',
  /** Label for open menu button for user menu */
  'user-menu.open-menu': 'Opna valmynd',

  /** Placeholder of every search field that filters variant definitions: the Variants overview and the variant creation form's picker */
  'variants.definitions.search.placeholder': 'Leita að skilgreiningum afbrigða…',
  /** In a list of variant definitions, the heading above the ones the document has a version in, with how many */
  'variants.definitions.section.of-document': undefined, // 'Variants of this document ({{count}})'
  /** In a list of variant definitions, the heading above the ones the document has no version in yet */
  'variants.definitions.section.other': 'Önnur afbrigði',

  /** Label for other users' agent bundle versions */
  'version.agent-bundle.agent-changes': 'Breytingar umboðsmanns',
  /** Label for the current user's agent bundle versions */
  'version.agent-bundle.proposed-changes': 'Lagðar til breytingar',

  /**
   * Label for action to add a workspace (currently a developer-oriented action, as this will
   * lead to the documentation on workspace configuration)
   */
  'workspaces.action.add-workspace': 'Bæta við vinnusvæði',
  /**
   * Label for action to choose a different workspace, in the case where you are not logged in,
   * have selected a workspace, and are faced with the authentication options for the selected
   * workspace. In other words, label for the action shown when you have reconsidered which
   * workspace to authenticate in.
   */
  'workspaces.action.choose-another-workspace': 'Veldu annað vinnusvæði',
  /** Label for title to switch workspace before workspaces are listed */
  'workspaces.action.switch-workspace': 'Skiptu um vinnusvæði',
  /** Label for heading that indicates that you can choose your workspace */
  'workspaces.choose-your-workspace-label': 'Veldu þitt vinnusvæði',
  /** Label for the workspace menu */
  'workspaces.select-workspace-aria-label': 'Veldu vinnusvæði',
  /** Button label for opening the workspace switcher */
  'workspaces.select-workspace-label': 'Veldu vinnusvæði',
  /** Tooltip for the workspace menu */
  'workspaces.select-workspace-tooltip': 'Veldu vinnusvæði',
  /** Title for Workplaces dropdown menu */
  'workspaces.title': 'Vinnurými',
})
