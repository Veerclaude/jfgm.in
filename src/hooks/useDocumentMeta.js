import { useEffect } from 'react';

const DEFAULT_DESCRIPTION =
  'Official website of Jamuna Devi Phool Kunwari Balika Mahavidyalaya, Umesh Nagar, Gram Chak Hanuman, Unnao, Uttar Pradesh – 209869. Affiliated to Chhatrapati Shahu Ji Maharaj University, Kanpur.';

export function useDocumentMeta(title, description = DEFAULT_DESCRIPTION) {
  useEffect(() => {
    document.title = `${title} | Jamuna Devi Phool Kunwari Balika Mahavidyalaya`;
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', description);
  }, [title, description]);
}
