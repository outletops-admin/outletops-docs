export type CalloutType = 'note' | 'tip' | 'warning' | 'important';

export interface DocCallout {
  type: CalloutType;
  title: string;
  content: string;
}

export interface DocSection {
  id: string;
  title: string;
  content: string[];
  bullets?: string[];
  /** Numbered, do-this-in-order steps. */
  steps?: string[];
  callout?: DocCallout;
  /** Optional screenshot shown under this section (path under /public). */
  screenshot?: string;
  screenshotCaption?: string;
}

export interface ArticleDetail {
  id: string;
  name: string;
  path?: string;
  roles?: string[];
  moduleKey?: string;
  pageSlug?: string;
  breadcrumbs: string[];
  description: string;
  screenshot?: string;
  sections: DocSection[];
}

export interface CategoryGroup {
  id: string;
  name: string;
  articles: ArticleDetail[];
}

import { onboarding } from './categories/onboarding';
import { gettingStarted } from './categories/gettingStarted';
import { superadmin } from './categories/superadmin';
import { management } from './categories/management';
import { pos } from './categories/pos';
import { publicCategory } from './categories/public';

export const docsData: CategoryGroup[] = [
  gettingStarted,
  onboarding,
  superadmin,
  management,
  pos,
  publicCategory
];
