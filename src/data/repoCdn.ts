export interface CdnSkill {
  slug: string
  name: string
  category: string
  description: string
}

export const repoCdnCategories = [
  "Android & UI",
  "Engineering & Data",
  "Delivery & Operations",
  "Security & Privacy",
  "Planning & Quality"
] as const

export const repoCdnSkills: CdnSkill[] = [
  {
    "slug": "agent-editing-discipline",
    "name": "Agent Editing Discipline",
    "category": "Delivery & Operations",
    "description": "Guides safe, reviewable repository edits with verified paths, narrow diffs, incremental checks, and honest completion reports."
  },
  {
    "slug": "allowlist-aware-web-access",
    "name": "Allowlist Aware Web Access",
    "category": "Security & Privacy",
    "description": "Selects trustworthy local and allowlisted sources and handles blocked network access without bypasses, fabricated content, or false verification."
  },
  {
    "slug": "analytics-crash-and-privacy",
    "name": "Analytics Crash And Privacy",
    "category": "Security & Privacy",
    "description": "Designs minimal, consent-aware analytics and crash diagnostics that exclude secrets and unnecessary personal data from events, logs, and reports."
  },
  {
    "slug": "app-quality-ui-ux",
    "name": "App Quality & UI/UX",
    "category": "Android & UI",
    "description": "Evaluates Android screens as complete user journeys with consistent hierarchy, resilient states, clear actions, and accessible feedback."
  },
  {
    "slug": "background-work-and-notifications",
    "name": "Background Work And Notifications",
    "category": "Android & UI",
    "description": "Chooses Android background execution primitives deliberately and makes scheduling, retries, permissions, notifications, and cancellation battery-safe and testable."
  },
  {
    "slug": "brainstorming-and-planning",
    "name": "Brainstorming And Planning",
    "category": "Planning & Quality",
    "description": "Turns an ambiguous request into a decision-ready, scoped implementation plan without silently implementing during exploration."
  },
  {
    "slug": "branch-and-pr-flow",
    "name": "Branch And PR Flow",
    "category": "Delivery & Operations",
    "description": "Keeps changes on the authorized branch and presents focused, reviewable pull requests with accurate scope, evidence, and rollback information."
  },
  {
    "slug": "build-and-release",
    "name": "Build And Release",
    "category": "Delivery & Operations",
    "description": "Builds and prepares Android artifacts through the repository’s Gradle and CI release process with controlled versioning, signing, provenance, and validation."
  },
  {
    "slug": "ci-secrets-and-tokens",
    "name": "CI Secrets And Tokens",
    "category": "Security & Privacy",
    "description": "Designs least-privilege CI credentials with safe injection, redaction, rotation, and artifact hygiene."
  },
  {
    "slug": "code-style-lint-detekt",
    "name": "Code Style Lint Detekt",
    "category": "Engineering & Data",
    "description": "Applies the repository’s formatting and static-analysis rules without hiding defects or mixing broad churn into focused changes."
  },
  {
    "slug": "compactness",
    "name": "Compactness",
    "category": "Engineering & Data",
    "description": "Token-efficient coding and communication for a coding agent. Trigger - load this skill when sender passes /rs flag -c (i.e. /rs -c task), or when user asks for compact output, token saving, concise code. Covers compact code, compact diffs, compact prompts, and compact answers."
  },
  {
    "slug": "data-modeling-and-json",
    "name": "Data Modeling And JSON",
    "category": "Engineering & Data",
    "description": "Defines resilient JSON contracts, validation, compatibility, and safe replacement of bundled or downloaded datasets."
  },
  {
    "slug": "debugging-and-logging",
    "name": "Debugging And Logging",
    "category": "Engineering & Data",
    "description": "Uses reproducible evidence, structured diagnostics, and privacy-safe runner/crash logs to isolate root causes and verify fixes."
  },
  {
    "slug": "dependency-and-gradle-management",
    "name": "Dependency And Gradle Management",
    "category": "Engineering & Data",
    "description": "Changes Android/Gradle dependencies and build configuration through the existing wrapper and version catalog with compatibility, provenance, and rollback checks."
  },
  {
    "slug": "design-system-and-theming",
    "name": "Design System And Theming",
    "category": "Android & UI",
    "description": "Maintains semantic Material 3 tokens and consistent light/dark UI behavior without scattering presentation constants across composables."
  },
  {
    "slug": "docs-management",
    "name": "Docs Management",
    "category": "Delivery & Operations",
    "description": "Keeps repository documentation current, navigable, self-contained, and synchronized with source, workflows, data contracts, and operational behavior."
  },
  {
    "slug": "error-handling-and-user-feedback",
    "name": "Error Handling And User Feedback",
    "category": "Android & UI",
    "description": "Maps technical failures to safe, actionable user states while preserving useful data, cancellation, diagnostics, and recovery semantics."
  },
  {
    "slug": "feature-flags-and-remote-config",
    "name": "Feature Flags And Remote Config",
    "category": "Engineering & Data",
    "description": "Introduces controlled, typed feature configuration with safe offline defaults, staged rollout, kill switches, ownership, and removal plans."
  },
  {
    "slug": "git-workflow-and-code-review",
    "name": "Git Workflow And Code Review",
    "category": "Delivery & Operations",
    "description": "Shapes repository history and review practice around focused diffs, reproducible evidence, safe commits, and explicit risk/rollback discussion."
  },
  {
    "slug": "image-asset-fidelity",
    "name": "Image Asset Fidelity",
    "category": "Android & UI",
    "description": "Preserves supplied image/icon pixels and metadata when exact fidelity is required and separates approved restyling from accidental transformation."
  },
  {
    "slug": "issues-and-tasks",
    "name": "Issues And Tasks",
    "category": "Planning & Quality",
    "description": "Converts work into traceable tasks with clear acceptance criteria, ownership, dependencies, status, and links to implementation evidence."
  },
  {
    "slug": "iterative-micro-edits",
    "name": "Iterative Micro Edits",
    "category": "Engineering & Data",
    "description": "Applies a narrowly specified change while protecting all unrelated behavior, visuals, assets, contracts, and file structure through a tight verify loop."
  },
  {
    "slug": "jetpack-compose-ui",
    "name": "Jetpack Compose UI",
    "category": "Android & UI",
    "description": "Builds resilient Compose and Material 3 UI with explicit state boundaries, stable lists, lifecycle-safe effects, previews, semantics, and responsive layouts."
  },
  {
    "slug": "json",
    "name": "JSON",
    "category": "Engineering & Data",
    "description": "Validate, fix, design, and transform JSON and JSONL. Use when the user asks to fix a JSON error, validate JSON, check a schema, design a JSON shape, or convert JSON to another format."
  },
  {
    "slug": "knowledge-base-navigation",
    "name": "Knowledge Base Navigation",
    "category": "Android & UI",
    "description": "Maintains the repository’s precise card-to-detail-screen navigation contract with one destination per card and resilient data-driven routes."
  },
  {
    "slug": "kotlin-android-architecture",
    "name": "Kotlin Android Architecture",
    "category": "Android & UI",
    "description": "Applies idiomatic Kotlin and the repository’s existing Android boundaries while keeping UI, state, data, lifecycle, and platform concerns testable and comprehensible."
  },
  {
    "slug": "kotlin-codebase-optimization",
    "name": "Kotlin Codebase Optimization",
    "category": "Engineering & Data",
    "description": "Make a Kotlin / Android codebase measurably faster, lighter, and more responsive without sacrificing readability or correctness. Use for performance reviews, refactors, new features, and build optimization. Covers language-level efficiency, collections, coroutines and Flow, memory, Compose and Views, architecture, I/O, and build tooling."
  },
  {
    "slug": "license-and-code-protection",
    "name": "License And Code Protection",
    "category": "Security & Privacy",
    "description": "Keeps licensing, attribution, forkability, and client-side protection claims accurate without treating obfuscation or hidden endpoints as legal or technical secrecy."
  },
  {
    "slug": "local-storage-room-datastore",
    "name": "Local Storage Room Datastore",
    "category": "Android & UI",
    "description": "Chooses and evolves Android persistence deliberately, with atomic writes, versioned migrations, durable fallback, and a clear boundary between local state and remote data."
  },
  {
    "slug": "localization-and-strings",
    "name": "Localization And Strings",
    "category": "Android & UI",
    "description": "Keeps user-visible Android copy resource-backed, semantically named, plural-aware, locale-safe, and usable in RTL and long-text layouts."
  },
  {
    "slug": "media-and-image-loading",
    "name": "Media And Image Loading",
    "category": "Android & UI",
    "description": "Loads bundled and remote imagery efficiently and accessibly with correct caching, sizing, placeholders, failures, and offline behavior."
  },
  {
    "slug": "networking-and-offline-data",
    "name": "Networking And Offline Data",
    "category": "Engineering & Data",
    "description": "Implements bounded, cancellable network refresh with validation, last-known-good fallback, freshness state, and explicit offline recovery."
  },
  {
    "slug": "offline-sync-and-conflict",
    "name": "Offline Sync And Conflict",
    "category": "Engineering & Data",
    "description": "Designs durable offline-first operations with explicit ordering, idempotency, conflict policy, retry limits, and user-visible synchronization status."
  },
  {
    "slug": "performance-and-accessibility",
    "name": "Performance And Accessibility",
    "category": "Android & UI",
    "description": "Measures Android runtime costs and verifies inclusive interaction semantics across rendering, memory, network, text scale, focus, contrast, and assistive technology."
  },
  {
    "slug": "private-repo-access",
    "name": "Private Repo Access",
    "category": "Security & Privacy",
    "description": "Accesses private repository content only through authorized, minimally scoped channels and prevents private code/data from leaking into public artifacts or logs."
  },
  {
    "slug": "python",
    "name": "Python",
    "category": "Engineering & Data",
    "description": "Write, fix, review, and test Python scripts, parsers, CLIs, and tools. Use when the user asks for Python code, a Python script, to parse or transform data with Python, or to fix a Python error."
  },
  {
    "slug": "refactor-loop",
    "name": "Refactor Loop",
    "category": "Engineering & Data",
    "description": "Scan, plan, fix, and apply refactoring via /rs -s. Orchestrator loop with two safety sweeps and CI gate."
  },
  {
    "slug": "refactoring-and-migration",
    "name": "Refactoring And Migration",
    "category": "Engineering & Data",
    "description": "Performs behavior-preserving structural or data changes in small reversible steps with compatibility adapters, characterization tests, and explicit rollback."
  },
  {
    "slug": "release-and-changelog",
    "name": "Release And Changelog",
    "category": "Delivery & Operations",
    "description": "Produces accurate versioned release records from verified changes and artifacts without tagging, publishing, or claiming completion prematurely."
  },
  {
    "slug": "repo-directory-tree-maintainability",
    "name": "Repo Directory Tree Maintainability",
    "category": "Delivery & Operations",
    "description": "Audits and improves repository layout, naming, ownership, and navigation without moving files casually or breaking imports, links, generated outputs, or platform-required paths."
  },
  {
    "slug": "repo-operations",
    "name": "Repo Operations",
    "category": "Delivery & Operations",
    "description": "Reads, searches, verifies, and edits the repository through exact paths and authorized tools while preserving user changes and exposing access limits."
  },
  {
    "slug": "runner-and-ci",
    "name": "Runner And CI",
    "category": "Delivery & Operations",
    "description": "Treats the configured CI runner as authoritative for the relevant revision, watches checks to completion, and distinguishes pass, skip, failure, and unavailable evidence."
  },
  {
    "slug": "secrets-and-private-data-access",
    "name": "Secrets And Private Data Access",
    "category": "Security & Privacy",
    "description": "Prevents credentials and private data from entering source, logs, artifacts, clients, or public outputs and routes privileged access through trusted boundaries."
  },
  {
    "slug": "security-hardening",
    "name": "Security Hardening",
    "category": "Security & Privacy",
    "description": "Reduces realistic Android and CI attack surfaces through least privilege, secure data flow, validated inputs, safe release shrinking, and evidence-based hardening."
  },
  {
    "slug": "shell-bash",
    "name": "Shell Bash",
    "category": "Engineering & Data",
    "description": "Write safe, portable, testable shell / bash commands and scripts. Use when the user asks for a terminal command, bash script, jq, file search, pipeline, or to fix a shell error."
  },
  {
    "slug": "skill-authoring-and-maintenance",
    "name": "Skill Authoring And Maintenance",
    "category": "Delivery & Operations",
    "description": "Defines how to design, validate, evolve, and retire focused SKILL.md instructions that are discoverable, actionable, testable, and honest about repository and tool constraints."
  },
  {
    "slug": "state-management",
    "name": "State Management",
    "category": "Android & UI",
    "description": "Models Android UI state as immutable, lifecycle-aware flows with explicit events, effects, cancellation, restoration, and testable transitions."
  },
  {
    "slug": "testing",
    "name": "Testing",
    "category": "Planning & Quality",
    "description": "Builds deterministic, behavior-focused coverage across Kotlin state/data, Compose navigation/UI, Python producers/validators, and Android release boundaries."
  }
]

