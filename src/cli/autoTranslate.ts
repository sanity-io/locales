import {parseArgs} from 'node:util'

import dotenv from 'dotenv'

import {
  autoTranslate,
  type GitHubGitClient,
  loadOpenPRContexts,
  type OpenLocalePRContext,
  pushChanges,
} from '../api/autoTranslate'
import {getLocaleRegistry} from '../api/registry'
import {runScript} from '../util/runScript'

// Load environment variables from .env file, where API key for Anthropic is hopefully present.
// The auto-translation will throw an error if the API key is missing.
dotenv.config()

const logger = (message: string) => console.log(message)

async function autoTranslateWithParams() {
  const args = parseArgs({
    strict: true,
    options: {
      git: {
        type: 'boolean',
        description: 'Create git branches and push changes, then create PRs',
      },
      locale: {
        type: 'string',
        short: 'l',
        description: 'Locale ID',
        multiple: true,
      },
      namespace: {
        type: 'string',
        short: 'n',
        description: 'Namespace',
        multiple: true,
      },
    },
  })

  let targetLocales = args.values.locale
  let openPRContexts: Map<string, OpenLocalePRContext> | undefined
  let baseHead: {commitSha: string; treeSha: string} | undefined
  let gitClient: GitHubGitClient | undefined

  if (args.values.git) {
    const loaded = await loadOpenPRContexts({targetLocales, logger})
    openPRContexts = loaded.openPRContexts
    baseHead = loaded.baseHead
    gitClient = loaded.gitClient

    if (loaded.approvedLocales.length > 0) {
      const approvedSet = new Set(loaded.approvedLocales.map((id) => id.toLowerCase()))
      const allLocales = targetLocales ?? (await getLocaleRegistry()).map((l) => l.id)
      targetLocales = allLocales.filter((id) => !approvedSet.has(id.toLowerCase()))
    }
  }

  await autoTranslate({
    targetLocales,
    namespaces: args.values.namespace,
    openPRContexts,
    logger,
  })

  if (args.values.git) {
    await pushChanges({
      allLocales: !args.values.locale,
      targetLocales,
      openPRContexts,
      baseHead,
      gitClient,
      logger,
    })
  }
}

runScript(autoTranslateWithParams)
