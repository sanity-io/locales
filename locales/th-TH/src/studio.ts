import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** "Configuration issue" header */
  'about-dialog.configuration-issue.header': 'ตรวจพบปัญหาการตั้งค่า',
  /** Message shown if sanity.cli.ts is missing deployment.appId */
  'about-dialog.configuration-issue.missing-appid':
    'การอัปเดตอัตโนมัติถูกเปิดใช้งาน แต่ไม่มี <code>deployment.appId</code> ที่กำหนดไว้ใน <code>sanity.cli.ts</code> สตูดิโอนี้กำลังอัปเดตตามช่อง <strong>latest</strong>',
  /** "View documentation" link for auto-updating studios */
  'about-dialog.configuration-issue.missing-appid.view-documentation': 'ดูเอกสาร',
  /** "Disabled" status for auto-updates in About-dialog */
  'about-dialog.version-info.auto-updates.disabled': 'ปิดการใช้งาน',
  /** "Enabled" status for auto-updates in About-dialog */
  'about-dialog.version-info.auto-updates.enabled': 'เปิดการใช้งาน',
  /** @deprecated "Auto Updates" status header in About-dialog */
  'about-dialog.version-info.auto-updates.header': 'การอัปเดตอัตโนมัติ',
  /** "How to enable" next to Disabled state for Auto updates in version info dialog */
  'about-dialog.version-info.auto-updates.how-to-enable': 'วิธีการเปิดใช้งาน',
  /** "Manage version" link text */
  'about-dialog.version-info.auto-updates.manage-version': 'จัดการเวอร์ชัน',
  /** Text displayed on the "Copy to clipboard"-button after clicked */
  'about-dialog.version-info.copy-to-clipboard-button.copied-text':
    'คัดลอกไปยังคลิปบอร์ดแล้ว สนุกกับการวางข้อความ!',
  /** "Copy to Clipboard" button text for copying version details from About-dialog */
  'about-dialog.version-info.copy-to-clipboard-button.text': 'คัดลอกไปยังคลิปบอร์ด',
  /** "Current version" header in version info dialog  */
  'about-dialog.version-info.current-version.header': 'เวอร์ชันปัจจุบัน',
  /** Deprecation warning in About-dialog: the running (or pinned) version is deprecated */
  'about-dialog.version-info.deprecated.current': 'v{{version}} ถูกเลิกใช้งานแล้ว และไม่ควรใช้งานอีกต่อไป',
  /** Deprecation warning in About-dialog: header */
  'about-dialog.version-info.deprecated.header': 'เวอร์ชันที่เลิกใช้งานแล้ว',
  /** Deprecation warning in About-dialog: what to do when the studio is auto-updating but pinned to the deprecated version */
  'about-dialog.version-info.deprecated.next-step.pinned':
    'Studio นี้ถูกปักหมุดไว้กับเวอร์ชันที่เลิกใช้งานแล้ว โปรดเลือกเวอร์ชันอื่นใน Manage',
  /** Deprecation warning in About-dialog: what to do when the studio is not auto-updating */
  'about-dialog.version-info.deprecated.next-step.upgrade':
    'อัปเดตแพ็กเกจ sanity เป็นเวอร์ชันใหม่กว่าและทำการ redeploy Studio',
  /** Deprecation warning in About-dialog: link to the upgrade guide for studios that are not auto-updating */
  'about-dialog.version-info.deprecated.next-step.upgrade.learn-how': 'เรียนรู้วิธีการอัปเดต',
  /** Deprecation warning in About-dialog: the reason given when the version was deprecated */
  'about-dialog.version-info.deprecated.reason': 'เหตุผล: {{reason}}',
  /** @deprecated "How to upgrade" link text */
  'about-dialog.version-info.how-to-upgrade': 'อัปเดตตอนนี้',
  /** "Latest version" header in version info dialog */
  'about-dialog.version-info.latest-version.header': 'เวอร์ชันล่าสุด',
  /** Info text when auto updates is enabled and a new version is available */
  'about-dialog.version-info.new-auto-update-version-available': 'มีเวอร์ชันใหม่พร้อมใช้งาน',
  /** "New version" header in version info dialog - Note that this is not necessary a *higher* version compared to current:
   *  It's a new version configured for auto updates which in some cases could even be a version below current  */
  'about-dialog.version-info.new-version.text': 'เวอร์ชันใหม่',
  /** "Reload"-button when auto updates is enabled and a new version is available */
  'about-dialog.version-info.reload': 'โหลดใหม่',
  /** "Reload to update"-tooltip when auto updates is enabled and a new version is available */
  'about-dialog.version-info.reload-to-update': 'โหลดสตูดิโอใหม่เพื่ออัปเดต',
  /** "Deprecated" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.deprecated': 'เลิกใช้งานแล้ว',
  /** "Development" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.development': 'การพัฒนา',
  /** "New version available" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.new-version-available': 'มีเวอร์ชันใหม่พร้อมใช้งาน',
  /** "Prerelease" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.prerelease': 'พรีรีลีส',
  /** "Up to date" tooltip in About-dialog */
  'about-dialog.version-info.tooltip.up-to-date': 'อัปเดตล่าสุด',
  /** @deprecated "Up to date" status in About-dialog */
  'about-dialog.version-info.up-to-date': 'อัปเดตล่าสุด',
  /** "Upgrade"-button text */
  'about-dialog.version-info.update-button.text': 'อัปเดต',
  /** "Upgrade"-button tooltip text */
  'about-dialog.version-info.update-button.tooltip': 'เรียนรู้วิธีการอัปเดต Sanity Studio',
  /** "User agent" header in About-dialog */
  'about-dialog.version-info.user-agent.header': 'ตัวแทนผู้ใช้',
  /** "View on GitHub" link from version info dialog */
  'about-dialog.version-info.view-on-github': 'ดูบน GitHub',

  /** The text used in the tooltip shown in the dialog close button */
  'announcement.dialog.close': 'ปิด',
  /** Aria label to be used in the dialog close button */
  'announcement.dialog.close-label': 'ปิดไดอะล็อก',
  /**Text to be used in the tooltip in the button in the studio announcement card */
  'announcement.floating-button.dismiss': 'ปิด',
  /**Aria label to be used in the floating button in the studio announcement card, to dismiss the card */
  'announcement.floating-button.dismiss-label': 'ปิดการประกาศ',
  /**Aria label to be used in the floating button in the studio announcement card */
  'announcement.floating-button.open-label': 'เปิดการประกาศ',

  /** Menu item for deleting the asset */
  'asset-source.asset-list.menu.delete': 'ลบ',
  /** Menu item for showing where a particular asset is used */
  'asset-source.asset-list.menu.show-usage': 'แสดงการใช้งาน',
  /** Header in usage dialog for file assets */
  'asset-source.asset-usage-dialog.header_file': 'เอกสารที่ใช้ไฟล์',
  /** Header in usage dialog for image assets */
  'asset-source.asset-usage-dialog.header_image': 'เอกสารที่ใช้รูปภาพ',
  /** Text shown in usage dialog when loading documents using the selected asset */
  'asset-source.asset-usage-dialog.loading': 'กำลังโหลด…',
  /** Browse button text */
  'asset-source.browse-button.text': 'เลือก',
  /** Text for cancel action in delete-asset dialog */
  'asset-source.delete-dialog.action.cancel': 'ยกเลิก',
  /** Text for "confirm delete" action in delete-asset dialog */
  'asset-source.delete-dialog.action.delete': 'ลบ',
  /** Dialog header for delete-asset dialog when deleting a file */
  'asset-source.delete-dialog.header_file': 'ลบไฟล์',
  /** Dialog header for delete-asset dialog when deleting an image */
  'asset-source.delete-dialog.header_image': 'ลบรูปภาพ',
  /** Text shown in delete dialog when loading documents using the selected asset */
  'asset-source.delete-dialog.loading': 'กำลังโหลด…',
  /** Message confirming to delete *named* file */
  'asset-source.delete-dialog.usage-list.confirm-delete-file_named':
    'คุณกำลังจะลบไฟล์ <strong>{{filename}}}</strong> และข้อมูลเมตาของมัน คุณแน่ใจหรือไม่?',
  /** Message confirming to delete *unnamed* file */
  'asset-source.delete-dialog.usage-list.confirm-delete-file_unnamed':
    'คุณกำลังจะลบไฟล์และข้อมูลเมตาของมัน คุณแน่ใจหรือไม่?',
  /** Message confirming to delete *named* image */
  'asset-source.delete-dialog.usage-list.confirm-delete-image_named':
    'คุณกำลังจะลบรูปภาพ <strong>{{filename}}</strong> และข้อมูลเมตาของมัน คุณแน่ใจหรือไม่?',
  /** Message confirming to delete *unnamed* image */
  'asset-source.delete-dialog.usage-list.confirm-delete-image_unnamed':
    'คุณกำลังจะลบรูปภาพและข้อมูลเมตาของมัน คุณแน่ใจหรือไม่?',
  /** Alt text showing on image preview in delete asset dialog  */
  'asset-source.delete-dialog.usage-list.image-preview-alt': 'ตัวอย่างภาพ',
  /** Warning message showing when *named* file can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-file-is-in-use_named':
    '{{filename}} ไม่สามารถลบได้เพราะกำลังถูกใช้งาน ในการลบไฟล์นี้ คุณต้องลบการใช้งานทั้งหมดของมันก่อน',
  /** Warning message showing when *unnamed* file can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-file-is-in-use_unnamed':
    'ไฟล์นี้ไม่สามารถลบได้เพราะกำลังถูกใช้งาน ในการลบมัน คุณต้องลบการใช้งานทั้งหมดของมันก่อน',
  /** Warning message showing when *named* image can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-image-is-in-use_named':
    '{{filename}} ไม่สามารถลบได้เพราะกำลังถูกใช้งาน ในการลบรูปภาพนี้ คุณต้องลบการใช้งานทั้งหมดของมันก่อน',
  /** Warning message showing when *unnamed* image can't be deleted because it is in use */
  'asset-source.delete-dialog.usage-list.warning-image-is-in-use_unnamed':
    'รูปภาพนี้ไม่สามารถลบได้เพราะกำลังถูกใช้งาน ในการลบมัน คุณต้องลบการใช้งานทั้งหมดของมันก่อน',
  /** Text shown when the list of assets only include a specific set of types */
  'asset-source.dialog.accept-message':
    'แสดงเฉพาะสินทรัพย์ของประเภทที่ยอมรับ: <strong>{{acceptTypes}}</strong>',
  /** Select asset dialog cancel-button */
  'asset-source.dialog.button.cancel': 'ยกเลิก',
  /** Select asset dialog select-button */
  'asset-source.dialog.button.select': 'เลือก',
  /** Fallback title of the select asset dialog for files, when the input provides none */
  'asset-source.dialog.default-title_file': 'เลือกไฟล์',
  /** Fallback title of the select asset dialog for images, when the input provides none */
  'asset-source.dialog.default-title_image': 'เลือกรูปภาพ',
  /** Fallback title of the select asset dialog for videos, when the input provides none */
  'asset-source.dialog.default-title_video': 'เลือกวิดีโอ',
  /** Keys shared between both image asset source and file asset source */
  /** Insert asset error */
  'asset-source.dialog.insert-asset-error': 'เกิดข้อผิดพลาดในการแทรกสินทรัพย์ ดูคอนโซลเพื่อข้อมูลเพิ่มเติม',
  /** Toast title shown when the list of assets failed to load */
  'asset-source.dialog.load-error': 'ไม่สามารถโหลดสินทรัพย์ได้',
  /** Select asset dialog load more items */
  'asset-source.dialog.load-more': 'โหลดเพิ่มเติม',
  /** Text shown when selecting a file but there's no files to select from
   * @deprecated no longer in use
   */
  'asset-source.dialog.no-assets_file': 'ไม่มีไฟล์',
  /** Text shown when selecting an image but there's no images to select from
   * @deprecated no longer in use
   */
  'asset-source.dialog.no-assets_image': 'ไม่มีรูปภาพ',
  'asset-source.file.asset-list.action.delete.disabled-cannot-delete-current-file':
    'ไม่สามารถลบไฟล์ที่เลือกไว้ในปัจจุบัน',
  'asset-source.file.asset-list.action.delete.text': 'ลบ',
  'asset-source.file.asset-list.action.delete.title': 'ลบไฟล์',
  'asset-source.file.asset-list.action.select-file.title': 'เลือกไฟล์ {{filename}}',
  'asset-source.file.asset-list.action.show-usage.title': 'แสดงการใช้งาน',
  'asset-source.file.asset-list.delete-failed': 'ไม่สามารถลบไฟล์ได้',
  'asset-source.file.asset-list.delete-successful': 'ไฟล์ถูกลบแล้ว',
  'asset-source.file.asset-list.header.date-added': 'วันที่เพิ่ม',
  /** File asset source */
  'asset-source.file.asset-list.header.filename': 'ชื่อไฟล์',
  'asset-source.file.asset-list.header.size': 'ขนาด',
  'asset-source.file.asset-list.header.type': 'ประเภท',
  /** Text displayed on button or menu invoking the file asset source */
  'asset-source.file.title': 'ไฟล์ที่อัปโหลด',
  'asset-source.image.asset-list.delete-failed': 'ไม่สามารถลบรูปภาพได้',
  /** Image asset source */
  'asset-source.image.asset-list.delete-successful': 'รูปภาพถูกลบแล้ว',
  /** Text displayed on button or menu invoking the image asset source */
  'asset-source.image.title': 'รูปภาพที่อัปโหลด',
  /** Built in asset source usage texts */
  'asset-source.usage-list.documents-using-file_named_other':
    '{{count}} เอกสารกำลังใช้ไฟล์ <code>{{filename}}</code>',
  /** Text shown in usage dialog for a file asset when there are zero, one or more documents using the *named* file **/
  'asset-source.usage-list.documents-using-file_named_zero':
    'ไม่มีเอกสารใดกำลังใช้ไฟล์ <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-file_unnamed_other': '{{count}} เอกสารกำลังใช้ไฟล์นี้',
  /** Text shown in usage dialog for a file asset when there are zero, one or more documents using the *unnamed* file **/
  'asset-source.usage-list.documents-using-file_unnamed_zero': 'ไม่มีเอกสารใดกำลังใช้ไฟล์นี้',
  'asset-source.usage-list.documents-using-image_named_other':
    '{{count}} เอกสารกำลังใช้รูปภาพ <code>{{filename}}</code>',
  /** Text shown in usage dialog for an image asset when there are zero, one or more documents using the *named* image **/
  'asset-source.usage-list.documents-using-image_named_zero':
    'ไม่มีเอกสารใดกำลังใช้รูปภาพ <code>{{filename}}</code>',
  'asset-source.usage-list.documents-using-image_unnamed_other': '{{count}} เอกสารกำลังใช้รูปภาพนี้',
  /** Text shown in usage dialog for an image asset when there are zero, one or more documents using the *unnamed* image **/
  'asset-source.usage-list.documents-using-image_unnamed_zero': 'ไม่มีเอกสารใดกำลังใช้รูปภาพนี้',

  /** Common (all) Asset Source texts. Note that all translation keys starting with 'asset-source.' is for the built in asset source. */
  'asset-sources.common.uploader.upload-failed.description': 'ดูคอนโซลเพื่อข้อมูลเพิ่มเติม',
  'asset-sources.common.uploader.upload-failed.title': 'การอัปโหลดล้มเหลว',
  /** Warning shown when an uploaded file already exists in the selected asset source */
  'asset-sources.common.warning.file-already-exist.description': 'กำลังใช้ไฟล์ที่มีอยู่แล้วซึ่งพบในแหล่งที่มานี้',
  'asset-sources.common.warning.file-already-exist.title': "ไฟล์: '{{filename}}' มีอยู่แล้ว",
  /** Menu Items for Dataset Asset Source (will be replaced with workspace name by default) */
  'asset-sources.dataset.file.title': 'ไฟล์ของพื้นที่ทำงาน',
  'asset-sources.dataset.image.title': 'รูปภาพของพื้นที่ทำงาน',
  /** Accessible label for the button that closes a federated (workbench-brokered) asset source dialog */
  'asset-sources.federated.dialog.close-label': 'ปิดกล่องโต้ตอบ',
  /** Error message shown when a federated (workbench-brokered) asset source view fails to load */
  'asset-sources.federated.error.unavailable':
    'แหล่งที่มาของสินทรัพย์นี้โหลดไม่สำเร็จ โปรดปิดกล่องโต้ตอบแล้วลองอีกครั้ง',
  /** Error messages for the Media Library Asset Source  */
  'asset-sources.media-library.error.library-could-not-be-resolved':
    'เกิดข้อผิดพลาดในการพยายามเชื่อมต่อกับ Media Library สำหรับโปรเจคนี้',
  /** Error message shown when no media library has been provisioned for the current organization */
  'asset-sources.media-library.error.no-media-library-provisioned':
    'ไม่มี Media Library ที่ได้รับการจัดสรรสำหรับองค์กรนี้',
  /** Menu Items for Media Library Asset Source */
  'asset-sources.media-library.file.title': 'Media Library',
  'asset-sources.media-library.image.title': 'Media Library',
  /** Done button text */
  'asset-sources.media-library.open-in-source-dialog.button.done': 'เสร็จสิ้น',
  /** Select new asset button text with target title */
  'asset-sources.media-library.open-in-source-dialog.button.select-new-asset':
    'เลือกสินทรัพย์ใหม่สำหรับ “{{targetTitle}}”',
  'asset-sources.media-library.open-in-source-dialog.button.select-new-asset-fallback':
    'เลือกสินทรัพย์ใหม่',
  /** Title for the open in source dialog */
  'asset-sources.media-library.open-in-source-dialog.title': 'แก้ไขสินทรัพย์',
  /** Fallback title of the Media Library select dialog for files, when the input provides none */
  'asset-sources.media-library.select-dialog.title_file': 'กำลังเลือกไฟล์สำหรับ {{targetTitle}}',
  /** Fallback title of the Media Library select dialog for images, when the input provides none */
  'asset-sources.media-library.select-dialog.title_image': 'กำลังเลือกรูปภาพสำหรับ {{targetTitle}}',
  /** Fallback title of the Media Library select dialog for videos, when the input provides none */
  'asset-sources.media-library.select-dialog.title_video': 'กำลังเลือกวิดีโอสำหรับ {{targetTitle}}',
  /** Title for the upload dialog (component mode) */
  'asset-sources.media-library.upload-dialog.title': 'อัปโหลดไปยัง Media Library',

  /** Banner shown on a document when the selected release has been archived */
  'banners.archived-release-banner.text': "release '<strong>{{title}}</strong>' ถูกเก็บถาวรแล้ว",
  /** Label when a release has been deleted by a different user */
  'banners.deleted-bundle-banner.text': "release '<strong>{{title}}</strong>' ถูกลบแล้ว",

  /** Action message for navigating to next month */
  'calendar.action.go-to-next-month': 'ไปยังเดือนถัดไป',
  /** Action message for navigating to next year */
  'calendar.action.go-to-next-year': 'ไปยังปีถัดไป',
  /** Action message for navigating to previous month */
  'calendar.action.go-to-previous-month': 'ไปยังเดือนก่อนหน้า',
  /** Action message for navigating to previous year */
  'calendar.action.go-to-previous-year': 'ไปยังปีก่อนหน้า',
  'calendar.action.go-to-today': 'วันนี้',
  'calendar.action.go-to-today-aria-label': 'ไปยังวันนี้',
  'calendar.action.go-to-tomorrow': 'พรุ่งนี้',
  'calendar.action.go-to-yesterday': 'เมื่อวาน',
  /** Label for switch that controls whether or not to include time in given timestamp */
  'calendar.action.include-time-label': 'รวมเวลา',
  /** Action message for selecting the time */
  'calendar.action.select-time': 'เลือกเวลา',
  /** Action message for setting to the current time */
  'calendar.action.set-to-current-time': 'ตั้งเป็นเวลาปัจจุบัน',
  /** Label for selecting an hour preset. Receives a `time` param as a string on hh:mm format and a `date` param as a Date instance denoting the preset date */
  'calendar.action.set-to-time-preset': '{{time}} ใน {{date, datetime}}',
  /** Aria label for button to open date picker */
  'calendar.button.aria-label': 'เปิดปฏิทิน',
  /** Tooltip content for button to open datetime input */
  'calendar.button.tooltip-text': 'เลือกวันที่',
  /** Error message displayed in calendar when entered date is not the correct format */
  'calendar.error.must-be-in-format': 'ต้องอยู่ในรูปแบบ <Emphasis>{{exampleDate}}</Emphasis>',
  /** Month name for April */
  'calendar.month-names.april': 'เมษายน',
  /** Month name for August */
  'calendar.month-names.august': 'สิงหาคม',
  /** Month name for December */
  'calendar.month-names.december': 'ธันวาคม',
  /** Month name for February */
  'calendar.month-names.february': 'กุมภาพันธ์',
  /** Month name for January */
  'calendar.month-names.january': 'มกราคม',
  /** Month name for July */
  'calendar.month-names.july': 'กรกฎาคม',
  /** Month name for June */
  'calendar.month-names.june': 'มิถุนายน',
  /** Month name for March */
  'calendar.month-names.march': 'มีนาคม',
  /** Month name for May */
  'calendar.month-names.may': 'พฤษภาคม',
  /** Month name for November */
  'calendar.month-names.november': 'พฤศจิกายน',
  /** Month name for October */
  'calendar.month-names.october': 'ตุลาคม',
  /** Month name for September */
  'calendar.month-names.september': 'กันยายน',
  /** Short weekday name for Friday */
  'calendar.weekday-names.short.friday': 'ศ.',
  /** Short weekday name for Monday */
  'calendar.weekday-names.short.monday': 'จ.',
  /** Short weekday name for Saturdayday */
  'calendar.weekday-names.short.saturday': 'ส.',
  /** Short weekday name for Sunday */
  'calendar.weekday-names.short.sunday': 'อา.',
  /** Short weekday name for Thursday */
  'calendar.weekday-names.short.thursday': 'พฤ.',
  /** Short weekday name for Tuesday */
  'calendar.weekday-names.short.tuesday': 'อ.',
  /** Short weekday name for Wednesday */
  'calendar.weekday-names.short.wednesday': 'พ.',

  /** Label for the close button label in Review Changes pane */
  'changes.action.close-label': 'ปิดการตรวจสอบการเปลี่ยนแปลง',
  /** Cancel label for revert button prompt action */
  'changes.action.revert-all-cancel': 'ยกเลิก',
  /** Revert all confirm label for revert button action - used on prompt button + review changes pane */
  'changes.action.revert-all-confirm': 'ย้อนกลับทั้งหมด',
  /** Prompt for reverting all changes in document in Review Changes pane. Includes a count of changes. */
  'changes.action.revert-all-description': undefined, // 'Are you sure you want to revert all {{count}} changes?'
  /** Revert for confirming revert (plural) label for field change action */
  /** Prompt for confirming revert change (singular) label for field change action */
  'changes.action.revert-changes-confirm-change_other': 'ย้อนการเปลี่ยนแปลง',
  /** Prompt for reverting changes for a field change */
  /** Prompt for reverting changes for a group change, eg multiple changes */
  'changes.action.revert-changes-description': 'คุณแน่ใจหรือไม่ว่าต้องการย้อนการเปลี่ยนแปลง?',
  /** Label for when the action of the change was to set something that was previously empty, eg a field was given a value, an array item was added, an asset was selected or similar */
  'changes.added-label': 'เพิ่ม',
  /** Array diff: An item was added in a given position (`{{position}}`) */
  'changes.array.item-added-in-position': 'เพิ่มในตำแหน่ง {{position}}',
  'changes.array.item-moved_down_other': 'ย้ายลง {{count}} ตำแหน่ง',
  /**
   * Array diff: An item was moved within the array.
   * Receives `{{count}}` representing number of positions it moved.
   * Context is the direction of the move, either `up` or `down`.
   */
  'changes.array.item-moved_up_other': 'ย้ายขึ้น {{count}} ตำแหน่ง',
  /** Array diff: An item was removed from a given position (`{{position}}`) */
  'changes.array.item-removed-from-position': 'ลบออกจากตำแหน่ง {{position}}',
  /** Accessibility label for the "change bar" shown when there are edits on a field-level */
  'changes.change-bar.aria-label': 'ตรวจสอบการเปลี่ยนแปลง',
  /** Label for when the action of the change was _not_ an add/remove, eg a text field changed value, an image was changed from one asset to another or similar */
  'changes.changed-label': 'เปลี่ยนแปลง',
  /** Label and text for tooltip that indicates the authors of the changes */
  'changes.changes-by-author': 'การเปลี่ยนแปลงโดย',
  /** Additional text shown in development mode when a diff component crashes during rendering */
  'changes.error-boundary.developer-info': 'ตรวจสอบคอนโซลนักพัฒนาเพื่อข้อมูลเพิ่มเติม',
  /** Text shown when a diff component crashes during rendering, triggering the error boundary */
  'changes.error-boundary.title': 'การแสดงการเปลี่ยนแปลงในฟิลด์นี้ทำให้เกิดข้อผิดพลาด',
  'changes.error-description': 'เราไม่สามารถโหลดการเปลี่ยนแปลงสำหรับเอกสารนี้',
  /** Error title when changes could not be loaded */
  'changes.error-title': 'เกิดข้อผิดพลาดบางอย่าง',
  /** Error message shown when the value of a field is not the expected one */
  'changes.error.incorrect-type-message':
    'ข้อผิดพลาดของค่า: ค่าเป็นประเภท "<code>{{actualType}}</code>", คาดหวัง "<code>{{expectedType}}</code>"',
  /** File diff: Fallback title for the meta info section when there is no original filename to use  */
  'changes.file.meta-info-fallback-title': 'ไม่มีชื่อ',
  /** The base-variant mark's tooltip, before the chips naming the base variant and the compared version: "Differs from [Default] [Draft]" */
  'changes.from-base-variant.differs-from': 'แตกต่างจาก',
  /** The label displayed to indicate a document's value is different to its base variant. */
  'changes.from-base-variant.label': 'เปลี่ยนแปลงจากตัวแปรพื้นฐาน',
  /** In the comparison view, the field mark's tooltip chip naming the version the field is compared with: "Differs from [Reference]" */
  'changes.from-reference.reference': 'ข้อมูลอ้างอิง',
  /** Image diff: Text shown in tooltip when hovering hotspot that has changed in diff view */
  'changes.image.crop-changed': 'การครอบตัดเปลี่ยนแปลง',
  /** Image diff: Text shown if the previous image asset was deleted (shouldn't theoretically happen) */
  'changes.image.deleted': 'ลบภาพ',
  /** Image diff: Text shown if the image failed to be loaded when previewing it */
  'changes.image.error-loading-image': 'เกิดข้อผิดพลาดในการโหลดภาพ',
  /** Image diff: Text shown in tooltip when hovering hotspot that has changed in diff view */
  'changes.image.hotspot-changed': 'จุดฮอตสปอตมีการเปลี่ยนแปลง',
  /** Image diff: Fallback title for the meta info section when there is no original filename to use  */
  'changes.image.meta-info-fallback-title': 'ไม่มีชื่อ',
  /** Image diff: Text shown if no asset has been set for the field (but has metadata changes) */
  'changes.image.no-asset-set': 'ไม่ได้ตั้งค่าภาพ',
  /** Image diff: Text shown when the from/to state has/had no image */
  'changes.image.no-image-placeholder': '(ไม่มีภาพ)',
  /** Label for the "from" value in the change inspector */
  'changes.inspector.from-label': 'จาก',
  /** Label for the "meta" (field path, action etc) information in the change inspector */
  'changes.inspector.meta-label': 'เมตา',
  /** Label for the "to" value in the change inspector */
  'changes.inspector.to-label': 'ไปยัง',
  /** Loading author of change in the differences tooltip in the review changes pane */
  'changes.loading-author': 'กำลังโหลด…',
  /** Loading changes in Review Changes Pane */
  'changes.loading-changes': 'กำลังโหลดการเปลี่ยนแปลง…',
  /** Error message shown when the document revision could not be found */
  'changes.missing-since-document-error':
    'เราไม่พบการแก้ไขเอกสารที่มี ID: <code>{{revisionId}}</code> ซึ่งคุณพยายามเปรียบเทียบ <Break/> ซึ่งอาจเป็นเพราะนโยบายการเก็บประวัติของแผนของคุณ <Break/> โปรดเลือกรายการ <strong>จาก</strong> อื่น',
  /** No Changes description in the Review Changes pane */
  'changes.no-changes-description':
    'แก้ไขเอกสารหรือเลือกเวอร์ชันที่เก่ากว่าในไทม์ไลน์เพื่อดูรายการการเปลี่ยนแปลงที่ปรากฏในแผงนี้',
  /** No Changes title in the Review Changes pane */
  'changes.no-changes-title': 'ไม่มีการเปลี่ยนแปลง',
  'changes.not-selectable': 'ไม่สามารถเลือกเหตุการณ์นี้ได้',
  /** Portable Text diff: An annotation was added */
  'changes.portable-text.annotation_added': 'เพิ่มการอ้างอิง',
  /** Portable Text diff: An annotation was changed */
  'changes.portable-text.annotation_changed': 'เปลี่ยนการอ้างอิง',
  /** Portable Text diff: An annotation was removed */
  'changes.portable-text.annotation_removed': 'ลบการอ้างอิง',
  /** Portable Text diff: An annotation was left unchanged */
  'changes.portable-text.annotation_unchanged': 'การอ้างอิงไม่เปลี่ยนแปลง',
  /** Portable Text diff: A block changed from one style to another (eg `normal` to `h1` or similar) */
  'changes.portable-text.block-style-changed': 'เปลี่ยนสไตล์บล็อกจาก "{{fromStyle}}" เป็น "{{toStyle}}"',
  /** Portable Text diff: Change formatting of text (setting/unsetting marks, eg bold/italic etc) */
  'changes.portable-text.changed-formatting': 'เปลี่ยนการจัดรูปแบบ',
  /** Portable Text diff: An empty inline object is part of a change */
  'changes.portable-text.empty-inline-object': 'วัตถุอินไลน์ว่างเปล่า {{inlineObjectType}}',
  /** Portable Text diff: An empty object is the result of adding/removing an annotation */
  'changes.portable-text.empty-object-annotation': 'วัตถุว่างเปล่า {{annotationType}}',
  /** Portable Text diff: Added a block containing no text (eg empty block) */
  'changes.portable-text.empty-text_added': 'เพิ่มข้อความว่างเปล่า',
  /** Portable Text diff: Changed a block that contained no text (eg empty block) */
  'changes.portable-text.empty-text_changed': 'เปลี่ยนข้อความว่างเปล่า',
  /** Portable Text diff: Removed a block containing no text (eg empty block) */
  'changes.portable-text.empty-text_removed': 'ลบข้อความว่างเปล่า',
  /** Portable Text diff: An inline object was added */
  'changes.portable-text.inline-object_added': 'เพิ่มวัตถุอินไลน์',
  /** Portable Text diff: An inline object was changed */
  'changes.portable-text.inline-object_changed': 'เปลี่ยนวัตถุอินไลน์',
  /** Portable Text diff: An inline object was removed */
  'changes.portable-text.inline-object_removed': 'ลบออบเจ็กต์อินไลน์',
  /** Portable Text diff: An inline object was left unchanged */
  'changes.portable-text.inline-object_unchanged': 'ออบเจ็กต์อินไลน์ที่ไม่มีการเปลี่ยนแปลง',
  /** Portable Text diff: Added a chunk of text */
  'changes.portable-text.text_added': 'เพิ่มข้อความ',
  /** Portable Text diff: Removed a chunk of text */
  'changes.portable-text.text_removed': 'ลบข้อความ',
  /** Portable Text diff: Annotation has an unknown schema type */
  'changes.portable-text.unknown-annotation-schema-type': 'ประเภทสคีมาที่ไม่รู้จัก',
  /** Portable Text diff: Inline object has an unknown schema type */
  'changes.portable-text.unknown-inline-object-schema-type': 'ประเภทสคีมาของออบเจ็กต์อินไลน์ที่ไม่รู้จัก',
  /** Label for when the action of the change was a removal, eg a field was cleared, an array item was removed, an asset was deselected or similar */
  'changes.removed-label': 'ถูกลบ',
  /** Same Revision Selected description in the Review Changes pane */
  'changes.same-revision-selected-description':
    'คุณเลือกการแก้ไข <strong>จาก</strong> และ <strong>ไปยัง</strong> เป็นรายการเดียวกัน โปรดเลือกการแก้ไขที่ต่างกันเพื่อเปรียบเทียบการเปลี่ยนแปลงระหว่างกัน',
  /** Same Revision Selected title in the Review Changes pane */
  'changes.same-revision-selected-title': 'เลือกการแก้ไขเดียวกัน',
  /** Title for the Review Changes pane */
  'changes.title': 'ตรวจสอบการเปลี่ยนแปลง',
  /** Shown above raw JSON diff for document fields that are not defined in the schema */
  'changes.unknown-schema-field.description': 'ฟิลด์นี้ไม่ได้ถูกกำหนดไว้ในสคีมา ค่าต่างๆ จะแสดงในรูปแบบ JSON',
  /**The title that will be shown in the badge inside the events when the item is a draft */
  'changes.versions.draft': 'ร่าง',

  /** --- Common components --- */
  /** Tooltip text for context menu buttons */
  'common.context-menu-button.tooltip': 'แสดงเพิ่มเติม',
  /** Default text for dialog cancel button */
  'common.dialog.cancel-button.text': 'ยกเลิก',
  /** Default text for dialog confirm button */
  'common.dialog.confirm-button.text': 'ยืนยัน',
  /** Default text in shared error text */
  'common.error': 'ข้อผิดพลาด',
  /** Default text in shared loader text / spinner lockup */
  'common.loading': 'กำลังโหลด',
  /** The description of the reconnecting toast, explaining why documents can't be edited */
  'common.reconnecting.toast.description': 'เอกสารจะเป็นแบบอ่านอย่างเดียวจนกว่าจะเชื่อมต่อได้อีกครั้ง',
  /** The title of the reconnecting toast */
  'common.reconnecting.toast.title': 'กำลังพยายามเชื่อมต่อ…',

  /** Tooltip when a variant has more than one condition that is not in the configured list. */
  'conditions.mismatch.multiple':
    'variant นี้ใช้เงื่อนไขที่ไม่ได้ถูกกำหนดค่าไว้อีกต่อไป แก้ไข variant เพื่อแก้ไขปัญหานี้',
  /** Tooltip when a stored condition key is not in the configured list. */
  'conditions.mismatch.unknown-key':
    'เงื่อนไข "{{key}}" ไม่อยู่ในรายการที่กำหนดค่าไว้ แก้ไข variant เพื่อแก้ไขปัญหานี้',
  /** Tooltip when a stored condition value is not in the configured list for that key. */
  'conditions.mismatch.unknown-value':
    'ค่า "{{value}}" ไม่ถูกต้องสำหรับ "{{key}}" แก้ไข variant เพื่อแก้ไขปัญหานี้',

  /** --- Configuration issues --- */
  /** Default label text on configuration issues button */
  'configuration-issues.button.label': 'ปัญหาการตั้งค่า',
  /** Tooltip displayed on configuration issues button */
  'configuration-issues.button.tooltip': 'พบปัญหาการตั้งค่า',

  /** The name of Content Agent, the product. */
  'content-agent': 'Content Agent',

  /** --- Content Variants open beta feedback --- */
  /** The label and tooltip for the icons that open the Content Variants feedback dialog */
  'content-variants.feedback.action': 'ส่งความคิดเห็นถึง Sanity',
  /** The question in the Content Variants feedback dialog that asks how easy the feature is to use */
  'content-variants.feedback.sentiment-label':
    'การสร้างและจัดการเวอร์ชันและตัวแปรของเอกสารง่ายหรือยากเพียงใด',
  /** The title of the Content Variants feedback dialog */
  'content-variants.feedback.title': 'แชร์ความคิดเห็นกับ Sanity เกี่ยวกับเวอร์ชันและตัวแปร',

  /** The fallback title for an ordering menu item if no localized titles are provided. */
  'default-menu-item.fallback-title': 'เรียงตาม {{title}}',

  /** Title for the default ordering/SortOrder if no orderings are provided and the caption field is found */
  'default-orderings.caption': 'เรียงตามคำบรรยาย',
  /** Title for the default ordering/SortOrder if no orderings are provided and the description field is found */
  'default-orderings.description': 'เรียงตามคำอธิบาย',
  /** Title for the default ordering/SortOrder if no orderings are provided and the header field is found */
  'default-orderings.header': 'เรียงตามส่วนหัว',
  /** Title for the default ordering/SortOrder if no orderings are provided and the heading field is found */
  'default-orderings.heading': 'เรียงตามหัวข้อ',
  /** Title for the default ordering/SortOrder if no orderings are provided and the label field is found */
  'default-orderings.label': 'เรียงตามป้ายกำกับ',
  /** Title for the default ordering/SortOrder if no orderings are provided and the name field is found */
  'default-orderings.name': 'เรียงตามชื่อ',
  /** Title for the default ordering/SortOrder if no orderings are provided and the title field is found */
  'default-orderings.title': 'เรียงตามชื่อเรื่อง',

  /** Toast shown when the command that registers a self-hosted studio is copied */
  'deploy-studio-command.copied': 'คัดลอกคำสั่งแล้ว',
  /** Button that copies the command that registers a self-hosted studio */
  'deploy-studio-command.copy': 'คัดลอกคำสั่ง',
  /** Toast shown when the command that registers a self-hosted studio fails to copy */
  'deploy-studio-command.copy-failed': 'ไม่สามารถคัดลอกคำสั่งได้',
  /** Description of the toast shown when the command that registers a self-hosted studio fails to copy */
  'deploy-studio-command.copy-failed.description': 'เลือกคำสั่งแล้วคัดลอกด้วยตัวเอง',

  /** Menu item that opens Studio diagnostics */
  'diagnostics.menu-item': 'การวินิจฉัย',

  /** Label for action that closes divergence inspector */
  'divergence.action.close.label': 'ปิด',
  /** Label for action that marks divergence as resolved */
  'divergence.action.markResolved.label': 'ละเว้น',
  /** Label for action that moves inspector to the next divergence in the document */
  'divergence.action.next.label': 'ถัดไป',
  /** Label for action that moves inspector to the previous divergence in the document */
  'divergence.action.previous.label': 'ก่อนหน้า',
  /** Label for action that replaces the node's value in the current version with its latest value in the upstream version */
  'divergence.action.takeFromUpstream.label': 'คัดลอกจากฐาน',
  /** Verb to describe the node's value changed */
  'divergence.effect.changed': 'เปลี่ยนแปลงแล้ว',
  /** Summary of the change that occurred */
  'divergence.effect.summary': '{{title}} {{effect}} ใน {{versionName}} เวอร์ชัน',
  /** Description of the position of the current divergence being inspected, compared to the total count of divergences */
  'divergence.pagination': undefined, // '{{position}} of {{count}}'
  /** Label for divergences in multiple nodes */
  /** Label for divergence in a single node */
  'divergence.unresolved-divergence_other':
    '{{count}} การเปลี่ยนแปลงที่ยังไม่ได้รับการแก้ไขใน {{versionName}} เวอร์ชัน',

  /** --- Document inventory --- */
  /** The label for the button that opens the document group inventory */
  'document-group-inventory.action.manage-versions': 'จัดการเวอร์ชัน',
  /**
   * The label used in the feedback dialog asking how easy the document group inventory is to use
   * @deprecated no longer in use
   */
  'document-group-inventory.feedback.sentiment-label': 'คลังเวอร์ชันใหม่ใช้งานง่ายหรือยากเพียงใด?',
  /** The question in the version inventory's feedback dialog in a studio without Content Variants */
  'document-group-inventory.feedback.versions-sentiment-label':
    'การสร้างและจัดการเวอร์ชันของเอกสารง่ายหรือยากเพียงใด',
  /** The title of the version inventory's feedback dialog in a studio without Content Variants */
  'document-group-inventory.feedback.versions-title': 'แชร์ความคิดเห็นกับ Sanity เกี่ยวกับเวอร์ชัน',
  /** The label for the input that filters the variants in the document group inventory */
  'document-group-inventory.filter-string.label': 'กรอง {{subject}}',
  /** The title of the document group inventory panel, in its header */
  'document-group-inventory.panel-title': 'รายการเอกสาร',
  /** The document inventory title (singular) */
  'document-group-inventory.title': undefined, // '{{count}} {{subject}}'
  /** The document inventory title (plural) */
  'document-group-inventory.title_other': '{{count}} {{subject}}',
  /** The label text that indicates an item in the document group inventory is currently being viewed */
  'document-group-inventory.viewing-item-label': 'กำลังแก้ไข',

  /** --- Document group --- */
  /** The label given to a document group's base variant */
  'document-group.base-variant': 'ค่าเริ่มต้น',
  /** The button in the inventory's action bar that clears the selection */
  'document-group.clear-selection': 'ล้าง',
  /** The text of the actions that open the variant creation form and confirm the creation */
  'document-group.create-variant': 'สร้างเวอร์ชัน',
  /**
   * Describes the variant creation form's picker for the version the new variant starts from
   * @deprecated no longer in use
   */
  'document-group.create-variant.base-description': 'เริ่มต้นจากอะไร',
  /**
   * The label of the variant creation form's picker for the version the new variant starts from
   * @deprecated no longer in use
   */
  'document-group.create-variant.base-label': 'เอกสาร',
  /** An option of the variant creation form's picker for the version to start from, while Content Variants is switched on: the version's variant and the draft, release or published bundle it is in */
  'document-group.create-variant.base-option': '{{variantName}} · {{bundleName}}',
  /**
   * The default option of the variant creation form's picker for the version to start from, listed first: the version nearest to the picked variant and target, resolved when the version is created
   * @deprecated no longer in use
   */
  'document-group.create-variant.base-option-nearest': 'เวอร์ชันที่ใกล้ที่สุด',
  /** The text of the button that closes the variant creation form without creating anything */
  'document-group.create-variant.cancel-button.text': 'ยกเลิก',
  /**
   * The text of the button that creates the variant picked in the variant creation form
   * @deprecated no longer in use: the form's confirm button reads `document-group.create-variant`
   */
  'document-group.create-variant.confirm': 'สร้างตัวแปร',
  /** The header of the variant creation form. `<DocumentTitle/>` is the title of the document the variant is created for */
  'document-group.create-variant.description': 'เวอร์ชันใหม่ของ <DocumentTitle/>',
  /** Placeholder of the filter input in the variant creation form's pickers */
  'document-group.create-variant.filter-placeholder': 'ค้นหา',
  /** The tooltip of the info button after the "Start from" title in the variant creation form: what the new version copies */
  'document-group.create-variant.form.base-info': 'เลือกเวอร์ชันที่จะคัดลอก แล้วเปลี่ยนเฉพาะส่วนที่ควรต่างออกไป',
  /** The accessible name of the info button after the "Start from" title in the variant creation form */
  'document-group.create-variant.form.base-info-label': 'เกี่ยวกับ เริ่มจาก',
  /** The title of the variant creation form's picker for the version the new variant starts from */
  'document-group.create-variant.form.base-label': 'เริ่มจาก',
  /** The second line of the Drafts row in the variant creation form's "Add to" picker when the picked variant already has a draft, so Drafts cannot be picked */
  'document-group.create-variant.form.drafts-taken': 'มีฉบับร่างอยู่แล้ว',
  /** The second line of the Published row in the variant creation form's "Add to" picker (a workspace with drafts off) when the picked variant is already published, so Published cannot be picked */
  'document-group.create-variant.form.published-taken': 'เผยแพร่แล้ว',
  /** The hint of the variant creation form's picker for the draft or release, shown while nothing is picked */
  'document-group.create-variant.form.target-hint': 'เลือกว่าจะไปอยู่ที่ใด',
  /** The tooltip of the info button after the "Add to" title in the variant creation form: where the new version goes and when it is published */
  'document-group.create-variant.form.target-info': 'ฉบับร่างหรือรีลีสที่เวอร์ชันนี้จะเข้าร่วม',
  /** The accessible name of the info button after the "Add to" title in the variant creation form */
  'document-group.create-variant.form.target-info-label': 'เกี่ยวกับ เพิ่มไปยัง',
  /** The tooltip of the info button after the "Add to" title in a studio with content releases off */
  'document-group.create-variant.form.target-info-no-releases': 'ฉบับร่างที่เวอร์ชันนี้จะเข้าร่วม',
  /** The tooltip of the info button after the "Add to" title in a studio with drafts off, where the new version is published */
  'document-group.create-variant.form.target-info-published': 'เผยแพร่แล้ว หรือรีลีสที่เวอร์ชันนี้จะเข้าร่วม',
  /** The tooltip of the info button after the "Add to" title in a studio with drafts and content releases off */
  'document-group.create-variant.form.target-info-published-no-releases': 'เวอร์ชันนี้เผยแพร่แล้ว',
  /** The title of the variant creation form's picker for the draft or release to create the variant in */
  'document-group.create-variant.form.target-label': 'เพิ่มไปยัง',
  /** The hint of the variant creation form's picker for the variant definition, shown while nothing is picked */
  'document-group.create-variant.form.variant-hint': 'เลือกว่าใครจะเห็น',
  /** The tooltip of the info button after the "Variant" title in the variant creation form: who sees the new version */
  'document-group.create-variant.form.variant-info': 'กลุ่มเป้าหมายของเวอร์ชันนี้',
  /** The accessible name of the info button after the "Variant" title in the variant creation form */
  'document-group.create-variant.form.variant-info-label': 'เกี่ยวกับ Variant',
  /**
   * Describes the variant creation form's picker for the draft or release to create the variant in
   * @deprecated no longer in use
   */
  'document-group.create-variant.target-description': 'อยู่ที่ไหน',
  /**
   * The label of the variant creation form's picker for the draft or release to create the variant in
   * @deprecated no longer in use
   */
  'document-group.create-variant.target-label': 'เป้าหมาย',
  /**
   * Describes the variant creation form's picker for the variant definition to create
   * @deprecated no longer in use
   */
  'document-group.create-variant.variant-description': 'ใครเห็นเวอร์ชันนี้',
  /** The label of the variant creation form's picker for the variant definition to create */
  'document-group.create-variant.variant-label': 'Variant',
  /** The text in the "Cancel" button in the confirm delete dialog that cancels the action */
  'document-group.delete.cancel-button.text': 'ยกเลิก',
  /** Used in `document-group.delete.cdr-summary.title` */
  'document-group.delete.cdr-summary.document-count_other': '{{count}} เอกสาร',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_other': 'Datasets: {{datasets}}',
  /** The text that appears in the subtitle `<summary>` that lists the datasets below the title */
  'document-group.delete.cdr-summary.subtitle_unavailable_other': 'dataset ที่ไม่พร้อมใช้งาน',
  /** The text that appears in the title `<summary>` that includes the list of CDRs (plural) */
  /** The text that appears in the title `<summary>` that includes the list of CDRs (singular) */
  'document-group.delete.cdr-summary.title_other': '{{documentCount}} ใน {{count}} datasets',
  /** Appears when hovering over the copy button to copy */
  'document-group.delete.cdr-table.copy-id-button.tooltip': 'คัดลอก ID ไปยังคลิปบอร์ด',
  /** The header for the dataset column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.dataset.label': 'Dataset',
  /** The header for the document ID column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.document-id.label': 'Document ID',
  /** The toast title when the copy button has been clicked but copying failed */
  'document-group.delete.cdr-table.id-copied-toast.title-failed': 'ไม่สามารถคัดลอก document ID ได้',
  /** The header for the project ID column in the list of cross-dataset references found */
  'document-group.delete.cdr-table.project-id.label': 'Project ID',
  /** The label given to the delete action */
  'document-group.delete.confirm-button.text': 'ลบ',
  /** The message shown after deletion fails */
  'document-group.delete.error.message':
    'เกิดข้อผิดพลาดขณะพยายามลบเอกสารนี้ โดยปกติหมายความว่ามีเอกสารอื่นที่อ้างอิงถึงเอกสารนี้อยู่',
  /** Shown if there are references to other documents but the user does not have the permission to see the relevant document IDs */
  'document-group.delete.other-reference-count.title_other': '{{count}} การอ้างอิงอื่นๆ ที่ไม่แสดง',
  /** Text in the tooltip of this component if hovering over the info icon */
  'document-group.delete.other-reference-count.tooltip':
    'เราไม่สามารถแสดงข้อมูลเมตาสำหรับการอ้างอิงเหล่านี้ได้ เนื่องจากไม่มี access token สำหรับ dataset ที่เกี่ยวข้อง',
  /** Appears when unable to render a document preview in the referring document list */
  'document-group.delete.preview-item.preview-unavailable.subtitle': 'ID: {{documentId}}',
  /** Appears when unable to render a document preview in the referring document list */
  'document-group.delete.preview-item.preview-unavailable.title': 'ไม่สามารถแสดงตัวอย่างได้',
  /** Tells the user the count of how many other referring documents there are before listing them. (plural) */
  /** Tells the user the count of how many other referring documents there are before listing them. (singular) */
  'document-group.delete.referring-document-count.text_other':
    '{{count}} เอกสารอ้างอิงถึง "<DocumentTitle/>"',
  /** Describes the list of documents that refer to the one trying to be deleted (delete) */
  'document-group.delete.referring-documents-descriptor.text':
    'คุณอาจไม่สามารถลบ "<DocumentTitle/>" ได้ เนื่องจากเอกสารต่อไปนี้อ้างอิงถึงเอกสารนั้น:',
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (plural) */
  /** Header of the delete dialog. `count` controls pluralization; `subject` is a translated noun (see `document-group.subject.*`) (singular) */
  'document-group.delete.title_other': 'ลบ {{count}} {{subject}}',
  /** The label for the action that clears every selected variant in the document group inventory */
  'document-group.deselect-all': 'ยกเลิกการเลือกทั้งหมด',
  /** An audience row in the versions flyout, detail: when the audience was last edited, for one that was never published ("edited 2 hr ago") */
  'document-group.flyout.audience.detail.edited': 'แก้ไขเมื่อ {{date}}',
  /** An audience row in the versions flyout, detail: the unscheduled release the audience is waiting in, for one that was never published */
  'document-group.flyout.audience.detail.in-release': 'ใน {{releaseTitle}}',
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (plural) */
  /** An audience row in the versions flyout, detail: how many other releases the audience is in (singular) */
  'document-group.flyout.audience.detail.more-releases_other': '+{{count}} releases',
  /** An audience row in the versions flyout, detail: the release the audience is waiting in has no publish time */
  'document-group.flyout.audience.detail.no-date-set': 'ไม่ได้กำหนดวันที่',
  /** An audience row in the versions flyout, detail: the audience also has a draft, which does not go out with the scheduled release */
  'document-group.flyout.audience.detail.unpublished-edits': 'การแก้ไขที่ยังไม่ได้เผยแพร่',
  /** An audience row in the versions flyout, lead: the audience was never published and goes live for the first time when a scheduled release publishes. `date` is the release's publish time */
  'document-group.flyout.audience.lead.first-publish-scheduled': 'กำหนดเผยแพร่ครั้งแรก {{date}}',
  /** An audience row in the versions flyout, lead: nothing is live for this audience yet */
  'document-group.flyout.audience.lead.not-published-yet': 'ยังไม่ได้เผยแพร่',
  /** An audience row in the versions flyout, lead: published, nothing pending. `date` is a relative time ("3 wk ago") */
  'document-group.flyout.audience.lead.published': 'เผยแพร่เมื่อ {{date}}',
  /** An audience row in the versions flyout, lead: a draft that is not published yet */
  'document-group.flyout.audience.lead.unpublished-edits': 'การแก้ไขที่ยังไม่ได้เผยแพร่',
  /** An audience row in the versions flyout, lead: what is published changes when a scheduled release publishes. `date` is the release's publish time */
  'document-group.flyout.audience.lead.update-scheduled': 'กำหนดอัปเดต {{date}}',
  /** An audience row in the versions flyout, lead: a published audience has an update in a release with no publish time */
  'document-group.flyout.audience.lead.update-waiting': 'การอัปเดตรออยู่ใน {{releaseTitle}}',
  /** An audience row in the versions flyout, lead: a scheduled release with this audience in it has gone out. `date` is a relative time ("2 hr ago") */
  'document-group.flyout.audience.lead.updated': 'อัปเดตเมื่อ {{date}}',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: one person is editing that audience */
  'document-group.flyout.avatars.one': '{{displayName}} กำลังแก้ไข',
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (plural) */
  /** Tooltip and accessible name of the avatars on a row of the versions flyout: more than one person is editing that audience. `count` is the number of other people (singular) */
  'document-group.flyout.avatars.other_other': '{{displayName}} และอีก {{count}} คนกำลังแก้ไข',
  /** The count at the end of the versions flyout's last row, when the flyout lists only its first audiences: how many it does not show */
  'document-group.flyout.footer.hidden-count': undefined, // '+{{count}}'
  /** The accessible name of that count (plural) */
  /** The accessible name of that count (singular) */
  'document-group.flyout.footer.hidden-count.aria-label_other': 'อีก {{count}}',
  /** The last row of the versions flyout on a document list row, when the inventory has more than the flyout shows: opens the document group inventory */
  'document-group.flyout.manage-all-versions': 'จัดการเวอร์ชันทั้งหมด',
  /** Accessible name of the versions flyout on a document list row */
  'document-group.flyout.title': 'เวอร์ชัน',
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (several versions) */
  /** Accessible summary of a search result's or reference preview's status marks, while the document group inventory is enabled (one version) */
  'document-group.marks.label_other': '{{count}} เวอร์ชัน',
  /** The action in the header of a scheduled release's set in the inventory: opens a dialog that unschedules the release */
  'document-group.release.unschedule.action': 'ยกเลิกการตั้งเวลา',
  /** The confirm button of that dialog */
  'document-group.release.unschedule.confirm': 'ยกเลิกการตั้งเวลาเผยแพร่รีลีส',
  /** The text of that dialog: unscheduling acts on every document in the release */
  'document-group.release.unschedule.description':
    'เอกสารทุกฉบับในรีลีสนี้จะถูกยกเลิกการตั้งเวลา ไม่ใช่เฉพาะฉบับนี้ คุณสามารถตั้งเวลาเผยแพร่รีลีสอีกครั้งได้จาก Releases',
  /** The toast when unscheduling a release from the inventory fails. `title` is the release's title */
  'document-group.release.unschedule.error': 'ไม่สามารถยกเลิกการตั้งเวลา {{title}} ได้',
  /** The title of the dialog that unschedules a release from the inventory. `title` is the release's title */
  'document-group.release.unschedule.title': 'ยกเลิกการตั้งเวลา {{title}} หรือไม่?',
  /** The tooltip of that action */
  'document-group.release.unschedule.tooltip': 'ยกเลิกการตั้งเวลารีลีสเพื่อให้แก้ไขเวอร์ชันของรีลีสได้',
  /** The action in the header of a scheduled draft's set in the inventory: opens a dialog that pauses its schedule, as Studio calls unscheduling a scheduled draft */
  'document-group.scheduled-draft.pause.action': 'หยุดชั่วคราว',
  /** The confirm button of that dialog */
  'document-group.scheduled-draft.pause.confirm': 'หยุดการตั้งเวลาชั่วคราว',
  /** The text of that dialog: only this document is affected, and the publish date is kept */
  'document-group.scheduled-draft.pause.description':
    'เอกสารนี้จะไม่ถูกตั้งเวลาอีกต่อไป วันที่เผยแพร่จะยังคงอยู่ คุณจึงสามารถตั้งเวลาอีกครั้งได้จาก Scheduled drafts',
  /** The toast when pausing a scheduled draft from the inventory fails */
  'document-group.scheduled-draft.pause.error': 'ไม่สามารถหยุดการเผยแพร่ตามเวลาที่ตั้งไว้ชั่วคราวได้',
  /** The title of the dialog that pauses a scheduled draft from the inventory */
  'document-group.scheduled-draft.pause.title': 'หยุดการเผยแพร่ตามเวลาที่ตั้งไว้ชั่วคราวหรือไม่?',
  /** The tooltip of that action */
  'document-group.scheduled-draft.pause.tooltip': 'หยุดการตั้งเวลาชั่วคราวเพื่อให้แก้ไขเอกสารนี้ได้',
  /** The action in the header of a paused scheduled draft's set in the inventory: opens the schedule dialog to schedule it again */
  'document-group.scheduled-draft.schedule.action': 'ตั้งเวลา',
  /** The toast when scheduling a paused scheduled draft from the inventory fails */
  'document-group.scheduled-draft.schedule.error': 'ไม่สามารถตั้งเวลาเผยแพร่ได้',
  /** The tooltip of that action */
  'document-group.scheduled-draft.schedule.tooltip': 'ตั้งเวลาเผยแพร่เอกสารนี้อีกครั้ง',
  /** The tooltip of that action while the version has validation errors, which keep it from being scheduled */
  'document-group.scheduled-draft.schedule.validation-errors':
    'แก้ไขข้อผิดพลาดในการตรวจสอบของเวอร์ชันนี้ก่อนตั้งเวลา',
  /** The number of variants currently selected in the document group inventory */
  /** Accessible name of a group checkbox in the document group inventory, which selects every version in the group */
  'document-group.select-group': 'เลือกทั้งหมดใน {{name}}',
  /** Accessible name of a version's checkbox in the document group inventory */
  'document-group.select-version': 'เลือก {{name}}',
  /** Why a version in a scheduled draft (a release of one document) cannot be selected for deletion in the document group inventory */
  'document-group.select.blocked.scheduled-draft':
    'ตั้งเวลาเผยแพร่แล้ว · หยุดการตั้งเวลาชั่วคราวเพื่อแก้ไขเวอร์ชันนี้',
  /** The tooltip on the lock of a set header whose scheduled draft is scheduled, so none of its versions can be selected */
  'document-group.select.blocked.scheduled-draft-group':
    'ตั้งเวลาเผยแพร่แล้ว · หยุดการตั้งเวลาชั่วคราวเพื่อแก้ไขเวอร์ชันเหล่านี้',
  /** Why a version in a scheduled release cannot be selected for deletion in the document group inventory */
  'document-group.select.blocked.scheduled-release': 'ตั้งเวลาแล้ว · ยกเลิกการตั้งเวลารีลีสเพื่อแก้ไขเวอร์ชันนี้',
  /** The tooltip on the lock of a set header whose release is scheduled, so none of its versions can be selected */
  'document-group.select.blocked.scheduled-release-group':
    'ตั้งเวลาแล้ว · ยกเลิกการตั้งเวลารีลีสเพื่อแก้ไขเวอร์ชันเหล่านี้',
  /**
   * The second line of a set header in the document group inventory when none of its versions can be selected because its release is scheduled. Short, so it fits the narrow panel; the checkbox's tooltip has the full reason
   * @deprecated no longer in use
   */
  'document-group.select.blocked.scheduled-release-note': 'ตั้งเวลาแล้ว จึงแก้ไขไม่ได้',
  /** The number of variants currently selected in the document group inventory */
  'document-group.selected-count': undefined, // '{{count}} selected'
  /** Last line of the document versions popover, counting the versions it does not list (plural) */
  /** Last line of the document versions popover, counting the versions it does not list (singular) */
  'document-group.status.more_other': 'และอีก {{count}} เวอร์ชัน',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (singular) */
  'document-group.subject.variant_other': 'variants',
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (plural) */
  /** Translated noun used as the `{{subject}}` value in document group strings such as `document-group.delete.title` (singular) */
  'document-group.subject.version_other': 'เวอร์ชัน',
  /** A version that was never published: its status line, with `status` the usual edited text, followed by a note */
  'document-group.version.not-published-yet': '{{status}} · ยังไม่ได้เผยแพร่',
  /**
   * The second line of the inventory's ghost row: in Drafts, the open audience has no draft yet, and
   * the first edit in the form creates it
   */
  'document-group.version.pending-draft': 'ยังไม่ได้สร้าง',
  /** The tooltip on the inventory's ghost row, which says how its draft gets created */
  'document-group.version.pending-draft.tooltip': 'แก้ไขฟอร์มเพื่อสร้างดราฟต์นี้',
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (plural) */
  /** Accessible name of the avatars on a version row in the document group inventory, naming the people who have that version open (singular) */
  'document-group.version.presence_other': '{{names}} เปิดเวอร์ชันนี้อยู่',
  /** The label text that indicates a version in the document group is served for the selected perspective and variant */
  'document-group.version.served': 'แสดงผลอยู่',
  /** The label text that indicates a base version in the document group is served because the selected variant has no version */
  'document-group.version.served-instead': 'แสดงผลแทน',
  /** The tooltip for the badges that indicate which version in the document group is served for the selected perspective and variant */
  'document-group.version.served.tooltip': 'ผู้เยี่ยมชมที่ตรงกับมุมมองที่เลือกจะเห็นเวอร์ชันนี้',

  /** Label to show in the document footer indicating the creation date of the document */
  'document-status.created': 'สร้างเมื่อ {{date}}',
  /** Label to show in the document status indicating the date of the status */
  'document-status.date': '{{date}}',
  /** Label to show in the document footer indicating the last edited date of the document */
  'document-status.edited': 'แก้ไข {{date}}',
  /** Label to show in the document footer status line when a document was last published */
  'document-status.last-published': 'เผยแพร่ครั้งล่าสุด',
  /** Label to show in the document footer indicating the document is not published*/
  'document-status.not-published': 'ไม่ได้เผยแพร่',
  /** Label to show in the document footer indicating the published date of the document */
  'document-status.published': 'เผยแพร่ {{date}}',
  /** Label to show in document versions status for a published (non-live-edit) document */
  'document-status.published-at': 'เผยแพร่แล้ว {{date}}',
  /** Label to show in the document footer indicating the revision from date of the document */
  'document-status.revision-from': 'การแก้ไขจาก <em>{{date}}</em>',
  /** Label to show in the document footer indicating that the revision was not found */
  'document-status.revision-not-found': 'ไม่พบการแก้ไข',
  /** Accessible label of the outline diamond on a document list row: the document has no version for the selected variant, so its status marks describe the Default version. `variant` is the variant's title */
  'document-status.variant-mark.no-version': 'ไม่มีเวอร์ชัน {{variant}} แสดงเวอร์ชันเริ่มต้น',
  /** Accessible label of the filled diamond on a document list row: the status marks describe the document's version for the selected variant. `variant` is the variant's title */
  'document-status.variant-mark.version': 'เวอร์ชัน {{variant}}',

  /** Toast description shown when saving changes is taking longer than expected */
  'document-store.slow-commit.description': 'การเปลี่ยนแปลงของคุณยังคงถูกบันทึกอยู่',
  /** Toast title shown when saving changes is taking longer than expected */
  'document-store.slow-commit.title': 'การบันทึกใช้เวลานานกว่าที่คาดไว้',

  /**
   * Toast description shown when a document's initial value could not be
   * resolved. Includes the underlying error message.
   */
  'document.initial-value.error.description': 'เอกสารถูกเปิดด้วยค่าว่าง {{errorMessage}}',
  /** Toast title shown when a document's initial value could not be resolved */
  'document.initial-value.error.title': 'ไม่สามารถกำหนดค่าเริ่มต้นได้',
  /** Label to indicate that a document type was not found */
  'document.type.not-found': 'ไม่พบประเภทเอกสาร "{{type}}"',

  /** Error message shown when an action cannot be performed */
  'errors.unable-to-perform-action': 'ไม่สามารถดำเนินการนี้ได้',

  /** The value of the <code>_key</code> property must be a unique string. */
  'form.error.duplicate-keys-alert.details.additional-description':
    'ค่าของคุณสมบัติ <code>_key</code> ต้องเป็นสตริงที่ไม่ซ้ำกัน',
  /** This usually happens when items are created using an API client, and the <code>_key</code> property of each elements has been generated non-uniquely. */
  'form.error.duplicate-keys-alert.details.description':
    'สิ่งนี้มักเกิดขึ้นเมื่อมีการสร้างรายการโดยใช้ไคลเอนต์ API และคุณสมบัติ <code>_key</code> ของแต่ละองค์ประกอบถูกสร้างขึ้นไม่เป็นเอกลักษณ์',
  /** Developer info */
  'form.error.duplicate-keys-alert.details.title': 'ข้อมูลสำหรับนักพัฒนา',
  /** Generate unique keys */
  'form.error.duplicate-keys-alert.generate-button.text': 'สร้างคีย์ที่ไม่ซ้ำกัน',
  /** Several items in this list share the same identifier (key). Every item must have an unique identifier. */
  'form.error.duplicate-keys-alert.summary':
    'หลายรายการในรายการนี้มีตัวระบุ (คีย์) เดียวกัน ทุกรายการต้องมีตัวระบุที่ไม่ซ้ำกัน',
  /** Non-unique keys */
  'form.error.duplicate-keys-alert.title': 'คีย์ที่ไม่เป็นเอกลักษณ์',
  /** Error text shown when a field with a given name cannot be found in the schema or is conditionally hidden but explicitly told to render  */
  'form.error.field-not-found':
    'ไม่พบฟิลด์ "{{fieldName}}" ในสมาชิก – ตรวจสอบว่าได้กำหนดไว้ในสคีมาและไม่ได้ถูกซ่อนไว้โดยเงื่อนไข',
  /** Add missing keys */
  'form.error.missing-keys-alert.add-button.text': 'เพิ่มคีย์ที่ขาดหายไป',
  /** The value of the <code>_key</code> property must be a unique string. */
  'form.error.missing-keys-alert.details.additional-description':
    'ค่าของคุณสมบัติ <code>_key</code> ต้องเป็นสตริงที่ไม่ซ้ำกัน',
  /** This usually happens when items are created using an API client, and the <code>_key</code> property has not been included. */
  'form.error.missing-keys-alert.details.description':
    'สิ่งนี้มักเกิดขึ้นเมื่อมีการสร้างรายการโดยใช้ไคลเอนต์ API และไม่ได้รวมคุณสมบัติ <code>_key</code>',
  /** Developer info */
  'form.error.missing-keys-alert.details.title': 'ข้อมูลสำหรับนักพัฒนา',
  /** Some items in the list are missing their keys. This must be fixed in order to edit the list. */
  'form.error.missing-keys-alert.summary': 'บางรายการในรายการนี้ขาดคีย์ ต้องแก้ไขเพื่อที่จะแก้ไขรายการ',
  /** Missing keys */
  'form.error.missing-keys-alert.title': 'คีย์ที่ขาดหายไป',
  /** This usually happens when items are created using an API client, or when a custom input component has added invalid data to the list. */
  'form.error.mixed-array-alert.details.description':
    'สิ่งนี้มักเกิดขึ้นเมื่อมีการสร้างรายการโดยใช้ไคลเอนต์ API หรือเมื่อคอมโพเนนต์อินพุตที่กำหนดเองได้เพิ่มข้อมูลที่ไม่ถูกต้องเข้าไปในรายการ',
  /** Developer info */
  'form.error.mixed-array-alert.details.title': 'ข้อมูลสำหรับนักพัฒนา',
  /**  Remove non-object values */
  'form.error.mixed-array-alert.remove-button.text': 'ลบค่าที่ไม่ใช่ออบเจ็กต์',
  /** Some items in this list are not objects. This must be fixed in order to edit the list. */
  'form.error.mixed-array-alert.summary': 'บางรายการในรายการนี้ไม่ใช่ออบเจ็กต์ ต้องแก้ไขเพื่อที่จะแก้ไขรายการ',
  /** Invalid list values */
  'form.error.mixed-array-alert.title': 'ค่าในรายการไม่ถูกต้อง',
  /** Error text shown when form is unable to find an array item at a given indexed path */
  'form.error.no-array-item-at-index':
    'ไม่พบรายการในอาร์เรย์ที่ดัชนี <code>{{index}}</code> ที่เส้นทาง <code>{{path}}</code>',
  /** Error text shown when form is unable to find an array item at a given keyed path */
  'form.error.no-array-item-at-key':
    'ไม่พบรายการในอาร์เรย์ที่มี `_key` <code>"{{key}}"</code> ที่เส้นทาง <code>{{path}}</code>',
  /** The title above the error call stack output related to the crash */
  'form.error.unhandled-runtime-error.call-stack.title': 'Call Stack:',
  /** The title above the error component stack provided by React's underlying ErrorBoundary component */
  'form.error.unhandled-runtime-error.component-stack.title': 'Component Stack:',
  /** The error message for the unhandled error that crashed the Input component during render */
  'form.error.unhandled-runtime-error.error-message': 'ข้อผิดพลาด: {{message}}',
  /** The title for the error card rendered inside a field in place of a crashing input */
  'form.error.unhandled-runtime-error.title': 'ข้อผิดพลาดที่ไม่ได้จัดการในระหว่างการทำงาน',
  /** Tooltip / accessible label for the field actions overflow menu button */
  'form.field.actions-menu.title': 'การดำเนินการของฟิลด์',
  /** Form field deprecated label */
  'form.field.deprecated-label': 'ล้าสมัย',
  /** Fallback title shown above field if it has no defined title */
  'form.field.untitled-field-label': 'ไม่มีชื่อ',
  /** Accessibility label for the icon that indicates the field has a validation error */
  'form.validation.has-error-aria-label': 'มีข้อผิดพลาด',
  /** Accessibility label for the icon that indicates the field has validation information */
  'form.validation.has-info-aria-label': 'มีข้อมูล',
  /** Accessibility label for the icon that indicates the field has a validation warning */
  'form.validation.has-warning-aria-label': 'มีคำเตือน',
  /** Text shown when summarizing validation information, when the field has one or more errors */
  'form.validation.summary.errors-count_other': '{{count}} ข้อผิดพลาด',
  /** Text shown when summarizing validation information, when the field has one or more warnings */
  'form.validation.summary.warnings-count_other': '{{count}} คำเตือน',

  /** Tooltip for free trial navbar button indicating remaining days */
  'free-trial.tooltip.days-count_other': 'เหลืออีก {{count}} วันในการทดลองใช้',
  /** Tooltip for free trial navbar button, once trial has ended */
  'free-trial.tooltip.trial-finished': 'อัพเกรดโปรเจคของคุณ',

  /**
   * Label for "contact sales" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.contact-sales': 'ติดต่อฝ่ายขาย',
  /**
   * Label for "help and support" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.help-and-support': 'ความช่วยเหลือและสนับสนุน',
  /**
   * Label for "join our community" call to action
   * These are titles for fallback links in the event the help & resources endpoint isn't able to be fetched
   */
  'help-resources.action.join-our-community': 'เข้าร่วมชุมชนของเรา',
  /** Information for what the latest sanity version is */
  'help-resources.latest-sanity-version': 'เวอร์ชันล่าสุดคือ {{latestVersion}}',
  /** Text for link to register a studio */
  'help-resources.register-studio': 'ลงทะเบียนสตูดิโอ',
  /** Explains the command in the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.description':
    'เรียกใช้คำสั่งนี้จากโฟลเดอร์โปรเจกต์ของ studio คำสั่งนี้จะลงทะเบียน studio กับโปรเจกต์ของคุณ เพิ่มลงใน Dashboard และ deploy schema ของ studio',
  /** Link to the docs from the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.learn-more': 'เรียนรู้เกี่ยวกับการลงทะเบียน studio',
  /** Title of the dialog that "Register studio" opens */
  'help-resources.register-studio-dialog.title': 'ลงทะเบียน studio นี้',
  /** Name of the sanity studio */
  'help-resources.studio': 'Sanity Studio',
  /** Menu item for registered studios (i.e. copies app id) */
  'help-resources.studio-app-id': 'รหัสแอป',
  /** Menu item for reloading Studio to update */
  'help-resources.studio-auto-update-now': 'โหลดใหม่เพื่ออัปเดตเป็น v{{newVersion}}',
  /** Information for what studio version the current studio is running */
  'help-resources.studio-version': 'Sanity Studio เวอร์ชัน {{studioVersion}}',
  /** Subtitle for the studio version menu item when the running or pinned version is deprecated */
  'help-resources.studio-version-deprecated': 'v{{version}} ถูกเลิกใช้งานแล้ว',
  /** Title for help and resources menus */
  'help-resources.title': 'ความช่วยเหลือและทรัพยากร',
  /** Label for studio's which are up to date */
  'help-resources.up-to-date': 'เป็นเวอร์ชันล่าสุด',
  /** Version text */
  'help-resources.version': 'v{{version}}',

  /** Accessibility label for the close button of the incoming references inspector */
  'incoming-references.close-button-aria-label': 'ปิดการอ้างอิงขาเข้า',
  /**Incoming references inspector title */
  'incoming-references.title': 'การอ้างอิงที่เข้ามา',

  /** Text for button to cancel an ongoing upload */
  'input.files.common.cancel-upload': 'ยกเลิก',
  /** Text for menuitem upload button default asset source */
  'input.files.common.upload-placeholder.file-input-button.default-source.badge': 'ค่าเริ่มต้น',
  /** Text for file input button in upload placeholder */
  'input.files.common.upload-placeholder.file-input-button.text': 'อัปโหลด',
  /** Uploading <FileName/> */
  'input.files.common.upload-progress': 'กำลังอัปโหลด <FileName/>',
  /** The referenced document cannot be opened, because the URL failed to be resolved */
  'input.reference.document-cannot-be-opened.failed-to-resolve-url':
    'ไม่สามารถเปิดเอกสารนี้ได้ (ไม่สามารถแก้ไข URL ไปยัง Studio ได้)',

  /** Label for adding item after a specific array item */
  'inputs.array.action.add-after': 'เพิ่มรายการหลังจาก',
  /** Label for adding item before a specific array item */
  'inputs.array.action.add-before': 'เพิ่มรายการก่อน',
  /** Label for adding array item action when the schema allows for only one schema type */
  'inputs.array.action.add-item': 'เพิ่มรายการ',
  /**
   * Label for adding one array item action when the schema allows for multiple schema types,
   * eg. will prompt the user to select a type once triggered
   */
  'inputs.array.action.add-item-select-type': 'เพิ่มรายการ...',
  /** Label for copying an array item  */
  'inputs.array.action.copy': 'คัดลอก',
  /** Array drag handle button tooltip */
  'inputs.array.action.drag.tooltip': 'ลากเพื่อจัดเรียงใหม่',
  /** Label for duplicating an array item  */
  'inputs.array.action.duplicate': 'ทำซ้ำ',
  /** Label for editing the item of a specific type, eg "Edit Person" */
  'inputs.array.action.edit': 'แก้ไข {{itemTypeTitle}}',
  /** Tooltip text explaining why adding items is disabled when array max is reached */
  'inputs.array.action.max-reached': 'ถึงขีดจำกัดสูงสุดของรายการแล้ว',
  /** Label for removing an array item action  */
  'inputs.array.action.remove': 'ลบ',
  /** Label for removing action when an array item has an error  */
  'inputs.array.action.remove-invalid-item': 'ลบ',
  /** Label for expanding a collapsed array to show every item */
  'inputs.array.action.show-all-items_other': 'แสดงทั้งหมด {{count}} รายการ',
  /** Label for collapsing an expanded array back to a limited number of items */
  'inputs.array.action.show-fewer-items': 'แสดงรายการน้อยลง',
  /** Label for viewing the item of a specific type, eg "View Person" */
  'inputs.array.action.view': 'ดู {{itemTypeTitle}}',
  /** Error description for the array item tooltip that explains that the current item can still be moved or deleted but not edited since the schema definition is not found */
  'inputs.array.error.can-delete-but-no-edit-description':
    'คุณยังสามารถย้ายหรือลบรายการนี้ได้ แต่ไม่สามารถแก้ไขได้เนื่องจากไม่พบคำจำกัดความของสคีมาสำหรับประเภทของมัน',
  /** Error description for toast when array could not resolve the initial value */
  'inputs.array.error.cannot-resolve-initial-value-description':
    'ไม่สามารถกำหนดค่าเริ่มต้นสำหรับประเภท: {{schemaTypeTitle}}: {{errorMessage}}',
  /** Error label for toast when array could not resolve the initial value */
  'inputs.array.error.cannot-resolve-initial-value-title':
    'ไม่สามารถกำหนดค่าเริ่มต้นสำหรับประเภท: {{schemaTypeTitle}}: {{errorMessage}}',
  /** Error label for toast when trying to upload multiple array items of a type that cannot be converted to array */
  /** Error label for toast when trying to upload one array item of a type that cannot be converted to array */
  'inputs.array.error.cannot-upload-unable-to-convert_other':
    'รายการต่อไปนี้ไม่สามารถอัปโหลดได้เนื่องจากไม่มีการแปลงที่รู้จักจากประเภทเนื้อหาเป็นรายการอาร์เรย์:',
  /** Error description for the array item tooltip that explains that the current type item is not valid for the list  */
  'inputs.array.error.current-schema-not-declare-description':
    'สคีมาปัจจุบันไม่ได้ประกาศรายการประเภท <code>{{typeName}}</code> ว่าถูกต้องสำหรับรายการนี้ นี่อาจหมายความว่าประเภทนั้นถูกลบออกเป็นรายการที่ถูกต้อง หรือว่ามีคนอื่นเพิ่มเข้าไปในสคีมาท้องถิ่นของตนเองที่ยังไม่ได้ถูกปรับใช้',
  /** Error description to show how the item is being represented in the json format */
  'inputs.array.error.json-representation-description': 'การแสดงข้อมูล JSON ของรายการนี้:',
  /** Error description for the array item tooltip that explains what the error means with more context */
  'inputs.array.error.type-is-incompatible-prompt':
    'รายการประเภท <code>{{typeName}}</code> ไม่ถูกต้องสำหรับรายการนี้',
  /** Error title for when an item type within an array input is incompatible, used in the tooltip */
  'inputs.array.error.type-is-incompatible-title': 'ทำไมสิ่งนี้ถึงเกิดขึ้น?',
  /** Error label for unexpected errors in the Array Input */
  'inputs.array.error.unexpected-error': 'ข้อผิดพลาดที่ไม่คาดคิด: {{error}}',
  /** Label for the array insert menu all items filter  */
  'inputs.array.insert-menu.filter.all-items': 'ทั้งหมด',
  /** Label for when the array insert menu search shows no items */
  'inputs.array.insert-menu.search.no-results': 'ไม่พบรายการ',
  /** Placeholder for the array insert menu search field */
  'inputs.array.insert-menu.search.placeholder': 'ค้นหา',
  /** Tooltip for the array insert menu grid view toggle */
  'inputs.array.insert-menu.toggle-grid-view.tooltip': 'สลับมุมมองเป็นตาราง',
  /** Tooltip for the array insert menu list view toggle */
  'inputs.array.insert-menu.toggle-list-view.tooltip': 'สลับมุมมองเป็นรายการ',
  /** Label for when the array input doesn't have any items */
  'inputs.array.no-items-label': 'ไม่มีรายการ',
  /** Label for read only array fields */
  'inputs.array.read-only-label': 'ฟิลด์นี้เป็นแบบอ่านอย่างเดียว',
  /** Label for when the array input is resolving the initial value for the item */
  'inputs.array.resolving-initial-value': 'กำลังกำหนดค่าเริ่มต้น…',
  /** Tooltip content when boolean input is disabled */
  'inputs.boolean.disabled': 'ปิดการใช้งาน',
  /** Warning label when selected datetime is in the past */
  'inputs.dateTime.past-date-warning': 'เลือกวันที่ในอนาคต',
  /** Placeholder value for datetime input */
  'inputs.datetime.placeholder': 'เช่น {{example}}',
  /** Acessibility label for button to open file options menu */
  'inputs.file.actions-menu.file-options.aria-label': 'เปิดเมนูตัวเลือกไฟล์',
  /** Unknown member kind: `{{kind}}` */
  'inputs.file.error.unknown-member-kind': 'ไม่รู้จักประเภทสมาชิก: {{kind}}',
  /** The value of this field is not a valid file. Resetting this field will let you choose a new file. */
  'inputs.file.invalid-file-warning.description':
    'ค่าของฟิลด์นี้ไม่ใช่ไฟล์ที่ถูกต้อง การรีเซ็ตฟิลด์นี้จะช่วยให้คุณเลือกไฟล์ใหม่ได้',
  /** Reset value */
  'inputs.file.invalid-file-warning.reset-button.text': 'รีเซ็ตค่า',
  /** Invalid file value */
  'inputs.file.invalid-file-warning.title': 'ค่าไฟล์ไม่ถูกต้อง',
  /** The upload could not be completed at this time. */
  'inputs.file.upload-failed.description': 'การอัปโหลดไม่สามารถเสร็จสิ้นได้ในขณะนี้',
  /** Upload failed */
  'inputs.file.upload-failed.title': 'อัปโหลดไม่สำเร็จ',
  /** Private access policy badge label */
  'inputs.files.common.access-policy.private.label': 'สินทรัพย์ส่วนตัว',
  /** Private access policy badge tooltip */
  'inputs.files.common.access-policy.private.tooltip': 'การเข้าถึง CDN จำกัดเฉพาะ URL ที่ลงนาม',
  /** Clear field */
  'inputs.files.common.actions-menu.clear-field.label': 'ล้างข้อมูล',
  /** Copy URL */
  'inputs.files.common.actions-menu.copy-url.label': 'คัดลอก URL',
  /** Download */
  'inputs.files.common.actions-menu.download.label': 'ดาวน์โหลด',
  /** The URL is copied to the clipboard */
  'inputs.files.common.actions-menu.notification.url-copied': 'URL ถูกคัดลอกไปยังคลิปบอร์ด',
  /** Open in source */
  'inputs.files.common.actions-menu.open-in-source.label': 'เปิดใน {{sourceName}}',
  /** Replace */
  'inputs.files.common.actions-menu.replace.label': 'แทนที่',
  /** Upload */
  'inputs.files.common.actions-menu.upload.label': 'อัปโหลด',
  /** Drop to upload */
  'inputs.files.common.drop-message.drop-to-upload': 'วางเพื่ออัปโหลด',
  /** Drop to upload `{{count}}` files */
  /** Drop to upload `{{count}}` file */
  'inputs.files.common.drop-message.drop-to-upload-multi_other': 'วางเพื่ออัปโหลด {{count}} ไฟล์',
  /** Can't upload any of these files here */
  /** Can't upload this file here */
  'inputs.files.common.drop-message.drop-to-upload.no-accepted-file-message_other':
    'ไม่สามารถอัปโหลดไฟล์เหล่านี้ที่นี่',
  /** `{{count}}` files can't be uploaded here */
  /** `{{count}}` file can't be uploaded here */
  'inputs.files.common.drop-message.drop-to-upload.rejected-file-message_other':
    '{{count}} ไฟล์ไม่สามารถอัปโหลดที่นี่',
  /** Cannot upload `{{count}}` files */
  'inputs.files.common.placeholder.cannot-upload-some-files_other': 'ไม่สามารถอัปโหลด {{count}} ไฟล์',
  /** Drag or paste type here */
  'inputs.files.common.placeholder.drag-or-paste-to-upload_file': 'ลากหรือวางไฟล์ที่นี่',
  /** Drag or paste image here */
  'inputs.files.common.placeholder.drag-or-paste-to-upload_image': 'ลากหรือวางรูปภาพที่นี่',
  /** Drop to upload file */
  'inputs.files.common.placeholder.drop-to-upload_file': 'วางเพื่ออัปโหลดไฟล์',
  /** Drop to upload image */
  'inputs.files.common.placeholder.drop-to-upload_image': 'วางเพื่ออัปโหลดรูปภาพ',
  /** Read only */
  'inputs.files.common.placeholder.read-only': 'อ่านอย่างเดียว',
  /** Select asset source destination for files to upload */
  'inputs.files.common.placeholder.select-asset-source-upload-destination': 'อัปโหลดไฟล์ไปยัง:',
  /** Can't upload files here */
  'inputs.files.common.placeholder.upload-not-supported': 'ไม่สามารถอัปโหลดไฟล์ที่นี่',
  /** Clear upload */
  'inputs.files.common.stale-upload-warning.clear': 'ล้างการอัปโหลด',
  /** An upload has made no progress for at least `{{staleThresholdMinutes}}` minutes and likely got interrupted. You can safely clear the incomplete upload and try uploading again. */
  'inputs.files.common.stale-upload-warning.description':
    'การอัปโหลดไม่มีความคืบหน้าอย่างน้อย {{staleThresholdMinutes}} นาทีและอาจถูกขัดจังหวะ คุณสามารถล้างการอัปโหลดที่ไม่สมบูรณ์และลองอัปโหลดอีกครั้งได้อย่างปลอดภัย',
  /** Incomplete upload */
  'inputs.files.common.stale-upload-warning.title': 'การอัปโหลดไม่สมบูรณ์',
  /** Select file */
  'inputs.files.select-dialog.title': 'เลือกไฟล์สำหรับ "{{targetTitle}}"',
  /** Tooltip text for action to crop image */
  'inputs.image.actions-menu.crop-image-tooltip': 'ครอบตัดรูปภาพ',
  /** Accessibility label for button to open image edit dialog */
  'inputs.image.actions-menu.edit-details.aria-label': 'เปิดกล่องโต้ตอบแก้ไขรูปภาพ',
  /** Accessibility label for button to open image options menu */
  'inputs.image.actions-menu.options.aria-label': 'เปิดเมนูตัวเลือกรูปภาพ',
  /** Cannot upload this file here */
  'inputs.image.drag-overlay.cannot-upload-here': 'ไม่สามารถอัปโหลดไฟล์นี้ที่นี่',
  /** Drop image to upload */
  'inputs.image.drag-overlay.drop-to-upload-image': 'วางรูปภาพเพื่ออัปโหลด',
  /** This field is read only */
  'inputs.image.drag-overlay.this-field-is-read-only': 'ฟิลด์นี้เป็นแบบอ่านอย่างเดียว',
  /** Image could not be loaded due to possible access restrictions */
  'inputs.image.error.possible-access-restriction': 'ไม่สามารถโหลดภาพได้ อาจเป็นเพราะข้อจำกัดในการเข้าถึง',
  /** Unknown member kind: `{{kind}}` */
  'inputs.image.error.unknown-member-kind': 'ไม่รู้จักประเภทสมาชิก: {{kind}}',
  /** Edit hotspot and crop */
  'inputs.image.hotspot-dialog.title': 'แก้ไขจุดศูนย์กลางและตัดภาพ',
  /** The value of this field is not a valid image. Resetting this field will let you choose a new image. */
  'inputs.image.invalid-image-warning.description':
    'ค่าของฟิลด์นี้ไม่ใช่รูปภาพที่ถูกต้อง การรีเซ็ตฟิลด์นี้จะช่วยให้คุณเลือกรูปภาพใหม่ได้',
  /** Reset value */
  'inputs.image.invalid-image-warning.reset-button.text': 'รีเซ็ตค่า',
  /** Invalid image value */
  'inputs.image.invalid-image-warning.title': 'ค่ารูปภาพไม่ถูกต้อง',
  /** Preview of uploaded image */
  'inputs.image.preview-uploaded-image': 'ตัวอย่างรูปภาพที่อัปโหลด',
  /** Select image */
  'inputs.image.select-dialog.title': 'เลือกรูปภาพสำหรับ "{{targetTitle}}"',
  /** The upload could not be completed at this time. */
  'inputs.image.upload-error.description': 'ไม่สามารถอัปโหลดได้ในเวลานี้',
  /** Upload failed */
  'inputs.image.upload-error.title': 'อัปโหลดไม่สำเร็จ',
  /** Adjust the rectangle to crop image. Adjust the circle to specify the area that should always be visible. */
  'inputs.imagetool.description': 'ปรับสี่เหลี่ยมเพื่อตัดภาพ ปรับวงกลมเพื่อระบุพื้นที่ที่ควรจะแสดงเสมอ',
  /** Error: `{{errorMessage}}` */
  'inputs.imagetool.load-error': 'ข้อผิดพลาด: {{errorMessage}}',
  /** Hotspot & Crop */
  'inputs.imagetool.title': 'จุดศูนย์กลาง & ตัดภาพ',
  /** Warnings displayed to developers when using the crop/hotspot tool on vector images, notifying them that crops/hotspot are not respected when serving the image in vector format. For the crop/hotspot to apply, images must be served in a raster format such as JPG or PNG, by appending eg `fm=jpg` to the image url, or calling `format('jpg')` if using `@sanity/image-url` */
  'inputs.imagetool.vector-warning.developer-info':
    "Asset Pipeline ไม่รองรับ hotspot และ crop สำหรับรูปแบบ vector หากต้องการใช้งาน hotspot & crop ให้ส่งออกรูปภาพนี้เป็นรูปแบบ raster ที่รองรับ เช่น เพิ่ม <code>fm=jpg</code> ลงใน <ImageUrlDocumentationLink>URL ของรูปภาพ</ImageUrlDocumentationLink> หรือเรียก <code>.format('png')</code> ด้วย <ImageUrlPackageDocumentationLink>@sanity/image-url</ImageUrlPackageDocumentationLink>.",
  /** See developer info */
  'inputs.imagetool.vector-warning.expand-developer-info': 'ดูข้อมูลนักพัฒนา',
  /** Gotcha: Serving vector images with hotspot and crop from the Sanity Image API */
  'inputs.imagetool.vector-warning.title': 'คำเตือน: Hotspot และ crop อาจไม่ถูกใช้กับรูปภาพนี้ในที่ที่แสดง.',
  /** Convert to `{{targetType}}` */
  'inputs.invalid-value.convert-button.text': 'แปลงเป็น <code>{{targetType}}</code>',
  /** The current value (<code>`{{actualType}}`</code>) */
  'inputs.invalid-value.current-type': 'ค่าปัจจุบัน (<code>{{actualType}}</code>)',
  /** The property value is stored as a value type that does not match the expected type. */
  'inputs.invalid-value.description': 'ค่าของคุณสมบัตินี้ถูกเก็บเป็นประเภทค่าที่ไม่ตรงกับประเภทที่คาดหวัง',
  /** The value of this property must be of type <code>`{{validType}}`</code> according to the schema. */
  'inputs.invalid-value.details.description':
    'ค่าของคุณสมบัตินี้ต้องเป็นประเภท <code>{{validType}}</code> ตามสคีมา',
  /** Only the following types are valid here according to schema: */
  'inputs.invalid-value.details.multi-type-description': 'เฉพาะประเภทต่อไปนี้ที่ถูกต้องตามสคีมา:',
  /** Mismatching value types typically occur when the schema has recently been changed. */
  'inputs.invalid-value.details.possible-reason':
    'ประเภทค่าที่ไม่ตรงกันมักเกิดขึ้นเมื่อสคีมามีการเปลี่ยนแปลงเร็วๆ นี้',
  /** Developer info */
  'inputs.invalid-value.details.title': 'ข้อมูลสำหรับนักพัฒนา',
  /** -- Invalid Value Input -- */
  /** Reset value */
  'inputs.invalid-value.reset-button.text': 'รีเซ็ตค่า',
  /** Invalid property value */
  'inputs.invalid-value.title': 'ค่าคุณสมบัติไม่ถูกต้อง',
  /** Title for the "All fields" field group */
  'inputs.object.field-group-tabs.all-fields-title': 'ฟิลด์ทั้งหมด',
  /** Aria label for the "Field groups" select control on smaller screens */
  'inputs.object.field-group-tabs.aria-label': 'กลุ่มฟิลด์',
  /** Text shown in field group select for a group with error validation */
  'inputs.object.field-group-tabs.validation-error': 'ข้อผิดพลาด',
  /** Text shown in field group select for a group with info validation */
  'inputs.object.field-group-tabs.validation-info': 'ข้อมูล',
  /** Text shown in field group select for a group with warning validation */
  'inputs.object.field-group-tabs.validation-warning': 'คำเตือน',
  /** Read-only field description */
  'inputs.object.unknown-fields.read-only.description':
    'ฟิลด์นี้เป็น <strong>อ่านอย่างเดียว</strong> ตามสคีมาของเอกสารและไม่สามารถยกเลิกได้ หากคุณต้องการยกเลิกใน Studio ให้แน่ใจว่าคุณได้ลบฟิลด์ <code>readOnly</code> ออกจากประเภทที่รวมอยู่ในสคีมา',
  /** Fallback description shown when the unknown reference preview cannot be loaded */
  'inputs.object.unknown-fields.reference.preview.unavailable':
    'ไม่สามารถโหลดตัวอย่างสำหรับการอ้างอิง "{{documentId}}".',
  /** Remove field */
  'inputs.object.unknown-fields.remove-field-button.text': 'ลบฟิลด์',
  /** Encountered `{{count}}` fields that are not defined in the schema. */
  'inputs.object.unknown-fields.warning.description_other': 'พบฟิลด์ที่ไม่ได้กำหนดไว้ในสคีมา {{count}} ฟิลด์',
  /** Detailed description of unknown field warning */
  'inputs.object.unknown-fields.warning.details.description_other':
    'ฟิลด์เหล่านี้ไม่ได้ถูกกำหนดไว้ในสคีมาของเอกสาร ซึ่งอาจหมายความว่าการกำหนดฟิลด์ได้ถูกลบออก หรือว่ามีคนอื่นเพิ่มพวกมันเข้าไปในโปรเจคส่วนตัวของตนเองและยังไม่ได้ทำการปรับปรุงการเปลี่ยนแปลงเหล่านั้น',
  /** Developer info */
  'inputs.object.unknown-fields.warning.details.title': 'ข้อมูลสำหรับนักพัฒนา',
  /** Unknown field found */
  'inputs.object.unknown-fields.warning.title_other': 'พบฟิลด์ที่ไม่รู้จัก',
  /** Collapse the editor to save screen space  */
  'inputs.portable-text.action.collapse-editor': 'ย่อตัวแก้ไข',
  /** Aria label for action to edit an existing annotation */
  'inputs.portable-text.action.edit-annotation-aria-label': 'แก้ไขคำอธิบายประกอบ',
  /** Expand the editor to give more editing space */
  'inputs.portable-text.action.expand-editor': 'ขยายตัวแก้ไข',
  /** Label label for action to insert a block of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-block': 'แทรก {{typeName}}',
  /** Accessibility label for action to insert a block of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-block-aria-label': 'แทรก {{typeName}} (บล็อก)',
  /** Label for action to insert an inline object of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-inline-object': 'แทรก {{typeName}}',
  /** Accessibility label for action to insert an inline object of a given type (`{{typeName}}`) */
  'inputs.portable-text.action.insert-inline-object-aria-label': 'แทรก {{typeName}} (อินไลน์)',
  /** Aria label for action to remove an annotation */
  'inputs.portable-text.action.remove-annotation-aria-label': 'ลบคำอธิบายประกอบ',
  /** Label for activate on focus with context of click and not focused */
  'inputs.portable-text.activate-on-focus-message_click': 'คลิกเพื่อเปิดใช้งาน',
  /** Label for activate on focus with context of click and focused */
  'inputs.portable-text.activate-on-focus-message_click-focused': 'คลิกหรือกดปุ่ม space เพื่อเปิดใช้งาน',
  /** Label for activate on focus with context of tap and not focused */
  'inputs.portable-text.activate-on-focus-message_tap': 'แตะเพื่อเปิดใช้งาน',
  /** Aria label for the annotation object */
  'inputs.portable-text.annotation-aria-label': 'วัตถุคำอธิบายประกอบ',
  /** Title for dialog that allows editing an annotation */
  'inputs.portable-text.annotation-editor.title': 'แก้ไข {{schemaType}}',
  /** Title of the default "link" annotation */
  'inputs.portable-text.annotation.link': 'ลิงก์',
  /** Aria label for the block object */
  'inputs.portable-text.block.aria-label': 'วัตถุบล็อก',
  /** Label for action to edit a block item, in the case where it is editable */
  'inputs.portable-text.block.edit': 'แก้ไข',
  /** Accessibility label for the button that opens the actions menu on blocks */
  'inputs.portable-text.block.open-menu-aria-label': 'เปิดเมนู',
  /** Label for action to open a reference, in the case of block-level reference types */
  'inputs.portable-text.block.open-reference': 'เปิดอ้างอิง',
  /** Label for action to remove a block item */
  'inputs.portable-text.block.remove': 'ลบ',
  /** Label for action to view a block item, in the case where it is read-only and thus cannot be edited */
  'inputs.portable-text.block.view': 'ดู',
  /** Title of the "code" decorator */
  'inputs.portable-text.decorator.code': 'โค้ด',
  /** Title of the "em" (emphasis) decorator */
  'inputs.portable-text.decorator.emphasis': 'ตัวเอียง',
  /** Title of the "strike-through" decorator */
  'inputs.portable-text.decorator.strike-through': 'ขีดฆ่า',
  /** Title of the "strong" decorator */
  'inputs.portable-text.decorator.strong': 'ตัวหนา',
  /** Title of the "underline" decorator */
  'inputs.portable-text.decorator.underline': 'ขีดเส้นใต้',
  /** Placeholder text for when the editor is empty */
  'inputs.portable-text.empty-placeholder': 'ว่างเปล่า',
  /** Aria label for the block object */
  'inputs.portable-text.inline-block.aria-label': 'วัตถุอินไลน์',
  /** Label for action to edit an inline object item */
  'inputs.portable-text.inline-object.edit': 'แก้ไขวัตถุ',
  /** Aria label for icon for action to edit an inline object item */
  'inputs.portable-text.inline-object.edit-aria-label': 'แก้ไขวัตถุ',
  /** Label for action to remove an inline object item */
  'inputs.portable-text.inline-object.remove': 'ลบวัตถุ',
  /** Aria label for icon for action to remove an inline object item */
  'inputs.portable-text.inline-object.remove-aria-label': 'ลบวัตถุ',
  /** Disclaimer text shown on invalid Portable Text value, when an action is available to unblock the user, but it is not guaranteed to be safe */
  'inputs.portable-text.invalid-value.action-disclaimer':
    'หมายเหตุ: โดยทั่วไปแล้วการดำเนินการข้างต้นนั้นปลอดภัย แต่หากคุณมีข้อสงสัย ให้ติดต่อผู้ที่รับผิดชอบในการกำหนดค่าสตูดิโอของคุณ',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` of type `{{childType}}` which is not allowed by the schema definition */
  'inputs.portable-text.invalid-value.disallowed-child-type.action': 'ลบวัตถุ',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` of type `{{childType}}` which is not allowed by the schema definition */
  'inputs.portable-text.invalid-value.disallowed-child-type.description':
    'ลูกของบล็อกที่มีคีย์ <code>{{key}}</code> มีคีย์ {{childKey}} และเป็นประเภท <code>{{childType}}</code> ซึ่งไม่ได้รับอนุญาตจากการกำหนดสคีมา',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a type (`{{typeName}}`) that is not an allowed block type for this field */
  'inputs.portable-text.invalid-value.disallowed-type.action': 'ลบบล็อก',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a type (`{{typeName}}`) that is not an allowed block type for this field */
  'inputs.portable-text.invalid-value.disallowed-type.description':
    'บล็อกที่มีคีย์ <code>{{key}}</code> เป็นประเภท <code>{{typeName}}</code> ซึ่งไม่ได้รับอนุญาตจากการกำหนดสคีมา',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains no children */
  'inputs.portable-text.invalid-value.empty-children.action': 'แทรกข้อความว่างเปล่า',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains no children */
  'inputs.portable-text.invalid-value.empty-children.description':
    'บล็อกข้อความที่มีคีย์ <code>{{key}}</code> ไม่มีข้อความ',
  /** Label for the button to ignore invalid values in the Portable Text editor */
  'inputs.portable-text.invalid-value.ignore-button.text': 'ไม่สนใจ',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a `_type` property that is set to `block`, but the block type defined in schema has a different name (`{{expectedTypeName}}`) */
  'inputs.portable-text.invalid-value.incorrect-block-type.action':
    'ใช้ประเภท <code>{{expectedTypeName}}</code>',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a `_type` property that is set to `block`, but the block type defined in schema has a different name (`{{expectedTypeName}}`) */
  'inputs.portable-text.invalid-value.incorrect-block-type.description':
    'บล็อกที่มีคีย์ <code>{{key}}</code> มีชื่อประเภทที่ไม่ถูกต้อง ตามสคีมา ควรเป็น <code>{{expectedTypeName}}</code>',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a span with key `{{childKey}}` that has a missing or invalid `text` property */
  'inputs.portable-text.invalid-value.invalid-span-text.action': 'ตั้งค่าข้อความว่างเปล่า',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a span with key `{{childKey}}` that has a missing or invalid `text` property */
  'inputs.portable-text.invalid-value.invalid-span-text.description':
    'สแปนที่มีคีย์ {{childKey}} ของบล็อกที่มีคีย์ <code>{{key}}</code> ไม่มีหรือมีคุณสมบัติ <code>text</code> ที่ไม่ถูกต้อง',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property, but seems to be a block of type `{{expectedTypeName}}` */
  'inputs.portable-text.invalid-value.missing-block-type.action':
    'ใช้ประเภท <code>{{expectedTypeName}}</code>',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property, but seems to be a block of type `{{expectedTypeName}}` */
  'inputs.portable-text.invalid-value.missing-block-type.description':
    'บล็อกที่มีคีย์ <code>{{key}}</code> ไม่มีชื่อประเภท ตามสคีมา ควรเป็น <code>{{expectedTypeName}}</code>',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child at `{{index}}` which is missing `_key` property */
  'inputs.portable-text.invalid-value.missing-child-key.action': 'กำหนดคีย์แบบสุ่ม',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child at `{{index}}` which is missing `_key` property */
  'inputs.portable-text.invalid-value.missing-child-key.description':
    'ลูกที่ตำแหน่ง <code>{{index}}</code> ของบล็อกที่มีคีย์ <code>{{key}}</code> ไม่มีคุณสมบัติ <code>_key</code>',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` which is missing a `_type` property */
  'inputs.portable-text.invalid-value.missing-child-type.action': 'ลบวัตถุ',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` has a child with key `{{childKey}}` which is missing a `_type` property */
  'inputs.portable-text.invalid-value.missing-child-type.description':
    'ลูกที่มีคีย์ {{childKey}} ของบล็อกที่มีคีย์ <code>{{key}}</code> ไม่มีคุณสมบัติ <code>_type</code>',
  /** Action presented when the Portable Text field value is invalid, when child at `{{index}}` is missing the required `_key` property */
  'inputs.portable-text.invalid-value.missing-key.action': 'กำหนดคีย์แบบสุ่ม',
  /** Text explaining that the Portable Text field value is invalid, when child at `{{index}}` is missing the required `_key` property */
  'inputs.portable-text.invalid-value.missing-key.description':
    'บล็อกที่ดัชนี <code>{{index}}</code> ไม่มีคุณสมบัติ <code>_key</code> ที่จำเป็น',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `children` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-children.action': 'ลบบล็อก',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `children` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-children.description':
    'บล็อกข้อความที่มีคีย์ <code>{{key}}</code> มีคุณสมบัติ `children` ที่ไม่ถูกต้องหรือหายไป',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `markDefs` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-markdefs.action': 'เพิ่มคุณสมบัติ',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` has a missing or invalid `markDefs` property */
  'inputs.portable-text.invalid-value.missing-or-invalid-markdefs.description':
    'บล็อกข้อความที่มีคีย์ <code>{{key}}</code> มีคุณสมบัติ `markDefs` ที่ไม่ถูกต้องหรือหายไป',
  /** Action presented when the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property  */
  'inputs.portable-text.invalid-value.missing-type.action': 'ลบบล็อก',
  /** Text explaining that the Portable Text field value is invalid, when child with key `{{key}}` is missing a `_type` property  */
  'inputs.portable-text.invalid-value.missing-type.description':
    'บล็อกที่มีคีย์ <code>{{key}}</code> ไม่มีชื่อประเภท',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains a non-object child at index `{{index}}` */
  'inputs.portable-text.invalid-value.non-object-child.action': 'ลบรายการ',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains a non-object child at index `{{index}}` */
  'inputs.portable-text.invalid-value.non-object-child.description':
    'รายการที่ดัชนี <code>{{index}}</code> ของบล็อกที่มีคีย์ <code>{{key}}</code> ไม่ใช่วัตถุ',
  /** Action presented when the Portable Text field value is invalid, when the Portable Text field is not an array, or the array is empty */
  'inputs.portable-text.invalid-value.not-an-array.action': 'ยกเลิกค่า',
  /** Text explaining that the Portable Text field value is invalid, when the Portable Text field is not an array, or the array is empty */
  'inputs.portable-text.invalid-value.not-an-array.description':
    'ค่าต้องเป็นอาร์เรย์ของบล็อกข้อความพกพาหรือไม่กำหนด',
  /** Action presented when the Portable Text field value is invalid, when child at `{{index}}` is not an object */
  'inputs.portable-text.invalid-value.not-an-object.action': 'ลบรายการ',
  /** Text explaining that the Portable Text field value is invalid, when child at `{{index}}` is not an object */
  'inputs.portable-text.invalid-value.not-an-object.description':
    'รายการที่ <code>{{index}}</code> ไม่ใช่วัตถุ,',
  /** Action presented when the Portable Text field value is invalid, when block with key `{{key}}` contains marks (`{{orphanedMarks}}`) that are not supported by the current schema */
  'inputs.portable-text.invalid-value.orphaned-marks.action': 'ลบเครื่องหมายที่ไม่ได้รับอนุญาต',
  /** Text explaining that the Portable Text field value is invalid, when block with key `{{key}}` contains marks (`{{orphanedMarks}}`) that are not supported by the current schema */
  'inputs.portable-text.invalid-value.orphaned-marks.description':
    'บล็อกข้อความที่มีคีย์ <code>{{key}}</code> มีเครื่องหมาย <code>({{orphanedMarks, list}})</code> ที่ไม่ได้รับอนุญาตจากสคีมา',
  /** Title for the alert indicating that the Portable Text field has an invalid value */
  'inputs.portable-text.invalid-value.title': 'ค่าข้อความพกพาไม่ถูกต้อง',
  /** Title of "bulleted" list type */
  'inputs.portable-text.list-type.bullet': 'รายการแบบจุด',
  /** Title of numbered list type */
  'inputs.portable-text.list-type.number': 'รายการแบบตัวเลข',
  /** Title of the "h1" block style */
  'inputs.portable-text.style.h1': 'หัวข้อ 1',
  /** Title of the "h2" block style */
  'inputs.portable-text.style.h2': 'หัวข้อ 2',
  /** Title of the "h3" block style */
  'inputs.portable-text.style.h3': 'หัวข้อ 3',
  /** Title of the "h4" block style */
  'inputs.portable-text.style.h4': 'หัวข้อ 4',
  /** Title of the "h5" block style */
  'inputs.portable-text.style.h5': 'หัวข้อ 5',
  /** Title of the "h6" block style */
  'inputs.portable-text.style.h6': 'หัวข้อ 6',
  /** Title shown when multiple blocks of varying styles is selected */
  'inputs.portable-text.style.multiple': 'หลายอย่าง',
  /** Title of fallback when no style is given for a block */
  'inputs.portable-text.style.none': 'ไม่มีสไตล์',
  /** Title of the "normal" block style */
  'inputs.portable-text.style.normal': 'ปกติ',
  /** Title of the "quote" block style */
  'inputs.portable-text.style.quote': 'อ้างอิง',
  /** Label for the table lane that appends a column */
  'inputs.portable-text.table.add-column': 'เพิ่มคอลัมน์ที่ท้าย',
  /** Label for the table lane that appends a row */
  'inputs.portable-text.table.add-row': 'เพิ่มแถวที่ท้าย',
  /** Aria label for a table column's drag/select handle */
  'inputs.portable-text.table.column-handle': 'จุดจับคอลัมน์',
  /** Label for the trash chip that deletes the selected column */
  'inputs.portable-text.table.delete-column': 'ลบคอลัมน์',
  /** Label for the trash chip that deletes the selected row */
  'inputs.portable-text.table.delete-row': 'ลบแถว',
  /** Label for the table menu item that deletes the table */
  'inputs.portable-text.table.delete-table': 'ลบตาราง',
  /** Label for the table menu's header row toggle */
  'inputs.portable-text.table.header-row': 'แถวส่วนหัว',
  /** Aria label for the dots that insert a row or column at a boundary */
  'inputs.portable-text.table.insert-here': 'แทรกที่นี่',
  /** Aria label for the table menu button */
  'inputs.portable-text.table.menu-aria-label': 'ตัวเลือกตาราง',
  /** Aria label for a table row's drag/select handle */
  'inputs.portable-text.table.row-handle': 'จุดจับแถว',
  /** Label for the table menu item that selects the whole table */
  'inputs.portable-text.table.select-table': 'เลือกตาราง',
  /** Tooltip on text whose annotation type is not defined in the schema */
  'inputs.portable-text.unknown-value.annotation': 'ไม่มีการกำหนดคำอธิบายประกอบนี้ในสคีมา: {{name}}',
  /** Tooltip on a block whose list type is not defined in the schema */
  'inputs.portable-text.unknown-value.list-item': 'ไม่มีการกำหนดประเภทรายการนี้ในสคีมา: {{name}}',
  /** Tooltip on text carrying a mark that is not defined in the schema */
  'inputs.portable-text.unknown-value.mark': 'ไม่มีการกำหนดเครื่องหมายนี้ในสคีมา: {{name}}',
  /** Tooltip on a block whose style is not defined in the schema */
  'inputs.portable-text.unknown-value.style': 'สไตล์ที่ไม่ได้กำหนดไว้ในสคีมา: {{name}}',
  /** Label for action to clear the current value of the reference field */
  'inputs.reference.action.clear': 'ล้าง',
  /** Label for action to copy the current item (used within arrays) */
  'inputs.reference.action.copy': 'คัดลอก',
  /** Label for action to create a new document from the reference input */
  'inputs.reference.action.create-new-document': 'สร้างใหม่',
  /** Label for action to create a new document from the reference input, when there are multiple templates or document types to choose from */
  'inputs.reference.action.create-new-document-select': 'สร้างใหม่…',
  /** Label for action to duplicate the current item to a new item (used within arrays) */
  'inputs.reference.action.duplicate': 'ทำซ้ำ',
  /** Label for action that opens the referenced document in a new tab */
  'inputs.reference.action.open-in-new-tab': 'เปิดในแท็บใหม่',
  /** Label for action to remove the reference from an array */
  'inputs.reference.action.remove': 'ลบ',
  /** Label for action to replace the current value of the field */
  'inputs.reference.action.replace': 'แทนที่',
  /** Label for action to cancel a previously initiated replace action  */
  'inputs.reference.action.replace-cancel': 'ยกเลิกการแทนที่',
  /** The cross-dataset reference field currently has a reference, but the feature has been disabled since it was created. This explains what can/cannot be done in its current state. */
  'inputs.reference.cross-dataset.feature-disabled-actions':
    'คุณยังสามารถล้างการอ้างอิงที่มีอยู่ในฟิลด์นี้ได้ แต่ไม่สามารถเปลี่ยนไปยังเอกสารอื่นได้ตราบใดที่ฟีเจอร์นี้ถูกปิดใช้งาน',
  /** A cross-dataset reference field exists but the feature has been disabled. A <DocumentationLink> component is available. */
  'inputs.reference.cross-dataset.feature-disabled-description':
    'ฟีเจอร์นี้ถูกปิดใช้งาน อ่านวิธีการเปิดใช้งานใน <DocumentationLink>เอกสารประกอบ</DocumentationLink>',
  /** Title for a warning telling the user that the current project does not have the "cross dataset references" feature */
  'inputs.reference.cross-dataset.feature-unavailable-title':
    'ฟีเจอร์ที่ไม่สามารถใช้งานได้: การอ้างอิงข้ามชุดข้อมูล',
  /** The cross-dataset reference points to a document with an invalid type  */
  'inputs.reference.cross-dataset.invalid-type':
    'เอกสารที่อ้างอิงมีประเภทที่ไม่ถูกต้อง ({{typeName}}) <JsonValue/>',
  /** The referenced document will open in a new tab (due to external studio) */
  'inputs.reference.document-opens-in-new-tab': 'เอกสารนี้จะเปิดในแท็บใหม่',
  /** Error title for when the document is unavailable (for any possible reason) */
  'inputs.reference.error.document-unavailable-title': 'เอกสารไม่สามารถใช้งานได้',
  /** Error title for when the referenced document failed to be loaded */
  'inputs.reference.error.failed-to-load-document-title': 'ไม่สามารถโหลดเอกสารที่อ้างอิงได้',
  /** Error title for when the reference search returned a document that is not an allowed type for the field */
  'inputs.reference.error.invalid-search-result-type-title':
    'การค้นหาส่งคืนประเภทที่ไม่ถูกต้องสำหรับการอ้างอิงนี้: "{{returnedType}}"',
  /** Error description for when the document referenced is not one of the types declared as allowed target types in schema */
  'inputs.reference.error.invalid-type-description':
    'เอกสารที่อ้างอิง (<code>{{documentId}}</code>) เป็นประเภท <code>{{actualType}}</code> ตามสคีมา เอกสารที่อ้างอิงสามารถเป็นได้เฉพาะประเภท <AllowedTypes />',
  /** Error title for when the document referenced is not one of the types declared as allowed target types in schema */
  'inputs.reference.error.invalid-type-title': 'เอกสารประเภทที่ไม่ถูกต้อง',
  /** Error description for when the user does not have permissions to read the referenced document */
  'inputs.reference.error.missing-read-permissions-description':
    'ไม่สามารถเข้าถึงเอกสารที่อ้างอิงได้เนื่องจากสิทธิ์ไม่เพียงพอ',
  /** Error title for when the user does not have permissions to read the referenced document */
  'inputs.reference.error.missing-read-permissions-title': 'สิทธิ์ไม่เพียงพอ',
  /** Error description for when the current reference value points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document-description':
    'เอกสารที่อ้างอิงไม่มีอยู่ (ID: <code>{{documentId}}</code>) คุณสามารถลบการอ้างอิงหรือแทนที่ด้วยเอกสารอื่น',
  /** Error title for when the current reference value points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document-title': 'ไม่พบ',
  /** Label for button that clears the reference when it points to a document that does not exist (on weak references) */
  'inputs.reference.error.nonexistent-document.clear-button-label': 'ล้าง',
  /** Error title for when the search for a reference failed. Note that the message sent by the backend may not be localized. */
  'inputs.reference.error.search-failed-title': 'การค้นหาอ้างอิงล้มเหลว',
  /** Label for when the GDR points to an invalid type  */
  'inputs.reference.global.invalid-type': 'เอกสารที่อ้างอิงมีประเภทที่ไม่ถูกต้อง ({{typeName}})',
  /** Alternative text for the image shown in cross-dataset reference input */
  'inputs.reference.image-preview-alt-text': 'ตัวอย่างภาพของเอกสารที่อ้างถึง',
  /** Description for alert shown when a reference in a live-edit document is marked as being weak, the referenced document exists, AND the reference is supposed to be have been strengthened on publish */
  'inputs.reference.incomplete-reference.finalize-action-description':
    '<strong>{{referencedDocument}}</strong> ได้รับการเผยแพร่และการอ้างอิงนี้ควรจะถูกสรุปให้เสร็จสิ้นแล้ว',
  /** Title for alert shown when a reference in a live-edit document is marked as being weak, the referenced document exists, AND the reference is supposed to be have been strengthened on publish */
  'inputs.reference.incomplete-reference.finalize-action-title': 'สรุปการอ้างอิง',
  /** Description for alert shown when a reference in a live-edit document points to a document that exists and has been published, but the reference is still marked as weak */
  'inputs.reference.incomplete-reference.strengthen-action-description':
    '<strong>{{referencedDocument}}</strong> ได้รับการเผยแพร่และการอ้างอิงนี้ควรจะถูกเปลี่ยนเป็นการอ้างอิงที่แข็งแกร่ง',
  /** Title for alert shown when a reference in a live-edit document points to a document that exists and has been published, but the reference is still marked as weak */
  'inputs.reference.incomplete-reference.strengthen-action-title': 'เปลี่ยนเป็นการอ้างอิงที่แข็งแกร่ง',
  /** Label for button that triggers the action that strengthen a reference */
  'inputs.reference.incomplete-reference.strengthen-button-label': 'เปลี่ยนเป็นการอ้างอิงที่แข็งแกร่ง',
  /** Label for button that triggers a retry attempt for reference metadata  */
  'inputs.reference.metadata-error.retry-button-label': 'ลองใหม่',
  /** Title for alert shown when reference metadata fails to be loaded */
  'inputs.reference.metadata-error.title': 'ไม่สามารถโหลดข้อมูลอ้างอิงได้',
  /** Message shown when no documents were found that matched the given search string */
  'inputs.reference.no-results-for-query': 'ไม่มีผลลัพธ์สำหรับ <strong>“{{searchTerm}}”</strong>',
  /** Text for tooltip showing when a document was edited, using relative time (eg "how long ago was it edited?") */
  'inputs.reference.preview.edited-at-time': 'แก้ไข <RelativeTime/>',
  /** Accessibility label for icon indicating that document does _not_ have any unpublished changes */
  'inputs.reference.preview.has-no-unpublished-changes-aria-label': 'ไม่มีการแก้ไขที่ยังไม่ได้เผยแพร่',
  /** Accessibility label for icon indicating that document has unpublished changes */
  'inputs.reference.preview.has-unpublished-changes-aria-label': 'แก้ไขแล้ว',
  /** Accessibility label for icon indicating that document does _not_ have a published version */
  'inputs.reference.preview.is-not-published-aria-label': 'ยังไม่ได้เผยแพร่',
  /** Accessibility label for icon indicating that document has a published version */
  'inputs.reference.preview.is-published-aria-label': 'เผยแพร่แล้ว',
  /** Text for tooltip indicating that a document has no unpublished edits */
  'inputs.reference.preview.no-unpublished-edits': 'ไม่มีการแก้ไขที่ยังไม่ได้เผยแพร่',
  /** Text for tooltip indicating that a document has not yet been published */
  'inputs.reference.preview.not-published': 'ยังไม่ได้เผยแพร่',
  /** Text for tooltip showing when a document was published, using relative time (eg "how long ago was it published?") */
  'inputs.reference.preview.published-at-time': 'เผยแพร่ <RelativeTime/>',
  /** The referenced document no longer exist and might have been deleted (for weak references) */
  'inputs.reference.referenced-document-does-not-exist':
    'เอกสารที่อ้างถึงไม่มีอยู่อีกต่อไปและอาจถูกลบไปแล้ว (รหัสเอกสาร: <code>{{documentId}}</code>).',
  /** The referenced document could not be displayed to the user because of insufficient permissions */
  'inputs.reference.referenced-document-insufficient-permissions':
    'ไม่สามารถเข้าถึงเอกสารที่อ้างถึงได้เนื่องจากสิทธิ์ไม่เพียงพอ',
  /** Label for when the reference input is resolving the initial value for an item */
  'inputs.reference.resolving-initial-value': 'กำลังแก้ไขค่าเริ่มต้น...',
  /** Placeholder shown in a reference input with no current value */
  'inputs.reference.search-placeholder': 'พิมพ์เพื่อค้นหา',
  /** Explanation of the consequences of leaving the reference as strong instead of weak */
  'inputs.reference.strength-mismatch.is-strong-consquences':
    'จะไม่สามารถลบเอกสารที่อ้างถึงได้โดยไม่ต้องลบการอ้างอิงนี้ออกหรือเปลี่ยนเป็นการอ้างอิงที่อ่อนแอก่อน',
  /** Description for alert shown when a reference is supposed to be weak, but the actual value is strong */
  'inputs.reference.strength-mismatch.is-strong-description':
    'การอ้างอิงนี้เป็น <em>แข็งแกร่ง</em> แต่ตามโครงสร้างปัจจุบันควรจะเป็น <em>อ่อนแอ</em>',
  /** Explanation of the consequences of leaving the reference as weak instead of strong */
  'inputs.reference.strength-mismatch.is-weak-consquences':
    'สิ่งนี้ทำให้สามารถลบเอกสารที่อ้างอิงได้โดยไม่ต้องลบการอ้างอิงนี้ก่อน ทำให้ฟิลด์นี้อ้างอิงถึงเอกสารที่ไม่มีอยู่จริง',
  /** Description for alert shown when a reference is supposed to be strong, but the actual value is weak */
  'inputs.reference.strength-mismatch.is-weak-description':
    'การอ้างอิงนี้เป็น <em>อ่อนแอ</em> แต่ตามสคีมาปัจจุบันควรจะเป็น <em>แข็งแรง</em>',
  /** Label for button that triggers the action that strengthens a reference on strength mismatch */
  'inputs.reference.strength-mismatch.strengthen-button-label': 'แปลงเป็นการอ้างอิงแบบแข็งแรง',
  /** Title for alert shown when a reference is supposed to be weak/strong, but the actual value is the opposite of what it is supposed to be */
  'inputs.reference.strength-mismatch.title': 'ความไม่ตรงกันของความแข็งแรงในการอ้างอิง',
  /** Label for button that triggers the action that weakens a reference on strength mismatch */
  'inputs.reference.strength-mismatch.weaken-button-label': 'แปลงเป็นการอ้างอิงแบบอ่อนแอ',
  /** Label for action to clear the current value of the select field */
  'inputs.select.action.clear': 'ล้าง',
  /** Action message for generating the slug */
  'inputs.slug.action.generate': 'สร้าง',
  /** Loading message for when the input is actively generating a slug */
  'inputs.slug.action.generating': 'กำลังสร้าง…',
  /** Error message for when the source to generate a slug from is missing */
  'inputs.slug.error.missing-source': 'ไม่มีแหล่งที่มา ตรวจสอบแหล่งที่มาในประเภท {{schemaType}} ในสคีมา',
  /** Placeholder for an empty tag input */
  'inputs.tags.placeholder': 'ใส่แท็กและกด ENTER…',
  /** Placeholder for an empty tag input on touch devices */
  'inputs.tags.placeholder_touch': 'ใส่แท็ก…',
  /** Convert to `{{targetType}}` */
  'inputs.untyped-value.convert-button.text': 'แปลงเป็น <code>{{targetType}}</code>',
  /** Encountered an object value without a <code>_type</code> property. */
  'inputs.untyped-value.description': 'พบค่าของวัตถุที่ไม่มีคุณสมบัติ <code>_type</code>',
  /** Either remove the <code>name</code> property of the object declaration, or set <code>_type</code> property on items. */
  'inputs.untyped-value.details.description':
    'ลบคุณสมบัติ <code>name</code> ออกจากการประกาศวัตถุ หรือตั้งค่าคุณสมบัติ <code>_type</code> ในรายการ',
  /** Current value (<code>object</code>): */
  'inputs.untyped-value.details.json-dump-prefix': 'ค่าปัจจุบัน (<code>object</code>):',
  /** The following types are valid here according to schema: */
  'inputs.untyped-value.details.multi-type-description': 'ประเภทต่อไปนี้ถูกต้องที่นี่ตามสคีมา:',
  /** Developer info */
  'inputs.untyped-value.details.title': 'ข้อมูลสำหรับนักพัฒนา',
  /** Property value missing <code>_type</code> */
  'inputs.untyped-value.title': 'คุณสมบัติของค่าที่ไม่มี <code>_type</code>',
  /** Unset value */
  'inputs.untyped-value.unset-item-button.text': 'ยกเลิกการตั้งค่า',
  /** Select video */
  'inputs.video.select-dialog.title': 'เลือกวิดีโอสำหรับ "{{targetTitle}}"',

  /** The fallback explanation if no context is provided */
  'insufficient-permissions-message.not-authorized-explanation': 'คุณไม่มีสิทธิ์เข้าถึงคุณสมบัตินี้',
  /** The explanation when unable to create any document at all */
  'insufficient-permissions-message.not-authorized-explanation_create-any-document':
    'คุณไม่มีสิทธิ์สร้างเอกสาร',
  /** The explanation when unable to create a particular document */
  'insufficient-permissions-message.not-authorized-explanation_create-document':
    'คุณไม่มีสิทธิ์สร้างเอกสารนี้',
  /** The explanation when unable to create a particular type of document */
  'insufficient-permissions-message.not-authorized-explanation_create-document-type':
    'คุณไม่มีสิทธิ์สร้างเอกสารประเภทนี้',
  /** The explanation when unable to create a new reference in a document */
  'insufficient-permissions-message.not-authorized-explanation_create-new-reference':
    'คุณไม่มีสิทธิ์สร้างการอ้างอิงใหม่',
  /** The explanation when unable to delete a particular document */
  'insufficient-permissions-message.not-authorized-explanation_delete-document':
    'คุณไม่มีสิทธิ์ลบเอกสารนี้',
  /** The explanation when unable to delete a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_delete-schedules':
    'คุณไม่มีสิทธิ์ในการลบตารางเวลา.',
  /** The explanation when unable to discard changes in a particular document */
  'insufficient-permissions-message.not-authorized-explanation_discard-changes':
    'คุณไม่มีสิทธิ์ทิ้งการเปลี่ยนแปลงในเอกสารนี้',
  /** The explanation when unable to duplicate a particular document */
  'insufficient-permissions-message.not-authorized-explanation_duplicate-document':
    'คุณไม่มีสิทธิ์ทำสำเนาเอกสารนี้',
  /** The explanation when unable to edit a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_edit-schedules':
    'คุณไม่มีสิทธิ์ในการแก้ไขตารางเวลา.',
  /** The explanation when unable to execute a schedule on scheduled publishing */
  'insufficient-permissions-message.not-authorized-explanation_execute-schedules':
    'คุณไม่มีสิทธิ์ในการดำเนินการตามตารางเวลา.',
  /** The explanation when unable to publish a particular document */
  'insufficient-permissions-message.not-authorized-explanation_publish-document':
    'คุณไม่มีสิทธิ์เผยแพร่เอกสารนี้',
  /** The explanation when unable to unpublish a particular document */
  'insufficient-permissions-message.not-authorized-explanation_unpublish-document':
    'คุณไม่มีสิทธิ์ในการยกเลิกการเผยแพร่เอกสารนี้',
  /** Appears after the not-authorized message. Lists the current roles. */
  'insufficient-permissions-message.roles': 'บทบาทของคุณ: <Roles/>',
  /** The title for the insufficient permissions message component */
  'insufficient-permissions-message.title': 'สิทธิ์ไม่เพียงพอ',

  /** Body of the logged-out banner shown above the login form for an unknown reason */
  'login.logged-out.generic': 'เซสชันของคุณใช้งานไม่ได้อีกต่อไป กรุณาลงชื่อเข้าใช้อีกครั้ง',
  /** Body of the logged-out banner shown above the login form when the session expired */
  'login.logged-out.session-expired': 'เซสชันของคุณหมดอายุแล้ว กรุณาลงชื่อเข้าใช้อีกครั้ง',
  /** Title of the banner shown above the login form after the studio logs the user out */
  'login.logged-out.title': 'คุณได้ออกจากระบบแล้ว',
  /** Shown above the authorization server's reason when it refused the sign-in */
  'login.oauth.authorization-failed': 'ไม่สามารถลงชื่อเข้าใช้ได้',
  /** Reference below the reason the sign-in was refused, with the OAuth error code the authorization server returned (eg `invalid_target`) */
  'login.oauth.error-code': 'รหัสข้อผิดพลาด: {{code}}',
  /** Shown in place of the authorization server's reason when it refused to sign in to the workspace's project (`invalid_target`) */
  'login.oauth.invalid-target-hint':
    'บัญชีนี้ไม่มีสิทธิ์เข้าถึงโปรเจกต์นี้ หรือโปรเจกต์ไม่อนุญาตให้ลงชื่อเข้าใช้ผ่าน Studio นี้ โปรดลงชื่อเข้าใช้ด้วยบัญชีอื่น หรือติดต่อผู้ดูแลโปรเจกต์ของคุณ',
  /** Button on the login screen of a Studio that signs in with OAuth */
  'login.oauth.sign-in': 'ลงชื่อเข้าใช้ด้วย Sanity',
  /** Shown above the reason when the Studio could not start signing in with OAuth */
  'login.oauth.sign-in-failed': 'ไม่สามารถเริ่มการลงชื่อเข้าใช้ได้',
  /** Heading on the login screen of a Studio that signs in with OAuth */
  'login.oauth.title': 'ลงชื่อเข้าใช้เพื่อดำเนินการต่อ',

  /** Unexpected error: `{{error}}` */
  'member-field-error.unexpected-error': 'เกิดข้อผิดพลาดที่ไม่คาดคิด: {{error}}',

  /** Message shown in the releases and variants menus when the filter matches nothing. `{{filter}}` is the query. */
  'navbar.filter.no-matches': 'ไม่พบรายการที่ตรงกับ "{{filter}}"',
  /** Default option label when no variant is selected. */
  'navbar.variant.default': 'ค่าเริ่มต้น',
  /** Placeholder for the variant filter input in the dropdown. */
  'navbar.variant.filter-placeholder': 'ค้นหากลุ่มเป้าหมาย',
  /** New audience option label for the menu item dropdown in the variants selection menu. */
  'navbar.variant.menu.new-audience': 'กลุ่มเป้าหมายใหม่',
  /** View all option label for the menu item dropdown in the variants selection menu. */
  'navbar.variant.menu.view-all': 'ดูทั้งหมด',
  /** Tooltip for the link that opens an audience's page from the variants selection menu. */
  'navbar.variant.menu.view-variant': 'ดูกลุ่มเป้าหมาย',
  /** Accessible label for the link that opens an audience's page from the variants selection menu. */
  'navbar.variant.menu.view-variant-aria-label': 'ดูกลุ่มเป้าหมาย {{title}}',

  /** Text shown in warning when browser is using HTTP1 to communicate with the Sanity API */
  'network-check.slow-protocol-warning.description':
    'เบราว์เซอร์ของคุณกำลังใช้โปรโตคอล HTTP ที่ล้าสมัยในการสื่อสารกับ Sanity นี่อาจทำให้ประสิทธิภาพลดลงอย่างมาก',
  /** Text for link that takes the user to the Sanity documentation to learn more about the HTTP1 issue */
  'network-check.slow-protocol-warning.learn-more-button.text': 'เรียนรู้เพิ่มเติม',
  /** Tooltip for the link that takes the user to the Sanity documentation about the HTTP1 issue */
  'network-check.slow-protocol-warning.learn-more-button.tooltip': 'เปิดเอกสาร Sanity ในแท็บใหม่',
  /** Text for link that takes the user to the Sanity documentation to learn more about the HTTP1 issue */
  'network-check.slow-protocol-warning.snooze-button.text': 'ไม่แสดงอีกในเซสชันนี้',
  /** Title text for the warning dialog when browser is using HTTP1 to communicate with the Sanity API */
  'network-check.slow-protocol-warning.title': 'คุณกำลังใช้เบรก',

  /** Button label for "Create new document" button */
  'new-document.button': 'สร้าง',
  /**
   * Tooltip message displayed when hovering/activating the "Create new document" action,
   * when there are templates/types available for creation
   */
  'new-document.create-new-document-label': 'เอกสารใหม่…',
  /** Placeholder for the "filter" input within the new document menu */
  'new-document.filter-placeholder': 'กรอง',
  /** Loading indicator text within the new document menu */
  'new-document.loading': 'กำลังโหลด…',
  /** Accessibility label for the list displaying options in the new document menu */
  'new-document.new-document-aria-label': 'เอกสารใหม่',
  /** Message for when there are no document type options in the new document menu */
  'new-document.no-document-types-found': 'ไม่พบประเภทเอกสาร',
  /**
   * Tooltip message displayed when hovering/activating the "Create new document" action,
   * when there are no templates/types to create from
   */
  'new-document.no-document-types-label': 'ไม่มีประเภทเอกสาร',
  /** Message for when no results are found for a specific search query in the new document menu */
  'new-document.no-results': 'ไม่พบผลลัพธ์สำหรับ <strong>{{searchQuery}}</strong>',
  /** Aria label for the button that opens the "Create new document" popover/dialog */
  'new-document.open-dialog-aria-label': 'สร้างเอกสารใหม่',
  /** Title for "Create new document" dialog */
  'new-document.title': 'สร้างเอกสารใหม่',

  /** @deprecated Label for button that will make the browser reload when users' studio version is out-of-date */
  'package-version.new-package-available.reload-button': 'รีโหลด',
  /** @deprecated Title of the alert for studio users when packages in their studio are out-of-date */
  'package-version.new-package-available.title': 'Sanity Studio พร้อมอัปเดตแล้ว!',

  /** Accessible name and tooltip for the button that clears the selected global perspective */
  'perspective.action.clear': 'ล้างการเลือก',

  /** Label for action to invite members to the current studio project */
  'presence.action.manage-members': 'จัดการสมาชิก',
  /** Accessibility label for presence menu button */
  'presence.aria-label': 'ใครอยู่ที่นี่',
  /** Message description for when no one else is currently present */
  'presence.no-one-else-description': 'เชิญคนเข้าโปรเจ็กต์เพื่อดูสถานะออนไลน์ของพวกเขา',
  /** Message title for when no one else is currently present */
  'presence.no-one-else-title': 'ไม่มีคนอื่นอยู่ที่นี่',
  /** Message for when a user is not in a document (displayed in the global presence menu) */
  'presence.not-in-a-document': 'ไม่ได้อยู่ในเอกสาร',
  /** Tooltip content text for presence menu button */
  'presence.tooltip-content': 'ใครอยู่ที่นี่',
  /** Tooltip text for document previews when one user is editing the document in a release */
  'presence.tooltip.one': '{{displayName}} กำลังแก้ไขเอกสารนี้ใน release "{{releaseTitle}}" อยู่ในขณะนี้',
  /** Tooltip text for document previews when one user is editing a published or draft document */
  'presence.tooltip.one-without-release': '{{displayName}} กำลังแก้ไขเอกสารนี้อยู่ในขณะนี้',
  /** Tooltip text for document previews when multiple users are editing the document */
  'presence.tooltip.other': undefined, // '{{count}} people are editing this document right now'
  /** Release title used in the document preview presence tooltip when the release has no title */
  'presence.tooltip.untitled-release': 'ไม่มีชื่อ',

  /** Fallback title shown when a preview does not provide a title */
  'preview.default.title-fallback': 'ไม่มีชื่อ',
  /** Fallback preview value for types that have "no value" (eg null, undefined) */
  'preview.fallback.no-value': '(ไม่มีค่า)',
  /** Alternative text for image being shown while image is being uploaded, in previews */
  'preview.image.file-is-being-uploaded.alt-text': 'กำลังอัปโหลดภาพ',

  /** Compact relative time in the past, in days, eg "3 days ago" (plural) */
  /** Compact relative time in the past, in days, eg "3 days ago" (singular) */
  'relative-time.compact.days-ago_other': '{{count}} วันที่แล้ว',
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
  'relative-time.just-now': 'เมื่อกี้นี้',

  /** Action message to add document to new release */
  'release.action.add-to-new-release': 'เพิ่มไปยัง release',
  /** Action message to add document to release */
  'release.action.add-to-release': 'เพิ่มเข้าไปใน {{title}}',
  /** Tooltip message for document that is already added to release */
  'release.action.already-exists-in-release': 'เอกสารนี้อยู่ใน release แล้ว',
  /** Action message for when document is already in release  */
  'release.action.already-in-release': 'อยู่ใน release {{title}} แล้ว',
  /** Action message for when you click to view all versions you can copy the current document to */
  'release.action.copy-to': 'คัดลอกเวอร์ชันไปยัง',
  /** Action message for creating new releases */
  'release.action.create-new': 'release ใหม่',
  /** Description for toast when version creation failed */
  'release.action.create-version.failure': 'ไม่สามารถสร้างเวอร์ชันได้',
  /** Action message for deleting a scheduled publish */
  'release.action.delete-schedule': 'ลบตารางเวลา',
  /** Action message for when document is already in release  */
  'release.action.discard-version': 'ทิ้งเวอร์ชัน',
  /** Description for toast when version discarding failed */
  'release.action.discard-version.failure': 'ไม่สามารถทิ้งเวอร์ชันได้',
  /** Tooltip/label for the action that opens the release edit dialog on the detail page */
  'release.action.edit-details': 'แก้ไขรายละเอียด',
  /** Action message for editing the schedule of a scheduled publish */
  'release.action.edit-schedule': 'แก้ไขตารางเวลา',
  /** Action message for when a new release is created off an existing version, draft or published document */
  'release.action.new-release': 'release ใหม่',
  /** Explanation provided when releases can't be created because the workspace release limit has been reached */
  'release.action.new-release.limit-reached': undefined, // 'This workspace is limited to {{count}} release'
  'release.action.new-release.limit-reached_other': 'พื้นที่ทำงานนี้จำกัดไว้ที่ {{count}} release',
  /** Action message for pausing a scheduled draft so it can be edited */
  'release.action.pause-to-edit': 'หยุดชั่วคราวเพื่อแก้ไข',
  /** Tooltip message for not having permissions for creating new releases */
  'release.action.permission.error': 'คุณไม่มีสิทธิ์ในการดำเนินการนี้',
  /** Action message for running a scheduled draft immediately */
  'release.action.publish-now': 'เผยแพร่ทันที',
  /** Error message description for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.failure.description':
    'โปรดลองอีกครั้งหรือตรวจสอบการเชื่อมต่อของคุณ เอกสารจะยังคงถูกยกเลิกการเผยแพร่เมื่อ release',
  /** Error message title for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.failure.title':
    'ไม่สามารถเปลี่ยนกลับการตั้งค่ายกเลิกการเผยแพร่เมื่อ release ได้',
  /** Action message description for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.success.description': 'คุณสามารถแก้ไขเวอร์ชันนี้ได้แล้ว',
  /** Action message title for when a version is reverted from being unpublished */
  'release.action.revert-unpublish-version.success.title':
    'เปลี่ยนกลับการตั้งค่ายกเลิกการเผยแพร่เมื่อ release เรียบร้อยแล้ว',
  /** Action message for scheduling a paused draft */
  'release.action.schedule-publish': 'กำหนดเวลาเผยแพร่',
  /** Error message for when a version is set to be unpublished */
  'release.action.unpublish-version.failure': 'ไม่สามารถตั้งค่าเวอร์ชันให้ยกเลิกการเผยแพร่เมื่อ release ได้',
  /** Action message for when a version is set to be unpublished successfully */
  'release.action.unpublish-version.success':
    'ตั้งค่า <strong>{{title}}</strong> ให้ยกเลิกการเผยแพร่เมื่อ release เรียบร้อยแล้ว',
  /** Action message for when the view release is pressed */
  'release.action.view-release': 'ดู release',
  /** Action message for when the view scheduled drafts is pressed */
  'release.action.view-scheduled-drafts': 'ดูร่างที่มีตารางเวลา',
  /** Label for banner when release is scheduled */
  'release.banner.scheduled-for-publishing-on': 'กำหนดการเผยแพร่เมื่อ {{date}}',
  /** Label for button to show other variants in the document perspective list */
  'release.chip.button.other-variants_other': '+{{count}} variant',
  /** Label for button to show other versions in the document perspective list */
  'release.chip.button.other-versions_other': '+{{count}} เวอร์ชัน',
  /** Label for Draft chip in document header */
  'release.chip.draft': 'ร่าง',
  /** Label for Draft chip in global header */
  'release.chip.global.drafts': 'ร่าง',
  /** Label for Published chip in document header */
  'release.chip.published': 'เผยแพร่แล้ว',
  /** Label for tooltip in chip when document is in an archived release */
  'release.chip.tooltip.archived': 'release นี้ถูกเก็บถาวรและไม่สามารถแก้ไขได้',
  /** Label for tooltip in chip with the created date */
  'release.chip.tooltip.created-date': 'สร้างเมื่อ {{date}}',
  /** Label for tooltip in draft chip when it's a live edit document */
  'release.chip.tooltip.draft-disabled.live-edit': 'เอกสารนี้อยู่ในโหมดแก้ไขสด ฉบับร่างถูกปิดใช้งาน',
  /** Label for tooltip in chip with the lasted edited date */
  'release.chip.tooltip.edited-date': 'แก้ไขเมื่อ {{date}}',
  /** Label for tooltip in chip when document is intended for a future release that hasn't been scheduled */
  'release.chip.tooltip.intended-for-date': 'มีกำหนดสำหรับ {{date}}',
  /** Label for tooltip in chip when there is no recent draft edits */
  'release.chip.tooltip.no-edits': 'ไม่มีการแก้ไข',
  /** Label for tooltip in chip when document isn't published */
  'release.chip.tooltip.not-published': 'ยังไม่ได้เผยแพร่',
  'release.chip.tooltip.other-variants_other': '{{count}} variant',
  'release.chip.tooltip.other-versions_other': '{{count}} เวอร์ชันเพิ่มเติมนอก release',
  /** Label for tooltip in chip with the published date */
  'release.chip.tooltip.published-date': 'เผยแพร่เมื่อ {{date}}',
  /** Label for tooltip in chip when document is in a release that has been scheduled */
  'release.chip.tooltip.scheduled-for-date': 'กำหนดไว้สำหรับ {{date}}',
  /** Label for tooltip in scheduled chip without a known date */
  'release.chip.tooltip.unknown-date': 'ไม่ทราบวันที่',
  /** Label for tooltip on deleted release */
  'release.deleted-tooltip': 'release นี้ถูกลบแล้ว',
  /** Title for copying version to a new release dialog */
  'release.dialog.copy-to-release.title': 'คัดลอกเวอร์ชันไปยัง release ใหม่',
  /** Title for action create a release */
  'release.dialog.create.confirm': 'สร้าง release',
  /** Title for creating releases dialog */
  'release.dialog.create.title': 'release ใหม่',
  /** Body text when deleting scheduled draft and draft is already up to date */
  'release.dialog.delete-schedule-draft.body-already-current':
    'ลบร่างที่กำหนดเวลานี้หรือไม่? ร่างของคุณอัปเดตแล้ว',
  /** Body text when deleting scheduled draft and changes will be saved to draft */
  'release.dialog.delete-schedule-draft.body-will-save-to-draft':
    'ลบร่างที่กำหนดเวลานี้หรือไม่? การเปลี่ยนแปลงของคุณจะถูกบันทึกไว้ในร่าง',
  /** Body text when deleting scheduled draft with checkbox shown for user choice */
  'release.dialog.delete-schedule-draft.body-with-choice': 'ลบร่างที่กำหนดเวลานี้หรือไม่?',
  /** Confirm button text for deleting a scheduled draft */
  'release.dialog.delete-schedule-draft.confirm': 'ใช่ ลบตารางเวลา',
  /** Checkbox label for copying scheduled draft to draft before deletion */
  'release.dialog.delete-schedule-draft.copy-checkbox':
    'เก็บการเปลี่ยนแปลงที่กำหนดเวลาไว้โดยการคัดลอกไปยังร่าง (แนะนำ)',
  /** Explanation text shown when scheduled draft has different changes than current draft */
  'release.dialog.delete-schedule-draft.different-changes-explanation':
    'ร่างที่กำหนดเวลาของคุณมีการเปลี่ยนแปลงที่แตกต่างจากร่างปัจจุบันของคุณ',
  /** Header for the dialog confirming deletion of a scheduled draft */
  'release.dialog.delete-schedule-draft.header': 'ลบร่างที่กำหนดการไว้',
  /** Explanation text shown when the current draft could not be read */
  'release.dialog.delete-schedule-draft.unresolved-draft-explanation':
    'ไม่สามารถโหลดฉบับร่างปัจจุบันของคุณได้ การคัดลอกการเปลี่ยนแปลงที่กำหนดเวลาไว้จะเขียนทับฉบับร่างนี้',
  /** Explanation text shown when the scheduled draft could not be read */
  'release.dialog.delete-schedule-draft.unresolved-scheduled-draft-explanation':
    'ไม่สามารถโหลดฉบับร่างที่กำหนดเวลาไว้ของคุณได้ การคัดลอกอาจเขียนทับฉบับร่างของคุณด้วยเนื้อหาที่ไม่ถูกต้อง',
  /** Body text for change schedule dialog */
  'release.dialog.edit-schedule.body': 'เลือกวันที่และเวลาใหม่สำหรับการเผยแพร่ตามกำหนดการ',
  /** Confirm button text for change schedule dialog */
  'release.dialog.edit-schedule.confirm': 'อัปเดตกำหนดการ',
  /** Header for change schedule dialog */
  'release.dialog.edit-schedule.header': 'เปลี่ยนกำหนดการ',
  /** Label for the save action in the edit release dialog */
  'release.dialog.edit.confirm': 'บันทึก',
  /** Field label for the release description in the edit release dialog */
  'release.dialog.edit.description-label': 'คำอธิบาย',
  /** Title for the edit release dialog */
  'release.dialog.edit.title': 'แก้ไข release',
  /** Field label for the release title in the edit release dialog */
  'release.dialog.edit.title-label': 'ชื่อเรื่อง',
  /** Body text for the dialog confirming running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.body': 'คุณแน่ใจหรือไม่ว่าต้องการเผยแพร่ร่างที่กำหนดการไว้ทันที?',
  /** Confirm button text for running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.confirm': 'ใช่ เรียกใช้ทันที',
  /** Header for the dialog confirming running a scheduled draft immediately */
  'release.dialog.publish-scheduled-draft.header': 'เผยแพร่ร่างทันที',
  /** Label for description in tooltip to explain release types */
  'release.dialog.tooltip.description':
    'ใช้สำหรับการวางแผน การแสดงตัวอย่าง และคำแนะนำเกี่ยวกับความขัดแย้งของเอกสารเท่านั้น การตั้งเวลาที่นี่จะไม่ทำให้ release ถูกกำหนดเวลา คุณยังต้องเรียกใช้หรือกำหนดเวลา release เมื่อเอกสารทั้งหมดพร้อมแล้ว',
  /** Label for noting that a release time is not final */
  'release.dialog.tooltip.note': 'คุณสามารถเปลี่ยนได้ในภายหลังเสมอ',
  /** Title for tooltip to explain release time */
  'release.dialog.tooltip.title': 'เวลา release โดยประมาณ',
  /** The placeholder text when the release doesn't have a description */
  'release.form.placeholder-describe-release': 'อธิบาย release…',
  /** Tooltip for button to hide release visibility */
  'release.layer.hide': 'ซ่อน release',
  /** Label for the release menu */
  'release.menu.label': 'เมนู release',
  /** Menu item label for scheduled drafts */
  'release.menu.scheduled-drafts': 'ดูร่างที่กำหนดการไว้',
  /** Menu item label for scheduled drafts, in the releases menu of a studio with the variants beta */
  'release.menu.scheduled-drafts-variants': 'ดูดราฟต์ที่กำหนดเวลาไว้',
  /** Tooltip for the release menu */
  'release.menu.tooltip': 'การกระทำ',
  /** Menu item label for viewing content releases */
  'release.menu.view-releases': 'ดู release เนื้อหา',
  /** Menu item label for viewing content releases, in the releases menu of a studio with the variants beta */
  'release.menu.view-releases-variants': 'ดูรีลีสเนื้อหา',
  /** Label above a release's title in the navbar perspective chip's tooltip */
  'release.navbar.chip-label.release': 'รีลีส',
  /** Label above "Drafts" or "Published" in the navbar perspective chip's tooltip */
  'release.navbar.chip-label.version': 'เวอร์ชัน',
  /** Label for draft perspective in navbar */
  'release.navbar.drafts': 'ฉบับร่าง',
  /** Placeholder for the releases perspective filter. */
  'release.navbar.filter-placeholder': 'ค้นหาเวอร์ชันหรือ release',
  /** Placeholder for the perspective filter in a studio with content releases off, where the menu lists no releases. */
  'release.navbar.filter-placeholder-no-releases': 'ค้นหาเวอร์ชัน…',
  /** Placeholder for the releases perspective filter in a studio with the variants beta. */
  'release.navbar.filter-placeholder-variants': 'ค้นหาเวอร์ชันและรีลีส…',
  /** Accessible name for the chevron that opens the releases menu */
  'release.navbar.open-releases': 'เปิด release',
  /** Label for published releases in navbar */
  'release.navbar.published': 'เผยแพร่แล้ว',
  /** Tooltip for releases navigation in navbar */
  'release.navbar.tooltip': 'ดูการกำหนดเวลา',
  /** Accessible label for the link that opens a release's page from the global perspective menu */
  'release.navbar.view-release-aria-label': 'ดู release {{title}}',
  /** The placeholder text when the release doesn't have a title */
  'release.placeholder-untitled-release': 'release ที่ไม่มีชื่อ',
  /** Description for warning that the published schedule time is in the past */
  'release.schedule-dialog.publish-date-in-past-warning': 'กำหนดการเผยแพร่นี้สำหรับเวลาและวันในอนาคต',
  /** Label for date picker when scheduling a release */
  'release.schedule-dialog.select-publish-date-label': 'เผยแพร่เมื่อ',
  /** The toast description that will be shown when the user has a release perspective which is now archived */
  'release.toast.archived-release.description': 'release นี้ถูกถอดหมุดแล้ว',
  /** The toast title that will be shown when the user has a release perspective which is now archived */
  'release.toast.archived-release.title': "release '{{title}}' ถูกเก็บถาวรแล้ว",
  /** The toast title that will be shown the creating a release fails */
  'release.toast.create-release-error.title': 'ไม่สามารถสร้าง release ได้',
  /** Error toast for deleting a scheduled draft */
  'release.toast.delete-schedule-draft.error':
    'ไม่สามารถลบเอกสารร่างที่กำหนดการไว้ <strong>{{title}}</strong>: {{error}}',
  /** Success toast for deleting a scheduled draft */
  'release.toast.delete-schedule-draft.success':
    'เอกสารร่างที่กำหนดการไว้ <strong>{{title}}</strong> ได้ถูกลบแล้ว',
  /** The toast title shown when saving edits to a release's details fails */
  'release.toast.edit-release-error.title': 'บันทึกรายละเอียด release ไม่สำเร็จ',
  /** The toast title that will be shown when the user has a release perspective which is now deleted
   * @deprecated – no longer needed
   * */
  'release.toast.not-found-release.title': "ไม่พบ release '{{title}}'",
  /** Error toast for pausing a scheduled draft */
  'release.toast.pause-scheduled-draft.error':
    'ไม่สามารถหยุดร่างที่กำหนดการไว้ของเอกสาร <strong>{{title}}</strong>: {{error}}',
  /** Error toast for running a scheduled publish immediately */
  'release.toast.publish-scheduled-draft.error':
    'ไม่สามารถเผยแพร่เอกสารร่างที่กำหนดการไว้ <strong>{{title}}</strong>: {{error}}',
  /** Success toast for running a scheduled publish immediately */
  'release.toast.publish-scheduled-draft.success':
    'เอกสารร่างที่กำหนดการไว้ <strong>{{title}}</strong> ได้ถูกเผยแพร่แล้ว',
  /** The toast description that will be shown when the user has a release perspective which is now published */
  'release.toast.published-release.description': 'release นี้ถูกถอดหมุดแล้ว',
  /** The toast title that will be shown when the user has a release perspective which is now published */
  'release.toast.published-release.title': "release '{{title}}' ถูกเผยแพร่แล้ว",
  /** The toast title shown when a link selects a release in a studio with content releases off. `{{name}}` is the release id from the link */
  'release.toast.releases-off-perspective.title': 'Studio นี้ปิดใช้งานรีลีส ลิงก์นี้จึงเปิดโดยไม่มีรีลีส',
  /** Error toast for rescheduling a draft */
  'release.toast.reschedule-scheduled-draft.error':
    'ไม่สามารถเปลี่ยนกำหนดการเอกสารร่างที่กำหนดการไว้ <strong>{{title}}</strong>: {{error}}',
  /** Success toast for rescheduling a draft */
  'release.toast.reschedule-scheduled-draft.success':
    'เอกสารร่างที่กำหนดการไว้ <strong>{{title}}</strong> ได้ถูกเปลี่ยนกำหนดการแล้ว',
  /** Error toast for scheduling a paused draft */
  'release.toast.schedule-publish.error': 'ไม่สามารถกำหนดการเผยแพร่ร่าง: {{error}}',
  /** Success toast for scheduling a paused draft */
  'release.toast.schedule-publish.success': 'กำหนดการร่างที่หยุดชั่วคราวเรียบร้อยแล้ว',
  /** The toast title that will be shown when the user has a scheduled draft perspective which is now published */
  'release.toast.scheduled-draft-published.title': 'ร่างที่กำหนดเวลาไว้ถูกเผยแพร่แล้ว',
  /** Label for when a version of a document has already been added to the release */
  'release.tooltip.already-added': 'เวอร์ชันของเอกสารนี้ได้ถูกเพิ่มแล้ว',
  /** Label for when a release is scheduled / scheduling and a user can't add a document version to it */
  'release.tooltip.locked': 'release นี้ถูกกำหนดเวลาไว้แล้ว ยกเลิกการกำหนดเวลาเพื่อเพิ่มเอกสารเพิ่มเติม',
  /** Label for the release type 'as soon as possible' */
  'release.type.asap': 'ทันที',
  /** Label for the release type 'at time', meaning it's a release with a scheduled date */
  'release.type.scheduled': 'ตามเวลาที่กำหนด',
  /** Label for the release type 'undecided' */
  'release.type.undecided': 'ยังไม่ตัดสินใจ',
  /** Tooltip for the dropdown to show all versions of document */
  'release.version-list.tooltip': 'ดูเวอร์ชันเอกสารทั้งหมด',

  /** Button text for contacting support in the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.contact-support': 'ติดต่อฝ่ายสนับสนุน',
  /** Header for the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.header': 'ปัญหาการกำหนดค่า release เนื้อหา',
  /** Message shown in the releases misconfiguration dialog */
  'releases.upsell.misconfiguration.message':
    'release เนื้อหาถูกเปิดใช้งานสำหรับโปรเจกต์ของคุณ แต่ดูเหมือนว่าจะมีปัญหาการกำหนดค่ากับขีดจำกัด release ของคุณ กรุณาติดต่อฝ่ายสนับสนุนเพื่อให้ release เนื้อหาของคุณได้รับการกำหนดค่าอย่างถูกต้อง',

  /** Confirm button text for the schedule publish dialog */
  'schedule-publish-dialog.confirm': 'กำหนดเวลา',
  /** Description for the schedule publish dialog */
  'schedule-publish-dialog.description': 'เลือกเวลาที่เอกสารนี้ควรถูกเผยแพร่',
  /** Header for the schedule publish dialog */
  'schedule-publish-dialog.header': 'กำหนดเวลาเผยแพร่ร่าง',

  /** Title for a scheduled draft release */
  'scheduled-drafts.release.title': 'การเผยแพร่ตามกำหนดการ',

  /** Label for the dataset of the workspace whose schema failed to compile */
  'schema-errors.location.dataset': 'ชุดข้อมูล',
  /** Label for the project ID of the workspace whose schema failed to compile */
  'schema-errors.location.project-id': 'รหัสโปรเจ็กต์',
  /** Label for the source within the workspace whose schema failed to compile
   * @deprecated no longer in use
   */
  'schema-errors.location.source': 'แหล่งที่มา',
  /** Title for the section naming the workspace whose schema failed to compile */
  'schema-errors.location.title': 'ตำแหน่งที่เกิดข้อผิดพลาด',
  /** Label for the workspace whose schema failed to compile */
  'schema-errors.location.workspace': 'พื้นที่ทำงาน',
  /** Title for the schema errors screen */
  'schema-errors.title': 'ข้อผิดพลาดของสคีมา',

  /** Accessibility label to open search action when the search would go fullscreen (eg on narrower screens) */
  'search.action-open-aria-label': 'เปิดการค้นหา',
  /** Action label for adding a search filter */
  'search.action.add-filter': 'เพิ่มตัวกรอง',
  /** Action label for clearing search filters */
  'search.action.clear-filters': 'ล้างตัวกรอง',
  /** Label for action to clear recent searches */
  'search.action.clear-recent-searches': 'ล้างการค้นหาล่าสุด',
  /** Accessibility label for action to clear all currently applied document type filters */
  'search.action.clear-type-filters-aria-label': 'ล้างตัวกรองที่เลือก',
  /** Label for action to clear all currently applied document type filters */
  'search.action.clear-type-filters-label': 'ล้าง',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to close the search */
  'search.action.close-search-aria-label': 'ปิดการค้นหา',
  /** Accessibility label for filtering by document type */
  'search.action.filter-by-document-type-aria-label': 'กรองตามประเภทเอกสาร',
  /** Accessibility action label for removing an already applied search filter */
  'search.action.remove-filter-aria-label': 'ลบตัวกรอง',
  /**
   * Text displayed when either no document type(s) have been selected, or we need a fallback,
   * eg "Search for all types".
   */
  'search.action.search-all-types': 'ค้นหาเอกสารทั้งหมด',
  /**
   * Text displayed when we are able to determine one or more document types that will be used for
   * searching, and can fit within the space assigned by the design.
   */
  'search.action.search-specific-types': 'ค้นหาสำหรับ {{types, list}}',
  /**
   * Text displayed when we are able to determine one or more document types that will be used for
   * searching, but cannot list them all within the space assigned by the design, so we need an
   * additional "and X more" suffix. Allows using pluralization suffixes, eg `_one`, `_other` etc.
   */
  'search.action.search-specific-types-truncated': undefined, // 'Search for {{types, list}} +{{count}} more'
  /** Dialog title for action to select an asset of unknown type */
  'search.action.select-asset': 'เลือกสินทรัพย์',
  /** Dialog title for action to select a file asset */
  'search.action.select-asset_file': 'เลือกไฟล์',
  /** Dialog title for action to select an image asset */
  'search.action.select-asset_image': 'เลือกรูปภาพ',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to hide filters */
  'search.action.toggle-filters-aria-label_hide': 'ซ่อนตัวกรอง',
  /** Accessibility label for when the search is full screen (on narrow screens) and you want to show filters */
  'search.action.toggle-filters-aria-label_show': 'แสดงตัวกรอง',
  /** Label for when the search is full screen (on narrow screens) and you want to hide filters */
  'search.action.toggle-filters-label_hide': 'ซ่อนตัวกรอง',
  /** Label for when the search is full screen (on narrow screens) and you want to show filters */
  'search.action.toggle-filters-label_show': 'แสดงตัวกรอง',
  /** Tooltip text for the global search button */
  'search.button.tooltip': 'ค้นหา',
  /**
   * A list of provided types (use `list` formatter preferably).
   */
  'search.document-type-list': '{{types, list}}',
  /**
   * In the context of a list of document types - no filtering selection has been done,
   * thus the default is "all types".
   */
  'search.document-type-list-all-types': 'ทุกประเภท',
  /**
   * A list of provided types that has been truncated - more types are included but not displayed,
   * thus we need to indicate that there are more. Allows using pluralization suffixes,
   * eg `_one`, `_other` etc.
   */
  'search.document-type-list-truncated': undefined, // '{{types, list}} +{{count}} more'
  /** Accessibility label for list displaying the available document types */
  'search.document-types-aria-label': 'ประเภทเอกสาร',
  /** Label for when no document types matching the filter are found */
  'search.document-types-no-matches-found': 'ไม่พบการจับคู่สำหรับ {{filter}}',
  /** Description for error when a filter cannot be displayed, describes that you should check the schema */
  'search.error.display-filter-description': 'นี่อาจบ่งบอกถึงตัวเลือกที่ไม่ถูกต้องที่กำหนดไว้ในสคีมาของคุณ',
  /** Title for error when a filter cannot be displayed (mainly a developer-oriented error) */
  'search.error.display-filter-title': 'เกิดข้อผิดพลาดขณะแสดงตัวกรองนี้',
  /** Description for error when no valid asset source is found, describes that you should check the the current studio config */
  'search.error.no-valid-asset-source-check-config-description':
    'โปรดตรวจสอบว่าได้เปิดใช้งานในไฟล์การกำหนดค่าสตูดิโอของคุณ',
  /** Description for error when no valid asset source is found, describes that only the default asset is supported */
  'search.error.no-valid-asset-source-only-default-description':
    'ปัจจุบัน รองรับเฉพาะแหล่งทรัพย์สินเริ่มต้นเท่านั้น',
  /** Title for error when no valid asset sources found */
  'search.error.no-valid-asset-source-title': 'ไม่พบแหล่งทรัพย์สินที่ถูกต้อง',
  /** Helpful description for when search returned an error that we are not able to describe in detail */
  'search.error.unspecified-error-help-description': 'โปรดลองอีกครั้งหรือตรวจสอบการเชื่อมต่อของคุณ',
  /** Title label for when search returned an error that we are not able to describe in detail */
  'search.error.unspecified-error-title': 'เกิดข้อผิดพลาดบางอย่างขณะค้นหา',
  /**
   * Label for "All fields", a label that appears above the list of available fields when filtering.
   * If one or more document type has been chosen as filter, this label is replaced with a group of
   * fields per selected document type
   */
  'search.filter-all-fields-header': 'ทุกฟิลด์',
  /** Label for the action of changing from one file to a different file in asset search filter */
  'search.filter-asset-change_file': 'เปลี่ยนไฟล์',
  /** Label for the action of changing from one image to a different image in asset search filter */
  'search.filter-asset-change_image': 'เปลี่ยนรูปภาพ',
  /** Label for the action of clearing the currently selected asset in an image/file filter */
  'search.filter-asset-clear': 'ล้าง',
  /** Label for the action of selecting a file in asset search filter */
  'search.filter-asset-select_file': 'เลือกไฟล์',
  /** Label for the action of selecting an image in asset search filter */
  'search.filter-asset-select_image': 'เลือกรูปภาพ',
  /** Label for boolean filter - false */
  'search.filter-boolean-false': 'เท็จ',
  /** Label for boolean filter - true */
  'search.filter-boolean-true': 'จริง',
  /** Accessibility label for list that lets you filter fields by title, when adding a new filter in search */
  'search.filter-by-title-aria-label': 'กรองตามชื่อเรื่อง',
  /** Accessibility label for date filter input */
  'search.filter-date-aria-label': 'วันที่',
  /** Accessibility label for selecting end date on the date range search filter */
  'search.filter-date-range-end-date-aria-label': 'วันที่สิ้นสุด',
  /** Accessibility label for selecting start date on the date range search filter */
  'search.filter-date-range-start-date-aria-label': 'วันที่เริ่มต้น',
  /**
   * Label for "Days"/"Months"/"Years" when selecting it as unit in "X days ago" search filter.
   * Capitalized, as it would be listed in a dropdown.
   */
  'search.filter-date-unit_days': 'วัน',
  'search.filter-date-unit_months': 'เดือน',
  'search.filter-date-unit_years': 'ปี',
  /** Accessibility label for selecting the unit (day/month/year) when adding "X days ago" search filter */
  'search.filter-date-unit-aria-label': 'เลือกหน่วย',
  /** Accessibility label for the input value (days/months/years) when adding "X days ago" search filter */
  'search.filter-date-value-aria-label': 'ค่าหน่วย',
  /** Label for "field description" shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-description': 'คำอธิบายฟิลด์',
  /** Label for "field name" shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-name': 'ชื่อฟิลด์',
  /** Label for "Used in document types", a list of the document types a field appears in. Shown in tooltip when navigating list of possible fields to filter */
  'search.filter-field-tooltip-used-in-document-types': 'ใช้ในประเภทเอกสาร',
  /** Label for when no fields/filters are found for the given term */
  'search.filter-no-matches-found': 'ไม่พบการจับคู่สำหรับ {{filter}}',
  /** Placeholder value for maximum numeric value filter */
  'search.filter-number-max-value-placeholder': 'ค่าสูงสุด',
  /** Placeholder value for minimum numeric value filter */
  'search.filter-number-min-value-placeholder': 'ค่าต่ำสุด',
  /** Placeholder value for the number filter */
  'search.filter-number-value-placeholder': 'ค่า',
  /** Placeholder for the "Filter" input, when narrowing possible fields/filters */
  'search.filter-placeholder': 'กรอง',
  /** Label for the action of clearing the currently selected document in a reference filter */
  'search.filter-reference-clear': 'ล้าง',
  /**
   * Label for "shared fields", a label that appears above a list of fields that all filtered types
   * have in common, when adding a new filter. For instance, if "book" and "employee" both have a
   * "title" field, this field would be listed under "shared fields".
   * */
  'search.filter-shared-fields-header': 'ฟิลด์ที่ใช้ร่วมกัน',
  /** Placeholder value for the string filter */
  'search.filter-string-value-placeholder': 'ค่า',
  /** Label/placeholder prompting user to select one of the predefined, allowed values for a string field */
  'search.filter-string-value-select-predefined-value': 'เลือก...',
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (plural) */
  /** Accessibility label for the "Filters" list, that is shown when using "Add filter" in search (singular) */
  'search.filters-aria-label_other': 'ตัวกรอง',
  /** Label for instructions on how to use the search - displayed when no recent searches are available */
  'search.instructions': 'ใช้ <ControlsIcon/> เพื่อปรับแต่งการค้นหาของคุณ',
  /** Helpful description for when no search results are found */
  'search.no-results-help-description': 'ลองใช้คำค้นหาอื่นหรือปรับตัวกรองของคุณ',
  /** Title label for when no search results are found */
  'search.no-results-title': 'ไม่พบผลลัพธ์',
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
  'search.operator.array-count-equal.description_other':
    '<Field/> <Operator>มี</Operator> <Value>{{count}} รายการ</Value>',
  'search.operator.array-count-equal.name': 'จำนวนเท่ากับ',
  'search.operator.array-count-gt.description_other':
    '<Field/> <Operator>มี ></Operator> <Value>{{count}} รายการ</Value>',
  'search.operator.array-count-gt.name': 'จำนวนมากกว่า',
  'search.operator.array-count-gte.description_other':
    '<Field/> <Operator>มี ≥</Operator> <Value>{{count}} รายการ</Value>',
  'search.operator.array-count-gte.name': 'จำนวนมากกว่าหรือเท่ากับ',
  'search.operator.array-count-lt.description_other':
    '<Field/> <Operator>มี <</Operator> <Value>{{count}} รายการ</Value>',
  'search.operator.array-count-lt.name': 'จำนวนน้อยกว่า',
  'search.operator.array-count-lte.description_other':
    '<Field/> <Operator>มี ≤</Operator> <Value>{{count}} รายการ</Value>',
  'search.operator.array-count-lte.name': 'จำนวนน้อยกว่าหรือเท่ากับ',
  'search.operator.array-count-not-equal.description_other':
    '<Field/> <Operator>ไม่มี</Operator> <Value>{{count}} รายการ</Value>',
  'search.operator.array-count-not-equal.name': 'จำนวนไม่เท่ากับ',
  /**
   * Array should have a count within the range of given filter values.
   * Gets passed `{{from}}` and `{{to}}` values.
   **/
  'search.operator.array-count-range.description':
    '<Field/> <Operator>มีระหว่าง</Operator> <Value>{{from}} → {{to}} รายการ</Value>',
  'search.operator.array-count-range.name': 'จำนวนอยู่ระหว่าง',
  'search.operator.array-list-includes.description':
    '<Field/> <Operator>รวม</Operator> <Value>{{value}}</Value>',
  'search.operator.array-list-includes.name': 'รวม',
  'search.operator.array-list-not-includes.description':
    '<Field/> <Operator>ไม่รวม</Operator> <Value>{{value}}</Value>',
  'search.operator.array-list-not-includes.name': 'ไม่รวม',
  'search.operator.array-reference-includes.description':
    '<Field/> <Operator>รวม</Operator> <Value>{{value}}</Value>',
  'search.operator.array-reference-includes.name': 'รวม',
  'search.operator.array-reference-not-includes.description':
    '<Field/> <Operator>ไม่รวม</Operator> <Value>{{value}}</Value>',
  'search.operator.array-reference-not-includes.name': 'ไม่รวม',
  'search.operator.asset-file-equal.description':
    '<Field/> <Operator>คือ</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-file-equal.name': 'คือ',
  'search.operator.asset-file-not-equal.description':
    '<Field/> <Operator>ไม่คือ</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-file-not-equal.name': 'ไม่คือ',
  'search.operator.asset-image-equal.description':
    '<Field/> <Operator>คือ</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-image-equal.name': 'คือ',
  'search.operator.asset-image-not-equal.description':
    '<Field/> <Operator>ไม่คือ</Operator> <Value>{{value}}</Value>',
  'search.operator.asset-image-not-equal.name': 'ไม่คือ',
  /**
   * Boolean value should be the given filter value (true/false).
   * Context passed is `true` and `false`, allowing for more specific translations:
   * - `search.operator.boolean-equal.description_true`
   * - `search.operator.boolean-equal.description_false`
   */
  'search.operator.boolean-equal.description':
    '<Field/> <Operator>คือ</Operator> <Value>{{value}}</Value>',
  'search.operator.boolean-equal.name': 'คือ',
  'search.operator.date-after.description':
    '<Field/> <Operator>หลังจาก</Operator> <Value>{{value}}</Value>',
  'search.operator.date-after.name': 'หลังจาก',
  'search.operator.date-before.description':
    '<Field/> <Operator>ก่อน</Operator> <Value>{{value}}</Value>',
  'search.operator.date-before.name': 'ก่อน',
  'search.operator.date-equal.description':
    '<Field/> <Operator>คือ</Operator> <Value>{{value}}</Value>',
  'search.operator.date-equal.name': 'คือ',
  'search.operator.date-last.description':
    '<Field/> <Operator>อยู่ในช่วงสุดท้าย</Operator> <Value>{{value}}</Value>',
  'search.operator.date-last.name': 'สุดท้าย',
  'search.operator.date-not-equal.description':
    '<Field/> <Operator>ไม่คือ</Operator> <Value>{{value}}</Value>',
  'search.operator.date-not-equal.name': 'ไม่คือ',
  'search.operator.date-range.description': '<Field/> <Operator>อยู่ระหว่าง</Operator> <Value/>',
  'search.operator.date-range.name': 'อยู่ระหว่าง',
  'search.operator.date-time-after.description':
    '<Field/> <Operator>หลังจาก</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-after.name': 'หลังจาก',
  'search.operator.date-time-before.description':
    '<Field/> <Operator>ก่อน</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-before.name': 'ก่อน',
  'search.operator.date-time-equal.description':
    '<Field/> <Operator>คือ</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-equal.name': 'คือ',
  'search.operator.date-time-last.description':
    '<Field/> <Operator>อยู่ในช่วง</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-last.name': 'ช่วงล่าสุด',
  'search.operator.date-time-not-equal.description':
    '<Field/> <Operator>ไม่ใช่</Operator> <Value>{{value}}</Value>',
  'search.operator.date-time-not-equal.name': 'ไม่ใช่',
  'search.operator.date-time-range.description': '<Field/> <Operator>อยู่ระหว่าง</Operator> <Value/>',
  'search.operator.date-time-range.name': 'อยู่ระหว่าง',
  'search.operator.defined.description': '<Field/> <Operator>คือ</Operator> <Value>ไม่ว่าง</Value>',
  'search.operator.defined.name': 'ไม่ว่าง',
  'search.operator.not-defined.description': '<Field/> <Operator>คือ</Operator> <Value>ว่าง</Value>',
  'search.operator.not-defined.name': 'ว่าง',
  'search.operator.number-equal.description':
    '<Field/> <Operator>คือ</Operator> <Value>{{value}}</Value>',
  'search.operator.number-equal.name': 'คือ',
  'search.operator.number-gt.description':
    '<Field/> <Operator>มากกว่า</Operator> <Value>{{value}}</Value>',
  'search.operator.number-gt.name': 'มากกว่า',
  'search.operator.number-gte.description':
    '<Field/> <Operator>≥</Operator> <Value>{{value}}</Value>',
  'search.operator.number-gte.name': 'มากกว่าหรือเท่ากับ',
  'search.operator.number-lt.description':
    '<Field/> <Operator><</Operator> <Value>{{value}}</Value>',
  'search.operator.number-lt.name': 'น้อยกว่า',
  'search.operator.number-lte.description':
    '<Field/> <Operator>≤</Operator> <Value>{{value}}</Value>',
  'search.operator.number-lte.name': 'น้อยกว่าหรือเท่ากับ',
  'search.operator.number-not-equal.description':
    '<Field/> <Operator>is not</Operator> <Value>{{value}}</Value>',
  'search.operator.number-not-equal.name': 'ไม่เท่ากับ',
  'search.operator.number-range.description':
    '<Field/> <Operator>is between</Operator> <Value>{{from}} → {{to}}</Value>',
  'search.operator.number-range.name': 'อยู่ระหว่าง',
  'search.operator.portable-text-contains.description':
    '<Field/> <Operator>contains</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-contains.name': 'ประกอบด้วย',
  'search.operator.portable-text-equal.description':
    '<Field/> <Operator>is</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-equal.name': 'คือ',
  'search.operator.portable-text-not-contains.description':
    '<Field/> <Operator>does not contain</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-not-contains.name': 'ไม่ประกอบด้วย',
  'search.operator.portable-text-not-equal.description':
    '<Field/> <Operator>is not</Operator> <Value>{{value}}</Value>',
  'search.operator.portable-text-not-equal.name': 'ไม่คือ',
  'search.operator.reference-asset-file.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-asset-file.name': 'ไฟล์',
  'search.operator.reference-asset-image.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-asset-image.name': 'รูปภาพ',
  'search.operator.reference-document.description':
    '<Field/> <Operator>→</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-document.name': 'เอกสาร',
  'search.operator.reference-equal.description':
    '<Field/> <Operator>is</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-equal.name': 'คือ',
  'search.operator.reference-not-equal.description':
    '<Field/> <Operator>is not</Operator> <Value>{{value}}</Value>',
  'search.operator.reference-not-equal.name': 'ไม่คือ',
  'search.operator.slug-contains.description':
    '<Field/> <Operator>contains</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-contains.name': 'ประกอบด้วย',
  'search.operator.slug-equal.description':
    '<Field/> <Operator>คือ</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-equal.name': 'คือ',
  'search.operator.slug-not-contains.description':
    '<Field/> <Operator>ไม่ประกอบด้วย</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-not-contains.name': 'ไม่ประกอบด้วย',
  'search.operator.slug-not-equal.description':
    '<Field/> <Operator>ไม่ใช่</Operator> <Value>{{value}}</Value>',
  'search.operator.slug-not-equal.name': 'ไม่ใช่',
  'search.operator.string-contains.description':
    '<Field/> <Operator>ประกอบด้วย</Operator> <Value>{{value}}</Value>',
  'search.operator.string-contains.name': 'ประกอบด้วย',
  'search.operator.string-equal.description':
    '<Field/> <Operator>คือ</Operator> <Value>{{value}}</Value>',
  'search.operator.string-equal.name': 'คือ',
  'search.operator.string-list-equal.description':
    '<Field/> <Operator>คือ</Operator> <Value>{{value}}</Value>',
  'search.operator.string-list-equal.name': 'คือ',
  'search.operator.string-list-not-equal.description':
    '<Field/> <Operator>ไม่ใช่</Operator> <Value>{{value}}</Value>',
  'search.operator.string-list-not-equal.name': 'ไม่ใช่',
  'search.operator.string-not-contains.description':
    '<Field/> <Operator>ไม่ประกอบด้วย</Operator> <Value>{{value}}</Value>',
  'search.operator.string-not-contains.name': 'ไม่ประกอบด้วย',
  'search.operator.string-not-equal.description':
    '<Field/> <Operator>ไม่ใช่</Operator> <Value>{{value}}</Value>',
  'search.operator.string-not-equal.name': 'ไม่ใช่',
  /** Label for the "Best match" search ordering type */
  'search.ordering.best-match-label': 'ตรงกับที่สุด',
  /** Label for the "Created: Oldest first" search ordering type */
  'search.ordering.created-ascending-label': 'สร้าง: เก่าที่สุดก่อน',
  /** Label for the "Created: Newest first" search ordering type */
  'search.ordering.created-descending-label': 'สร้าง: ใหม่ที่สุดก่อน',
  /** Label for the "Updated: Oldest first" search ordering type */
  'search.ordering.updated-ascending-label': 'อัปเดต: เก่าที่สุดก่อน',
  /** Label for the "Updated: Newest first" search ordering type */
  'search.ordering.updated-descending-label': 'อัปเดต: ใหม่ที่สุดก่อน',
  /** Placeholder text for the global search input field */
  'search.placeholder': 'ค้นหา',
  /** Accessibility label for the recent searches section, shown when no valid search terms has been given */
  'search.recent-searches-aria-label': 'การค้นหาล่าสุด',
  /** Label/heading shown for the recent searches section */
  'search.recent-searches-label': 'การค้นหาล่าสุด',
  /** Accessibility label for the search results section, shown when the user has typed valid terms */
  'search.search-results-aria-label': 'ผลการค้นหา',

  /** Accessibility label for the navbar status button */
  'status-button.aria-label': 'สถานะการกำหนดค่า',

  'time-zone.action.search-for-timezone-placeholder': 'ค้นหาเมืองหรือเขตเวลา',
  'time-zone.action.select-local-time-zone': 'เลือกเขตเวลาท้องถิ่น',
  'time-zone.dialog-info.content-releases': 'เขตเวลาที่เลือกจะเปลี่ยนวิธีการแสดงวันที่ใน release เนื้อหา',
  'time-zone.dialog-info.input': 'เขตเวลาที่เลือกจะเปลี่ยนวิธีการแสดงวันที่เฉพาะสำหรับการป้อนข้อมูลนี้ในเอกสารนี้',
  'time-zone.dialog-info.scheduled-publishing': 'เขตเวลาที่เลือกจะเปลี่ยนวิธีการแสดงวันที่ในกำหนดการ',
  'time-zone.local-time': 'เวลาท้องถิ่น',
  'time-zone.time-zone': 'เขตเวลา',
  /**
   * Tooltip content for the time zone dialog
   * @deprecated no longer in use
   */
  'time-zone.time-zone-tooltip-content-releases':
    'แสดง release ใน {{alternativeName}} GMT{{offset}}',
  'time-zone.time-zone-tooltip-input':
    'แสดง <em>{{title}}</em> ใน {{alternativeName}} GMT{{offset}}',
  /**
   * Tooltip content for the time zone dialog
   * @deprecated no longer in use
   */
  'time-zone.time-zone-tooltip-scheduled-publishing':
    'แสดงกำหนดการใน {{alternativeName}} GMT{{offset}}',

  /** Title for the changes tooltip in the history inspector*/
  'timeline.changes.title': 'การเปลี่ยนแปลงโดย',
  /** Description for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-description': 'การทำธุรกรรมประวัติของเอกสารไม่ได้รับผลกระทบ',
  /** Title for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-title': 'เกิดข้อผิดพลาดขณะเรียกดูการเปลี่ยนแปลงของเอกสาร',
  /** Description for error when the timeline for the given document can't be loaded */
  'timeline.error.load-document-changes-version-description':
    'เปิดใช้งาน API ของเหตุการณ์ผ่านการตั้งค่า Studio เพื่อดูประวัติเอกสาร',
  /** Title for error when the timeline for the given version document can't be loaded */
  'timeline.error.load-document-changes-version-title':
    'ประวัติเอกสารเวอร์ชันมีให้บริการเฉพาะผ่าน API ของเหตุการณ์',
  /** Error description for when the document doesn't have history */
  'timeline.error.no-document-history-description':
    'เมื่อมีการเปลี่ยนแปลงเนื้อหาของเอกสาร รุ่นของเอกสารจะปรากฏในเมนูนี้',
  /** Error title for when the document doesn't have history */
  'timeline.error.no-document-history-title': 'ไม่มีประวัติเอกสาร',
  /** Error prompt when revision cannot be loaded */
  'timeline.error.unable-to-load-revision': 'ไม่สามารถโหลดการแก้ไข',
  /** Label for when the timeline item is the latest in the history */
  'timeline.latest': 'ล่าสุด',
  /** Label for latest revision for timeline menu dropdown */
  'timeline.latest-revision': 'การแก้ไขล่าสุด',
  /**
   * Label for latest revision for timeline menu dropdown
   * @deprecated as of `v3.47.0` `timeline.latest-revision` should be used instead. Note: _usage_ of this key is deprecated, but Studios on `< v3.47.0` still require this key to be _defined_
   * */
  'timeline.latest-version': 'รุ่นล่าสุด',
  /** The aria-label for the list of revisions in the timeline */
  'timeline.list.aria-label': 'การแก้ไขเอกสาร',
  /** Label for loading history */
  'timeline.loading-history': 'กำลังโหลดประวัติ...',
  'timeline.no-previous-events': 'ไม่มีเหตุการณ์ก่อนหน้านี้',
  /** Label shown in review changes timeline when a document has been created */
  'timeline.operation.created': 'สร้างแล้ว',
  /** Label shown in review changes timeline when a document has been created, with a timestamp */
  'timeline.operation.created_timestamp': 'สร้างเมื่อ: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document was initially created */
  'timeline.operation.created-initial': 'สร้างแล้ว',
  /** Label shown in review changes timeline when a document was initially created, with a timestamp */
  'timeline.operation.created-initial_timestamp': 'สร้างเมื่อ: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document has been deleted */
  'timeline.operation.deleted': 'ถูกลบ',
  /** Label shown in review changes timeline when a document has been deleted, with a timestamp */
  'timeline.operation.deleted_timestamp': 'ถูกลบเมื่อ: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft document has been created*/
  'timeline.operation.draft-created': 'สร้างร่าง',
  /** Label shown in review changes timeline when a draft document has been created, with a timestamp */
  'timeline.operation.draft-created_timestamp': 'สร้างร่าง: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft has been discarded */
  'timeline.operation.draft-discarded': 'ร่างถูกทิ้ง',
  /** Label shown in review changes timeline when a draft has been discarded, with a timestamp */
  'timeline.operation.draft-discarded_timestamp': 'ร่างถูกทิ้งเมื่อ: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a draft has been edited */
  'timeline.operation.edited-draft': 'แก้ไขแล้ว',
  /** Label shown in review changes timeline when a draft has been edited, with a timestamp */
  'timeline.operation.edited-draft_timestamp': 'แก้ไขเมื่อ: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document has been edited live */
  'timeline.operation.edited-live': 'แก้ไขสด',
  /** Label shown in review changes timeline when a document has been edited live, with a timestamp */
  'timeline.operation.edited-live_timestamp': 'แก้ไขสดเมื่อ: {{timestamp, datetime}}',
  /** Label shown in review changes timeline event when transactions have been deleted by retention policy */
  'timeline.operation.history-cleared': 'ถูกลบโดยนโยบายการเก็บข้อมูล',
  /** Label shown in review changes timeline when a document was published */
  'timeline.operation.published': 'เผยแพร่แล้ว',
  /** Label shown in review changes timeline when a document was published, with a timestamp */
  'timeline.operation.published_timestamp': 'เผยแพร่: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document was unpublished */
  'timeline.operation.unpublished': 'ยกเลิกการเผยแพร่',
  /** Label shown in review changes timeline when a document was unpublished, with a timestamp */
  'timeline.operation.unpublished_timestamp': 'ยกเลิกการเผยแพร่: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document version has been created */
  'timeline.operation.version-created': 'สร้างเวอร์ชัน',
  /** Label shown in review changes timeline when a document version has been created, with a timestamp */
  'timeline.operation.version-created_timestamp': 'สร้างเวอร์ชัน: {{timestamp, datetime}}',
  /** Label shown in review changes timeline when a document version has been discarded */
  'timeline.operation.version-discarded': 'เวอร์ชันถูกทิ้ง',
  /** Label shown in review changes timeline when a document version has been discarded, with a timestamp */
  'timeline.operation.version-discarded_timestamp': 'เวอร์ชันถูกทิ้ง: {{timestamp, datetime}}',
  /**
   * Label for determining since which version the changes for timeline menu dropdown are showing.
   * Receives the time label as a parameter (`timestamp`).
   */
  'timeline.since': 'ตั้งแต่: {{timestamp, datetime}}',
  /** Label for missing change version for timeline menu dropdown are showing */
  'timeline.since-version-missing': 'ตั้งแต่: ไม่ทราบเวอร์ชัน',

  /** Aria label for the action buttons in the PTE toolbar */
  'toolbar.portable-text.action-button-aria-label': '{{action}}',

  /** Accessibility label for the breadcrumb menu */
  'tree-editing-dialog.breadcrumbs.menu': 'เมนูแสดงเส้นทาง',
  /** Title placeholder for search input in array of objects */
  'tree-editing-dialog.search-placeholder': 'ค้นหา',
  /** Menu aria label for the search menu */
  'tree-editing-dialog.search.menu-label': 'เมนูค้นหา',
  /** Title label for when no search results are found on the tree of objects */
  'tree-editing-dialog.search.no-results-title': 'ไม่พบผลลัพธ์',
  /** Label to close the sidebar */
  'tree-editing-dialog.sidebar.action.close': 'ปิดแถบด้านข้าง',
  /** Collapse label the menu item in the sidebar  */
  'tree-editing-dialog.sidebar.action.collapse': 'ย่อ',
  /** Label to close the dialog */
  'tree-editing-dialog.sidebar.action.done': 'เสร็จสิ้น',
  /** Exapnd label the menu item in the sidebar  */
  'tree-editing-dialog.sidebar.action.expand': 'ขยาย',
  /** Label to open the sidebar */
  'tree-editing-dialog.sidebar.action.open': 'เปิดแถบด้านข้าง',

  /** Label for action to claim a project created through unauthenticated provisioning */
  'user-menu.action.claim-project': 'ขอสิทธิ์เป็นเจ้าของโปรเจกต์นี้',
  /** Label for button showing the free trial days left */
  'user-menu.action.free-trial_other': 'เหลืออีก {{count}} วันในการทดลองใช้',
  /** Label for the button showed after trial ended */
  'user-menu.action.free-trial-finished': 'อัพเกรดจากฟรี',
  /** Label for action to invite members to the current sanity project */
  'user-menu.action.invite-members': 'เชิญสมาชิก',
  /** Accessibility label for action to invite members to the current sanity project */
  'user-menu.action.invite-members-aria-label': 'เชิญสมาชิก',
  /** Label for action to manage the current sanity project */
  'user-menu.action.manage-project': 'จัดการโปรเจ็กต์',
  /** Accessibility label for the action to manage the current project */
  'user-menu.action.manage-project-aria-label': 'จัดการโปรเจ็กต์',
  /** Tooltip helper text when portable text annotation is disabled for empty block*/
  'user-menu.action.portable-text.annotation-disabled_empty-block':
    'ไม่สามารถใช้ {{name}} กับบล็อกที่ว่างเปล่า',
  /** Tooltip helper text when portable text annotation is disabled for multiple blocks */
  'user-menu.action.portable-text.annotation-disabled_multiple-blocks':
    'ไม่สามารถใช้ {{name}} กับหลายบล็อก',
  /** Label for action to sign out of the current sanity project */
  'user-menu.action.sign-out': 'ออกจากระบบ',
  /** Title for appearance section for the current studio (dark / light / system scheme) */
  'user-menu.appearance-title': 'รูปลักษณ์',
  /** Label for close menu button for user menu */
  'user-menu.close-menu': 'ปิดเมนู',
  /** Description for using the "dark theme" in the appearance user menu */
  'user-menu.color-scheme.dark-description': 'ใช้รูปลักษณ์สีเข้ม',
  /** Title for using the "dark theme" in the appearance user menu */
  'user-menu.color-scheme.dark-title': 'สีเข้ม',
  /** Description for using the "light theme" in the appearance user menu */
  'user-menu.color-scheme.light-description': 'ใช้รูปลักษณ์สีสว่าง',
  /** Title for using the "light theme" in the appearance user menu */
  'user-menu.color-scheme.light-title': 'สีสว่าง',
  /** Description for using "system apparence" in the appearance user menu */
  'user-menu.color-scheme.system-description': 'ใช้รูปลักษณ์ของระบบ',
  /** Title for using system apparence in the appearance user menu */
  'user-menu.color-scheme.system-title': 'ระบบ',
  /** Title for locale section for the current studio */
  'user-menu.locale-title': 'ภาษา',
  /** Label for tooltip to show which provider the currently logged in user is using */
  'user-menu.login-provider': 'เข้าสู่ระบบด้วย {{providerTitle}}',
  /** Label for open menu button for user menu */
  'user-menu.open-menu': 'เปิดเมนู',

  /** Placeholder of every search field that filters variant definitions: the Variants overview and the variant creation form's picker */
  'variants.definitions.search.placeholder': 'ค้นหาคำจำกัดความของ variant…',
  /** In a list of variant definitions, the heading above the ones the document has a version in, with how many */
  'variants.definitions.section.of-document': undefined, // 'Variants of this document ({{count}})'
  /** In a list of variant definitions, the heading above the ones the document has no version in yet */
  'variants.definitions.section.other': 'variant อื่นๆ',

  /** Label for other users' agent bundle versions */
  'version.agent-bundle.agent-changes': 'การเปลี่ยนแปลงของ Agent',
  /** Label for the current user's agent bundle versions */
  'version.agent-bundle.proposed-changes': 'การเปลี่ยนแปลงที่เสนอ',

  /**
   * Label for action to add a workspace (currently a developer-oriented action, as this will
   * lead to the documentation on workspace configuration)
   */
  'workspaces.action.add-workspace': 'เพิ่มพื้นที่ทำงาน',
  /**
   * Label for action to choose a different workspace, in the case where you are not logged in,
   * have selected a workspace, and are faced with the authentication options for the selected
   * workspace. In other words, label for the action shown when you have reconsidered which
   * workspace to authenticate in.
   */
  'workspaces.action.choose-another-workspace': 'เลือกพื้นที่ทำงานอื่น',
  /** Label for title to switch workspace before workspaces are listed */
  'workspaces.action.switch-workspace': 'เปลี่ยนพื้นที่ทำงาน',
  /** Label for heading that indicates that you can choose your workspace */
  'workspaces.choose-your-workspace-label': 'เลือกพื้นที่ทำงานของคุณ',
  /** Label for the workspace menu */
  'workspaces.select-workspace-aria-label': 'เลือกพื้นที่ทำงาน',
  /** Button label for opening the workspace switcher */
  'workspaces.select-workspace-label': 'เลือกพื้นที่ทำงาน',
  /** Tooltip for the workspace menu */
  'workspaces.select-workspace-tooltip': 'เลือกพื้นที่ทำงาน',
  /** Title for Workplaces dropdown menu */
  'workspaces.title': 'พื้นที่ทำงาน',
})
