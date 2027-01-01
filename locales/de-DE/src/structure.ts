import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** Label for the "Copy document ID" menu item */
  'action.copy-document-id.label': 'Dokument-ID kopieren',
  /** Tooltip for the copy actions dropdown button in the document panel header */
  'action.copy-document-url.label': 'Kopieren',
  /** Label for the "Copy document URL" menu item */
  'action.copy-link-to-document.label': 'Dokument-URL kopieren',
  /** Tooltip when action button is disabled because the operation is not ready   */
  'action.delete.disabled.not-ready': 'Vorgang nicht bereit',
  /** Tooltip when action button is disabled because the document does not exist */
  'action.delete.disabled.nothing-to-delete':
    'Dieses Dokument existiert noch nicht oder wurde bereits gelöscht',
  /** Tooltip when action button is disabled because the document exists in scheduled releases */
  'action.delete.disabled.scheduled-release':
    'Dieses Dokument kann nicht gelöscht werden, da es in geplanten Veröffentlichungen vorhanden ist',
  /** Tooltip when action button is disabled because the selected release or variant does not contain this document */
  'action.delete.disabled.target-not-found':
    'Das ausgewählte Release oder die Variante enthält dieses Dokument nicht',
  /** Label for the "Delete" document action button */
  'action.delete.label': 'Löschen',
  /** Label for the "Delete" document action while the document is being deleted */
  'action.delete.running.label': 'Löschen…',
  /** Tooltip when action is disabled because the document is linked to Canvas */
  'action.disabled-by-canvas.tooltip':
    'Einige Dokumentenaktionen sind für mit Canvas verknüpfte Dokumente deaktiviert',
  /** Message prompting the user to confirm discarding changes */
  'action.discard-changes.confirm-dialog.confirm-discard-changes':
    'Sind Sie sicher, dass Sie alle Änderungen seit der letzten Veröffentlichung verwerfen möchten?',
  /** Message prompting the user to confirm discarding changes */
  'action.discard-changes.confirm-dialog.confirm-discard-changes-draft':
    'Sind Sie sicher, dass Sie alle Änderungen verwerfen und dieses Entwurfsdokument löschen möchten?',
  /**Header for the confirm discard dialog */
  'action.discard-changes.confirm-dialog.header.text': 'Änderungen verwerfen?',
  /** Tooltip when action is disabled because the document has no unpublished changes */
  'action.discard-changes.disabled.no-change':
    'Dieses Dokument hat keine unveröffentlichten Änderungen',
  /** Tooltip when action is disabled because the document is not published */
  'action.discard-changes.disabled.not-published': 'Dieses Dokument ist nicht veröffentlicht',
  /** Tooltip when action button is disabled because the operation is not ready   */
  'action.discard-changes.disabled.not-ready': 'Operation nicht bereit',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.discard-changes.disabled.target-not-found':
    'Das ausgewählte Release oder die Variante enthält dieses Dokument nicht',
  /** Label for the "Discard changes" document action */
  'action.discard-changes.label': 'Änderungen verwerfen',
  /** Tooltip when action is disabled because the operation is not ready   */
  'action.duplicate.disabled.not-ready': 'Operation nicht bereit',
  /** Tooltip when action is disabled because the document doesn't exist */
  'action.duplicate.disabled.nothing-to-duplicate':
    'Dieses Dokument existiert noch nicht, daher gibt es nichts zu duplizieren',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.duplicate.disabled.target-not-found':
    'Das ausgewählte Release oder die Variante enthält dieses Dokument nicht',
  /** Label for the "Duplicate" document action */
  'action.duplicate.label': 'Duplizieren',
  /** Label for the "Duplicate" document action while the document is being duplicated */
  'action.duplicate.running.label': 'Duplizieren…',
  /** Tooltip when publish button is disabled because the document is already published, and published time is unavailable.*/
  'action.publish.already-published.no-time-ago.tooltip': 'Bereits veröffentlicht',
  /** Tooltip when publish button is disabled because the document is already published.*/
  'action.publish.already-published.tooltip': 'Vor {{timeSincePublished}} veröffentlicht',
  /** Tooltip when action is disabled because the version is published as part of its release */
  'action.publish.disabled.not-publishable':
    'Diese Version wird als Teil ihres Release veröffentlicht',
  /** Tooltip when action is disabled because the studio is not ready.*/
  'action.publish.disabled.not-ready': 'Vorgang nicht bereit',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.publish.disabled.target-not-found':
    'Das ausgewählte Release oder die Variante enthält dieses Dokument nicht',
  /** Label for action when there are pending changes.*/
  'action.publish.draft.label': 'Veröffentlichen',
  /** Label for the "Publish" document action */
  'action.publish.label': 'Veröffentlichen',
  /** Label for the "Publish" document action when the document has live edit enabled.*/
  'action.publish.live-edit.label': 'Veröffentlichen',
  /** Fallback tooltip for the "Publish" document action when publish is invoked for a document with live edit enabled.*/
  'action.publish.live-edit.publish-disabled':
    'Kann nicht veröffentlichen, da Live Edit für diesen Dokumenttyp aktiviert ist',
  /** Tooltip for the "Publish" document action when the document has live edit enabled.*/
  'action.publish.live-edit.tooltip':
    'Live Edit ist für diesen Inhaltstyp aktiviert und die Veröffentlichung erfolgt automatisch, während Sie Änderungen vornehmen',
  /** Tooltip when publish button is disabled because there are no changes.*/
  'action.publish.no-changes.tooltip': 'Keine unveröffentlichten Änderungen',
  /** Label for the "Publish" document action when there are no changes.*/
  'action.publish.published.label': 'Veröffentlicht',
  /** Label for the "Publish" document action while publish is being executed.*/
  'action.publish.running.label': 'Wird veröffentlicht…',
  /** Label for the "Publish" document action while publish is being executed.*/
  'action.publish.validation-in-progress.label': 'Dokument wird validiert…',
  /** Toast description when trying to publish with validation errors */
  'action.publish.validation-issues-toast.description':
    'Bitte beheben Sie die Validierungsfehler, bevor Sie veröffentlichen',
  /** Toast title when trying to publish with validation errors */
  'action.publish.validation-issues-toast.title': 'Validierungsfehler',
  /** Tooltip when the "Publish" document action is disabled due to validation issues */
  'action.publish.validation-issues.tooltip':
    'Es gibt Validierungsfehler, die behoben werden müssen, bevor dieses Dokument veröffentlicht werden kann',
  /** Tooltip when publish button is waiting for validation and async tasks to complete.*/
  'action.publish.waiting': 'Warten auf den Abschluss von Aufgaben vor der Veröffentlichung',
  /** Message prompting the user to confirm that they want to restore to an earlier revision*/
  'action.restore.confirm.message':
    'Sind Sie sicher, dass Sie dieses Dokument wiederherstellen möchten?',
  /** Fallback tooltip for when user is looking at the initial revision */
  'action.restore.disabled.cannot-restore-initial':
    'Sie können nicht zur ursprünglichen Version wiederherstellen',
  /** Label for the "Restore" document action */
  'action.restore.label': 'Wiederherstellen',
  /** Default tooltip for the action */
  'action.restore.tooltip': 'Zu dieser Version wiederherstellen',
  /** Tooltip when action is disabled because the version is already marked for unpublishing */
  'action.unpublish.disabled.already-unpublished':
    'Dieses Dokument ist bereits zur Veröffentlichungsaufhebung vorgesehen',
  /** Tooltip when action is disabled because the document is not already published */
  'action.unpublish.disabled.not-published': 'Dieses Dokument ist nicht veröffentlicht',
  /** Tooltip when action is disabled because the operation is not ready   */
  'action.unpublish.disabled.not-ready': 'Operation nicht bereit',
  /** Tooltip when action is disabled because the selected release or variant does not contain this document */
  'action.unpublish.disabled.target-not-found':
    'Das ausgewählte Release oder die Variante enthält dieses Dokument nicht',
  /** Label for the "Unpublish" document action */
  'action.unpublish.label': 'Unveröffentlichen',
  /** Fallback tooltip for the Unpublish document action when publish is invoked for a document with live edit enabled.*/
  'action.unpublish.live-edit.disabled':
    'Dieses Dokument hat Live-Bearbeitung aktiviert und kann nicht zurückgezogen werden',

  /** Description for the archived release banner, rendered when viewing the history of a version document from the publihed view */
  'banners.archived-release.description':
    'Sie sehen ein schreibgeschütztes Dokument, das als Teil von <VersionBadge>{{title}}</VersionBadge> archiviert wurde. Es kann nicht bearbeitet werden',
  /** Description for the archived scheduled draft banner, rendered when viewing the history of a cardinality one release document */
  'banners.archived-scheduled-draft.description': 'Dieser geplante Entwurf ist archiviert',
  /** The explanation displayed when a user attempts to create a new draft document, but the draft model is not switched on */
  'banners.choose-new-document-destination.cannot-create-draft-document':
    'Es kann kein Entwurfsdokument erstellt werden.',
  /** The explanation displayed when a user attempts to create a new published document, but the schema type doesn't support live-editing */
  'banners.choose-new-document-destination.cannot-create-published-document':
    'Es kann kein veröffentlichtes Dokument erstellt werden.',
  /** The prompt displayed when a user must select a different perspective in order to create a document */
  'banners.choose-new-document-destination.choose-destination':
    'Wählen Sie ein Ziel für dieses Dokument:',
  /** The explanation displayed when a user attempts to create a new document in a release, but the selected release is inactive */
  'banners.choose-new-document-destination.release-inactive':
    'Die <VersionBadge>{{title}}</VersionBadge> Version ist nicht aktiv.',
  /** The text for the restore button on the deleted document banner */
  'banners.deleted-document-banner.restore-button.text': 'Letzte Version wiederherstellen',
  /** The text content for the deleted document banner */
  'banners.deleted-document-banner.text': 'Dieses Dokument wurde gelöscht.',
  /** The text content for the deprecated document type banner */
  'banners.deprecated-document-type-banner.text': 'Dieser Dokumenttyp ist veraltet.',
  /** The text for publish action for discarding the version */
  'banners.live-edit-draft-banner.discard.tooltip': 'Entwurf verwerfen',
  /** The text for publish action for the draft banner */
  'banners.live-edit-draft-banner.publish.tooltip':
    'Veröffentlichen, um die Bearbeitung fortzusetzen',
  /** The text content for the live edit document when it's a draft */
  'banners.live-edit-draft-banner.text':
    'Der Typ <strong>{{schemaType}}</strong> hat <code>liveEdit</code> aktiviert, aber es existiert eine Entwurfsversion dieses Dokuments. Veröffentlichen oder verwerfen Sie den Entwurf, um mit dem Live-Editing fortzufahren.',
  /** The label for the "compare draft" action */
  'banners.obsolete-draft.actions.compare-draft.text': 'Entwurf vergleichen',
  /** Tooltip when compare draft is disabled because the published document does not exist */
  'banners.obsolete-draft.actions.compare-draft.tooltip':
    'Das veröffentlichte Dokument existiert nicht, daher kann dieser Entwurf nicht verglichen werden.',
  /** The label for the "discard draft" action */
  'banners.obsolete-draft.actions.discard-draft.text': 'Entwurf verwerfen',
  /** The label for the "publish draft" action */
  'banners.obsolete-draft.actions.publish-draft.text': 'Entwurf veröffentlichen',
  /** The warning displayed when editing a document that has an obsolete draft because the draft model is not switched on */
  'banners.obsolete-draft.draft-model-inactive.text':
    'Der Arbeitsbereich hat Entwürfe nicht aktiviert, aber es existiert eine Entwurfsversion dieses Dokuments.',
  /** The text content for the paused scheduled draft banner */
  'banners.paused-scheduled-draft.text':
    'Zeitplan während der Bearbeitung pausiert. Klicken Sie auf „Zeitplan“, um ihn zu reaktivieren, oder wählen Sie ein neues Datum.',
  /** The text for the permission check banner if the user only has one role, and it does not allow publishing this document */
  'banners.permission-check-banner.missing-permission_create_one':
    'Ihre Rolle <Roles/> hat keine Berechtigung, dieses Dokument zu veröffentlichen.',
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow publishing this document */
  'banners.permission-check-banner.missing-permission_create_other':
    'Ihre Rollen <Roles/> haben keine Berechtigung, dieses Dokument zu veröffentlichen.',
  /** The text for the permission check banner if the user only has one role, and it does not allow editing this document */
  'banners.permission-check-banner.missing-permission_update_one':
    'Ihre Rolle <Roles/> hat keine Berechtigung, dieses Dokument zu bearbeiten.',
  /** The text for the permission check banner if the user only has multiple roles, but they do not allow editing this document */
  'banners.permission-check-banner.missing-permission_update_other':
    'Ihre Rollen <Roles/> haben keine Berechtigung, dieses Dokument zu bearbeiten.',
  /** The pending text for the request permission button that appears for viewer roles */
  'banners.permission-check-banner.request-permission-button.sent': 'Editor-Anfrage gesendet',
  /** The text for the request permission button that appears for viewer roles */
  'banners.permission-check-banner.request-permission-button.text': 'Um Bearbeitung bitten',
  /** Description for the archived release banner, rendered when viewing the history of a version document from the published view */
  'banners.published-release.description':
    'Sie sehen ein schreibgeschütztes Dokument, das als Teil von <VersionBadge>{{title}}</VersionBadge> veröffentlicht wurde. Es kann nicht bearbeitet werden',
  /** Action that switches from the published perspective to drafts */
  'banners.published.see-draft.action': 'Entwurf anzeigen',
  /** Banner shown for non-live-edit documents with a published sibling in the published perspective */
  'banners.published.see-draft.text':
    'Dies ist ein veröffentlichtes Dokument. Wechseln Sie zu den Entwürfen, um es zu bearbeiten.',
  /** The text for the reload button */
  'banners.reference-changed-banner.reason-changed.reload-button.text': 'Referenz neu laden',
  /** The text for the reference change banner if the reason is that the reference has been changed */
  'banners.reference-changed-banner.reason-changed.text':
    'Diese Referenz hat sich geändert, seitdem Sie sie geöffnet haben.',
  /** The text for the close button */
  'banners.reference-changed-banner.reason-removed.close-button.text': 'Referenz schließen',
  /** The text for the reference change banner if the reason is that the reference has been deleted */
  'banners.reference-changed-banner.reason-removed.text':
    'Diese Referenz wurde entfernt, seitdem Sie sie geöffnet haben.',
  /** The text that appears for the action button to add the current document to the global bundle, this happens when user is viewing an anonymous bundle */
  'banners.release.action.add-to-bundle': 'Zum Bundle hinzufügen',
  /** The text that appears for the action button to add the current document to the global release */
  'banners.release.action.add-to-release': 'Zum Release hinzufügen',
  /** The text that appears for the action button to add the current document to the global release */
  'banners.release.action.open-to-edit': 'Release zum Bearbeiten öffnen',
  /** Toast description in case an error occurs when adding a document to a release  */
  'banners.release.error.description':
    'Beim Hinzufügen des Dokuments zum Release ist ein Fehler aufgetreten: {{message}}',
  /** Toast title in case an error occurs when adding a document to a release  */
  'banners.release.error.title': 'Fehler beim Hinzufügen des Dokuments zum Release',
  /** The kind of an agent bundle, before its chip in the not-in-release banner */
  'banners.release.lead.bundle': 'Bundle',
  /**
   * The word before a release's chip in the release banners ("the release [Winter sale]"). The chip renders it on one line
   * with the name, so the sentences leave it out.
   */
  'banners.release.lead.release': 'Release',
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description': 'Das Dokument existiert nur in der',
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-end_one': 'Release',
  /** The text for the banner that appears when a document only has versions but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-end_other': 'Releases',
  /** The text for the banner that appears when there are multiple versions but no drafts or published, only one extra releases */
  'banners.release.navigate-to-edit-description-multiple_one':
    'Dieses Dokument ist Teil des <VersionBadge/> Release und {{count}} weiterer Releases.',
  /** The text for the banner that appears when there are multiple versions but no drafts or published, more than one extra releases */
  'banners.release.navigate-to-edit-description-multiple_other':
    'Dieses Dokument ist Teil des <VersionBadge/> Release und {{count}} weiteren Releases',
  /** The text for the banner that appears when a document is not part of any release
   * @deprecated – no longer in use
   * */
  'banners.release.navigate-to-edit-description-none':
    'Dieses Dokument ist Teil keiner Veröffentlichung',
  /** The text for the banner that appears when a document only has one version but is in a draft or published pinned release */
  'banners.release.navigate-to-edit-description-single':
    'Dieses Dokument ist Teil des <VersionBadge/> Release',
  /** The text for the banner that appears when a document is not in the current global release */
  'banners.release.not-in-release': 'Nicht in dem <VersionBadge>{{title}}</VersionBadge> Release.',
  /** The not-in-release banner with Variants on, for a scheduled release: it can't take new documents, so there is no "yet" */
  'banners.release.not-in-release-scheduled':
    'Dieses Dokument ist nicht im <VersionBadge>{{title}}</VersionBadge> enthalten.',
  /** The not-in-release banner with Variants on: the chip carries the kind ("release") before the name */
  'banners.release.not-in-release-yet':
    'Dieses Dokument ist noch nicht im <VersionBadge>{{title}}</VersionBadge> enthalten.',
  /** Description of toast that will appear in case of latency between the user adding a document to a release and the UI reflecting it */
  'banners.release.waiting.description':
    'Bitte warten Sie, während das Dokument zum Release hinzugefügt wird. Es sollte nicht länger als ein paar Sekunden dauern.',
  /** Title of toast that will appear in case of latency between the user adding a document to a release and the UI reflecting it */
  'banners.release.waiting.title': 'Dokument wird zum Release hinzugefügt…',
  /** The text for the revision not found banner */
  'banners.revision-not-found.description':
    'Wir konnten die ausgewählte Dokumentrevision nicht finden, bitte wählen Sie einen anderen Eintrag aus der Verlauf-Liste.',
  /** The text content for the scheduled draft override banner */
  'banners.scheduled-draft-override-banner.text':
    'Ein geplanter Entwurf für dieses Dokument existiert. Wenn Sie jetzt Änderungen veröffentlichen, werden sie überschrieben, wenn der Zeitplan ausgeführt wird.',
  /** The text content for the unpublished document banner when is part of a release */
  'banners.unpublished-release-banner.text':
    'Dieses Dokument wird als Teil des <VersionBadge>{{title}}</VersionBadge> Releases nicht veröffentlicht',
  /** The text content for the unpublished document banner letting the user know that the current published version is being shown */
  'banners.unpublished-release-banner.text-with-published':
    'Es wird die aktuelle <strong>veröffentlichte</strong> Version angezeigt:',
  /** The text that appears for the action button to add the current document to the selected variant */
  'banners.variant.action.add-to-variant': 'Variante erstellen',
  /** The action on the variant-not-found banner: clears the selected variant, back to the Default content */
  'banners.variant.action.back-to-default': 'Zurück zu Standard',
  /**
   * The variant banner's action while the document inventory is open: a link at the end of the
   * banner's sentence that opens the inventory's Create variant form, filled in for the variant
   */
  'banners.variant.action.create-in-document-inventory': 'Erstellen Sie sie im Dokumentinventar.',
  /** The action on the banner of a scheduled (locked) release: opens the release in the Releases tool */
  'banners.variant.action.open-release': 'Release öffnen',
  /** The action on the Published banner when the selected variant has a draft: switches to Drafts, keeping the variant */
  'banners.variant.action.switch-to-drafts': 'Zu Entwürfen wechseln',
  /**
   * The text for the banner that appears when the selected variant matches no variant definition
   * @deprecated no longer in use
   */
  'banners.variant.definition-not-found':
    'Die ausgewählte Variante <VariantName>{{name}}</VariantName> konnte nicht gefunden werden.',
  /** The text for the banner that appears when the selected variant matches no variant definition (it was deleted, or the URL names one that never existed) */
  'banners.variant.definition-not-found-unknown': 'Die ausgewählte Variante existiert nicht mehr.',
  /** Toast description in case an error occurs when adding a document to a variant */
  'banners.variant.error.description':
    'Beim Hinzufügen des Dokuments zur Variante ist ein Fehler aufgetreten: {{message}}',
  /** Toast title in case an error occurs when adding a document to a variant */
  'banners.variant.error.title': 'Fehler beim Hinzufügen des Dokuments zur Variante',
  /**
   * Added after the variant banner's sentence while the Create variant form in the document
   * inventory is open for the variant: the banner drops its own Create action and points to the
   * form instead
   */
  'banners.variant.finish-in-document-inventory':
    'Schließen Sie die Erstellung im Dokumentinventar ab.',
  /** The word before a variant's chip in the variant banners ("the variant [Alpha]"), kept on one line with the chip */
  'banners.variant.lead.variant': 'Variante',
  /**
   * The text for the banner that appears when a document is not in the selected variant
   * @deprecated no longer in use. Kept with its original tags: published translations still carry
   * them, so reusing the key with other tags would break those locales.
   */
  'banners.variant.not-in-variant':
    'Es existiert kein <PerspectiveTitle>{{perspectiveTitle}}</PerspectiveTitle>-Variantendokument für <VariantBadge>{{variantTitle}}</VariantBadge>.',
  /**
   * The text for the banner that appears in Drafts when the document has no draft for the selected variant.
   * `VariantBadge` renders the word "variant" and the variant's chip.
   */
  'banners.variant.not-in-variant-drafts':
    'Dieses Dokument hat noch keinen Entwurf für die <VariantBadge>{{variantTitle}}</VariantBadge>. Erstellen Sie einen, um mit der Bearbeitung zu beginnen.',
  /** The variant banner in a scheduled release, which is locked. `ReleaseBadge` renders the word "release" and the release's chip */
  'banners.variant.not-in-variant-locked-release':
    'Das geplante <ReleaseBadge>{{releaseTitle}}</ReleaseBadge> ist gesperrt. Heben Sie die Planung auf, um eine Version für die <VariantBadge>{{variantTitle}}</VariantBadge> hinzuzufügen.',
  /** The variant banner in Published, for a document without Drafts (live edit, or drafts off): the variant is created in place */
  'banners.variant.not-in-variant-published':
    'Dieses Dokument hat noch keine veröffentlichte Version für die <VariantBadge>{{variantTitle}}</VariantBadge>. Erstellen Sie eine, um mit der Bearbeitung zu beginnen.',
  /** The variant banner in Published when the variant has no draft either: the action creates the draft and switches to Drafts */
  'banners.variant.not-in-variant-published-create-in-drafts':
    'Dieses Dokument hat noch keine veröffentlichte Version für die <VariantBadge>{{variantTitle}}</VariantBadge>. Erstellen Sie eine in <DraftsBadge>{{draftsTitle}}</DraftsBadge>, um mit der Bearbeitung zu beginnen.',
  /** The variant banner in Published when the variant has a draft: the action switches to Drafts */
  'banners.variant.not-in-variant-published-switch-to-drafts':
    'Dieses Dokument hat noch keine veröffentlichte Version für die <VariantBadge>{{variantTitle}}</VariantBadge>. Der Entwurf befindet sich in <DraftsBadge>{{draftsTitle}}</DraftsBadge>.',
  /** The variant banner in an open release (at a time, not yet scheduled) when the document has no version for the variant in it */
  'banners.variant.not-in-variant-release':
    'Dieses Dokument hat noch keine Version für die <VariantBadge>{{variantTitle}}</VariantBadge> im <ReleaseBadge>{{releaseTitle}}</ReleaseBadge>. Erstellen Sie eine, um mit der Bearbeitung zu beginnen.',
  /** The variant banner in an ASAP release */
  'banners.variant.not-in-variant-release-asap':
    'Dieses Dokument hat noch keine Version für die <VariantBadge>{{variantTitle}}</VariantBadge> im ASAP-<ReleaseBadge>{{releaseTitle}}</ReleaseBadge>. Erstellen Sie eine, um mit der Bearbeitung zu beginnen.',
  /** The variant banner in an undecided release */
  'banners.variant.not-in-variant-release-undecided':
    'Dieses Dokument hat noch keine Version für die <VariantBadge>{{variantTitle}}</VariantBadge> im unentschiedenen <ReleaseBadge>{{releaseTitle}}</ReleaseBadge>. Erstellen Sie eine, um mit der Bearbeitung zu beginnen.',
  /**
   * The variant banner's sentence in Drafts without its instruction, followed by the link into the
   * document inventory while the inventory is open
   */
  'banners.variant.statement.no-draft':
    'Dieses Dokument hat noch keinen Entwurf für die <VariantBadge>{{variantTitle}}</VariantBadge>.',
  /** The variant banner's sentence in Published without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-published-version':
    'Dieses Dokument hat noch keine veröffentlichte Version für die <VariantBadge>{{variantTitle}}</VariantBadge>.',
  /** The variant banner's sentence in an open release without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-release-version':
    'Dieses Dokument hat noch keine Version für die <VariantBadge>{{variantTitle}}</VariantBadge> im <ReleaseBadge>{{releaseTitle}}</ReleaseBadge>.',
  /** The variant banner's sentence in an ASAP release without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-release-version-asap':
    'Dieses Dokument hat noch keine Version für die <VariantBadge>{{variantTitle}}</VariantBadge> im ASAP-<ReleaseBadge>{{releaseTitle}}</ReleaseBadge>.',
  /** The variant banner's sentence in an undecided release without its instruction, followed by the link into the document inventory */
  'banners.variant.statement.no-release-version-undecided':
    'Dieses Dokument hat noch keine Version für <VariantBadge>{{variantTitle}}</VariantBadge> im unentschiedenen <ReleaseBadge>{{releaseTitle}}</ReleaseBadge>.',
  /** Description of toast that will appear while the document is added to the variant */
  'banners.variant.waiting.description':
    'Bitte warten Sie einen Moment, während das Dokument zur Variante hinzugefügt wird. Dies sollte nicht länger als ein paar Sekunden dauern.',
  /** Title of toast that will appear while the document is added to the variant */
  'banners.variant.waiting.title': 'Dokument wird zur Variante hinzugefügt…',

  /** Browser/tab title when creating a new document of a given type */
  'browser-document-title.new-document': 'Neu: {{schemaType}}',
  /** Browser/tab title when editing a document where the title cannot be resolved from preview configuration */
  'browser-document-title.untitled-document': 'Ohne Titel',

  /** The action menu button aria-label */
  'buttons.action-menu-button.aria-label': 'Dokumentaktionen öffnen',
  /** The action menu button tooltip */
  'buttons.action-menu-button.tooltip': 'Dokumentaktionen',
  /** The aria-label for the collapse pane button on the document panel header */
  'buttons.focus-pane-button.aria-label.collapse': 'Fokusmodus beenden (Navigation anzeigen)',
  /** The aria-label for the focus pane button on the document panel header */
  'buttons.focus-pane-button.aria-label.focus': 'Fokusmodus aktivieren (Navigation ausblenden)',
  /** The tooltip for the collapse pane button on the document panel header */
  'buttons.focus-pane-button.tooltip.collapse': 'Fokusmodus beenden',
  /** The tooltip for the focus pane button on the document panel header */
  'buttons.focus-pane-button.tooltip.focus': 'Fokusmodus aktivieren',
  /** The aria-label for the split pane button on the document panel header */
  'buttons.split-pane-button.aria-label': 'Teile das Fenster rechts',
  /** The tool tip for the split pane button on the document panel header */
  'buttons.split-pane-button.tooltip': 'Teile das Fenster rechts',
  /** The title for the close button on the split pane on the document panel header */
  'buttons.split-pane-close-button.title': 'Geteiltes Fenster schließen',
  /** The title for the close group button on the split pane on the document panel header */
  'buttons.split-pane-close-group-button.title': 'Fenstergruppe schließen',

  /** The text for the canvas linked banner action button */
  'canvas.banner.edit-in-canvas-action': 'In Canvas bearbeiten',
  /** The text for the canvas linked banner when the document in editable mode*/
  'canvas.banner.editable.linked-text': 'Dieses Dokument kann in Canvas bearbeitet werden.',
  /** The description for the canvas linked banner popover in editable mode*/
  'canvas.banner.editable.popover-description':
    'Canvas ermöglicht es Ihnen, frei zu schreiben und dann Inhalte im Studio zu aktualisieren, ohne manuelles Kopieren von Feld zu Feld.',
  /** The heading for the canvas linked banner popover in editable mode*/
  'canvas.banner.editable.popover-heading': 'Freies Schreiben',
  /** The text for the canvas linked banner when the document is a draft */
  'canvas.banner.linked-text.draft': 'Dieses Entwurfsdokument ist mit Canvas verknüpft',
  /** The text for the canvas linked banner when the document is a live document */
  'canvas.banner.linked-text.published': 'Dieses Live-Dokument ist mit Canvas verknüpft',
  /** The text for the canvas linked banner when the document is a version document */
  'canvas.banner.linked-text.version': 'Dieses Versionendokument ist mit Canvas verknüpft',
  /** The text for the canvas linked banner popover button */
  'canvas.banner.popover-button-text': 'Mehr erfahren',
  /** The description for the canvas linked banner popover */
  'canvas.banner.popover-description':
    'Canvas ermöglicht es Ihnen, in einem frei gestaltbaren Editor zu schreiben, der automatisch zurück ins Studio als strukturierter Inhalt abgebildet wird - während Sie tippen.',
  /** The heading for the canvas linked banner popover */
  'canvas.banner.popover-heading': 'Ideen zuerst verfassen',

  /** The description for the changes banner */
  'changes.banner.description':
    'Zeigt den Verlauf für die <strong>{{perspective}}</strong> Version dieses Dokuments.',
  /** The tooltip for the changes banner */
  'changes.banner.tooltip':
    'Diese Ansicht zeigt die Änderungen, die in einer bestimmten Version dieses Dokuments aufgetreten sind. Wählen Sie eine andere Version, um deren Änderungen zu sehen',
  /** The label used in the changes inspector for the from selector */
  'changes.from.label': 'Von',
  'changes.tab.history': 'Verlauf',
  'changes.tab.review-changes': 'Änderungen überprüfen',
  /** The label used in the changes inspector for the to selector */
  'changes.to.label': 'Bis',

  /** The error message shown when the specified document comparison mode is not supported */
  'compare-version.error.invalidModeParam':
    '"{{input}}" ist kein unterstützter Dokumentvergleichsmodus.',
  /** The error message shown when the next document for comparison could not be extracted from the URL */
  'compare-version.error.invalidNextDocumentParam':
    'Der Parameter für das nächste Dokument ist ungültig.',
  /** The error message shown when the document comparison URL could not be parsed */
  'compare-version.error.invalidParams.title': 'Dokumente können nicht verglichen werden',
  /** The error message shown when the previous document for comparison could not be extracted from the URL */
  'compare-version.error.invalidPreviousDocumentParam':
    'Der Parameter für das vorherige Dokument ist ungültig.',
  /** The error message shown when releases failed to load */
  'compare-version.error.loadReleases.title': 'Fehler beim Laden der Veröffentlichungen',
  /** The error message shown when document versions or variants failed to load */
  'compare-version.error.loadVersions.title': 'Versionen konnten nicht geladen werden',

  /** The title used when comparing versions of a document, with Content Variants on */
  'compare-versions.comparison-view.title': 'Vergleichsansicht',
  /** The next side of Compare versions before a version is picked to compare with */
  'compare-versions.empty.description': 'Wähle oben eine Version zum Vergleichen aus',
  /** The text for the tooltip when the "Compare versions" action for a document is disabled */
  'compare-versions.menu-item.disabled-reason':
    'Es gibt keine anderen Versionen dieses Dokuments zum Vergleichen.',
  /** The text for the "Compare versions" action for a document */
  'compare-versions.menu-item.title': 'Versionen vergleichen',
  /** A side of Compare versions whose version no longer exists */
  'compare-versions.missing-version':
    'Diese Version existiert nicht mehr. Wähle oben eine andere aus.',
  /** A side's picker in Compare versions when the URL names a version that does not exist */
  'compare-versions.picker.missing': 'Fehlende Version',
  /** The next side's picker in Compare versions before a version is picked */
  'compare-versions.picker.placeholder': 'Version auswählen',
  /** The label before the right side's picker in Compare versions: the version whose changes are marked */
  'compare-versions.side.compared': 'Vergleich mit',
  /** The label before the left side's picker in Compare versions: the version the other side is compared against */
  'compare-versions.side.reference': 'Referenz',
  /** The string used to label draft documents */
  'compare-versions.status.draft': 'Entwurf',
  /** The string used to label published documents */
  'compare-versions.status.published': 'Veröffentlicht',
  /** The title used when comparing versions of a document */
  'compare-versions.title': 'Versionen vergleichen',

  /** The text in the "Cancel" button in the confirm delete dialog that cancels the action and closes the dialog */
  'confirm-delete-dialog.cancel-button.text': 'Abbrechen',
  /** Used in `confirm-delete-dialog.cdr-summary.title` */
  'confirm-delete-dialog.cdr-summary.document-count_one': '1 Dokument',
  /** Used in `confirm-delete-dialog.cdr-summary.title` */
  'confirm-delete-dialog.cdr-summary.document-count_other': '{{count}} Dokumente',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_one': 'Dataset: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_other': 'Datasets: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_unavailable_one': 'Nicht verfügbares Dataset',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'confirm-delete-dialog.cdr-summary.subtitle_unavailable_other': 'Nicht verfügbare Datasets',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (singular) */
  'confirm-delete-dialog.cdr-summary.title_one': '{{documentCount}} in einem anderen Dataset',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  'confirm-delete-dialog.cdr-summary.title_other': '{{documentCount}} in {{count}} Datasets',
  /** Appears when hovering over the copy button to copy */
  'confirm-delete-dialog.cdr-table.copy-id-button.tooltip': 'ID in die Zwischenablage kopieren',
  /** The header for the dataset column in the list of cross-dataset references found */
  'confirm-delete-dialog.cdr-table.dataset.label': 'Dataset',
  /** The header for the document ID column in the list of cross-dataset references found */
  'confirm-delete-dialog.cdr-table.document-id.label': 'Dokument-ID',
  /** The toast title when the copy button has been clicked but copying failed */
  'confirm-delete-dialog.cdr-table.id-copied-toast.title-failed':
    'Dokument-ID kopieren fehlgeschlagen',
  /** The header for the project ID column in the list of cross-dataset references found */
  'confirm-delete-dialog.cdr-table.project-id.label': 'Projekt-ID',
  /** The text in the "Delete anyway" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-anyway-button.text_delete': 'Trotzdem löschen',
  /** The text in the "Delete anyway" button when the document only has a single version */
  'confirm-delete-dialog.confirm-anyway-button.text_delete_one': 'Trotzdem löschen',
  /** The text in the "Delete anyway" button when the document has multiple versions */
  'confirm-delete-dialog.confirm-anyway-button.text_delete_other':
    'Trotzdem alle Versionen löschen',
  /** The text in the "Unpublish anyway" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-anyway-button.text_unpublish': 'Trotzdem zurückziehen',
  /** The text in the "Delete now" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-button.text_delete': 'Jetzt löschen',
  /** The text in the "Delete now" button when the document only has a single version */
  'confirm-delete-dialog.confirm-button.text_delete_one': 'Dokument löschen',
  /** The text in the "Delete now" button when the document has multiple versions */
  'confirm-delete-dialog.confirm-button.text_delete_other': 'Alle Versionen löschen',
  /** The text in the "Unpublish now" button in the confirm delete dialog that confirms the action */
  'confirm-delete-dialog.confirm-button.text_unpublish': 'Jetzt zurückziehen',
  /** If no referring documents are found, this text appears above the cancel and confirmation buttons */
  'confirm-delete-dialog.confirmation.text_delete':
    'Sind Sie sicher, dass Sie „<DocumentTitle/>“ löschen möchten?',
  /** The confirmation text when the document only has a single version */
  'confirm-delete-dialog.confirmation.text_delete_one':
    'Möchten Sie dieses Dokument wirklich löschen?',
  /** The confirmation text when the document has multiple versions */
  'confirm-delete-dialog.confirmation.text_delete_other':
    'Möchten Sie wirklich alle Versionen dieses Dokuments löschen?',
  /** If no referring documents are found, this text appears above the cancel and confirmation buttons */
  'confirm-delete-dialog.confirmation.text_unpublish':
    'Sind Sie sicher, dass Sie „<DocumentTitle/>“ zurückziehen möchten?',
  /** The text body of the error dialog. */
  'confirm-delete-dialog.error.message.text':
    'Beim Laden referenzierender Dokumente ist ein Fehler aufgetreten.',
  /** The text in the retry button of the confirm delete dialog if an error occurred. */
  'confirm-delete-dialog.error.retry-button.text': 'Erneut versuchen',
  /** The header of the confirm delete dialog if an error occurred while the confirm delete dialog was open. */
  'confirm-delete-dialog.error.title.text': 'Fehler',
  /** The header of the confirm delete dialog */
  'confirm-delete-dialog.header.text_delete': 'Dokument löschen?',
  /** The header of the confirm delete dialog */
  'confirm-delete-dialog.header.text_unpublish': 'Dokument zurückziehen?',
  /** The text that appears while the referring documents are queried */
  'confirm-delete-dialog.loading.text': 'Suche nach verweisenden Dokumenten…',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'confirm-delete-dialog.other-reference-count.title_one': '1 andere Referenz nicht angezeigt',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'confirm-delete-dialog.other-reference-count.title_other':
    '{{count}} andere Referenzen nicht angezeigt',
  /** Text in the tooltip of this component if hovering over the info icon */
  'confirm-delete-dialog.other-reference-count.tooltip':
    'Wir können die Metadaten für diese Referenzen aufgrund eines fehlenden Zugriffstokens für die zugehörigen Datasets nicht anzeigen.',
  /** Appears when unable to render a document preview in the referring document list */
  'confirm-delete-dialog.preview-item.preview-unavailable.subtitle': 'ID: {{documentId}}',
  /** Appears when unable to render a document preview in the referring document list */
  'confirm-delete-dialog.preview-item.preview-unavailable.title': 'Vorschau nicht verfügbar',
  /** Warns the user of affects to other documents if the action is confirmed (delete) */
  'confirm-delete-dialog.referential-integrity-disclaimer.text_delete':
    'Wenn Sie dieses Dokument löschen, können Dokumente, die darauf verweisen, nicht mehr darauf zugreifen.',
  /** Warns the user of affects to other documents if the action is confirmed (unpublish) */
  'confirm-delete-dialog.referential-integrity-disclaimer.text_unpublish':
    'Wenn Sie dieses Dokument zurückziehen, können Dokumente, die darauf verweisen, nicht mehr darauf zugreifen.',
  /** Tells the user the count of how many other referring documents there are before listing them. (singular) */
  'confirm-delete-dialog.referring-document-count.text_one':
    '1 Dokument verweist auf „<DocumentTitle/>“',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  'confirm-delete-dialog.referring-document-count.text_other':
    '{{count}} Dokumente verweisen auf „<DocumentTitle/>“',
  /** Describes the list of documents that refer to the one trying to be deleted (delete) */
  'confirm-delete-dialog.referring-documents-descriptor.text_delete':
    'Es könnte sein, dass Sie „<DocumentTitle/>“ nicht löschen können, weil die folgenden Dokumente darauf verweisen:',
  /** Describes the list of documents that refer to the one trying to be deleted (unpublish) */
  'confirm-delete-dialog.referring-documents-descriptor.text_unpublish':
    'Es könnte sein, dass Sie „<DocumentTitle/>“ nicht zurückziehen können, weil die folgenden Dokumente darauf verweisen:',

  /** The text for the cancel button in the confirm dialog used in document action shortcuts if none is provided */
  'confirm-dialog.cancel-button.fallback-text': 'Abbrechen',
  /** The text for the confirm button in the confirm dialog used in document action shortcuts if none is provided */
  'confirm-dialog.confirm-button.fallback-text': 'Bestätigen',

  /** For the default structure definition, the title for the "Content" pane */
  'default-definition.content-title': 'Inhalt',

  /** The text shown if there was an error while getting the document's title via a preview value */
  'doc-title.error.text': 'Fehler: {{errorMessage}}',
  /** The text shown if the preview value for a document is non-existent or empty */
  'doc-title.fallback.text': 'Ohne Titel',
  /** The text shown if a document's title via a preview value cannot be determined due to an unknown schema type */
  'doc-title.unknown-schema-type.text': 'Unbekannter Schema-Typ: {{schemaType}}',

  /** Accessibility label for the close button of the "Inspect" inspector */
  'document-inspector.close-button.aria-label': 'Inspektor schließen',
  /** Tooltip text shown for the close button of the document inspector */
  'document-inspector.close-button.tooltip': 'Schließen',
  /** Accessibility label and tooltip of the button on the top line of the "Inspect" inspector, which copies the whole document */
  'document-inspector.copy-document-button.label': 'Dokument kopieren',
  /** Accessibility label and tooltip of the button of a line in the "Inspect" inspector, right after it copied the line's value */
  'document-inspector.copy-value-button.copied': 'Kopiert',
  /** Accessibility label and tooltip of the button that copies the value of a line in the "Inspect" inspector */
  'document-inspector.copy-value-button.label': 'Wert kopieren',
  /** Title of the toast shown when the "Inspect" inspector could not copy a line's value */
  'document-inspector.copy-value-toast.title-failed': 'Wert konnte nicht kopiert werden',
  /**
   * The title shown in the dialog header, when inspecting a valid document
   * @deprecated no longer in use
   */
  'document-inspector.dialog.title': 'Inspektion von <DocumentTitle/>',
  /**
   * The title shown in the dialog header, when the document being inspected is not created yet/has no value
   * @deprecated no longer in use
   */
  'document-inspector.dialog.title-no-value': 'Kein Wert',
  /** Accessibility label for the close button shown when an inspector panel failed to render */
  'document-inspector.error.close-button.aria-label': 'Panel schließen',
  /** Text explaining that the inspector panel failed to render */
  'document-inspector.error.description': 'Beim Rendern dieses Panels ist ein Fehler aufgetreten.',
  /** Label for the button that attempts to render the inspector panel again */
  'document-inspector.error.retry-button.text': 'Erneut versuchen',
  /** The title shown in the inspector panel header when the panel failed to render */
  'document-inspector.error.title': 'Etwas ist schiefgelaufen',
  /** Title of the "Inspect" inspector, shown in its header and in the menu item that opens it */
  'document-inspector.menu-item.title': 'Untersuchen',
  /** the placeholder text for the search input of the "Inspect" inspector */
  'document-inspector.search.placeholder': 'Suchen',
  /** The "parsed" view mode, meaning the JSON is searchable, collapsible etc */
  'document-inspector.view-mode.parsed': 'Geparst',
  /** The "raw" view mode, meaning the JSON is presented syntax-highlighted, but with no other features - optimal for copying */
  'document-inspector.view-mode.raw-json': 'Rohes JSON',

  /** Placeholder of the filter input in the variants and releases menus of the document header */
  'document-panel-navigation.filter-placeholder': 'Suchen',
  /** Label of the releases menu trigger in the document header when no release is selected */
  'document-panel-navigation.releases.button.text': 'Releases',
  /** Placeholder of the search field in the releases menu of the document header */
  'document-panel-navigation.releases.filter-placeholder': 'Releases durchsuchen…',
  /** A scheduled release in the releases menu of the document header: its title and publish date */
  'document-panel-navigation.releases.item.title-with-date': '{{title}} · {{date}}',
  /** Section header listing the releases the document can be added to, when it is in none yet */
  'document-panel-navigation.releases.section.add-to': 'Dieses Dokument hinzufügen zu',
  /** Section header listing the releases the document can be added to, below the ones it is already in */
  'document-panel-navigation.releases.section.add-to-more': 'Zu weiteren Releases hinzufügen',
  /**
   * Section header listing the releases the document has a version in
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.in-releases_one': 'In {{count}} Release',
  /**
   * Section header listing the releases the document has a version in
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.in-releases_other': 'In {{count}} Releases',
  /**
   * Tooltip on the "In 0 releases" section header of the releases menu in the document header
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.no-releases-tooltip':
    'Dieses Dokument ist noch in keinem Release. Wähle unten eines aus, um es hinzuzufügen.',
  /**
   * Section header listing the releases the document has no version in
   * @deprecated no longer in use
   */
  'document-panel-navigation.releases.section.other': 'Andere Releases',
  /** Section header listing the releases the document has a version in, with how many */
  'document-panel-navigation.releases.section.with-document':
    'Releases mit diesem Dokument ({{count}})',
  /** Label of the scheduled drafts menu trigger in the document header when none is open */
  'document-panel-navigation.scheduled-drafts.button.text': 'Geplante Entwürfe',
  /** Placeholder of the search field in the scheduled drafts menu of the document header */
  'document-panel-navigation.scheduled-drafts.filter-placeholder': 'Geplante Entwürfe durchsuchen…',
  /** Section header listing the dates the scheduled drafts of the document go out */
  'document-panel-navigation.scheduled-drafts.section.scheduled-for': 'Geplant für',
  /** Label of the variants menu trigger in the document header when no variant is selected */
  'document-panel-navigation.variants.button.text': 'Varianten',
  /** Placeholder of the search field in the variants menu of the document header */
  'document-panel-navigation.variants.filter-placeholder': 'Variantendefinitionen durchsuchen…',
  /**
   * Section header listing the variants the document has versions in
   * @deprecated no longer in use
   */
  'document-panel-navigation.variants.section.has-variants_one': 'Hat {{count}} Variante',
  /**
   * Section header listing the variants the document has versions in
   * @deprecated no longer in use
   */
  'document-panel-navigation.variants.section.has-variants_other': 'Hat {{count}} Varianten',
  /**
   * Tooltip on the "Has no variants" section header of the variants menu in the document header
   * @deprecated no longer in use
   */
  'document-panel-navigation.variants.section.no-variants-tooltip':
    'Dieses Dokument hat noch keine Varianten. Wähle unten eine aus, um eine Variante zu erstellen.',
  /** Section header listing the variants the document has versions in, with how many */
  'document-panel-navigation.variants.section.of-document':
    'Varianten dieses Dokuments ({{count}})',
  /** Section header listing the variants the document has no version in */
  'document-panel-navigation.variants.section.other': 'Andere Varianten',
  /** Tooltip on the version count of a variants menu item. `{{bundles}}` lists the bundle titles */
  'document-panel-navigation.variants.versions-tooltip_one': '{{count}} Version: {{bundles}}',
  /** Tooltip on the version count of a variants menu item. `{{bundles}}` lists the bundle titles */
  'document-panel-navigation.variants.versions-tooltip_other': '{{count}} Versionen: {{bundles}}',

  /** The text for when a form is hidden */
  'document-view.form-view.form-hidden': 'Dieses Formular ist versteckt',
  /** Fallback title shown when a form title is not provided */
  'document-view.form-view.form-title-fallback': 'Ohne Titel',
  /** The text for when the form view is loading a document */
  'document-view.form-view.loading': 'Dokument wird geladen…',
  /** The description of the sync lock toast on the form view */
  'document-view.form-view.sync-lock-toast.description':
    'Bitte warten Sie, während das Dokument synchronisiert wird. Dies geschieht in der Regel unmittelbar nachdem das Dokument veröffentlicht wurde und sollte nicht mehr als ein paar Sekunden dauern',
  /** The title of the sync lock toast on the form view */
  'document-view.form-view.sync-lock-toast.title': 'Dokument wird synchronisiert…',
  /** Description of the toast shown when recent edits haven't synced for a while (still retrying) */
  'document-view.form-view.sync-pending.description':
    'Wir versuchen es weiter. Ihre Änderungen werden in der Zwischenzeit in Ihrem Browser gespeichert.',
  /** Title of the toast shown when recent edits haven't synced for a while (still retrying) */
  'document-view.form-view.sync-pending.title': 'Ihre Änderungen werden nicht gespeichert',
  /** Description of the toast shown when the connection is back and buffered edits are being submitted */
  'document-view.form-view.sync-recovering.description':
    'Die Bearbeitung wird fortgesetzt, sobald Ihre Änderungen gespeichert sind.',
  /** Title of the toast shown when the connection is back and buffered edits are being submitted */
  'document-view.form-view.sync-recovering.title': 'Ihre Änderungen werden gespeichert…',
  /** Description of the toast shown when edits have been unsynced long enough that editing is locked */
  'document-view.form-view.sync-stalled.description':
    'Die Bearbeitung ist pausiert, bis die Änderungen gespeichert wurden. Ihre Änderungen werden in Ihrem Browser aufbewahrt – lassen Sie diesen Tab daher geöffnet, während wir es weiter versuchen.',
  /** Title of the toast shown when edits have been unsynced long enough that editing is locked */
  'document-view.form-view.sync-stalled.title':
    'Ihre Änderungen werden immer noch nicht gespeichert',

  /** The description for the document favorite action */
  'document.favorites.add-to-favorites': 'Zu Favoriten hinzufügen',
  /** The description for the document unfavorite action */
  'document.favorites.remove-from-favorites': 'Aus Favoriten entfernen',
  /** Details about a singleton document */
  'document.singleton.details': 'Dies ist ein Singleton-Dokument mit der ID "{{documentGroupId}}"',
  /** The label describing singleton documents */
  'document.singleton.label': 'Singleton',

  /** The description for the events inspector when we can't load the document so we default to compare with published */
  'events.compare-with-published.description':
    'Wir können die Änderungen für dieses Dokument nicht laden, wahrscheinlich aufgrund der Aufbewahrungsrichtlinie für den Verlauf Ihres Tarifs, dies zeigt Ihnen, wie die <strong>{{version}}</strong> Version im Vergleich zur <strong>veröffentlichten</strong> Version aussieht.',
  /** The title for the events inspector when we can't load the document so we default to compare with published */
  'events.compare-with-published.title': 'Vergleich mit veröffentlichter Version',
  /**The title for the menu items that will be shown when expanding a publish release event to inspect the document */
  'events.inspect.release': 'Dokument <VersionBadge>{{releaseTitle}}</VersionBadge> inspizieren',
  /**The title for the menu items that will be shown when expanding a publish draft event to inspect the draft document*/
  'events.open.draft': 'Dokument <VersionBadge>Entwurf</VersionBadge> öffnen',
  /**The title for the menu items that will be shown when expanding a publish release event to inspect the release*/
  'events.open.release': 'Release <VersionBadge>{{releaseTitle}}</VersionBadge> öffnen',

  /** The text for the add reference item in the incoming references input */
  'incoming-references-input.add-reference-item': 'Element hinzufügen',
  /** The aria-label for the incoming references list */
  'incoming-references-input.list-label': 'Eingehende Referenzen vom Typ {{type}}',
  /** The text for the no items in the incoming references input */
  'incoming-references-input.no-items': 'Keine Elemente',
  /** The text for the reference from in the incoming references input */
  'incoming-references-input.reference-from': 'Referenz von {{type}}',
  /** The text for the schema type not found in the incoming references input */
  'incoming-references-input.schema-type-not-found': 'Schema-Typ {{type}} nicht gefunden',
  /** The text for the type to search in the incoming references input */
  'incoming-references-input.type-to-search': 'Zum Suchen tippen',
  /** The text for the loading state in the incoming references input */
  'incoming-references-input.types-loading': 'Dokumente werden geladen...',
  /** The text for the loading state in the incoming references input */
  'incoming-references-input.types-loading-cross-dataset':
    'Dokumente aus verschiedenen Datensätzen werden geladen...',
  /** The text for the no references defined in the incoming references input */
  'incoming-references-input.types-not-defined':
    'Für diesen Typ sind keine eingehenden Referenzen definiert, siehe die Dokumentation für weitere Informationen.',

  /** The text shown if there are no incoming references in the inspector */
  'incoming-references-pane.no-references': 'Keine eingehenden Referenzen gefunden.',
  /** The text shown if there are no incoming references for a type */
  'incoming-references-pane.no-references-found': 'Keine Referenzen dieses Typs gefunden.',
  /** The text shown if there is no schema type found for a document in the incoming references pane */
  'incoming-references-pane.schema-type-not-found': 'Schema-Typ {{type}} nicht gefunden',

  /** The loading messaging for when the tooltip is still loading permission info */
  'insufficient-permissions-message-tooltip.loading-text': 'Lädt…',

  /** --- Menu items --- */
  /** The menu item group title to use for the Action menu items */
  'menu-item-groups.actions-group': 'Aktionen',
  /** The menu item group title to use for the Layout menu items */
  'menu-item-groups.layout-group': 'Layout',
  /** The menu item group title to use for the Sort menu items */
  'menu-item-groups.sorting-group': 'Sortierung',

  /** The menu item title to use the compact view */
  'menu-items.layout.compact-view': 'Kompakte Ansicht',
  /** The menu item title to use the detailed view */
  'menu-items.layout.detailed-view': 'Detaillierte Ansicht',
  /** The menu item title that restores the structure-configured default layout */
  'menu-items.layout.restore-default': 'Standardansicht',
  /** Tooltip shown when the restore-default layout item is disabled (default already in use) */
  'menu-items.layout.restore-default.disabled-reason': 'Standardansicht wird bereits verwendet',
  /** The menu item title to Sort by Created */
  'menu-items.sort-by.created': 'Sortieren nach Erstellung',
  /** The menu item title to Sort by Last Edited */
  'menu-items.sort-by.last-edited': 'Sortieren nach Letzter Bearbeitung',
  /** The menu item title that restores the structure-configured default sort order */
  'menu-items.sort-by.restore-default': 'Standardsortierung',
  /** Tooltip shown when the restore-default sort item is disabled (default already in use) */
  'menu-items.sort-by.restore-default.disabled-reason': 'Standardsortierung wird bereits verwendet',

  /** The link text of the no document type screen that appears directly below the subtitle */
  'no-document-types-screen.link-text': 'Erfahren Sie, wie Sie einen Dokumenttyp hinzufügen →',
  /** The subtitle of the no document type screen that appears directly below the title */
  'no-document-types-screen.subtitle':
    'Bitte definieren Sie mindestens einen Dokumenttyp in Ihrem Schema.',
  /** The title of the no document type screen */
  'no-document-types-screen.title': 'Keine Dokumenttypen',

  /** Text shown on back button visible on smaller breakpoints */
  'pane-header.back-button.text': 'Zurück',
  /** tooltip text (via `title` attribute) for the menu button */
  'pane-header.context-menu-button.tooltip': 'Menü anzeigen',
  /** Appears in a document list pane header if there are more than one option for create. This is the label for that menu */
  'pane-header.create-menu.label': 'Erstellen',
  /** Tooltip displayed on the create new button in document lists */
  'pane-header.create-new-button.tooltip': 'Neues Dokument erstellen',
  /** The `aria-label` for the disabled button in the pane header if create permissions are granted */
  'pane-header.disabled-created-button.aria-label': 'Unzureichende Berechtigungen',

  /** The text shown in the tooltip of pane item previews of documents if there are unpublished edits */
  'pane-item.draft-status.has-draft.tooltip': 'Bearbeitet <RelativeTime/>',
  /** The text shown in the tooltip of pane item previews of documents if there are no unpublished edits */
  'pane-item.draft-status.no-draft.tooltip': 'Keine unveröffentlichten Bearbeitungen',
  /** The subtitle tor pane item previews if there isn't a matching schema type found */
  'pane-item.missing-schema-type.subtitle': 'Dokument: <Code>{{documentId}}</Code>',
  /** The title tor pane item previews if there isn't a matching schema type found */
  'pane-item.missing-schema-type.title':
    'Kein Schema für Typ <Code>{{documentType}}</Code> gefunden',
  /** The text shown in the tooltip of pane item previews of documents if there are unpublished edits */
  'pane-item.published-status.has-published.tooltip': 'Veröffentlicht <RelativeTime/>',
  /** The text shown in the tooltip of pane item previews of documents if there are no unpublished edits */
  'pane-item.published-status.no-published.tooltip': 'Keine unveröffentlichten Bearbeitungen',

  /** The text used in the document header title if there is an error */
  'panes.document-header-title.error.text': 'Fehler: {{error}}',
  /** The text used in the document header title if creating a new item */
  'panes.document-header-title.new.text': 'Neu: {{schemaType}}',
  /** The text used in the document header title if no other title can be determined */
  'panes.document-header-title.untitled.text': 'Ohne Titel',
  /** The help text saying that we have given up on automatic retry */
  'panes.document-list-pane.error.max-retries-attempted':
    'Nach {{count}} erfolglosen Versuchen wird kein automatischer neuer Versuch mehr unternommen.',
  /** The help text saying that we'll retry fetching the document list */
  'panes.document-list-pane.error.retrying': 'Erneuter Versuch…',
  /** The error text on the document list pane */
  'panes.document-list-pane.error.text': 'Fehler: <Code>{{error}}</Code>',
  /** The error text on the document list pane */
  'panes.document-list-pane.error.text.dev': 'Fehler: <Code>{{error}}</Code>',
  /** The error text on the document list pane if the browser appears to be offlline */
  'panes.document-list-pane.error.text.offline':
    'Die Internetverbindung scheint unterbrochen zu sein.',
  /** The error title on the document list pane */
  'panes.document-list-pane.error.title': 'Listenelemente konnten nicht abgerufen werden',
  /** The help text saying that we'll retry fetching the document list */
  'panes.document-list-pane.error.will-retry-automatically_one': 'Erneuter Versuch…',
  'panes.document-list-pane.error.will-retry-automatically_other':
    'Erneuter Versuch… (#{{count}}).',
  /** The text of the document list pane if more than a maximum number of documents are returned */
  'panes.document-list-pane.max-items.text': 'Es werden maximal {{limit}} Dokumente angezeigt',
  /** The text of the document list pane if no documents are found for a specified type */
  'panes.document-list-pane.no-documents-of-type.text': 'Keine Dokumente dieses Typs',
  /** The text of the document list pane if no documents are found */
  'panes.document-list-pane.no-documents.text': 'Keine Ergebnisse gefunden',
  /** The text of the document list pane if no documents are found matching specified criteria */
  'panes.document-list-pane.no-matching-documents.text': 'Keine übereinstimmenden Dokumente',
  /** The search input for the search input on the document list pane */
  'panes.document-list-pane.reconnecting': 'Versuche die Verbindung wiederherzustellen…',
  /** The aria-label for the search input on the document list pane */
  'panes.document-list-pane.search-input.aria-label': 'Liste durchsuchen',
  /** The search input for the search input on the document list pane */
  'panes.document-list-pane.search-input.placeholder': 'Liste durchsuchen',
  /** The aria-label for the sort-order control shown beneath the document list search input */
  'panes.document-list-pane.search-ordering.aria-label': 'Reihenfolge der Suchergebnisse ändern',
  /** The label for the sort-order control beneath the search input, summarising the applied ordering (e.g. "Sorted by relevance") */
  'panes.document-list-pane.search-ordering.label': 'Sortiert nach {{order}}',
  /** The label for the relevance (best match) option in the document list search sort-order control */
  'panes.document-list-pane.search-ordering.relevance': 'Relevanz',
  /** The sort-order control summary shown when results are ranked by relevance */
  'panes.document-list-pane.search-ordering.summary-relevance': 'Sortiert nach Relevanz',
  /** The tooltip text shown when a sort menu item references fields not present in the current schema */
  'panes.document-list-pane.sort-order.disabled-reason':
    'Diese Sortieroption verwendet Felder, die nicht Teil dieses Dokumenttyps sind',
  /** The summary title when displaying an error for a document operation result */
  'panes.document-operation-results.error.summary.title': 'Details',
  /** The text when a generic operation failed (fallback, generally not shown)  */
  'panes.document-operation-results.operation-error':
    'Während {{context}} ist ein Fehler aufgetreten',
  /** The text when a delete operation failed  */
  'panes.document-operation-results.operation-error_delete':
    'Beim Versuch, dieses Dokument zu löschen, ist ein Fehler aufgetreten. Das bedeutet normalerweise, dass es andere Dokumente gibt, die darauf verweisen.',
  /** The text when an unpublish operation failed  */
  'panes.document-operation-results.operation-error_unpublish':
    'Beim Versuch, dieses Dokument zurückzuziehen, ist ein Fehler aufgetreten. Das bedeutet normalerweise, dass es andere Dokumente gibt, die darauf verweisen.',
  /** The text when a generic operation succeeded (fallback, generally not shown)  */
  'panes.document-operation-results.operation-success':
    '{{context}} am Dokument erfolgreich durchgeführt',
  /** The text when copy document ID operation succeeded */
  'panes.document-operation-results.operation-success_copy-id':
    'Dokument-ID in die Zwischenablage kopiert',
  /** The text when copy URL operation succeeded  */
  'panes.document-operation-results.operation-success_copy-url':
    'Dokumenten-URL in die Zwischenablage kopiert',
  /**  */
  'panes.document-operation-results.operation-success_createVersion':
    '<Strong>{{title}}</Strong> wurde dem Release hinzugefügt',
  /** The text when a delete operation succeeded  */
  'panes.document-operation-results.operation-success_delete':
    'Das Dokument wurde erfolgreich gelöscht',
  /** The text when a discard changes operation succeeded  */
  'panes.document-operation-results.operation-success_discardChanges':
    'Alle Änderungen seit der letzten Veröffentlichung wurden verworfen. Der verworfene Entwurf kann noch aus der Historie wiederhergestellt werden',
  /** The text when a duplicate operation succeeded  */
  'panes.document-operation-results.operation-success_duplicate':
    'Das Dokument wurde erfolgreich dupliziert',
  /** The text when a publish operation succeeded  */
  'panes.document-operation-results.operation-success_publish': 'Das Dokument wurde veröffentlicht',
  /** The text when a publish operation succeeded in an anonymous version */
  'panes.document-operation-results.operation-success_publishVersion':
    'Version wurde veröffentlicht',
  /** The text when a restore operation succeeded  */
  'panes.document-operation-results.operation-success_restore':
    '<Strong>{{title}}</Strong> wurde wiederhergestellt',
  /** The text when an unpublish operation succeeded  */
  'panes.document-operation-results.operation-success_unpublish':
    'Das Dokument wurde zurückgezogen. Ein Entwurf wurde aus der letzten veröffentlichten Version erstellt.',
  /** The text when an unpublish operation succeeded for a document in a release */
  'panes.document-operation-results.operation-success_unpublishVersion':
    'Die Version wird veröffentlicht aufgehoben, sobald die Release veröffentlicht wird',
  /** The document title shown when document title is "undefined" in operation message */
  'panes.document-operation-results.operation-undefined-title': 'Ohne Titel',
  /** The loading message for the document not found pane */
  'panes.document-pane.document-not-found.loading': 'Dokument wird geladen…',
  /** The text of the document not found pane if the schema is known */
  'panes.document-pane.document-not-found.text':
    'Der Dokumenttyp ist nicht definiert, und ein Dokument mit dem <Code>{{id}}</Code> Kennzeichen konnte nicht gefunden werden.',
  /** The title of the document not found pane if the schema is known */
  'panes.document-pane.document-not-found.title': 'Das Dokument wurde nicht gefunden',
  /** The text of the document not found pane if the schema is not found */
  'panes.document-pane.document-unknown-type.text':
    'Dieses Dokument hat den Schema-Typ <Code>{{documentType}}</Code>, der nicht als Typ im lokalen Content Studio Schema definiert ist.',
  /** The title of the document not found pane if the schema is not found or unknown */
  'panes.document-pane.document-unknown-type.title':
    'Unbekannter Dokumenttyp: <Code>{{documentType}}</Code>',
  /** The title of the document not found pane if the schema is unknown */
  'panes.document-pane.document-unknown-type.without-schema.text':
    'Dieses Dokument existiert nicht, und es wurde kein Schema-Typ dafür angegeben.',
  /** The loading message shown while the document targeted by the selected variant is resolving */
  'panes.document-pane.variant-target.loading': 'Dokument wird geladen…',
  /** Default message shown while resolving the structure definition for an asynchronous node */
  'panes.resolving.default-message': 'Laden…',
  /** Message shown in place of the structure while a document opened from a link is being found in it */
  'panes.resolving.finding-document-message': 'Dokument wird in der Struktur gesucht…',
  /** Message shown while resolving the structure definition for an asynchronous node and it is taking a while (more than 5s) */
  'panes.resolving.slow-resolve-message': 'Lädt immer noch…',
  /** The text to display when type is missing */
  'panes.unknown-pane-type.missing-type.text':
    'Strukturelement fehlt erforderliche <Code>type</Code> Eigenschaft.',
  /** The title of the unknown pane */
  'panes.unknown-pane-type.title': 'Unbekannter Pane-Typ',
  /** The text to display when type is unknown */
  'panes.unknown-pane-type.unknown-type.text':
    'Strukturelement vom Typ <Code>{{type}}</Code> ist keine bekannte Entität.',

  /** The text for the "Open preview" action for a document */
  'production-preview.menu-item.title': 'Vorschau öffnen',

  /** The text for the confirm button in the request permission dialog used in the permissions banner */
  'request-permission-dialog.confirm-button.text': 'Anfrage senden',
  /** The description text for the request permission dialog used in the permissions banner */
  'request-permission-dialog.description.text':
    'Ihre Anfrage wird an den/die Projektadministrator(en) gesendet. Wenn Sie möchten, können Sie auch eine Notiz hinzufügen',
  /** The header/title for the request permission dialog used in the permissions banner */
  'request-permission-dialog.header.text': 'Um Bearbeitungszugriff bitten',
  /** The text describing the note input for the request permission dialog used in the permissions banner */
  'request-permission-dialog.note-input.description.text':
    'Wenn Sie möchten, können Sie eine Notiz hinzufügen',
  /** The placeholder for the note input in the request permission dialog used in the permissions banner */
  'request-permission-dialog.note-input.placeholder.text': 'Notiz hinzufügen...',
  /** The error/warning text in the request permission dialog when the user's request has been declined */
  'request-permission-dialog.warning.denied.text':
    'Ihre Anfrage auf Zugriff zu diesem Projekt wurde abgelehnt.',
  /** The error/warning text in the request permission dialog when the user's request has been denied due to too many outstanding requests */
  'request-permission-dialog.warning.limit-reached.text':
    'Sie haben das Limit für Rollenanfragen über alle Projekte erreicht. Bitte warten Sie, bevor Sie weitere Anfragen einreichen, oder kontaktieren Sie einen Administrator um Hilfe zu erhalten.',

  /** Label for button when status is saved */
  'status-bar.document-status-pulse.status.saved.text': 'Gespeichert',
  /** Label for button when status is syncing */
  'status-bar.document-status-pulse.status.syncing.text': 'Speichern...',
  /** Accessibility label indicating when the document was last published, in relative time, eg "3 weeks ago" */
  'status-bar.publish-status-button.last-published-time.aria-label':
    'Zuletzt veröffentlicht {{relativeTime}}',
  /** Text for tooltip showing explanation of timestamp/relative time, eg "Last published <RelativeTime/>" */
  'status-bar.publish-status-button.last-published-time.tooltip':
    'Zuletzt veröffentlicht <RelativeTime/>',
  /** Accessibility label indicating when the document was last updated, in relative time, eg "2 hours ago" */
  'status-bar.publish-status-button.last-updated-time.aria-label':
    'Zuletzt aktualisiert {{relativeTime}}',
  /** Text for tooltip showing explanation of timestamp/relative time, eg "Last updated <RelativeTime/>" */
  'status-bar.publish-status-button.last-updated-time.tooltip':
    'Zuletzt aktualisiert <RelativeTime/>',
  /** Aria label for the button */
  'status-bar.review-changes-button.aria-label': 'Änderungen überprüfen',
  /** Label for button when status is saved */
  'status-bar.review-changes-button.status.saved.text': 'Gespeichert!',
  /** Label for button when status is syncing */
  'status-bar.review-changes-button.status.syncing.text': 'Speichern...',
  /** Text for the secondary text for tooltip for the button */
  'status-bar.review-changes-button.tooltip.changes-saved': 'Änderungen gespeichert',
  /** Primary text for tooltip for the button */
  'status-bar.review-changes-button.tooltip.text': 'Änderungen überprüfen',

  /** The text that appears in side the documentation link */
  'structure-error.docs-link.text': 'Dokumentation ansehen',
  /** Labels the error message or error stack of the structure error screen */
  'structure-error.error.label': 'Fehler',
  /** The header that appears at the top of the error screen */
  'structure-error.header.text': 'Fehler beim Lesen der Struktur aufgetreten',
  /** The text in the reload button to retry rendering the structure */
  'structure-error.reload-button.text': 'Neu laden',
  /** Labels the structure path of the structure error screen */
  'structure-error.structure-path.label': 'Strukturpfad',

  /** The aria label for the menu button in the timeline item */
  'timeline-item.menu-button.aria-label': 'Aktionsmenü öffnen',
  /** The text for the tooltip in menu button the timeline item */
  'timeline-item.menu-button.tooltip': 'Aktionen',
  /** The text for the collapse action in the timeline item menu */
  'timeline-item.menu.action-collapse': 'Zusammenklappen',
  /** The text for the expand action in the timeline item menu */
  'timeline-item.menu.action-expand': 'Erweitern',
  /** The text for the published event menu tooltip when the release is not found */
  'timeline-item.not-found-release.tooltip': 'Release mit der ID "{{releaseId}}" nicht gefunden',

  /** The text for the "Inline changes" action, which is used to toggle the visibility of content diffs inside inputs */
  'toggle-inline-changes.menu-item.title': 'Änderungen inline anzeigen',
})
