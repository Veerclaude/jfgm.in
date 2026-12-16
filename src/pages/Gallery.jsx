import InnerPageLayout from '../components/InnerPageLayout';
import GalleryGrid from '../components/GalleryGrid';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function Gallery() {
  useDocumentMeta('Photo Gallery');

  return (
    <InnerPageLayout
      sectionId="gallery"
      sectionLabel="Campus Gallery"
      pageTitle="Photo Gallery"
      breadcrumbs={[{ label: 'Gallery' }]}
    >
      <h2>Campus, Academic &amp; Cultural Gallery</h2>
      <p className="inner-lead">
        Browse visual glimpses of campus infrastructure, academic learning spaces, cultural
        events, and student activities. Click any card to view it in full size.
      </p>

      <GalleryGrid />
    </InnerPageLayout>
  );
}
