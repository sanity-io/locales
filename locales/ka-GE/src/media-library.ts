import {removeUndefinedLocaleResources} from 'sanity/i18n'

export default removeUndefinedLocaleResources({
  /** Warning description for invalid video value */
  'invalid-video-warning.description':
    'ამ ველის მნიშვნელობა არ არის სწორი ვიდეო. ამ ველის გადაყენება საშუალებას მოგცემთ აირჩიოთ ახალი ვიდეო.',
  /** Reset button text for invalid video warning */
  'invalid-video-warning.reset-button.text': 'მნიშვნელობის გადაყენება',
  /** Warning title for invalid video value */
  'invalid-video-warning.title': 'ვიდეოს არასწორი მნიშვნელობა',

  /** Video error fallback description */
  'video-error.description': 'ვიდეოს ჩატვირთვა ვერ მოხერხდა',
  /** Retry button text for video loading errors */
  'video-error.retry-button.text': 'თავიდან ცდა',
})
