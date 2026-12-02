export interface SourcedNumber {
  value: string;
  label: string;
  source: string;
}

export interface StageLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface StageData {
  id: 'utter' | 'clipzilla' | 'uncertacat' | 'carbon';
  slug: string;
  name: string;
  sentence: string;
  status: string;
  facts: SourcedNumber[];
  links: StageLink[];
}

export interface IndexItem {
  id: string;
  name: string;
  line: string;
  doi?: string;
  doiHref?: string;
  year: string;
  status: string;
  href: string;
  previewImage?: string;
  metric?: SourcedNumber;
}

export interface PathItem {
  id: string;
  dates: string;
  role: string;
  org: string;
  detail: string;
  source: string;
}

export interface CredentialItem {
  title: string;
  issuer: string;
  date?: string;
  detail: string;
  image?: string;
  verifyHref?: string;
  source: string;
}

export interface CaseStudySection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface CaseStudy {
  slug: 'utter' | 'clipzilla' | 'uncertacat' | 'carbon';
  title: string;
  subtitle: string;
  status: string;
  year: string;
  links: StageLink[];
  facts: SourcedNumber[];
  diagramTitle: string;
  diagramSteps: { label: string; detail: string }[];
  sections: CaseStudySection[];
}
