import {parseArgs} from 'node:util'

import {verifyMaintainerApproval} from '../api/maintainerApproval'
import {runScript} from '../util/runScript'

const args = parseArgs({
  strict: true,
  options: {
    'dry-run': {
      type: 'boolean',
      description: 'Only print the verdict, without publishing a check run or reviewing',
      default: false,
    },
  },
})

const PR_NUMBER = parseInt((process.env['PR_NUMBER'] || '').trim(), 10)
if (!PR_NUMBER || PR_NUMBER <= 0 || isNaN(PR_NUMBER)) {
  throw new Error('PR_NUMBER environment variable is required')
}

const githubToken = process.env['GITHUB_TOKEN']
if (!githubToken) {
  throw new Error('GITHUB_TOKEN environment variable is required')
}

const dryRun = args.values['dry-run'] ?? false

runScript(() =>
  verifyMaintainerApproval({
    repository: process.env['GITHUB_REPOSITORY'] || 'sanity-io/locales',
    defaultBranch: process.env['DEFAULT_BRANCH'] || 'main',
    prNumber: PR_NUMBER,
    githubToken,
    appToken: process.env['APP_TOKEN'] || undefined,
    dryRun,
    logger: (message) => console.log(dryRun ? `[dry-run] ${message}` : message),
  }),
)