export const repoCdnMeta = {
  "name": "repo.cdn",
  "title": "repo.cdn",
  "description": "A release distribution and discoverable agent-skill library for heighxomium projects, with versioned Android artifacts and focused engineering guidance.",
  "url": "https://github.com/heighxomium/repo.cdn",
  "releasesUrl": "https://github.com/heighxomium/repo.cdn/releases",
  "detailsPath": "/repos/repo.cdn",
  "language": "Markdown / JSON",
  "topics": [
    "releases",
    "agent-skills",
    "ci-cd",
    "android"
  ],
  "featured": false,
  "skillCount": 48,
  "releaseCount": 1,
  "releasePaths": [
    "repo.001",
    "repo.002"
  ],
  "placeholderReleasePaths": [
    "repo.002"
  ],
  "minSdk": 29,
  "targetSdk": 36,
  "release": {
    "tag": "r1.v.2026.1227.90.52132021615",
    "versionName": "v.2026.1227.90.52132021615",
    "versionCode": 261227090,
    "sourceCommit": "57a2133de697e2afb628ac65badfbd7ff323baf4",
    "sourceRepository": "repo.001",
    "primarySource": "github",
    "schemaVersion": 1,
    "rollbackKeepPrevious": true,
    "rollbackMaxRetries": 3,
    "releaseNotesAvailable": false,
    "fallbackSourceCount": 0
  }
} as const
