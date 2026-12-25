import { getCollection, type CollectionEntry } from 'astro:content';
import { localizePath, type Locale } from '@/i18n';
import { CASE_STUDIES_PATH } from '@/config/nav.config';

export type CaseStudy = CollectionEntry<'caseStudies'>;

/** The file name without the locale: 'cs/hardpy-json-storage' → 'hardpy-json-storage'. */
const slugOf = (study: CaseStudy) => study.id.slice(study.id.indexOf('/') + 1);

export const caseStudyHref = (study: CaseStudy, locale: Locale) =>
  localizePath(`/${CASE_STUDIES_PATH}/${slugOf(study)}`, locale);

/** A locale's case studies, newest first. Drafts are left out of the build. */
export async function getCaseStudies(locale: Locale): Promise<CaseStudy[]> {
  const studies = await getCollection('caseStudies', ({ id, data }) => id.startsWith(`${locale}/`) && (import.meta.env.DEV || !data.draft));
  return studies.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** getStaticPaths() entries for one locale. */
export async function caseStudyPaths(locale: Locale) {
  return (await getCaseStudies(locale)).map((study) => ({ params: { slug: slugOf(study) }, props: { study, locale } }));
}
