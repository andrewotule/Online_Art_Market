'use client';

import { motion } from 'framer-motion';
import { useAppStore } from '@/store/appStore';
import Link from 'next/link';

const Header: React.FC = () => {
  const { isArtistMode, toggleArtistMode } = useAppStore();

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`sticky top-0 z-50 transition-all duration-500 ${
        isArtistMode 
          ? 'bg-gradient-to-r from-purple-600 to-pink-600 shadow-lg' 
          : 'bg-gradient-to-r from-blue-600 to-indigo-600 shadow-md'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <motion.div
              whileHover={{ scale: 1.05, rotate: 5 }}
              transition={{ duration: 0.2 }}
              className="w-8 h-8 bg-white rounded-lg flex items-center justify-center"
            >
              <svg className="w-5 h-5 text-current" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z"/>
              </svg>
            </motion.div>
            <span className="text-white font-bold text-xl">ArtGallery</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {isArtistMode ? (
              <>
                <Link href="/artist/dashboard" className="text-white/90 hover:text-white transition-colors">
                  Dashboard
                </Link>
                <Link href="/artist/uploads" className="text-white/90 hover:text-white transition-colors">
                  Uploads
                </Link>
                <Link href="/artist/analytics" className="text-white/90 hover:text-white transition-colors">
                  Analytics
                </Link>
                <Link href="/artist/inventory" className="text-white/90 hover:text-white transition-colors">
                  Inventory
                </Link>
              </>
            ) : (
              <>
                <Link href="/search" className="text-white/90 hover:text-white transition-colors">
                  Discover
                </Link>
                <Link href="/categories" className="text-white/90 hover:text-white transition-colors">
                  Categories
                </Link>
                <Link href="/artists" className="text-white/90 hover:text-white transition-colors">
                  Artists
                </Link>
                <Link href="/favorites" className="text-white/90 hover:text-white transition-colors">
                  Favorites
                </Link>
              </>
            )}
          </nav>

          {/* Right side actions */}
          <div className="flex items-center space-x-4">
            {/* Mode Toggle */}
            <div className="flex items-center space-x-2">
              <span className="text-white/80 text-sm">Buyer</span>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleArtistMode}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  isArtistMode ? 'bg-purple-400' : 'bg-blue-400'
                }`}
              >
                <motion.span
                  animate={{ x: isArtistMode ? 24 : 4 }}
                  transition={{ duration: 0.2, ease: "easeInOut" }}
                  className="inline-block h-4 w-4 transform rounded-full bg-white shadow-lg"
                />
              </motion.button>
              <span className="text-white/80 text-sm">Artist</span>
            </div>

            {/* User Avatar */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center cursor-pointer"
            >
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
              </svg>
            </motion.div>
          </div>
        </div>

        {/* Mobile menu indicator */}
        <div className="md:hidden border-t border-white/20">
          <div className="flex justify-around py-2">
            {isArtistMode ? (
              <>
                <Link href="/artist/dashboard" className="text-white/80 text-xs">Dashboard</Link>
                <Link href="/artist/uploads" className="text-white/80 text-xs">Uploads</Link>
                <Link href="/artist/analytics" className="text-white/80 text-xs">Analytics</Link>
              </>
            ) : (
              <>
                <Link href="/search" className="text-white/80 text-xs">Discover</Link>
                <Link href="/categories" className="text-white/80 text-xs">Categories</Link>
                <Link href="/artists" className="text-white/80 text-xs">Artists</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
