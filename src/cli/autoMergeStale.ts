import {parseArgs} from 'node:util'

import {autoMergeStale} from '../api/autoMergeStale'
import {runScript} from '../util/runScript'

const args = parseArgs({
  strict: true,
  options: {
    'dry-run': {
      type: 'boolean',
      description: 'Do not execute any actions, only log what would have been done',
      default: false,
    },
  },
})

const dryRun = args.values['dry-run'] ?? false

const appToken = process.env['GITHUB_TOKEN']
if (!appToken) {
  throw new Error('GITHUB_TOKEN environment variable is required')
}

// Approving with the app token would never count, as squiggler-app authors these pull requests
const approvalToken = process.env['APPROVAL_TOKEN'] || (dryRun ? appToken : undefined)
if (!approvalToken) {
  throw new Error('APPROVAL_TOKEN environment variable is required')
}

runScript(() =>
  autoMergeStale({
    repository: process.env['GITHUB_REPOSITORY'] || 'sanity-io/locales',
    defaultBranch: process.env['DEFAULT_BRANCH'] || 'main',
    approvalToken,
    appToken,
    logger: (message) => console.log(dryRun ? `[dry-run] ${message}` : message),
    dryRun,
  }),
)
