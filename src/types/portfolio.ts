export type Outcome = {
  value: string;
  unit?: string;
  label: string;
};

export type Focus = {
  title: string;
  text: string;
};

export type Contribution = {
  repo: string;
  number: number;
  title: string;
  prTitle: string;
  url: string;
  merged: string;
  shipped: string;
  note: string;
  bug: string;
  change: string;
  outcome: string;
  excerpt: string;
  excerptCaption: string;
};

export type Job = {
  company: string;
  companyUrl: string;
  role: string;
  period: string;
  text: string;
  href?: string;
  hrefLabel?: string;
};

export type Note = {
  slug: string;
  index: string;
  title: string;
  difficulty: string;
  dek: string;
};

export type ProudItem = {
  title: string;
  text: string;
};

export type StackGroup = {
  label: string;
  items: string[];
};
