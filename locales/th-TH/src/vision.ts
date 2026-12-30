import {removeUndefinedLocaleResources} from 'sanity'

export default removeUndefinedLocaleResources({
  /** Label for action "Copy to clipboard", tied to the "Query URL" field. Also used for accessibility purposes on button */
  'action.copy-url-to-clipboard': 'คัดลอกไปยังคลิปบอร์ด',
  /**
   * Label for deleting a query
   * @deprecated no longer in use
   */
  'action.delete': 'ลบ',
  /**
   * Label for editing a query's title
   * @deprecated no longer in use
   */
  'action.edit-title': 'แก้ไขชื่อ',
  /**
   * Label for stopping an ongoing listen operation
   * @deprecated no longer in use
   */
  'action.listen-cancel': 'หยุด',
  /**
   * Label for setting up a listener
   * @deprecated no longer in use
   */
  'action.listen-execute': 'ฟัง',
  /**
   * Label for query loading table
   * @deprecated no longer in use
   */
  'action.load-queries': 'โหลดคิวรี',
  /**
   * Label for loading a query
   * @deprecated no longer in use
   */
  'action.load-query': 'โหลดคิวรี',
  /** Label for cancelling an ongoing query */
  'action.query-cancel': 'ยกเลิก',
  /** Label for executing the query, eg doing a fetch */
  'action.query-execute': 'ดึงข้อมูล',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-personal-copy': 'บันทึกสำเนาส่วนตัว',
  /**
   * Label for saving a personal query
   * @deprecated no longer in use
   */
  'action.save-personal-query': 'บันทึกเป็นส่วนตัว',
  /**
   * Label for saving a query
   * @deprecated no longer in use
   */
  'action.save-query': 'บันทึกคิวรี',
  /**
   * Label for saving a shared query
   * @deprecated no longer in use
   */
  'action.save-shared-query': 'บันทึกเป็นแบบแชร์',
  /**
   * Label for unsharing a query
   * @deprecated no longer in use
   */
  'action.unshare': 'ยกเลิกการแชร์',
  /**
   * Label for updating a query
   * @deprecated no longer in use
   */
  'action.update': 'อัปเดต',

  /**
   * Label for actions user can take
   * @deprecated no longer in use
   */
  'label.actions': 'การกระทำ',
  /**
   * Label for all saved queries
   * @deprecated no longer in use
   */
  'label.all': 'ทั้งหมด',
  /**
   * Label for saved queries that have been edited
   * @deprecated no longer in use
   */
  'label.edited': 'ที่แก้ไขแล้ว',
  /**
   * Some features has a "New" label indicating that the feature was recently introduced.
   * This defines what the text of that label is. Keep it short and sweet.
   * @deprecated no longer in use
   */
  'label.new': 'ใหม่',
  /**
   * Label for query type "personal"
   * @deprecated no longer in use
   */
  'label.personal': 'ส่วนตัว',
  /**
   * Label for savedAt date
   * @deprecated no longer in use
   */
  'label.saved-at': 'บันทึกเมื่อ',
  /**
   * Saved queries
   * @deprecated no longer in use
   */
  'label.saved-queries': 'คิวรีที่บันทึกไว้',
  /** Search queries */
  'label.search-queries': 'ค้นหาคิวรี',
  /** Share query */
  'label.share': 'แชร์',
  /**
   * Label for query type "shared"
   * @deprecated no longer in use
   */
  'label.shared': 'แชร์แล้ว',
  /**
   * Label for saved query type "team"
   * @deprecated no longer in use
   */
  'label.team': 'ทีม',
  /** Label for untitled query fallback */
  'label.untitled-query': 'ไม่มีชื่อ',

  /** Error message for when the "Params" input are not a valid json */
  'params.error.params-invalid-json': 'พารามิเตอร์ไม่ใช่ JSON ที่ถูกต้อง',
  /** Label for "Params" (parameters) editor/input */
  'params.label': 'พารามิเตอร์',

  /** Label for 'Column' indicator when there is an error within the query */
  'query.error.column': 'คอลัมน์',
  /** Label for 'Line' indicator when there is an error within the query */
  'query.error.line': 'บรรทัด',
  /** Extra explanation when a 400 is returned for a release perspective on an old API version */
  'query.error.unsupported-release-perspective':
    'API เวอร์ชันนี้ไม่รองรับ perspective ที่ซับซ้อน โปรดใช้ {{apiVersion}} หรือใหม่กว่า',
  /** Extra explanation when a 400 is returned for a variant on an incompatible API version */
  'query.error.unsupported-variant':
    'API เวอร์ชันนี้ไม่รองรับ content variant โปรดใช้ {{apiVersion}} หรือใหม่กว่า',
  /** Label for "Query" editor/input */
  'query.label': 'คิวรี',
  /** Label for the "Query URL" field, shown after executing a query, and allows for copying */
  'query.url': 'URL คิวรี',

  /** Label for "End to End time" information of the fetched query */
  'result.end-to-end-time-label': 'เวลาจากต้นจนจบ',
  /** Label for "Execution time" information of the fetched query */
  'result.execution-time-label': 'เวลาในการประมวลผล',
  /** Label for "Result" explorer/view */
  'result.label': 'ผลลัพธ์',
  /** Tooltip text shown when the query result is not encodable as CSV */
  'result.save-result-as-csv.not-csv-encodable': 'ไม่สามารถเข้ารหัสผลลัพธ์เป็น CSV',
  /**
   * Label for "Save result as" result action
   * @deprecated no longer in use
   */
  'result.save-result-as-format': 'บันทึกผลลัพธ์เป็น <SaveResultButtons/>',
  /**
   * "Not applicable" message for when there is no Execution time or End to End time information
   * available for the query (eg when the query has not been executed, or errored)
   */
  'result.timing-not-applicable': 'ไม่มีข้อมูล',

  /**
   * Query already saved error label
   * @deprecated no longer in use
   */
  'save-query.already-saved': 'คิวรีถูกบันทึกไว้แล้ว',
  /** Save error label */
  'save-query.error': 'เกิดข้อผิดพลาดในการบันทึกคิวรี',
  /**
   * Save personal copy success label
   * @deprecated no longer in use
   */
  'save-query.personal-copy-success': 'บันทึกสำเนาส่วนตัวแล้ว',
  /** Warning displayed before sharing a query */
  'save-query.share-warning':
    'คิวรีที่แชร์จะถูกจัดเก็บเป็นเอกสารใน dataset ของคุณ และนับรวมในโควตาเอกสารของคุณ',
  /**
   * Save shared query success label
   * @deprecated no longer in use
   */
  'save-query.shared-success': 'บันทึกคิวรีที่แชร์แล้ว',
  /**
   * Save success label
   * @deprecated no longer in use
   */
  'save-query.success': 'คิวรีถูกบันทึกแล้ว',
  /**
   * Save unshared query success label
   * @deprecated no longer in use
   */
  'save-query.unshared-success': 'ย้ายคิวรีไปยังส่วนตัวแล้ว',

  /** Label for the "API version" dropdown in settings */
  'settings.api-version-label': 'เวอร์ชัน API',
  /** Tooltip shown when the API version selector is locked because a variant is selected */
  'settings.api-version-locked-for-variant':
    'เมื่อเลือก variant แล้ว เวอร์ชัน API จะต้องเป็น {{apiVersion}}',
  /**
   * Label for the "Custom API version" input in settings, shown when "other" is chosen as API version
   * @deprecated no longer in use
   */
  'settings.custom-api-version-label': 'เวอร์ชัน API ที่กำหนดเอง',
  /** Label for the "Dataset" dropdown in vision settings */
  'settings.dataset-label': 'Dataset',
  /** Error label for when the API version in 'Custom API version' input is invalid */
  'settings.error.invalid-api-version': 'เวอร์ชัน API ไม่ถูกต้อง',
  /**
   * Label for the "other" versions within the "API version" dropdown
   * @deprecated no longer in use
   */
  'settings.other-api-version-label': 'อื่นๆ',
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
    'perspective "<code>previewDrafts</code>" ได้เปลี่ยนชื่อเป็น "<code>drafts</code>" และเลิกใช้งานแล้ว การเปลี่ยนแปลงนี้มีผลกับทุกเวอร์ชันที่รองรับ perspective (>= v2021-03-25)',
  /**
   * Call to action to read the docs related to "Perspectives"
   * @deprecated no longer in use
   */
  'settings.perspectives.action.docs-link': 'อ่านเอกสาร',
  /** Option for selecting default perspective */
  'settings.perspectives.default': 'ไม่มี perspective (ค่าเริ่มต้นของ API)',
  /**
   * Description for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.description':
    'Perspectives ช่วยให้คุณสามารถทำคิวรีกับ "มุมมอง" ที่แตกต่างกันของเนื้อหาใน dataset ของคุณ',
  /**
   * Description for upcoming default perspective change
   * @deprecated no longer in use
   */
  'settings.perspectives.new-default.description':
    'perspective เริ่มต้นจะเปลี่ยนจาก "<code>raw</code>" เป็น "<code>published</code>" ในเวอร์ชัน API ที่จะมาถึง โปรดดูรายละเอียดเพิ่มเติมในเอกสาร',
  /**
   * Label for the pinned release perspective
   * @deprecated no longer in use
   */
  'settings.perspectives.pinned-release-label': 'ปักหมุดรีลีส',
  /** Label for the scheduled drafts perspective */
  'settings.perspectives.scheduled-drafts': 'แบบร่างที่กำหนดการไว้',
  /**
   * Title for popover that explains what "Perspectives" are
   * @deprecated no longer in use
   */
  'settings.perspectives.title': 'Perspectives',

  /** Tooltip and accessible label of the `…` buttons that open a menu of more actions */
  'vision.actions.more': 'การดำเนินการเพิ่มเติม',
  /** Tooltip line of every control that calls Sanity Agent Actions, which bills AI credits */
  'vision.agent-actions.credits': 'ใช้ 1 เครดิต AI ต่อคำขอ',
  /** Under an Agent Actions control: the organization's AI credits balance this month */
  'vision.ai-credits.balance': 'เหลือเครดิต AI {{balance}} จาก {{quota}} ในเดือนนี้',
  /** Under an Agent Actions control: the credits used beyond the plan's monthly quota */
  'vision.ai-credits.deficit':
    'ใช้เครดิต AI ไปแล้ว {{used}} ในเดือนนี้ เกินกว่า {{quota}} ที่รวมไว้ {{deficit}}',
  /** Body of the out-of-credits card, with the credits used and the plan's monthly quota */
  'vision.ai-credits.limit.description':
    'องค์กรของคุณใช้เครดิต AI ไปแล้ว {{used}} จาก {{quota}} ในเดือนนี้ Sanity Agent Actions จึงถูกหยุดไว้จนกว่าจะถึงเดือนหน้า หรือจนกว่าจะเพิ่มวงเงินการใช้จ่าย',
  /** Body of the out-of-credits card when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-unknown':
    'องค์กรของคุณถึงวงเงินการใช้จ่ายเครดิต AI แล้ว Sanity Agent Actions จึงถูกหยุดไว้จนกว่าจะถึงเดือนหน้า หรือจนกว่าจะเพิ่มวงเงิน',
  /** Body of the out-of-credits card where a bigger plan comes with more credits */
  'vision.ai-credits.limit.description-upgrade':
    'องค์กรของคุณใช้เครดิต AI ไปแล้ว {{used}} จาก {{quota}} ที่แผนของคุณรวมไว้ในเดือนนี้ Sanity Agent Actions จึงถูกหยุดไว้จนกว่าจะถึงเดือนหน้า หรือจนกว่าจะอัปเกรดแผน',
  /** Body of the out-of-credits card where a bigger plan comes with more credits, when the usage and the quota are unknown */
  'vision.ai-credits.limit.description-upgrade-unknown':
    'องค์กรของคุณใช้เครดิต AI ที่แผนรวมไว้ในเดือนนี้หมดแล้ว Sanity Agent Actions จึงถูกหยุดไว้จนกว่าจะถึงเดือนหน้า หรือจนกว่าจะอัปเกรดแผน',
  /** Link in the out-of-credits card to the documentation of AI credits */
  'vision.ai-credits.limit.learn-more': 'เครดิต AI ทำงานอย่างไร',
  /** Button in the out-of-credits card leading to the organization's spending limits in Manage */
  'vision.ai-credits.limit.manage': 'จัดการเครดิต AI',
  /** Title of the card shown where the organization is out of AI credits */
  'vision.ai-credits.limit.title': 'เครดิต AI หมด',
  /** Button in the out-of-credits card opening the upsell dialog for a plan with more AI credits */
  'vision.ai-credits.limit.upgrade': 'อัปเกรดแผน',
  /** Link after the AI credits note, to the organization's AI usage in Manage */
  'vision.ai-credits.usage': 'การใช้งาน AI',
  /** Under an Agent Actions control: the credits used, on a plan without a quota */
  'vision.ai-credits.used': 'ใช้เครดิต AI ไปแล้ว {{used}} ในเดือนนี้',
  /** Button in the request column's action bar naming the API version requests go out with */
  'vision.api-version.button': 'API {{version}}',
  /** The API version button while queries go through the API CDN */
  'vision.api-version.button-cdn': 'API CDN {{version}}',
  /** The API version button while the "Other" API version input holds an unfinished version */
  'vision.api-version.button-invalid': 'เวอร์ชัน API ไม่สมบูรณ์',
  /** Tooltip of the API version button */
  'vision.api-version.tooltip': 'การค้นหาทำงานกับ API เวอร์ชัน {{version}} เลือกเพื่อเปลี่ยนในตัวเลือก',
  /** Tooltip of the API version button while queries go through the API CDN */
  'vision.api-version.tooltip-cdn':
    'การค้นหาทำงานกับ API CDN โดยใช้ API เวอร์ชัน {{version}} เลือกเพื่อเปลี่ยนในตัวเลือก',
  /**
   * Tooltip of the API version button while the API CDN is asked for but the perspective, as the
   * perspective select names it, keeps queries on the API
   */
  'vision.api-version.tooltip-cdn-blocked':
    'การค้นหาทำงานกับ API เวอร์ชัน {{version}} ไม่ใช่ API CDN เพราะไม่รองรับ perspective {{perspective}} เลือกเพื่อเปลี่ยนในตัวเลือก',
  /** Tooltip of the API version button while the "Other" input holds an unfinished version */
  'vision.api-version.tooltip-invalid':
    'เวอร์ชัน API ในตัวเลือกยังไม่สมบูรณ์ จึงไม่สามารถดึงข้อมูลได้จนกว่าจะกรอกครบ',
  /** Tooltip of the API version button while a selected variant forces the variants API version */
  'vision.api-version.tooltip-locked':
    'การค้นหาทำงานกับ API เวอร์ชัน {{version}} ซึ่งเป็นเวอร์ชันที่ตัวแปรที่เลือกต้องใช้',
  /**
   * Tooltip of the API version button while the API version is too old for the tab's perspective,
   * which is left off the queries; the perspective is named as the perspective select names it
   */
  'vision.api-version.tooltip-perspective-not-sent':
    'การค้นหาทำงานกับ API เวอร์ชัน {{version}} โดยไม่มี perspective {{perspective}} เนื่องจากเวอร์ชันนี้ไม่รองรับ เลือกเพื่อดูเหตุผลในตัวเลือก',
  /** When a tab in the Restore tabs drawer was closed; `date` is the date and time */
  'vision.closed-tabs.closed-at': 'ปิดเมื่อ {{date}}',
  /** Menu item deleting a tab from the Restore tabs drawer for good */
  'vision.closed-tabs.delete': 'ลบถาวร',
  /** Empty state of the Restore tabs drawer */
  'vision.closed-tabs.empty': 'ไม่มีแท็บที่ปิดไว้ แท็บที่คุณปิดจะถูกเก็บไว้ที่นี่เป็นเวลา 30 วัน',
  /** Menu item reopening a tab from the Restore tabs drawer */
  'vision.closed-tabs.restore': 'กู้คืนแท็บ',
  /** Copy button of a pane header, for a moment after it copied */
  'vision.copied': 'คัดลอกแล้ว',
  /** Label of the document after the change in the Delta panel */
  'vision.delta.after': 'หลัง',
  /** Label of the document before the change in the Delta panel */
  'vision.delta.before': 'ก่อน',
  /** What the Delta panel does */
  'vision.delta.description':
    'รันคิวรีในโหมด delta เหมือนที่ webhook, listener และ Sanity Functions ที่ใช้ GROQ ทำงาน: before() และ after() คือเอกสารก่อนและหลังการเปลี่ยนแปลง, @ คือเอกสารหลังการเปลี่ยนแปลง และ delta::changedAny() ใช้เปรียบเทียบทั้งสอง ทำงานในเบราว์เซอร์ด้วย groq-js ฝั่งที่ว่างหมายถึงไม่มีเอกสาร: การเปลี่ยนแปลงนั้นสร้างหรือลบเอกสาร',
  /** Label of the document ID field in the Delta panel */
  'vision.delta.document-id': 'ID เอกสาร',
  /** Shown when there is a query but no documents to compare */
  'vision.delta.empty': 'โหลดประวัติของเอกสาร หรือเขียนเอกสารลงในช่อง ก่อน และ หลัง',
  /** Shown when the query fails in delta mode */
  'vision.delta.failed': 'ไม่สามารถรันคิวรีในโหมด delta ได้: {{message}}',
  /** Shown when the After document is not valid JSON */
  'vision.delta.invalid-after': 'ข้อมูลหลังไม่ใช่ JSON ที่ถูกต้อง: {{message}}',
  /** Shown when the Before document is not valid JSON */
  'vision.delta.invalid-before': 'ข้อมูลก่อนไม่ใช่ JSON ที่ถูกต้อง: {{message}}',
  /** Button loading the document's revisions from the History API */
  'vision.delta.load': 'โหลดประวัติ',
  /** Shown when the history could not be loaded */
  'vision.delta.load-failed': 'ไม่สามารถโหลดประวัติได้: {{message}}',
  /** A delta filter that is true for the change */
  'vision.delta.matches': 'ตรงกัน: webhook หรือฟังก์ชันที่ใช้ตัวกรองนี้จะทำงานเมื่อมีการเปลี่ยนแปลงนี้',
  /** A delta filter that is false for the change */
  'vision.delta.no-match': 'ไม่ตรงกัน: webhook หรือฟังก์ชันที่ใช้ตัวกรองนี้จะไม่ทำงานเมื่อมีการเปลี่ยนแปลงนี้',
  /** Shown while the query or its params cannot be sent */
  'vision.delta.no-request': 'แก้ไขคิวรีและพารามิเตอร์เพื่อรันในโหมด delta',
  /** Heading of the delta result */
  'vision.delta.result': 'ผลลัพธ์',
  /** The After choice for a change that deletes the document */
  'vision.delta.revision.none-after': 'ไม่มี: การเปลี่ยนแปลงนี้ลบเอกสาร',
  /** The Before choice for a change that creates the document */
  'vision.delta.revision.none-before': 'ไม่มี: การเปลี่ยนแปลงนี้สร้างเอกสาร',
  /** A revision in the Before and After lists */
  'vision.delta.revision.option': '{{time}} · {{revision}}',
  /** Accessible label for the button that closes the sidebar drawer */
  'vision.drawer.close': 'ปิดแผง',
  /** Button under the query editor that opens the bar changing the query as described */
  'vision.edit.button': 'แก้ไข',
  /** Explanation under the edit query field */
  'vision.edit.description':
    'Sanity Agent Actions จะเปลี่ยน GROQ ตามที่คุณอธิบายโดยใช้ประเภทเอกสาร และ Content Lake จะตรวจสอบทุกครั้งที่ลอง โดยแต่ละครั้งใช้ 1 เครดิต AI การทำงานนี้จะแทนที่คิวรีของแท็บนี้และรันทันที หากเลิกทำในตัวแก้ไข คิวรีก่อนหน้าจะกลับมา',
  /** Shown when the query could not be changed, above the reason */
  'vision.edit.failed': 'ไม่สามารถเปลี่ยนคิวรีได้',
  /** Accessible label of the description field in the edit query bar */
  'vision.edit.label': 'ต้องการเปลี่ยนคิวรีอย่างไร',
  /** Placeholder of the description field in the edit query bar */
  'vision.edit.placeholder': 'ดึงชื่อผู้เขียนมาด้วย และแสดงเฉพาะโพสต์ที่เผยแพร่แล้ว',
  /** Shown while the first attempt at the changed query is written */
  'vision.edit.progress': 'กำลังเปลี่ยนคิวรี…',
  /** Button changing the query */
  'vision.edit.submit': 'แก้ไข',
  /** The Copy button in the corner of the query and params editors, for a few seconds after a copy */
  'vision.editor.copied': 'คัดลอกแล้ว',
  /** Button in the corner of the query and params editors that reformats their text */
  'vision.editor.format': 'จัดรูปแบบ',
  /** Explanation at the top of the Explain panel */
  'vision.explain.description':
    'แผนคิวรีคือวิธีที่ Content Lake รันคิวรี: อ่านอะไร กรองและเรียงลำดับอะไรขณะอ่าน และเหลืออะไรไว้ให้ขั้นตอนถัดไป "อธิบายให้ฉันฟัง" จะให้ Sanity Agent Actions อธิบายคิวรีด้วยภาษาที่เข้าใจง่าย บอกว่าทำงานได้ดีหรือไม่ และแนะนำวิธีปรับปรุง ซึ่งใช้เครดิต AI 1 เครดิต',
  /** Explanation at the top of the Explain panel when the AI explanation is switched off */
  'vision.explain.description-plan':
    'แผนคิวรีคือวิธีที่ Content Lake รันคิวรี: อ่านอะไร กรองและเรียงลำดับอะไรขณะอ่าน และเหลืออะไรไว้ให้ขั้นตอนถัดไป',
  /** Toggle under the explanation showing how the query plan runs the query, step by step */
  'vision.explain.details': 'รายละเอียดวิธีการรัน',
  /** Shown in the Explain panel while the query is empty */
  'vision.explain.empty': 'เขียนคิวรีเพื่อให้อธิบาย',
  /** Button in the Explain panel asking Agent Actions to explain the query and its plan */
  'vision.explain.explain': 'อธิบายให้ฉันฟัง',
  /** Shown when the explanation could not be written */
  'vision.explain.failed': 'ไม่สามารถอธิบายคิวรีได้: {{message}}',
  /** Button under the explanation's suggestions that has Agent Actions make them to the query */
  'vision.explain.improve': 'ปรับปรุงคิวรี',
  /** Explanation under the Improve query button */
  'vision.explain.improve.description':
    'Sanity Agent Actions จะทำการเปลี่ยนแปลงเหล่านี้กับ GROQ พร้อมประเภทเอกสาร และ Content Lake จะตรวจสอบทุกความพยายาม โดยแต่ละครั้งใช้เครดิต AI 1 เครดิต ระบบจะแทนที่คิวรีของแท็บนี้และรันทันที หากเลิกทำในตัวแก้ไขจะได้คิวรีก่อนหน้ากลับมา',
  /** Shown when the query could not be improved, above the reason */
  'vision.explain.improve.failed': 'ไม่สามารถปรับปรุงคิวรีได้',
  /** Shown while the first attempt at the improved query is written */
  'vision.explain.improve.progress': 'กำลังปรับปรุงคิวรี…',
  /** A count the index computes without reading the documents */
  'vision.explain.insight.aggregate': 'นับในดัชนีโดยไม่ต้องอ่านเอกสาร',
  /** A subquery the plan runs once for all documents */
  'vision.explain.insight.batched-subquery':
    'ซับคิวรีรันครั้งเดียวสำหรับทุกเอกสารในการดึงข้อมูลแบบกลุ่มครั้งเดียว ไม่ใช่รันทีละเอกสาร',
  /** Part of the filter runs in memory; the expression follows */
  'vision.explain.insight.filter-in-memory':
    'ส่วนหนึ่งของตัวกรองรันในหน่วยความจำหลังการอ่าน: เอกสารทุกรายการที่ดัชนีปล่อยผ่านจะถูกอ่านก่อน ซึ่งจะช้าบน dataset ขนาดใหญ่ การ join (->) และฟังก์ชันในตัวกรองไม่สามารถใช้ดัชนีได้',
  /** The in-memory filter when the verdict is that the query cannot be faster */
  'vision.explain.insight.filter-in-memory.cannot-improve':
    'ส่วนหนึ่งของตัวกรองรันในหน่วยความจำหลังจากอ่านเอกสาร นั่นคืองานที่ข้อมูลนี้ต้องใช้ และไม่มีวิธีที่เร็วกว่านี้',
  /** The index sorts and limits while reading */
  'vision.explain.insight.index-sort-limit': 'ดัชนีเรียงลำดับและจำกัดจำนวนเอกสารขณะอ่าน',
  /** The plan slices in memory */
  'vision.explain.insight.slice-in-memory':
    'การตัดช่วง (slice) ทำในหน่วยความจำหลังการอ่าน ไม่ใช่การจำกัดจำนวนขณะอ่าน',
  /** The in-memory slice when the verdict is that the query cannot be faster */
  'vision.explain.insight.slice-in-memory.cannot-improve':
    'การตัดช่วง (slice) ทำในหน่วยความจำหลังการอ่าน นั่นคืองานที่ข้อมูลนี้ต้องใช้ และไม่มีวิธีที่เร็วกว่านี้',
  /** The plan sorts in memory */
  'vision.explain.insight.sort-in-memory':
    'การเรียงลำดับเกิดขึ้นในหน่วยความจำหลังจากอ่านทุกรายการที่ตรงเงื่อนไข ควรเรียงตามแอตทริบิวต์ที่ดัชนีเรียงได้',
  /** The in-memory sort when the verdict is that the query cannot be faster */
  'vision.explain.insight.sort-in-memory.cannot-improve':
    'การเรียงลำดับเกิดขึ้นในหน่วยความจำหลังจากอ่านทุกรายการที่ตรงเงื่อนไข นั่นคืองานที่ข้อมูลนี้ต้องใช้ และไม่มีวิธีที่เร็วกว่านี้',
  /** Link under the plan insights to the guide on fast queries */
  'vision.explain.insights.guide': 'GROQ ประสิทธิภาพสูง',
  /** Heading of the plan insights in the Explain panel */
  'vision.explain.insights.title': 'สิ่งที่โดดเด่น',
  /** Shown in the Explain panel while there is a query but an option, the API version, is unfinished */
  'vision.explain.invalid-options': 'แก้ไขเวอร์ชัน API ใน Options เพื่ออธิบายคิวรี',
  /** Shown in the Explain panel while there is a query but the params are not valid */
  'vision.explain.invalid-params': 'แก้ไขข้อผิดพลาดใน Params เพื่ออธิบายคิวรี',
  /** Button in the Explain panel fetching the query plan */
  'vision.explain.plan': 'แสดงแผนการทำงานของคิวรี',
  /** Shown when the query plan could not be fetched */
  'vision.explain.plan-failed': 'ไม่สามารถดึงแผนการทำงานของคิวรีได้: {{message}}',
  /** Heading of the query plan in the Explain panel */
  'vision.explain.plan-title': 'แผนการทำงานของคิวรี',
  /** Heading of the explanation's list of changes that would make the query faster */
  'vision.explain.suggestions.title': 'นี่คือวิธีที่คุณสามารถปรับปรุงคิวรีของคุณ',
  /** Verdict of an explanation: the query does slow work, but there is no faster way to get its data */
  'vision.explain.verdict.cannot-improve':
    'คิวรีนี้ต้องใช้การประมวลผลพอสมควร แต่ไม่มีวิธีที่เร็วกว่านี้ในการดึงข้อมูลนี้',
  /** Verdict of an explanation: a change to the query would make it faster */
  'vision.explain.verdict.improvable': 'คิวรีนี้สามารถเร็วขึ้นได้',
  /** Verdict of an explanation: the query runs well as it is */
  'vision.explain.verdict.performant': 'นี่คือคิวรีที่ดีและรวดเร็ว',
  /** Toast shown after a code snippet was copied */
  'vision.export-query.copied': 'คัดลอกสนิปเป็ตไปยังคลิปบอร์ดแล้ว',
  /** Label for the button that copies a code snippet */
  'vision.export-query.copy': 'คัดลอกสนิปเป็ต',
  /** Label for the button that copies every file of a code snippet, each under a comment with its path */
  'vision.export-query.copy-all': 'คัดลอกไฟล์ทั้งหมด',
  /** Accessible label and tooltip of the icon button in a file's header that copies that file */
  'vision.export-query.copy-file': 'คัดลอกไฟล์',
  /** Explanation at the top of the export query dialog */
  'vision.export-query.description': 'รันคิวรีนี้นอก Studio ด้วยสนิปเป็ตอย่างใดอย่างหนึ่งต่อไปนี้',
  /** Note under the curl snippet when the query is sent as a request body rather than in the URL */
  'vision.export-query.post-body-note':
    'คิวรีและพารามิเตอร์รวมเป็น {{size}} อักขระในรูปแบบพารามิเตอร์ค้นหา เมื่อถึง {{limit}} ขึ้นไป @sanity/client จะส่งเป็น JSON body แทนการส่งใน URL สนิปเป็ตจึงทำเช่นเดียวกัน',
  /** Title of the dialog that exports the query as code snippets */
  'vision.export-query.title': 'ส่งออกคิวรี',
  /** Note under a snippet that reads an API token, because its perspective includes drafts or releases */
  'vision.export-query.token-env-note':
    'perspective {{perspective}} จะส่งคืนดราฟต์หรือเวอร์ชันของรีลีส ซึ่งอ่านได้เฉพาะคำขอที่ผ่านการยืนยันตัวตนเท่านั้น ตั้งค่า SANITY_API_TOKEN เป็นโทเค็นที่มีสิทธิ์อ่าน และตั้งบนเซิร์ฟเวอร์เท่านั้น',
  /** Toast shown after the generated code was copied */
  'vision.export-types.copied': 'คัดลอกโค้ดไปยังคลิปบอร์ดแล้ว',
  /** Label for the button that copies the generated code */
  'vision.export-types.copy': 'คัดลอกโค้ด',
  /** Shown in the types dialog when there is neither a schema evaluation nor a result */
  'vision.export-types.empty': 'ดึงข้อมูลคิวรีก่อน เพื่อให้มีผลลัพธ์สำหรับสร้างไทป์',
  /** Why the workspace schema could not be used for the types; shown under the result fallback note */
  'vision.export-types.schema-unavailable': 'ไม่สามารถใช้สคีมาของเวิร์กสเปซสำหรับคิวรีนี้ได้: {{message}}',
  /** Note shown when the types were derived from the fetched result instead of the schema */
  'vision.export-types.source.result':
    'อนุมานจากผลลัพธ์ที่ดึงมา เนื่องจากไม่สามารถประเมินคิวรีกับสคีมาของเวิร์กสเปซได้',
  /** Note shown when the types were derived from the workspace schema */
  'vision.export-types.source.schema': 'อนุมานจากสคีมาของเวิร์กสเปซ เช่นเดียวกับที่ sanity typegen ทำ',
  /** Shown when the schema cannot be evaluated and the shown result belongs to an older query */
  'vision.export-types.stale-result':
    'ผลลัพธ์ที่แสดงถูกดึงมาจากคิวรีหรือพารามิเตอร์อื่น ดึงข้อมูลคิวรีปัจจุบันก่อน เพื่อให้มีผลลัพธ์สำหรับสร้างไทป์',
  /** Title of the dialog exporting TypeScript types for the result */
  'vision.export-types.title-typescript': 'ส่งออก TypeScript',
  /** Title of the dialog exporting a Zod schema for the result */
  'vision.export-types.title-zod': 'ส่งออก Zod',
  /** Button of a library function the query does not declare, which declares it at the top */
  'vision.functions.add': 'เพิ่มในคิวรี',
  /** Shown on a library function the query declares the same way */
  'vision.functions.declared': 'ในคิวรีนี้',
  /** Lint action on a call of a library function the query does not declare */
  'vision.functions.editor.add-from-library': 'ประกาศฟังก์ชัน',
  /** Note in a function's hover documentation: the API version it needs */
  'vision.functions.editor.api-version': 'ต้องใช้ API เวอร์ชัน {{version}}ขึ้นไป',
  /** Detail of a completion for a custom function the query declares */
  'vision.functions.editor.completion-declared': 'ในคิวรีนี้',
  /** Detail of a completion for a library function, which declares it too */
  'vision.functions.editor.completion-library': 'จากไลบรารีของคุณ',
  /** Note in the hover documentation of a custom function the query declares */
  'vision.functions.editor.declared-on': 'ฟังก์ชันที่กำหนดเอง ประกาศไว้ในบรรทัดที่ {{line}}',
  /** Note in the hover documentation of the functions that only work in delta mode */
  'vision.functions.editor.delta-only':
    'ใช้งานได้เฉพาะในโหมด delta ซึ่ง webhook และ Sanity Functions ใช้รันตัวกรอง',
  /** Button over a selected projection in the query editor, turning it into a custom function */
  'vision.functions.editor.extract': 'แยกเป็นฟังก์ชัน',
  /** Note in the hover documentation of a library function the query does not declare */
  'vision.functions.editor.in-library': 'อยู่ในไลบรารีฟังก์ชันของคุณ แต่ไม่ได้ประกาศในคิวรีนี้',
  /** Link at the end of a built-in function's hover documentation */
  'vision.functions.editor.reference': 'เอกสารอ้างอิงฟังก์ชัน GROQ',
  /** Explanation under the library heading in the Functions panel */
  'vision.functions.library.description':
    'เก็บไว้ในเบราว์เซอร์นี้สำหรับทุก dataset ของโปรเจกต์ การเติมข้อความอัตโนมัติจะแนะนำฟังก์ชันเหล่านี้ และ lint จะเสนอให้ประกาศฟังก์ชันที่คิวรีเรียกใช้',
  /** Shown in the Functions panel while the library is empty */
  'vision.functions.library.empty': 'บันทึกฟังก์ชันที่คิวรีประกาศไว้เพื่อใช้ในคิวรีอื่น',
  /** Heading of the functions library in the Functions panel */
  'vision.functions.library.title': 'ไลบรารี',
  /** Shown in the Functions panel while the query declares no custom functions */
  'vision.functions.query.empty':
    'ประกาศฟังก์ชันที่กำหนดเองไว้ด้านบนของคิวรี หรือวางเคอร์เซอร์ใน projection เช่น author->{name} แล้วกดปุ่มแยกเหนือตัวแก้ไข ({{shortcut}})',
  /** Heading of the functions the query declares in the Functions panel */
  'vision.functions.query.title': 'ในคิวรีนี้',
  /** Removes a function from the library */
  'vision.functions.remove': 'ลบออกจากไลบรารี',
  /** Button of a library function the query declares differently, which puts the library's version in */
  'vision.functions.replace': 'แทนที่ในคิวรี',
  /** Accessible name of a declared function in the Functions panel, which selects it in the editor */
  'vision.functions.reveal': 'แสดง {{name}} ในตัวแก้ไข',
  /** Button of a function the query declares that is not in the library yet */
  'vision.functions.save': 'บันทึกลงไลบรารี',
  /** Shown on a function the query declares the way the library has it */
  'vision.functions.saved': 'บันทึกแล้ว',
  /** Button of a function the query declares differently from the library's version */
  'vision.functions.update': 'อัปเดตไลบรารี',
  /** Button over the query editor that opens the bar writing a query from a description */
  'vision.generate.button': 'สร้าง',
  /** Closes the generate query bar */
  'vision.generate.close': 'ปิด',
  /** Explanation under the generate query field */
  'vision.generate.description':
    'Sanity Agent Actions จะเขียน GROQ จากคำอธิบายของคุณและประเภทเอกสาร และ Content Lake จะตรวจสอบทุกความพยายาม โดยทุกความพยายามใช้เครดิต AI 1 เครดิต ระบบจะแทนที่คิวรีของแท็บนี้และรันทันที หากเลิกทำในตัวแก้ไข คิวรีก่อนหน้าจะกลับมา',
  /** Shown when no query could be generated, above the reason */
  'vision.generate.failed': 'ไม่สามารถสร้างคิวรีได้',
  /** Accessible label of the description field in the generate query bar */
  'vision.generate.label': 'คิวรีควรดึงข้อมูลอะไร',
  /** Opens the last rejected attempt, without running it, to fix it by hand */
  'vision.generate.open-anyway': 'เปิดความพยายามล่าสุด',
  /** Placeholder of the description field in the generate query bar */
  'vision.generate.placeholder': 'ผู้เขียน 10 คนล่าสุด เรียงตามนามสกุลแล้วตามด้วยชื่อ',
  /** Shown while the first attempt at a query is written */
  'vision.generate.progress': 'กำลังเขียนคิวรี…',
  /** Shown while a rejected attempt is retried */
  'vision.generate.progress-retry': 'กำลังแก้ไขคิวรี (ความพยายามที่ {{attempt}} จาก {{max}})…',
  /** Button generating the query */
  'vision.generate.submit': 'สร้าง',
  /** Link at the bottom of a help popover, to the docs page about what it explains */
  'vision.help.read-docs': 'อ่านเอกสาร',
  /** Heading of the explanation summary an AI improvement of the query followed, in the history */
  'vision.history.ai.explanation': 'คำอธิบาย',
  /** In a history entry, what the AI was asked when it fitted the query to the document list */
  'vision.history.ai.fit-document-list': 'ขอให้เปลี่ยนคิวรีเพื่อให้มุมมองเอกสารแสดงรายการผลลัพธ์ได้',
  /** Heading of the lint findings Fix with AI was asked to fix, in the history */
  'vision.history.ai.lint-findings': 'ผลการตรวจ Lint',
  /** Where a lint finding Fix with AI was asked to fix is, in the history */
  'vision.history.ai.lint-location': 'บรรทัด {{line}} คอลัมน์ {{column}}',
  /** Heading of the description the user wrote for Generate query or Edit with AI, in the history */
  'vision.history.ai.prompt': 'พรอมต์',
  /** Heading of the explanation's suggestions an AI improvement made, in the history */
  'vision.history.ai.suggestions': 'ข้อเสนอแนะ',
  /** Badge on a history entry the API CDN answered */
  'vision.history.cdn': 'API CDN',
  /** Badge on a history entry the API CDN answered from its cache */
  'vision.history.cdn-cache-hit': 'CDN cache hit',
  /** A history entry whose result differs from the previous result, which is no longer kept */
  'vision.history.changed': 'เปลี่ยนแปลงแล้ว',
  /**
   * Toggle on a history entry that shows how its request and result differ from the previous
   * successful fetch
   */
  'vision.history.changes': 'การเปลี่ยนแปลง',
  /** Shown instead of the changes when they could not be loaded or rendered */
  'vision.history.changes-failed': 'ไม่สามารถแสดงการเปลี่ยนแปลงได้',
  /** Button retrying to show the changes of a history entry */
  'vision.history.changes-retry': 'ลองอีกครั้ง',
  /** Above the changes of a history entry: the fetch they are compared with */
  'vision.history.compared-with': 'เปรียบเทียบกับการดึงข้อมูลเมื่อ {{time}}',
  /**
   * Label of the diff of the GROQ query in the changes of a history entry an AI action wrote: the
   * query the action started from, and the one it wrote
   */
  'vision.history.diff.ai-query': 'คิวรีก่อนและหลังใช้ AI',
  /** Label of the diff of the GROQ params in a history entry's changes */
  'vision.history.diff.params': 'พารามิเตอร์',
  /** Label of the diff of the GROQ query in a history entry's changes */
  'vision.history.diff.query': 'คิวรี',
  /** Instead of the query diff, when the two queries only differ in whitespace and line breaks */
  'vision.history.diff.query-formatting-only': 'เปลี่ยนเฉพาะการจัดรูปแบบ',
  /** Label of the diff of the query result in a history entry's changes */
  'vision.history.diff.result': 'ผลลัพธ์',
  /**
   * Label of the diff of the request URL in a history entry's changes: the API host, version and
   * dataset, and options such as the perspective
   */
  'vision.history.diff.url': 'URL คำขอ',
  /** Empty state of the history panel */
  'vision.history.empty': 'ยังไม่มีการดึงข้อมูล',
  /** Status label for a failed fetch in the history */
  'vision.history.failed': 'ล้มเหลว',
  /** Button putting the hidden fields back into the diff out of a history entry's changes */
  'vision.history.hide-hidden': 'ซ่อนอีกครั้ง',
  /** Next to a history entry's changes: the fields the diff leaves out */
  'vision.history.hiding': 'ซ่อน {{fields}}',
  /** A history entry whose result only differs from the previous one in hidden fields */
  'vision.history.only-hidden-changed': 'เปลี่ยนเฉพาะฟิลด์ที่ซ่อนอยู่',
  /** History reason: Edit with AI changed the tab's query as the user described, and ran it */
  'vision.history.reason.ai.edit': 'แก้ไขด้วย AI',
  /** History reason: AI rewrote the query so its result lists documents, and ran it */
  'vision.history.reason.ai.fit-document-list': 'อัปเดตให้เหมาะกับรายการเอกสารด้วย AI',
  /** History reason: Fix with AI in the Lint panel fixed the query's lint findings, and ran it */
  'vision.history.reason.ai.fix-lint': 'แก้ปัญหา Lint ด้วย AI',
  /** History reason: Generate query wrote a query from the user's description, and ran it */
  'vision.history.reason.ai.generate': 'สร้างด้วย AI',
  /** History reason: Improve query made the explanation's suggestions to the query, and ran it */
  'vision.history.reason.ai.improve': 'ปรับปรุงด้วย AI จากคำอธิบาย',
  /** History reason: a tab opened with a generated query fetched it */
  'vision.history.reason.generated': 'คิวรีที่สร้างขึ้น',
  /** History reason: a link to the tool named a query URL, which opened in a tab and ran */
  'vision.history.reason.link': 'เปิดลิงก์',
  /** History reason: a live event matched the query's sync tags */
  'vision.history.reason.live': 'อัปเดตแบบสด',
  /** History reason: the live connection asked every client to refetch */
  'vision.history.reason.live-restart': 'เริ่มการเชื่อมต่อแบบสดใหม่',
  /** History reason: a saved query was loaded into a tab that refetches automatically */
  'vision.history.reason.load': 'โหลดคิวรีแล้ว',
  /** History reason: the fetch button was pressed */
  'vision.history.reason.manual': 'ปุ่มดึงข้อมูล',
  /** History reason: dataset, API version or perspective changed while refetching automatically */
  'vision.history.reason.options': 'ตัวเลือกเปลี่ยนไป',
  /** History reason: a query URL was pasted into the tab, which runs it */
  'vision.history.reason.paste': 'วาง URL',
  /** History reason: a tab that refetches automatically was opened again, or the studio reloaded */
  'vision.history.reason.resume': 'ดึงข้อมูลอัตโนมัติต่อ',
  /** History reason: the keyboard shortcut was used */
  'vision.history.reason.shortcut': 'แป้นพิมพ์ลัด',
  /** A history entry whose result is the same as the previous result, for a changed request */
  'vision.history.same-result': 'ผลลัพธ์เดิม',
  /** Button showing the hidden fields in a history entry's changes */
  'vision.history.show-hidden': 'แสดงฟิลด์เหล่านั้น',
  /** Next to a history entry's changes while the hidden fields are shown */
  'vision.history.showing-hidden': 'กำลังแสดง {{fields}} ซึ่งซ่อนไว้ตามค่าเริ่มต้น',
  /** A history entry whose result, or the previous one, is too large to compare */
  'vision.history.too-large': 'ใหญ่เกินกว่าจะเปรียบเทียบ',
  /** A history entry whose result is the same as the previous result */
  'vision.history.unchanged': 'ไม่มีการเปลี่ยนแปลง',
  /** Shown in the Lint panel while the query has no lint findings */
  'vision.lint.empty':
    'ไม่พบปัญหาจาก Lint ปัญหาที่ตัวตรวจสอบ GROQ พบในคิวรีจะแสดงที่นี่ขณะที่คุณพิมพ์ เลือกรายการเพื่อเลือกตำแหน่งนั้นในตัวแก้ไข',
  /** Button in the Lint panel that fixes the listed problems with Agent Actions */
  'vision.lint.fix': 'แก้ไขด้วย AI',
  /** Shown when the lint problems could not be fixed, above the reason */
  'vision.lint.fix.failed': 'ไม่สามารถแก้ไขปัญหาได้',
  /** Opens the last rejected fix, without running it, to finish by hand */
  'vision.lint.fix.open-anyway': 'เปิดความพยายามครั้งล่าสุด',
  /** Shown while the fixed query is written */
  'vision.lint.fix.progress': 'กำลังแก้ไขคิวรี…',
  /** Button in the Lint panel when every listed problem has a suggestion, which it writes in place without Agent Actions */
  'vision.lint.fix.suggestions': 'ใช้คำแนะนำ',
  /** Where a lint finding sits in the query, shown under its message */
  'vision.lint.position': 'บรรทัด {{line}} คอลัมน์ {{column}}',
  /** Where a lint finding caused by a param's value is: the param, and the item in it (`type`, `types[1]`) */
  'vision.lint.position-param': 'พารามิเตอร์ · {{param}}',
  /** Severity badge of a lint finding */
  'vision.lint.severity.error': 'ข้อผิดพลาด',
  /** Severity badge of a lint finding */
  'vision.lint.severity.hint': 'คำใบ้',
  /** Severity badge of a lint finding */
  'vision.lint.severity.info': 'ข้อมูล',
  /** Severity badge of a lint finding */
  'vision.lint.severity.warning': 'คำเตือน',
  /** Lint action writing the type, field or operator a schema finding suggests */
  'vision.lint.use-suggestion': 'ใช้ {{suggestion}}',
  /** Button in the request column's action bar that refetches automatically */
  'vision.live.button': 'ดึงข้อมูลแบบสด',
  /** Tooltip of the Live button while automatic refetching is off */
  'vision.live.button.start': 'ดึงข้อมูลอีกครั้งทุกครั้งที่เอกสารในผลลัพธ์เปลี่ยนแปลง',
  /** Tooltip of the Stop live button, while the tab refetches automatically */
  'vision.live.button.stop':
    'หยุดดึงข้อมูลเมื่อเอกสารในผลลัพธ์เปลี่ยนแปลง ปุ่ม Fetch ยังดึงข้อมูลตามต้องการได้ สำหรับผลลัพธ์ที่การเปลี่ยนแปลงเอกสารไม่มีผล เช่น now()',
  /** Error shown when the live connection breaks */
  'vision.live.error': 'การอัปเดตแบบสดขาดการเชื่อมต่อ: {{message}}',
  /** The Live fetch button while the tab refetches automatically, stopping it */
  'vision.live.stop': 'หยุดแบบสด',
  /** Button in the Mutate panel adding a mutation to the list */
  'vision.mutate.add': 'เพิ่ม mutation',
  /** Adds a mutation creating a document, with the type of the result's first document */
  'vision.mutate.add.create': 'สร้างเอกสาร',
  /** Adds a mutation deleting a document, its ID to fill in */
  'vision.mutate.add.delete': 'ลบเอกสาร',
  /** Adds a mutation deleting the documents of the shown result */
  'vision.mutate.add.delete-result': 'ลบเอกสารในผลลัพธ์',
  /** Adds a mutation patching a document, its ID to fill in */
  'vision.mutate.add.patch': 'แพตช์เอกสาร',
  /** Adds a mutation patching the documents of the shown result */
  'vision.mutate.add.patch-result': 'แพตช์เอกสารในผลลัพธ์',
  /** Shown once the mutations were applied */
  'vision.mutate.applied': undefined, // 'Applied to {{dataset}} in transaction {{transactionId}}. Documents changed: {{count}}.'
  /** Button applying the mutations a dry run showed */
  'vision.mutate.apply': 'นำไปใช้กับ {{dataset}}',
  /** Heading of the error shown when applying the mutations failed */
  'vision.mutate.apply-failed': 'ไม่ได้นำ mutation ไปใช้',
  /** Next to Apply while the mutations as they are have had no dry run */
  'vision.mutate.apply-needs-preview': 'การนำไปใช้จะส่งสิ่งที่ dry run แสดง: โปรดรัน dry run ก่อน',
  /** Option giving array items without a _key one */
  'vision.mutate.auto-keys': 'เพิ่ม _key ให้รายการอาร์เรย์ที่ไม่มี',
  /** Under the option giving array items a _key */
  'vision.mutate.auto-keys.description': 'Studio ต้องมี _key ในทุกรายการอาร์เรย์จึงจะแก้ไขได้',
  /** Button showing a document's changes in the dry run */
  'vision.mutate.changes': 'การเปลี่ยนแปลง',
  /** Shown instead of a document's changes when they could not be loaded or rendered */
  'vision.mutate.changes-failed': 'ไม่สามารถแสดงการเปลี่ยนแปลงได้',
  /** Button retrying to show a document's changes */
  'vision.mutate.changes-retry': 'ลองอีกครั้ง',
  /** What the Mutate panel does */
  'vision.mutate.description':
    'เขียน mutation ตามรูปแบบที่ Mutations API รับ เป็นรายการ: create, createOrReplace, createIfNotExists, delete และ patch โดยระบุด้วย ID หรือด้วยคิวรี GROQ การ dry run จะแสดงว่า mutation จะทำอะไรกับแต่ละเอกสารโดยไม่เปลี่ยนแปลงใดๆ จากนั้น Apply จะเขียนลงใน dataset ในทรานแซกชันเดียวด้วยบัญชีของคุณ',
  /** What the API says went wrong with one of the mutations */
  'vision.mutate.failure-item': 'Mutation {{index}}: {{message}}',
  /** Tooltip and accessible label of the button opening the generate mutations field */
  'vision.mutate.generate.button': 'สร้าง mutation',
  /** Explanation under the generate mutations field */
  'vision.mutate.generate.description':
    'Sanity Agent Actions จะเขียน mutation จากคำอธิบายของคุณ เอกสารในผลลัพธ์ และประเภทของเอกสาร และ dry run จะตรวจสอบแต่ละความพยายาม โดยแต่ละครั้งใช้ AI credit หนึ่งหน่วย mutation ที่สร้างจะแทนที่ mutation ที่อยู่ตรงนี้ และคุณสามารถย้อนกลับด้วย undo ได้ ระบบจะไม่เขียนสิ่งใดจนกว่าคุณจะนำไปใช้',
  /** Shown when no mutations could be generated, above the reason */
  'vision.mutate.generate.failed': 'ไม่สามารถสร้าง mutation ได้',
  /** Accessible label of the description field in the generate mutations bar */
  'vision.mutate.generate.label': 'mutation ควรทำอะไร',
  /** Placeholder of the description field in the generate mutations bar */
  'vision.mutate.generate.placeholder': 'เปลี่ยนชื่อเรื่องของเอกสารในผลลัพธ์เป็น foobar',
  /** Shown while the first attempt at the mutations is written */
  'vision.mutate.generate.progress': 'กำลังเขียน mutation…',
  /** Shown while an attempt the dry run turned down is retried */
  'vision.mutate.generate.progress-retry': 'กำลังแก้ไข mutation (ครั้งที่ {{attempt}} จาก {{max}})…',
  /** Under the dry run: the fields the diffs leave out */
  'vision.mutate.hiding': 'การเปลี่ยนแปลงไม่รวม {{fields}} เช่นเดียวกับ History',
  /** Shown when the mutations are not valid JSON */
  'vision.mutate.invalid-json': 'mutation ไม่ใช่ JSON ที่ถูกต้อง: {{message}}',
  /** Shown when a mutation does not name exactly one thing to do */
  'vision.mutate.invalid-mutation':
    'Mutation {{index}} ต้องมีเพียงหนึ่งอย่างจาก create, createOrReplace, createIfNotExists, delete หรือ patch',
  /** Label of the mutations editor */
  'vision.mutate.mutations': 'Mutation',
  /** The dry run touched no documents */
  'vision.mutate.no-documents': 'mutation ไม่เกี่ยวข้องกับเอกสารใดๆ',
  /** Shown when the JSON is not a list of mutations */
  'vision.mutate.not-a-list':
    'เขียนรายการ mutation, mutation เดียว หรือ request body ที่มีรายการ mutation',
  /** Under the dry run when it touched more documents than it compares */
  'vision.mutate.not-shown': undefined, // 'Documents also touched, not compared here: {{count}}'
  /** A document the mutations create */
  'vision.mutate.operation.create': 'สร้าง',
  /** A document the mutations delete */
  'vision.mutate.operation.delete': 'ลบ',
  /** A document the mutations touch without changing its content */
  'vision.mutate.operation.none': 'ไม่มีการเปลี่ยนแปลง',
  /** A document the mutations change */
  'vision.mutate.operation.update': 'อัปเดต',
  /** Button running the mutations as a dry run */
  'vision.mutate.preview': 'ทดลองรัน',
  /** Heading of the error shown when the dry run failed */
  'vision.mutate.preview-failed': 'การทดลองรันล้มเหลว',
  /** Heading of the dry run's outcome */
  'vision.mutate.preview-heading': 'ทดลองรัน',
  /** Shown over a dry run made for other mutations, another dataset or other options */
  'vision.mutate.stale':
    'mutation, dataset หรือตัวเลือกมีการเปลี่ยนแปลงหลังการทดลองรันนี้ กรุณาเรียกใช้อีกครั้งเพื่อนำไปใช้',
  /** How many documents the dry run changes and leaves as they are */
  'vision.mutate.summary': 'เปลี่ยนแปลง: {{changed}} · ไม่เปลี่ยนแปลง: {{unchanged}}',
  /** In the Response panel: whether a cache answered the query */
  'vision.network.cache': 'แคช',
  /** The API CDN answered from its cache */
  'vision.network.cache.hit': 'Hit',
  /** Under the details of a CDN cache hit */
  'vision.network.cache.hit-explained':
    'CDN ตอบกลับด้วยการตอบสนองที่แคชไว้ จากตำแหน่งที่อยู่ใกล้คุณ โดยคำค้นหาไม่ได้ไปถึง API',
  /** The API CDN answered with a response this session had not seen */
  'vision.network.cache.miss': 'Miss เท่าที่เซสชันนี้สามารถระบุได้',
  /** The API answered, which caches nothing */
  'vision.network.cache.none': 'ไม่มี API ตอบกลับทุกคำขอด้วยเนื้อหาล่าสุด',
  /** In the Response panel: the round trip, from sending the query to the end of the response */
  'vision.network.end-to-end-time': 'เวลาแบบ End-to-end',
  /** In the Response panel: the endpoint that answered */
  'vision.network.endpoint': 'ตอบโดย',
  /** The live API answered */
  'vision.network.endpoint.api': 'API',
  /** The API CDN answered */
  'vision.network.endpoint.cdn': 'API CDN',
  /** In the Response panel: the time the query took on the server */
  'vision.network.execution-time': 'เวลาที่ใช้ในการดำเนินการ',
  /** In the Response panel: the HTTP method the query was sent with */
  'vision.network.method': 'เมธอด',
  /** The query and its params went in the URL */
  'vision.network.method.get': 'GET โดยใส่คำค้นหาและพารามิเตอร์ใน URL',
  /** The query and its params went in the request body */
  'vision.network.method.post': 'POST โดยส่งคำค้นหาและพารามิเตอร์เป็น JSON body',
  /** Under the method of a POST request: why the query was not sent in the URL */
  'vision.network.method.post-explained':
    'คำค้นหาและพารามิเตอร์รวมกันเป็น {{size}} อักขระเมื่อเป็น search params ตั้งแต่ {{limit}} ขึ้นไป @sanity/client จะส่งเป็น JSON body เนื่องจาก API จำกัดความยาวของ URL ส่วนตัวเลือกยังคงอยู่ใน URL',
  /** In the Response panel: the region the query ran in */
  'vision.network.region': 'คำค้นหารันที่',
  /** The response did not say where the query ran */
  'vision.network.region.unknown': 'ไม่มีการรายงาน',
  /**
   * In the Response panel: the round trip and the time on the server
   * @deprecated no longer in use
   */
  'vision.network.timing': 'เวลา',
  /** In the Response panel: the trace of the request, for Sanity support */
  'vision.network.trace': 'Trace ID',
  /** Tooltip next to the endpoint in the Response panel while queries go to the API */
  'vision.network.use-cdn-hint': 'เปิด Use the API CDN ในตัวเลือกเพื่อส่งคำค้นผ่าน CDN',
  /** Names the info button that shows how to send queries through the API CDN */
  'vision.network.use-cdn-hint.label': 'เกี่ยวกับ API CDN',
  /** Label of the browser's marker on the Response panel's globe, placed from its time zone */
  'vision.network.you': 'คุณ',
  /** Heading of the API version list's dated versions, below its Today option */
  'vision.options.api-version.dated': 'เวอร์ชันตามวันที่',
  /** Under vX in the API version list */
  'vision.options.api-version.experimental': 'ทดลอง',
  /** Under v1 in the API version list */
  'vision.options.api-version.legacy': 'รุ่นเก่า ไม่แนะนำ',
  /** Under the first option of the API version list, which is today's date */
  'vision.options.api-version.today': 'วันนี้',
  /** Under the API version content variants need, in the API version list */
  'vision.options.api-version.variants': 'จำเป็นสำหรับ variants',
  /** The first and default option of the dataset, perspective and variant menus, which follows the workspace and navbar */
  'vision.options.auto': 'อัตโนมัติ',
  /** What a picker's button shows while Auto is selected; the name is what Auto resolves to */
  'vision.options.auto.button': 'อัตโนมัติ ({{name}})',
  /** Label of the Options field that holds the API CDN switch */
  'vision.options.caching-label': 'การแคช',
  /** Under the dataset menu's Auto option: the workspace's dataset, which it follows */
  'vision.options.dataset.auto.subtitle': 'dataset ของเวิร์กสเปซ: {{dataset}}',
  /** Shown in the dataset menu when the search matches no dataset */
  'vision.options.dataset.no-matches': 'ไม่พบ dataset ที่ตรงกัน',
  /** Heading of the dataset menu's datasets no workspace of this project uses */
  'vision.options.dataset.other-datasets': 'dataset อื่นๆ',
  /** Placeholder of the search field at the top of the dataset menu */
  'vision.options.dataset.search-placeholder': 'ค้นหา dataset',
  /** Heading of the dataset menu's datasets the other workspaces of this project use */
  'vision.options.dataset.workspace-datasets': 'dataset ของเวิร์กสเปซ',
  /** Label for the "Include content source map" switch */
  'vision.options.include-source-map': 'รวม content source map',
  /** Description for the "Include content source map" switch, in its info tooltip */
  'vision.options.include-source-map.description':
    'เพิ่ม resultSourceMap ลงในการตอบกลับ แสดงในแท็บ Content Source Map',
  /** Under the perspective menu's Auto option; the name is the navbar's perspective */
  'vision.options.perspective.auto.subtitle': 'ตาม studio: {{name}}',
  /** Under the perspective menu's API default option while the API version does not parse */
  'vision.options.perspective.default.subtitle': 'ค่าเริ่มต้นของเวอร์ชัน API',
  /**
   * Under the perspective menu's API default option: the perspective the API applies to a query
   * without one, for the selected API version
   */
  'vision.options.perspective.default.subtitle-for-version':
    'ค่าเริ่มต้นคือ {{perspective}} ใน API เวอร์ชัน {{apiVersion}}',
  /** Names the help button beside the perspective menu, which explains perspectives */
  'vision.options.perspective.help': 'เกี่ยวกับ perspective',
  /** Heading of the perspective menu's group of perspectives only Vision offers */
  'vision.options.perspective.more': 'perspective เพิ่มเติม',
  /** Shown in the perspective menu when the search matches no perspective */
  'vision.options.perspective.no-matches': 'ไม่พบ perspective ที่ตรงกัน',
  /**
   * Notice in Options while the API version is too old for any perspective, so queries go out
   * without one. The perspective is named as the perspective select names it; the required
   * version is the first one that takes perspectives.
   */
  'vision.options.perspective.not-sent':
    'ไม่ได้ส่ง perspective {{perspective}}: API เวอร์ชัน {{apiVersion}} ไม่รองรับ perspective ดังนั้นคิวรีจึงทำงานโดยไม่มี perspective ใช้ {{requiredApiVersion}} หรือใหม่กว่าเพื่อใช้งาน',
  /**
   * Notice in Options while the API version is too old for release perspectives (a pinned
   * release, scheduled drafts), so queries go out without a perspective. The required version is
   * the first one that takes releases in a perspective.
   */
  'vision.options.perspective.not-sent-release':
    'ไม่ได้ส่ง perspective {{perspective}}: API เวอร์ชัน {{apiVersion}} ไม่รองรับ release perspective ดังนั้นคิวรีจึงทำงานโดยไม่มี perspective ใช้ {{requiredApiVersion}} หรือใหม่กว่าเพื่อใช้งาน',
  /** Under the perspective menu's raw option */
  'vision.options.perspective.raw.subtitle': 'ทุกเอกสารตามที่จัดเก็บ รวมถึงฉบับร่างและเวอร์ชัน',
  /** Placeholder of the search field at the top of the perspective menu */
  'vision.options.perspective.search-placeholder': 'ค้นหา perspective',
  /** Label of the switch that sends queries to the API CDN */
  'vision.options.use-cdn': 'ใช้ API CDN',
  /** Note in the API CDN switch's info tooltip while the studio signs in with a cookie */
  'vision.options.use-cdn.anonymous':
    'studio นี้ลงชื่อเข้าใช้ของคุณด้วยคุกกี้ ซึ่ง API CDN จะไม่ได้รับ: จึงตอบเหมือนตอบผู้เยี่ยมชมที่ไม่ระบุตัวตน ด้วยข้อมูลที่ dataset สาธารณะแสดง',
  /**
   * Why the API CDN is asked for but not used: the perspective is the one the perspective
   * select shows, such as "Global (drafts)"
   */
  'vision.options.use-cdn.blocked':
    'API CDN ไม่ให้บริการฉบับร่างหรือ release ดังนั้นคิวรีที่ใช้ perspective {{perspective}} จะไปที่ API หากใช้ published หรือ raw จะใช้ CDN',
  /** Heading of the notice shown while the perspective keeps queries off the API CDN */
  'vision.options.use-cdn.blocked.title': 'คิวรีไปที่ API ไม่ใช่ CDN',
  /** Description of the API CDN switch, in its info tooltip */
  'vision.options.use-cdn.description':
    'ส่งคิวรีไปยัง API CDN เหมือน useCdn: true ใน @sanity/client กับ perspective แบบ published และ raw: ฉบับร่างและ release จะไปที่ API เสมอ คำตอบจะถูกแคชนานสูงสุดหนึ่งนาที แผง Response จะแสดงเมื่อคำตอบมาจากแคช',
  /** The short line under the API CDN switch; the rest is in its tooltip */
  'vision.options.use-cdn.summary': 'การตอบกลับแบบแคช สำหรับ published และ raw',
  /** Button in the API CDN notice switching the tab to the published perspective */
  'vision.options.use-cdn.use-published': 'ใช้ perspective แบบ published',
  /** Label of the variant field */
  'vision.options.variant-label': 'ตัวแปร',
  /** Under the variant menu's Auto option; the name is the navbar's variant */
  'vision.options.variant.auto.subtitle': 'ตาม studio: {{name}}',
  /** Under the variant menu's Auto option while the navbar has no variant selected */
  'vision.options.variant.auto.subtitle-none': 'ตาม studio ซึ่งไม่ได้เลือกไว้',
  /** Variant option sending no variant */
  'vision.options.variant.none': 'ไม่มี',
  /** Under the variant menu's None option */
  'vision.options.variant.none.subtitle': 'คิวรีโดยไม่มีตัวแปร',
  /**
   * Accessible name of the chip in the request column's action bar while the tab queries another
   * dataset than the workspace; the chip shows a database icon and the dataset name
   */
  'vision.overrides.dataset.button': 'Dataset {{dataset}}',
  /** Tooltip of the dataset override chip */
  'vision.overrides.dataset.tooltip':
    'Dataset {{dataset}} แตกต่างจาก dataset ของเวิร์กสเปซ {{workspaceDataset}} เลือกเพื่อเปลี่ยนในตัวเลือก',
  /**
   * Accessible name of the chip in the request column's action bar while the tab's perspective
   * differs from the navbar's; the chip shows the perspective menu's icon and the perspective name
   */
  'vision.overrides.perspective.button': 'Perspective {{perspective}}',
  /** Tooltip of the perspective override chip; both names as the perspective select shows them */
  'vision.overrides.perspective.tooltip':
    'Perspective {{perspective}} แตกต่างจาก perspective ส่วนกลาง {{globalPerspective}} เลือกเพื่อเปลี่ยนในตัวเลือก',
  /** Chip in the request column's action bar while the tab sends no variant but the navbar has one */
  'vision.overrides.variant.button': 'ไม่มีตัวแปร',
  /** Tooltip of the variant override chip */
  'vision.overrides.variant.tooltip':
    'คิวรีไม่ส่งตัวแปร ซึ่งแตกต่างจากตัวแปรส่วนกลาง {{variant}} เลือกเพื่อเปลี่ยนในตัวเลือก',
  /** Accessible label for collapsing a bottom panel */
  'vision.panel.collapse': 'ย่อแผง',
  /** Label of the Delta tab in the response panel, which tests the query in delta mode */
  'vision.panel.delta': 'Delta',
  /** Accessible label for expanding a bottom panel */
  'vision.panel.expand': 'ขยายแผงควบคุม',
  /** Label of the "Explain" tab in the response panel: the query plan and an explanation */
  'vision.panel.explain': 'อธิบาย',
  /** Label of the Functions tab in the request panel */
  'vision.panel.functions': 'ฟังก์ชัน',
  /** Label of the "History" tab in the response panel */
  'vision.panel.history': 'ประวัติ',
  /** Label of the "Lint" tab in the request panel, listing the query's lint findings */
  'vision.panel.lint': 'Lint',
  /** Label of the Lint tab when the query has findings. `count` is how many */
  'vision.panel.lint-count': undefined, // 'Lint ({{count}})'
  /** Label of the Mutate tab in the response panel, which runs and applies mutations */
  'vision.panel.mutate': 'Mutate',
  /** Label of the "Options" panel in the request column */
  'vision.panel.options': 'ตัวเลือก',
  /** Label of the "Response" tab in the response panel */
  'vision.panel.response': 'การตอบกลับ',
  /** Label of the "Content Source Map" tab in the response panel */
  'vision.panel.source-map': 'Content Source Map',
  /** Button adding an item to a list param in the params form */
  'vision.params-form.add-item': 'เพิ่มรายการ',
  /** Placeholder of a params form field that takes any JSON value */
  'vision.params-form.any-placeholder': 'ค่า JSON ใดก็ได้ ข้อความอื่นจะถูกส่งเป็นสตริง',
  /** Accessible label of the button setting a param the query treats as optional to null */
  'vision.params-form.clear': 'ตั้งค่า ${{name}} เป็น null',
  /** Accessible label of the info icon showing a params form field's type and usages */
  'vision.params-form.details': 'เกี่ยวกับ ${{name}}',
  /** Shown in the params form when the query uses no params */
  'vision.params-form.empty': 'คิวรีไม่ได้ใช้พารามิเตอร์ แต่ละ $name ในคิวรีจะมีช่องให้กรอกที่นี่',
  /** Shown in the params form while the params JSON cannot be parsed */
  'vision.params-form.invalid-json': 'พารามิเตอร์ไม่ใช่ JSON ที่ถูกต้อง แก้ไขในมุมมอง JSON เพื่อแก้ไขที่นี่',
  /** A boolean param's value is not true or false; it is sent anyway */
  'vision.params-form.invalid.boolean': 'ไม่ใช่ true หรือ false ส่งเป็น {{value}}',
  /** A document type param's value is not a document type of the workspace; it is sent anyway */
  'vision.params-form.invalid.document-type': 'ไม่ใช่ประเภทเอกสารใน workspace นี้ แต่ส่งไปอยู่ดี',
  /** A whole number param (a slice bound, a count, a field of whole numbers) holds a fraction */
  'vision.params-form.invalid.integer': 'ไม่ใช่จำนวนเต็ม แต่ส่งไปอยู่ดี',
  /** A list param's value is not a list; it is sent anyway */
  'vision.params-form.invalid.list': 'ไม่ใช่รายการ ส่งเป็น {{value}}',
  /** A number param's value is above the largest value the query or the schema takes */
  'vision.params-form.invalid.max': 'มากกว่า {{max}} แต่ส่งไปอยู่ดี',
  /** A number param's value is below the smallest value the query or the schema takes */
  'vision.params-form.invalid.min': 'น้อยกว่า {{min}} แต่ส่งไปอยู่ดี',
  /** A number param's value is not a number; it is sent anyway */
  'vision.params-form.invalid.number': 'ไม่ใช่ตัวเลข ส่งเป็นข้อความ',
  /** A param's value is not one of the values the schema allows; it is sent anyway */
  'vision.params-form.invalid.option': 'ไม่ใช่ค่าที่รู้จักค่าใดค่าหนึ่ง แต่ส่งไปอยู่ดี',
  /** A text param's value is not text; it is sent anyway */
  'vision.params-form.invalid.string': 'ไม่ใช่ข้อความ ส่งเป็น {{value}}',
  /** Accessible label of an item input of a list param in the params form */
  'vision.params-form.item-label': '${{name}}, รายการที่ {{index}}',
  /** Placeholder of an item input of a list param in the params form */
  'vision.params-form.item-placeholder': 'รายการ',
  /**
   * Shown under a list param in the Form view when it has more items than the form renders.
   * Switch to the JSON view to edit the rest.
   */
  'vision.params-form.list-truncated': undefined, // 'Showing the first {{shown}} of {{count}} items. Switch to JSON to edit the rest.'
  /** Shown in the params form when the workspace schema could not be read */
  'vision.params-form.no-schema': 'ชนิดข้อมูลมาจากคำค้นหาเท่านั้น: ไม่สามารถอ่านสคีมาของ workspace ได้',
  /** Shown in the params form while the params JSON is valid but not an object, such as a list; fields would replace it */
  'vision.params-form.not-an-object':
    'พารามิเตอร์ไม่ใช่ออบเจ็กต์ JSON จึงถูกส่งเป็น {} เปลี่ยนให้เป็นออบเจ็กต์ในมุมมอง JSON เพื่อแก้ไขที่นี่',
  /** Placeholder of a params form field without a value, and the state of an unset boolean */
  'vision.params-form.not-set': 'ไม่ได้ตั้งค่า',
  /** Placeholder of a params form field whose param is null; typing sends text instead */
  'vision.params-form.null': 'null',
  /** Accessible label of the preview of an object param, which opens a dialog to edit its keys */
  'vision.params-form.object.edit': 'แก้ไข {{name}}',
  /** In the dialog of an object param whose keys are neither read by the query nor set */
  'vision.params-form.object.empty': 'คำค้นหาไม่ได้อ่านคีย์ใดของพารามิเตอร์นี้ ใช้ JSON ของพารามิเตอร์เพื่อเพิ่มคีย์',
  /** Button removing a param the query does not use from the params */
  'vision.params-form.remove': 'ลบ',
  /** Button removing every param the query does not use from the params */
  'vision.params-form.remove-all': 'ลบทั้งหมด',
  /** Accessible label of the button removing an item from a list param */
  'vision.params-form.remove-item': 'ลบรายการ',
  /** Tooltip of the alert icon of a params form field whose param has no value */
  'vision.params-form.required': 'คำค้นหาจะล้มเหลวจนกว่าพารามิเตอร์นี้จะมีค่า',
  /** Shown in the params form when the query does not parse */
  'vision.params-form.syntax-error': 'ไม่สามารถแยกวิเคราะห์คำค้นหาได้ จึงแสดงพารามิเตอร์โดยไม่มีชนิดข้อมูล',
  /** In the details tooltip of a params form field: the type of value the query expects */
  'vision.params-form.type-detail': 'ชนิด: {{type}}',
  /** Type hint of a params form field: any JSON value */
  'vision.params-form.type.any': 'ค่า JSON ใดก็ได้',
  /** Type hint of a params form field: true or false */
  'vision.params-form.type.boolean': 'จริงหรือเท็จ',
  /** Type hint of a params form field: an ISO 8601 date and time */
  'vision.params-form.type.datetime': 'วันที่และเวลา (ISO 8601)',
  /** Type hint of a params form field: a document ID */
  'vision.params-form.type.document-id': 'ID เอกสาร',
  /** Type hint of a params form field: one of the workspace's document types */
  'vision.params-form.type.document-type': 'ชนิดเอกสาร',
  /** Type hint of a params form field: a whole number */
  'vision.params-form.type.integer': 'จำนวนเต็ม',
  /** Type hint of a params form field: a list of values */
  'vision.params-form.type.list': 'รายการ โดยแต่ละรายการเป็น {{type}}',
  /** Type hint of a params form field: a number with a largest value */
  'vision.params-form.type.max': '{{type}} ไม่เกิน {{max}}',
  /** Type hint of a params form field: a number with a smallest value */
  'vision.params-form.type.min': '{{type}} อย่างน้อย {{min}}',
  /** Type hint of a params form field: a number */
  'vision.params-form.type.number': 'ตัวเลข',
  /** Type hint of a params form field: an object whose keys the query reads */
  'vision.params-form.type.object': 'ออบเจ็กต์',
  /** Type hint of a params form field: one of the values the schema allows */
  'vision.params-form.type.options': undefined, // '{{type}}, one of {{count}} values'
  /** Type hint of a params form field: a number between a smallest and a largest value */
  'vision.params-form.type.range': '{{type}}, ตั้งแต่ {{min}} ถึง {{max}}',
  /** Type hint of a params form field: text */
  'vision.params-form.type.string': 'ข้อความ',
  /** Accessible label of the info icon by the unused params heading, about where types come from */
  'vision.params-form.types-details': 'เกี่ยวกับประเภทของพารามิเตอร์',
  /** Heading of the params the query does not use, listed in the params form */
  'vision.params-form.unused': 'ไม่ได้ใช้โดยคิวรี',
  /** Before the expressions that use a param, in the params form */
  'vision.params-form.used-in': 'ใช้ใน',
  /** Accessible label of the `…` menu next to the params view tabs */
  'vision.params.actions': 'การดำเนินการพารามิเตอร์',
  /** Accessible label of the button next to the params view tabs that copies the params */
  'vision.params.copy': 'คัดลอกพารามิเตอร์',
  /** Accessible name of the params JSON editor */
  'vision.params.editor': 'พารามิเตอร์คิวรี, JSON',
  /** Menu item in the params `…` menu exporting TypeScript types for the params */
  'vision.params.export-typescript': 'ส่งออก TypeScript…',
  /** Tooltip of the params export menu items when the query uses no params */
  'vision.params.export-unavailable': 'คิวรีไม่มีพารามิเตอร์ที่จะส่งออกชนิดข้อมูล',
  /** Menu item in the params `…` menu exporting a Zod schema for the params */
  'vision.params.export-zod': 'ส่งออก Zod…',
  /** Note at the top of the dialog exporting types for the params */
  'vision.params.export.source':
    'อนุมานจากวิธีที่คิวรีใช้แต่ละพารามิเตอร์ เทียบกับสคีมาของเวิร์กสเปซ ในแบบเดียวกับที่ฟอร์มพารามิเตอร์กำหนดชนิดข้อมูล',
  /** Shown in the params export dialog when the workspace schema could not be read */
  'vision.params.export.source-no-schema':
    'อนุมานจากวิธีที่คิวรีใช้แต่ละพารามิเตอร์ ไม่สามารถอ่านสคีมาของเวิร์กสเปซได้ จึงกำหนดชนิดของพารามิเตอร์ที่นำไปเทียบกับฟิลด์เท่าที่คิวรีระบุไว้เท่านั้น',
  /** Caution in the params export dialog when the query does not parse */
  'vision.params.export.syntax-error':
    'คิวรีไม่สามารถแยกวิเคราะห์ได้ พารามิเตอร์จึงถูกกำหนดเป็น unknown จนกว่าจะแก้ไข',
  /** Title of the dialog exporting TypeScript types for the params */
  'vision.params.export.title-typescript': 'ส่งออกพารามิเตอร์เป็น TypeScript',
  /** Title of the dialog exporting a Zod schema for the params */
  'vision.params.export.title-zod': 'ส่งออกพารามิเตอร์เป็น Zod',
  /** Accessible label of the button next to the params view menu that reformats the params JSON */
  'vision.params.format': 'จัดรูปแบบพารามิเตอร์',
  /** Accessible label of the params view dropdown, with the view it shows such as JSON */
  'vision.params.view.button': 'แก้ไขพารามิเตอร์เป็น: {{view}}',
  /** Menu item editing the params as a form inferred from the query */
  'vision.params.view.form': 'ฟอร์ม',
  /** Menu item editing the params as JSON */
  'vision.params.view.json': 'JSON',
  /** Accessible label of the menu switching how the params are edited */
  'vision.params.view.label': 'แก้ไขพารามิเตอร์เป็น',
  /** Toast shown after a query URL was pasted and loaded into the tab */
  'vision.paste.parsed': 'โหลดคิวรีจาก URL ที่วางแล้ว',
  /** Toast shown after a curl command for a query was pasted and loaded into the tab */
  'vision.paste.parsed-curl': 'โหลดคิวรีจากคำสั่ง cURL ที่วางแล้ว',
  /** Toast shown when a pasted URL used a content variant the tab does not send */
  'vision.paste.unavailable-variant':
    'URL ที่วางใช้ตัวแปร "{{variant}}" ซึ่งแท็บไม่ได้ส่ง เลือกตัวแปรนั้นในแถบนำทางเพื่อรันคิวรีด้วยตัวแปรดังกล่าว',
  /** Toast shown when the dataset of a pasted URL is not available here */
  'vision.paste.unknown-dataset':
    'ไม่มี dataset "{{dataset}}" ใน URL ที่วางอยู่ที่นี่ จึงใช้ dataset ปัจจุบันต่อไป',
  /** Toast shown when the perspective of a pasted URL cannot be used */
  'vision.paste.unsupported-perspective': 'ไม่รองรับ perspective ใน URL ที่วางไว้ที่นี่ จึงใช้ค่าปัจจุบันต่อไป',
  /** Toast shown when a pasted URL used a content variant, but this workspace has variants switched off */
  'vision.paste.variants-disabled':
    'URL ที่วางใช้ตัวแปรเนื้อหา "{{variant}}" แต่เวิร์กสเปซนี้ปิดการใช้งานตัวแปรอยู่ จึงรันคิวรีโดยไม่ใช้ตัวแปรนั้น',
  /** Accessible label for the query actions menu */
  'vision.query.actions': 'การดำเนินการคิวรี',
  /** Tooltip when automatic refetching is not available for the API version */
  'vision.query.auto-refetch.unsupported': 'การดึงข้อมูลซ้ำอัตโนมัติต้องใช้ API เวอร์ชัน v2021-03-25 ขึ้นไป',
  /** Accessible label of the button in the query editor's corner that copies the query */
  'vision.query.copy': 'คัดลอกคิวรี',
  /** Accessible name of the query editor */
  'vision.query.editor': 'คิวรี GROQ',
  /** Menu item opening the export query dialog */
  'vision.query.export': 'ส่งออกคิวรี…',
  /** Accessible label of the button in the query editor's corner that reformats the query */
  'vision.query.format': 'จัดรูปแบบคิวรี',
  /** Toast shown when the query could not be reformatted */
  'vision.query.prettify.failed': 'ไม่สามารถจัดรูปแบบคิวรีได้',
  /** The Fetch button while a fetch is running, stopping it; paired with Stop live */
  'vision.query.stop': 'หยุด',
  /** Tooltip and accessible label of the Stop button, which stops the running fetch only */
  'vision.query.stop.description': 'หยุดการดึงข้อมูล',
  /**
   * Button next to Fetch in the classic tool that switches to the redesigned one
   * @deprecated no longer in use
   */
  'vision.redesign.try': 'ลองใช้ดีไซน์ใหม่',
  /**
   * Tooltip of the button next to Fetch in the classic tool that switches to the redesign
   * @deprecated no longer in use
   */
  'vision.redesign.try.description':
    'สลับไปใช้ Vision ที่ออกแบบใหม่ (เบต้า) คุณสามารถสลับกลับได้ทุกเมื่อจากแถบด้านข้าง',
  /** Empty state of the response panel before anything was fetched */
  'vision.response.empty': 'ยังไม่ได้ดึงข้อมูล',
  /** Label for the payload size in the response tab */
  'vision.response.payload-size': 'ขนาดเพย์โหลด',
  /** Label for the sync tags in the response tab */
  'vision.response.sync-tags': 'Sync tags',
  /** Shown when the response carried no sync tags */
  'vision.response.sync-tags.none': 'ไม่มี sync tags ในการตอบกลับ',
  /** Tooltip of a sync tag that stands for the whole of another dataset, read through a cross-dataset reference */
  'vision.response.sync-tags.other-dataset':
    'แท็กนี้ครอบคลุมทั้ง dataset “{{dataset}}” ซึ่งอ่านผ่านการอ้างอิงข้าม dataset เมื่อใช้ Sanity Live หรือ live fetch การเปลี่ยนแปลงใดๆ ใน dataset นั้นจะทริกเกอร์การดึงข้อมูลซ้ำ',
  /** Under the sync tags when some of them stand for nothing the lookup could find */
  'vision.response.sync-tags.partly-resolved': undefined, // '{{count}} of {{total}} sync tags could not be resolved and are shown as they came.'
  /** Under the sync tags when looking up what they stand for failed */
  'vision.response.sync-tags.resolve-failed': 'ไม่สามารถแปลความหมายของ sync tags ได้: {{message}}',
  /** Under the sync tags while the lookup of what they stand for is running */
  'vision.response.sync-tags.resolving': 'กำลังแปลความหมายของ sync tags…',
  /** Tooltip of the Sync tags label while it shows what the tags stand for */
  'vision.response.sync-tags.show-raw': 'แสดง sync tags ตามที่ได้รับมา',
  /** Tooltip of the Sync tags label while it shows the tags as they came */
  'vision.response.sync-tags.show-resolved': 'แสดงสิ่งที่ sync tags แทนอยู่',
  /** Tooltip of a sync tag the lookup could not resolve */
  'vision.response.sync-tags.unresolved':
    'ยังไม่ได้แปลความหมาย: ไม่มีประเภท slug เอกสาร หรือ dataset ที่คิวรีเปรียบเทียบหรืออ่านที่ตอบกลับด้วยแท็กนี้ ภายในการตรวจสอบ {{budget}} ครั้งของการค้นหา',
  /** Tooltip of the sync tag that stands for the whole dataset, the `*` or `ALL` tag */
  'vision.response.sync-tags.wildcard':
    'แท็กนี้ครอบคลุมทั้ง dataset เมื่อใช้ Sanity Live หรือ live fetch การเปลี่ยนแปลงใดๆ ใน dataset จะทริกเกอร์การดึงข้อมูลซ้ำ',
  /** Under the query URL when the request went out as a POST body rather than that URL */
  'vision.response.url.sent-as-post':
    'ส่งเป็น POST body: คิวรีและพารามิเตอร์ยาวเกินไปสำหรับ URL ดังนั้น @sanity/client จึงส่งเป็น JSON การวาง URL นี้ลงใน Vision ยังคงโหลดคิวรีได้',
  /** Toast shown after the whole result was copied from the result tree or graph */
  'vision.result.copied': 'คัดลอกผลลัพธ์ไปยังคลิปบอร์ดแล้ว',
  /** Toast shown after a value in the result was copied, with its path such as [0].author.name */
  'vision.result.copied-value': 'คัดลอก {{path}} แล้ว',
  /**
   * Button in the result's action bar copying the result as JSON
   * @deprecated no longer in use
   */
  'vision.result.copy': 'คัดลอกผลลัพธ์',
  /** Button next to each property in the result tree, copying its value */
  'vision.result.copy-value': 'คัดลอกค่า',
  /** Toast confirming the document list copied a document's ID */
  'vision.result.documents.copied-id': 'คัดลอก {{id}} แล้ว',
  /** Button on a row of the document list copying the document's ID */
  'vision.result.documents.copy-id': 'คัดลอก ID',
  /** Empty state of a document list whose result lists no documents */
  'vision.result.documents.empty': 'ผลลัพธ์ไม่มีเอกสารอยู่ในรายการ',
  /** Button in the document list that has Agent Actions change the query for the list to show it */
  'vision.result.documents.fit': 'อัปเดตคิวรีด้วย AI',
  /** Shown beside the button over a list whose rows lack attributes the list shows, which it names */
  'vision.result.documents.fit.description':
    'แถวเหล่านี้ไม่มี {{fields}} Agent Actions สามารถเพิ่มฟิลด์เหล่านี้ลงในคิวรีโดยคงตัวกรองและคอมเมนต์ไว้ แต่ละครั้งที่ลองจะใช้เครดิต AI หนึ่งเครดิต',
  /** Shown under the expected shape when the result is not a document list */
  'vision.result.documents.fit.description-invalid':
    'Agent Actions สามารถเปลี่ยนคิวรีให้แสดงรายการเอกสารโดยคงตัวกรองและคอมเมนต์ไว้ แต่ละครั้งที่ลองจะใช้เครดิต AI หนึ่งเครดิต',
  /** Shown when the query could not be changed for the document list, above the reason */
  'vision.result.documents.fit.failed': 'ไม่สามารถอัปเดตคิวรีได้',
  /** Shown while the first attempt at the query for the document list is written */
  'vision.result.documents.fit.progress': 'กำลังอัปเดตคิวรีสำหรับรายการ…',
  /** Shown when some items of the result have no _id, with how many and how many items there are */
  'vision.result.documents.invalid.missing-id': undefined, // '{{count}} of {{total}} items have no _id, so Documents cannot list them. _id is required. _type, title, subtitle and media are optional. Expected shape:'
  /** Shown when the result is not an array, so Documents cannot list it */
  'vision.result.documents.invalid.not-array':
    'ผลลัพธ์นี้ไม่ใช่อาร์เรย์ Documents จึงไม่สามารถแสดงเป็นรายการได้ ต้องมี _id ส่วน _type, title, subtitle และ media เป็นตัวเลือก รูปแบบที่คาดหวัง:',
  /** Button on a row of the document list opening the document in a new browser tab */
  'vision.result.documents.open-new-tab': 'เปิดในแท็บใหม่',
  /** Tooltip and accessible label of the button after an `_id` or `_ref` in the result tree, opening that document */
  'vision.result.edit-document': 'แก้ไขเอกสาร',
  /** Accessible name of the read-only editor showing the result as JSON */
  'vision.result.editor': 'ผลลัพธ์, JSON',
  /** Empty state of the result view */
  'vision.result.empty': 'เรียกใช้คิวรีเพื่อดูผลลัพธ์ที่นี่',
  /** Menu item saving the result as a CSV file */
  'vision.result.export-csv': 'บันทึกเป็น CSV…',
  /** Menu item saving the result as a JSON file */
  'vision.result.export-json': 'บันทึกเป็น JSON…',
  /** Menu item opening the TypeScript export dialog */
  'vision.result.export-typescript': 'ส่งออก TypeScript…',
  /** Menu item opening the Zod export dialog */
  'vision.result.export-zod': 'ส่งออก Zod…',
  /** Button on a graph node hiding the objects and arrays it holds */
  'vision.result.graph.collapse': 'ซ่อนสิ่งที่อยู่ภายใน',
  /** Button on a collapsed graph node showing the objects and arrays it holds again */
  'vision.result.graph.expand': undefined, // 'Show the {{count}} objects and arrays it holds'
  /** Button fitting the whole graph in view */
  'vision.result.graph.fit': 'พอดีกับมุมมอง',
  /** Accessible label of the graph, saying how to move around in it */
  'vision.result.graph.label':
    'กราฟผลลัพธ์: ลากเพื่อเลื่อน เลื่อนล้อเมาส์เพื่อซูม เมื่อโฟกัสอยู่ ใช้ปุ่มลูกศรเพื่อเลื่อน + และ - เพื่อซูม 0 เพื่อให้พอดี',
  /** Ends the note on a graph that leaves part of this result out */
  'vision.result.graph.left-out-hint': 'มุมมองทรีและ JSON แสดงทั้งหมด',
  /** The last row of a graph node with more entries than it lists */
  'vision.result.graph.more': undefined, // '… {{count}} more'
  /** Note on a graph of a result with more objects and arrays than it draws */
  'vision.result.graph.node-limit': 'แสดงเฉพาะอ็อบเจ็กต์และอาร์เรย์ {{nodes}} รายการแรกเท่านั้น',
  /**
   * Note on a graph whose objects or arrays have more entries than it lists; the nodes are the
   * ones in this result, each with its number of entries
   */
  'vision.result.graph.partial': 'แสดงรายการเพียง {{rows}} รายการแรกสำหรับ {{nodes}}',
  /** After the objects and arrays the note names, how many more list only their first entries */
  'vision.result.graph.partial.more': undefined, // 'and {{count}} more'
  /** An object or array in the note, with how many entries it has (always more than listed) */
  'vision.result.graph.partial.node': '{{name}} ({{entries}} รายการ)',
  /** Title of the graph node of the result itself */
  'vision.result.graph.root': 'ผลลัพธ์',
  /** Button zooming into the graph */
  'vision.result.graph.zoom-in': 'ซูมเข้า',
  /** Button zooming out of the graph */
  'vision.result.graph.zoom-out': 'ซูมออก',
  /** Tooltip and accessible label of the result header's menu of export and save options */
  'vision.result.more-actions': 'การดำเนินการเพิ่มเติม',
  /** Accessible label of the result view dropdown, with the view it shows such as JSON */
  'vision.result.view.button': 'มุมมองผลลัพธ์: {{view}}',
  /** View listing a result shaped `*[]{_id, _type, title?, subtitle?, media?}` as document previews */
  'vision.result.view.documents': 'เอกสาร',
  /** View showing the result as a graph of its objects and arrays */
  'vision.result.view.graph': 'กราฟ',
  /** View showing the result as indented JSON text, to select and copy from */
  'vision.result.view.json': 'JSON',
  /** Accessible label of the menu that switches how the result shows */
  'vision.result.view.label': 'มุมมองผลลัพธ์',
  /** View showing the result as a tree to browse */
  'vision.result.view.tree': 'ทรี',
  /** Empty state of the Shared tabs and Restore tabs drawers when the search matches nothing */
  'vision.saved.empty-search': 'ไม่มีแท็บที่ตรงกับการค้นหาของคุณ',
  /** Toast shown when a shared link names an API version that does not exist */
  'vision.saved.link-invalid-api-version':
    'ไม่สามารถเปิดลิงก์ที่แชร์นี้ได้: "{{apiVersion}}" ไม่ใช่เวอร์ชัน API ที่ถูกต้อง',
  /** Toast shown when a shared link has a parameter whose value is not valid JSON */
  'vision.saved.link-invalid-params':
    'ไม่สามารถเปิดลิงก์ที่แชร์นี้ได้: ค่าของพารามิเตอร์ "{{param}}" ไม่ใช่ JSON ที่ถูกต้อง',
  /** Toast shown when a shared link carries no query */
  'vision.saved.link-missing-query': 'ไม่สามารถเปิดลิงก์ที่แชร์นี้ได้: ไม่มีคิวรี',
  /** Toast shown when a shared link is not the URL of a Content Lake query */
  'vision.saved.link-not-a-query-url': 'ไม่สามารถเปิดลิงก์ที่แชร์นี้ได้: ไม่ใช่ URL ของคิวรี',
  /** Menu item loading a shared tab into the active tab */
  'vision.saved.load-in-current-tab': 'โหลดลงในแท็บปัจจุบัน',
  /** Menu item opening a shared tab in a new tab */
  'vision.saved.open-in-new-tab': 'เปิดในแท็บใหม่',
  /** Toast shown when saved queries were opened as tabs, which happens once in each browser */
  'vision.saved.opened-as-tabs': undefined, // 'Saved queries opened as tabs: {{count}}'
  /** Menu item renaming a shared tab */
  'vision.saved.rename': 'เปลี่ยนชื่อ',
  /** Toast shown when an opened shared tab used a content variant the tab does not send */
  'vision.saved.unavailable-variant':
    'แท็บที่แชร์นี้ใช้ตัวแปร "{{variant}}" โปรดเลือกในแถบนำทางเพื่อรันคิวรีด้วยตัวแปรนี้',
  /** Toast shown when an opened shared tab names a dataset that is not available here */
  'vision.saved.unknown-dataset': 'dataset "{{dataset}}" ของแท็บที่แชร์นี้ไม่พร้อมใช้งานที่นี่ จึงใช้ค่าปัจจุบันต่อไป',
  /** Toast shown when an opened shared tab used a content variant, but this workspace has variants switched off */
  'vision.saved.variants-disabled':
    'แท็บที่แชร์นี้ใช้ตัวแปร "{{variant}}" แต่เวิร์กสเปซนี้ปิดใช้งานตัวแปร จึงรันคิวรีโดยไม่ใช้ตัวแปรนั้น',
  /** Completion detail of a document type name without a title, in `_type == "…"` */
  'vision.schema.editor.document-type': 'ประเภทเอกสาร',
  /** Under a field's type in its completion info and hover: the schema types that declare it */
  'vision.schema.editor.field-of': 'ฟิลด์ของ {{types}}',
  /** Link at the end of an operator's hover documentation in the query editor */
  'vision.schema.editor.operator-reference': 'เอกสารอ้างอิงตัวดำเนินการ GROQ',
  /** Under a param's type in its hover, when the params give it no value yet */
  'vision.schema.editor.param-not-set': 'ยังไม่มีค่าใน params; คาดการณ์จากวิธีที่คิวรีใช้พารามิเตอร์นี้',
  /** Under a param's type in its hover: the type is its value in the params */
  'vision.schema.editor.param-value': 'ค่าของพารามิเตอร์ใน params',
  /** Completion detail of the fields every document or reference has (`_id`, `_ref`) */
  'vision.schema.editor.system-field': 'ฟิลด์ระบบ',
  /** Explains the settings that switch Vision's AI features off */
  'vision.settings.ai.description':
    'ฟีเจอร์เหล่านี้เขียนด้วย Sanity Agent Actions และใช้เครดิต AI ขององค์กรคุณ ปิดฟีเจอร์ที่คุณไม่ต้องการ การเลือกนี้จะถูกบันทึกไว้ในเบราว์เซอร์นี้',
  /** Switch in the settings for editing queries with Agent Actions */
  'vision.settings.ai.edit-query': 'แก้ไขคิวรี',
  /** Description of the switch for editing queries with Agent Actions */
  'vision.settings.ai.edit-query.description': 'แก้ไขจะเปลี่ยนคิวรีตามที่คุณอธิบาย',
  /** Switch in the settings that turns every AI feature on or off */
  'vision.settings.ai.enabled': 'ใช้ฟีเจอร์ AI',
  /** Switch in the settings for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query': 'อธิบายคิวรี',
  /** Description of the switch for explaining queries with Agent Actions */
  'vision.settings.ai.explain-query.description':
    'อธิบายสิ่งนี้ให้ฉันฟังในแผง Explain แผนการทำงานของคิวรียังคงใช้ได้',
  /** Switch in the settings for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint': 'แก้ไขปัญหา lint',
  /** Description of the switch for fixing lint problems with Agent Actions */
  'vision.settings.ai.fix-lint.description': 'แก้ไขด้วย AI ในแผง Lint จะแก้ปัญหาที่ linter พบ',
  /** Switch in the settings for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations': 'สร้าง mutation',
  /** Description of the switch for generating mutations with Agent Actions */
  'vision.settings.ai.generate-mutations.description':
    'สร้างในแผง Mutate จะเขียน mutation จากคำอธิบาย',
  /** Switch in the settings for generating queries with Agent Actions */
  'vision.settings.ai.generate-query': 'สร้างคิวรี',
  /** Description of the switch for generating queries with Agent Actions */
  'vision.settings.ai.generate-query.description': 'สร้างจะเขียนคิวรีจากคำอธิบาย',
  /** Title of the settings that switch Vision's AI features off */
  'vision.settings.ai.title': 'ฟีเจอร์ AI',
  /** Button in the settings dialog that clears the stored state */
  'vision.settings.clear-storage': 'ล้างพื้นที่จัดเก็บ',
  /** Confirmation button for clearing the storage */
  'vision.settings.clear-storage.confirm': 'ใช่ ล้างพื้นที่จัดเก็บ',
  /** Explanation of what clearing the storage does */
  'vision.settings.clear-storage.description':
    'ลบไลบรารีฟังก์ชันและแท็บที่ปิดไป และรีเซ็ตแท็บที่เปิดอยู่และค่าเริ่มต้นเหล่านี้ในเบราว์เซอร์นี้ แท็บที่แชร์จะยังคงอยู่',
  /** Toast shown after the storage was cleared */
  'vision.settings.clear-storage.success': 'ล้างพื้นที่จัดเก็บแล้ว',
  /** Explanation at the top of the settings dialog */
  'vision.settings.description': 'ค่าเริ่มต้นสำหรับแท็บใหม่ แท็บที่เปิดอยู่จะคงตัวเลือกของตนเอง',
  /** Switch in the settings that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize': 'จัดรูปแบบ GROQ อัตโนมัติเมื่อปรับขนาด',
  /** Description of the switch that reformats a prettified query when the query editor is resized */
  'vision.settings.editor.auto-format-on-resize.description':
    'เมื่อตัวแก้ไขคิวรีกว้างขึ้นหรือแคบลง คิวรีที่จัดวางด้วย Prettify จะถูกจัดวางใหม่ตามความกว้างใหม่ ส่วนคิวรีที่คุณจัดรูปแบบเองจะไม่เปลี่ยนแปลง',
  /** Title of the settings section about the query editor */
  'vision.settings.editor.title': 'ตัวแก้ไขคิวรี',
  /** Explains the settings that pick the snippets of the Export query dialog and their order */
  'vision.settings.export-snippets.description':
    'สนิปเพ็ตที่กล่องโต้ตอบส่งออกคิวรีมีให้ แสดงเป็นแท็บตามลำดับนี้ ปิดตัวที่คุณไม่ได้ใช้ การเลือกจะถูกบันทึกไว้ในเบราว์เซอร์นี้',
  /** Accessible label of the button that moves an export snippet one tab later */
  'vision.settings.export-snippets.move-down': 'เลื่อน {{snippet}} ลง',
  /** Accessible label of the button that moves an export snippet one tab earlier */
  'vision.settings.export-snippets.move-up': 'เลื่อน {{snippet}} ขึ้น',
  /** Button that shows every export snippet again, in the default order */
  'vision.settings.export-snippets.reset': 'รีเซ็ตเป็นค่าเริ่มต้น',
  /** Title of the settings that pick the snippets of the Export query dialog */
  'vision.settings.export-snippets.title': 'สนิปเพ็ตสำหรับส่งออก',
  /** Explains the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.description':
    'หนึ่งพาธฟิลด์ต่อบรรทัด พาธจะตรงกันที่ความลึกใดก็ได้ของผลลัพธ์ ดังนั้น _rev จะซ่อนรีวิชันของทุกเอกสารในผลลัพธ์ แต่ละ diff ยังสามารถแสดงฟิลด์เหล่านี้ได้',
  /** Button restoring the default fields left out of History diffs */
  'vision.settings.history-diff.reset': 'รีเซ็ตเป็นค่าเริ่มต้น',
  /** Label of the setting listing the fields left out of History diffs */
  'vision.settings.history-diff.title': 'ฟิลด์ที่ซ่อนจาก diff ของประวัติ',
  /** Switch in the settings that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags': 'แปลงค่า sync tag',
  /** Description of the switch that lets the Sync tags row show what each tag stands for */
  'vision.settings.response.resolve-sync-tags.description':
    'แสดงเอกสารที่ sync tag แต่ละรายการในแผงผลตอบกลับแทน ได้แก่ ทุกเอกสาร ประเภท id หรือ slug คลิก Sync tags เพื่อสลับไปดูแท็กตามที่ได้รับมา การค้นหาเอกสารจะส่งคิวรีเพิ่มเติมจำนวนหนึ่งไปยัง dataset ที่ผลตอบกลับมาจาก',
  /** Title of the settings section about the Response panel */
  'vision.settings.response.title': 'แผงผลตอบกลับ',
  /** Switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled': 'ฟีเจอร์ Content Source Map',
  /** Description of the switch in the settings that turns the Content Source Map features on */
  'vision.settings.source-map.enabled.description':
    'แสดงตัวเลือก "Include content source map" และแท็บ Content Source Map เมื่อปิด คิวรีและสนิปเพ็ตส่งออกคิวรีจะไม่ขอ source map เลย',
  /** Label of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format': 'รูปแบบ source map',
  /** Option of the content source map format setting: `resultSourceMap: true` */
  'vision.settings.source-map.format.default': 'มาตรฐาน (true)',
  /** Description of the setting picking the `resultSourceMap` value queries send */
  'vision.settings.source-map.format.description':
    'ค่า resultSourceMap ที่ส่งเมื่อใดก็ตามที่คิวรีขอ source map ได้แก่ เมื่อเปิด "Include content source map" จาก Fetch source map และในสนิปเพ็ตส่งออกคิวรี',
  /** Option of the content source map format setting: `resultSourceMap: 'withKeyArraySelector'` */
  'vision.settings.source-map.format.with-key-array-selector':
    'รายการอาร์เรย์ตาม _key (withKeyArraySelector)',
  /** Title of the settings section about Content Source Maps */
  'vision.settings.source-map.title': 'Content Source Map',
  /** Title of the settings dialog */
  'vision.settings.title': 'การตั้งค่า',
  /** Empty state of the shared tabs panel */
  'vision.shared.empty':
    'ยังไม่มีแท็บที่แชร์ หากต้องการแชร์แท็บกับทุกคนที่ใช้ dataset นี้ ให้ใช้ Share tab ในเมนูการดำเนินการเพิ่มเติมเหนือคิวรีของแท็บนั้น',
  /** Shortcut description: close dialogs and menus */
  'vision.shortcuts.close': 'ปิดกล่องโต้ตอบและเมนู',
  /** Shortcut description: close the query tab that is showing */
  'vision.shortcuts.close-tab': 'ปิดแท็บปัจจุบัน',
  /** Shortcut that lists the functions matching the name being typed in the query editor */
  'vision.shortcuts.complete': 'เติมชื่อฟังก์ชันให้สมบูรณ์',
  /** Shortcut description: copy the query, or the params while they have focus */
  'vision.shortcuts.copy-query': 'คัดลอกคิวรี หรือพารามิเตอร์ขณะที่โฟกัสอยู่',
  /** Shortcut that turns the selected projection, or the one around the cursor, into a custom function */
  'vision.shortcuts.extract-function': 'แยก projection ที่เคอร์เซอร์อยู่ออกเป็นฟังก์ชัน',
  /** Shortcut description: run the query */
  'vision.shortcuts.fetch': 'ดึงข้อมูลคิวรี',
  /**
   * Note under the editor shortcuts in the keyboard shortcuts dialog. Tab indents inside the code
   * editors, so the keyboard needs another way out of them
   */
  'vision.shortcuts.leave-editor':
    'Tab ใช้เพิ่มการเยื้องภายในตัวแก้ไข หากต้องการออกจากตัวแก้ไขด้วยแป้นพิมพ์ ให้กด Esc จากนั้นกด Tab หรือ Shift+Tab ภายในสองวินาที',
  /** Shortcut description: open a new query tab */
  'vision.shortcuts.new-tab': 'เปิดแท็บใหม่',
  /** Shortcut description: move the cursor to the next lint finding in the query editor */
  'vision.shortcuts.next-finding': 'ข้ามไปยังรายการที่ตรวจพบจาก lint ถัดไป',
  /** Shortcut description: show the query tab after the current one, the first after the last */
  'vision.shortcuts.next-tab': 'ไปยังแท็บถัดไป',
  /** Shortcut description: reformat the query, or the params JSON while it has focus */
  'vision.shortcuts.prettify': 'จัดรูปแบบคิวรี หรือ JSON ของพารามิเตอร์ขณะที่โฟกัสอยู่',
  /** Shortcut description: show the query tab before the current one, the last before the first */
  'vision.shortcuts.previous-tab': 'ไปยังแท็บก่อนหน้า',
  /**
   * Note under the tab shortcuts in the keyboard shortcuts dialog. Browsers keep VS Code's keys
   * for their own tabs, except in an app window, which has none; `keys` lists them, eg "⌘+N, ⌘+W"
   */
  'vision.shortcuts.tabs-app-window':
    'แป้นลัดของ VS Code สำหรับแท็บใช้งานได้ในหน้าต่างแอปที่ติดตั้งไว้เช่นกัน: {{keys}}',
  /** Title of the keyboard shortcuts dialog */
  'vision.shortcuts.title': 'แป้นพิมพ์ลัด',
  /** Sidebar item and drawer title for the tabs closed in the last 30 days, which can be reopened */
  'vision.sidebar.closed-tabs': 'กู้คืนแท็บ',
  /** Sidebar toggle: show icons only */
  'vision.sidebar.collapse': 'ยุบแถบด้านข้าง',
  /** Sidebar toggle: show labels next to the icons */
  'vision.sidebar.expand': 'ขยายแถบด้านข้าง',
  /** Accessible label for the sidebar navigation */
  'vision.sidebar.label': 'แถบด้านข้างของ Vision',
  /** Sidebar item opening the settings dialog */
  'vision.sidebar.settings': 'การตั้งค่า',
  /** Sidebar item and drawer title for shared tabs, the tabs stored as shared queries */
  'vision.sidebar.shared-queries': 'แท็บที่แชร์',
  /** Sidebar item opening the keyboard shortcuts dialog */
  'vision.sidebar.shortcuts': 'แป้นพิมพ์ลัด',
  /** Accessible name of the read-only editor showing the content source map as JSON */
  'vision.source-map.editor': 'Content source map, JSON',
  /** Empty state of the content source map panel */
  'vision.source-map.empty': 'การตอบกลับนี้ไม่มี content source map',
  /** Empty state of the content source map panel after "Fetch source map" came back without one */
  'vision.source-map.empty-after-fetch': 'คิวรีส่งผลลัพธ์กลับมาโดยไม่มี content source map',
  /** Button in the content source map panel that runs the query once with a source map */
  'vision.source-map.fetch': 'ดึง source map',
  /** Explains the "Fetch source map" button */
  'vision.source-map.fetch.description':
    'เรียกใช้คิวรีหนึ่งครั้งพร้อม source map เฉพาะแท็บนี้ ผลลัพธ์และตัวเลือกของคุณจะไม่เปลี่ยนแปลง',
  /** Shown when "Fetch source map" failed; `message` is the error */
  'vision.source-map.fetch.error': 'ไม่สามารถดึง source map ได้: {{message}}',
  /** Explains the "Include content source map" option, next to the button that shows it */
  'vision.source-map.include-hint':
    'หากต้องการรับ source map ทุกครั้งที่ดึงข้อมูล ให้เปิด "Include content source map" ในตัวเลือก ส่วนโค้ดตัวอย่างคิวรีที่ส่งออกก็จะขอ source map ด้วย',
  /** Beside the content source map's view menu, when the map came from "Fetch source map" */
  'vision.source-map.one-off': 'ดึงมาครั้งเดียว จนกว่าจะดึงข้อมูลครั้งถัดไป',
  /** Button in the content source map panel that opens Options on "Include content source map" */
  'vision.source-map.show-option': 'แสดงตัวเลือก',
  /** Accessible label of the divider between the result and the response details panel */
  'vision.split.bottom-panel':
    'ปรับขนาดแผงรายละเอียดการตอบกลับ: ลากหรือใช้ปุ่มลูกศร Home และ End ไปยังขีดจำกัด Enter เพื่อรีเซ็ต',
  /** Accessible label of the divider between the query editor and the params */
  'vision.split.query-params':
    'ปรับขนาดคิวรีและพารามิเตอร์: ลากหรือใช้ปุ่มลูกศร Home และ End ไปยังขีดจำกัด Enter เพื่อรีเซ็ต',
  /** Accessible label of the divider between the query editor and the request details panel */
  'vision.split.request-bottom-panel':
    'ปรับขนาดแผงรายละเอียดคำขอ: ลากหรือใช้ปุ่มลูกศร Home และ End ไปยังขีดจำกัด Enter เพื่อรีเซ็ต',
  /** Accessible label of the divider between the request and response panes */
  'vision.split.request-response':
    'ปรับขนาดแผงคำขอและแผงการตอบกลับ: ลากหรือใช้ปุ่มลูกศร Home และ End ไปยังขีดจำกัด Enter เพื่อรีเซ็ต',
  /** Toast shown when the tab being shared is the same query as one already shared */
  'vision.tabs.already-shared': 'แท็บนี้ถูกแชร์แล้ว',
  /** Accessible label for the button closing a query tab */
  'vision.tabs.close-tab': 'ปิดแท็บ',
  /** Accessible label for the list of query tabs */
  'vision.tabs.label': 'แท็บคิวรี',
  /** Accessible label for the button opening a new query tab */
  'vision.tabs.new-tab': 'แท็บใหม่',
  /**
   * Menu item sharing a tab with everyone using the dataset, or sharing a shared tab again after
   * it changed, and the title of the dialog confirming a first share
   */
  'vision.tabs.share': 'แชร์แท็บ',
  /** Toast shown when sharing a tab failed */
  'vision.tabs.share-failed': 'ไม่สามารถแชร์แท็บได้',
  /** Toast shown when a tab was shared */
  'vision.tabs.share-success': 'แชร์แท็บแล้ว',
  /** Toast shown when a shared tab was shared again, replacing what was shared */
  'vision.tabs.share-update-success': 'อัปเดตแท็บที่แชร์แล้ว',
  /** Accessible label of the icon marking a tab the user shared */
  'vision.tabs.shared': 'แท็บที่แชร์',
  /** Toast shown when edits to a shared tab could not be saved, so they are undone */
  'vision.tabs.sync-failed': 'ไม่สามารถบันทึกการแก้ไขของคุณในแท็บที่แชร์ได้',
  /** Placeholder of the input renaming a tab */
  'vision.tabs.title-placeholder': 'ชื่อแท็บ',
  /** Menu item that stops sharing a tab: the tab stays open, only for the user who shared it */
  'vision.tabs.unshare': 'เลิกแชร์แท็บ',
  /** Toast shown when unsharing a tab failed */
  'vision.tabs.unshare-failed': 'ไม่สามารถเลิกแชร์แท็บได้',
  /** Toast shown when a tab was unshared */
  'vision.tabs.unshare-success': 'เลิกแชร์แท็บแล้ว',
  /** Title of a tab whose query is still empty */
  'vision.tabs.untitled': 'คิวรีที่ไม่มีชื่อ',
  /** Title the browser shows for the WebMCP tool that lints a query */
  'vision.webmcp.check-query': 'ตรวจสอบคิวรี GROQ ใน Vision',
  /** Title the browser shows for the WebMCP tool that describes the workspace schema */
  'vision.webmcp.describe-schema': 'อธิบายสคีมาใน Vision',
  /** Title the browser shows for the WebMCP tool that returns a query plan */
  'vision.webmcp.explain-query': 'อธิบายคิวรี GROQ ใน Vision',
  /** Title the browser shows for the WebMCP tool that reads the active Vision tab */
  'vision.webmcp.get-state': 'อ่านแท็บ Vision ที่เปิดอยู่',
  /** Title the browser shows for the WebMCP tool that opens a query in a new tab */
  'vision.webmcp.open-query': 'เปิดคิวรี GROQ ใน Vision',
  /** Title the browser shows for the WebMCP tool that runs mutations as a dry run */
  'vision.webmcp.preview-mutations': 'แสดงตัวอย่าง mutation ใน Vision',
  /** Title the browser shows for the WebMCP tool that runs a query */
  'vision.webmcp.run-query': 'เรียกใช้คิวรี GROQ ใน Vision',
})
