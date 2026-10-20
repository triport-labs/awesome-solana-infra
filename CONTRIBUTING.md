# Contributing

Suggest a resource you have used and can explain. A useful addition solves a concrete Solana infrastructure problem, has public documentation, and belongs in one of the existing categories. Commercial and community projects follow the same criteria.

## Add or update an entry

1. Search the list and open pull requests to avoid duplicates.
2. Link to the canonical project or documentation page. Explain the specific use case in the pull request, including your relationship to the project when relevant.
3. Use `- [Project Name](https://example.com) - Objective description.` on one line. Start the description with a capital letter and end with a period. Avoid slogans, rankings, referral links, unsupported performance numbers, and pricing claims.
4. Keep entries alphabetized by displayed name, ignoring case. List a project in another category only when a distinct interface or resource merits its own description.
5. Check that the resource is documented, relevant, and usable. Exclude deprecated services, archived repositories, and open-source projects whose latest default-branch commit is older than 18 months. Older articles remain eligible when their technical guidance is current.
6. For a code project linked through documentation, add its source repository to `documentedProjects` in `scripts/check-maintenance.mjs`. All direct GitHub project links are discovered automatically. The checker uses no token and refuses a run requiring more than 60 API requests; maintainers must revisit the audit strategy before growing beyond that limit.
7. Run the checks below with Node.js 22 or later. Include the results in the pull request. Never treat a blocked, timed-out, or missing page as a successful check.

```sh
npm ci --ignore-scripts
npm test
npx --yes awesome-lint@2.3.0 README.md
node scripts/check-links.mjs
node scripts/check-maintenance.mjs --write
```

For an unpublished source export without Git metadata, `npm run lint:staging` runs the same linter and defers only its exact missing-Git-repository error. All other diagnostics fail. Published CI runs the unfiltered `npx awesome-lint` command. The README has one scoped heading-rule exception because awesome-lint counts the required centered brand banner as a second heading.

The link checker inspects Markdown links and HTML images throughout this repository, checks local files and section anchors, follows HTTP redirects, and tries GET when HEAD fails. It passes only an HTTP 200 response, including a redirect chain ending in 200. It checks public pages, without calling authenticated RPC services or submitting transactions.

The maintenance checker makes two unauthenticated GitHub API requests per repository: repository metadata for archive status and the latest default-branch commit for its actual commit date. `maintenance.json` records the last completed audit, its cutoff date, and request count. A snapshot is evidence for its recorded date, not a guarantee of ongoing maintenance. Scheduled CI refreshes the check without committing generated results.

## Corrections and removals

Open an issue or pull request for broken links, discontinued services, outdated guidance, or abandoned projects. Include a source and suggest a replacement where possible. Maintainers review relevance as well as automated results; passing checks alone does not justify inclusion. Keep the change focused and use a descriptive pull request title.

Contributions to the list are dedicated under CC0; contributions to the scripts are under MIT. See the repository's license files. Security reports should follow [SECURITY.md](SECURITY.md).
