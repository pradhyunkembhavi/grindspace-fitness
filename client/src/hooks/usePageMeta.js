import { useEffect } from 'react';

const DEFAULT_TITLE = 'GRINDSPACE FITNESS — Built by Discipline. Defined by Grind.';
const DEFAULT_DESCRIPTION =
  'Grindspace Fitness is a modern strength and conditioning gym platform with transparent INR membership plans and member management.';

/**
 * Updates document title and meta description per route for SEO and accessibility.
 */
export default function usePageMeta(title, description = DEFAULT_DESCRIPTION) {
  useEffect(() => {
    document.title = title ? `${title} | GRINDSPACE FITNESS` : DEFAULT_TITLE;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description || DEFAULT_DESCRIPTION);
    }
  }, [title, description]);
}
