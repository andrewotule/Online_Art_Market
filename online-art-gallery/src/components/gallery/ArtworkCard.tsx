'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Artwork } from '@/lib/mockData';

interface ArtworkCardProps {
  artwork: Artwork;
}

const ArtworkCard: React.FC<ArtworkCardProps> = ({ artwork }) => {
  return (
    <motion.div
      whileHover={{
        scale: 1.02,
        y: -4,
        boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
        transition: { duration: 0.3, ease: "easeOut" }
      }}
      className="bg-white rounded-lg overflow-hidden shadow-lg cursor-pointer group"
    >
      <Link href={`/artwork/${artwork.id}`}>
        <div className="relative">
          <div className="aspect-[3/4] overflow-hidden bg-gray-100">
            <Image
              src={artwork.image}
              alt={artwork.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
          
          {/* Overlay on hover */}
          <motion.div
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none"
          />
          
          {/* Quick view indicator */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileHover={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, delay: 0.1 }}
            className="absolute bottom-4 left-4 right-4 text-white pointer-events-none"
          >
            <p className="text-sm font-medium text-center bg-black/20 backdrop-blur-sm rounded px-3 py-1">
              Quick View
            </p>
          </motion.div>
        </div>
        
        <div className="p-4">
          <h3 className="font-semibold text-gray-900 text-lg mb-1 line-clamp-1">
            {artwork.title}
          </h3>
          <p className="text-gray-600 text-sm mb-2">{artwork.artist}</p>
          <div className="flex items-center justify-between">
            <span className="text-xl font-bold text-gray-900">
              ${artwork.price.toLocaleString()}
            </span>
            <div className="flex items-center space-x-3 text-xs text-gray-500">
              <span className="flex items-center">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                {artwork.views}
              </span>
              <span className="flex items-center">
                <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
                {artwork.likes}
              </span>
            </div>
          </div>
          
          <div className="mt-3 flex flex-wrap gap-1">
            <span className="inline-block px-2 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded">
              {artwork.category}
            </span>
            <span className="inline-block px-2 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded">
              {artwork.medium}
            </span>
            {!artwork.inStock && (
              <span className="inline-block px-2 py-1 text-xs font-medium bg-red-100 text-red-700 rounded">
                Sold Out
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ArtworkCard;
