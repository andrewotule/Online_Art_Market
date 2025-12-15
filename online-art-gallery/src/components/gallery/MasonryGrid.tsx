'use client';

import Masonry, { ResponsiveMasonry } from 'react-responsive-masonry';
import ArtworkCard from './ArtworkCard';
import { Artwork } from '@/lib/mockData';

interface MasonryGridProps {
  artworks: Artwork[];
}

const MasonryGrid: React.FC<MasonryGridProps> = ({ artworks }) => {
  return (
    <div className="container mx-auto px-4 py-8">
      <ResponsiveMasonry columnsCountBreakPoints={{ 350: 1, 750: 2, 900: 3, 1280: 4 }}>
        <Masonry gutter="16px" className="my-masonry-grid">
          {artworks.map((artwork) => (
            <ArtworkCard key={artwork.id} artwork={artwork} />
          ))}
        </Masonry>
      </ResponsiveMasonry>
    </div>
  );
};

export default MasonryGrid;
