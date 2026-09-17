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
  callout?: DocCallout;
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

import { gettingStarted } from './categories/gettingStarted';
import { superadmin } from './categories/superadmin';
import { management } from './categories/management';
import { pos } from './categories/pos';
import { publicCategory } from './categories/public';

export const docsData: CategoryGroup[] = [
  gettingStarted,
  superadmin,
  management,
  pos,
  publicCategory
];
