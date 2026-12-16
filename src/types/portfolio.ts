/** The drawn figures. Each one is SVG geometry built from a recorded fact. */
export type FigureName = 'ledger' | 'paddle' | 'pullRequests' | 'slimes' | 'roles' | 'search'

/** The line icons beside each "What I bring" row. */
export type BringIconName = 'lock' | 'card' | 'roles' | 'branch' | 'stages' | 'check'

/** A work card's tag, and the chip that filters by it. */
export type WorkTag = 'money' | 'agents' | 'lead'
export type WorkFilterId = 'all' | WorkTag

/** live: in production or in use. stopped: ended before launch. preLaunch: built, no users yet. */
export type WorkStatusKind = 'live' | 'stopped' | 'preLaunch'

export interface Link {
  readonly label: string
  readonly href: string
  readonly note?: string
}

export interface NamedLine {
  readonly name: string
  readonly text: string
}

export interface ResumeData {
  readonly label: string
  readonly href: string
  readonly dialogTitle: string
  readonly downloadLabel: string
  readonly closeLabel: string
  readonly frameTitle: string
}

export interface HeaderData {
  readonly name: string
  readonly photoSrc: string
  readonly navLabel: string
  readonly links: readonly Link[]
  readonly resume: ResumeData
}

export interface ListingData {
  readonly galleryLabel: string
  readonly gallery: readonly FigureName[]
  readonly title: string
  readonly facts: readonly string[]
  readonly name: string
  readonly photoSrc: string
  readonly career: string
  readonly intro: readonly string[]
}

export interface BringItem {
  readonly icon: BringIconName
  readonly title: string
  readonly detail: string
}

export interface BringData {
  readonly heading: string
  readonly items: readonly BringItem[]
}

export interface WorkFilter {
  readonly id: WorkFilterId
  readonly label: string
}

export interface WorkCardData {
  readonly id: string
  readonly figure: FigureName
  readonly title: string
  readonly where: string
  readonly total: string
  readonly status: { readonly kind: WorkStatusKind; readonly label: string }
  readonly tags: readonly WorkTag[]
  readonly bullets: readonly string[]
  readonly stack: readonly string[]
  readonly links: readonly Link[]
}

export interface WorkData {
  readonly heading: string
  readonly intro: string
  readonly filterLabel: string
  /** Read out after a chip is pressed. {shown} and {total} are filled in. */
  readonly resultsLabel: string
  readonly filters: readonly WorkFilter[]
  readonly detailsLabel: string
  readonly cards: readonly WorkCardData[]
}

export interface AgentBlock {
  readonly id: string
  readonly heading: string
  readonly meta: string
  readonly body: readonly string[]
  readonly items: readonly NamedLine[]
  readonly notes: readonly string[]
  readonly links: readonly Link[]
}

export interface AgentsData {
  readonly heading: string
  readonly intro: string
  readonly blocks: readonly AgentBlock[]
}

export interface NotYetProvenData {
  readonly heading: string
  readonly items: readonly { readonly claim: string; readonly reason: string }[]
}

export interface ReferencePerson {
  readonly name: string
  readonly initials: string
  readonly role: string
  readonly linkedinUrl: string
}

export interface ReferencesData {
  readonly heading: string
  readonly closing: string
  readonly people: readonly ReferencePerson[]
}

export interface EducationEntry {
  readonly institution: string
  readonly degree: string
  readonly place: string
  readonly finished: string
  readonly url: string
}

export interface EducationData {
  readonly heading: string
  readonly entries: readonly EducationEntry[]
}

export interface ContactData {
  readonly email: string
  readonly copyLabel: string
  readonly copiedLabel: string
  readonly copiedAnnouncement: string
  readonly reassurance: string
  readonly card: {
    readonly heading: string
    readonly terms: string
    readonly label: string
    readonly rows: readonly { readonly term: string; readonly value: string }[]
    readonly resumeTerm: string
    readonly resumeLabel: string
  }
  readonly dock: {
    readonly label: string
    readonly title: string
    readonly note: string
  }
  readonly section: {
    readonly heading: string
    readonly body: string
    readonly emailPrefix: string
    readonly resumeLabel: string
    readonly resumeHref: string
  }
}

export interface FooterData {
  readonly linksLabel: string
  readonly links: readonly Link[]
  readonly copyright: string
}

export interface PortfolioData {
  readonly header: HeaderData
  readonly listing: ListingData
  readonly bring: BringData
  readonly work: WorkData
  readonly agents: AgentsData
  readonly notYetProven: NotYetProvenData
  readonly references: ReferencesData
  readonly education: EducationData
  readonly contact: ContactData
  readonly footer: FooterData
}
