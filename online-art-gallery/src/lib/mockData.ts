export interface Artwork {
  id: string;
  title: string;
  artist: string;
  price: number;
  image: string;
  description: string;
  category: string;
  year: number;
  medium: string;
  dimensions: {
    width: number;
    height: number;
    unit: string;
  };
  inStock: boolean;
  views: number;
  likes: number;
}

export const mockArtworks: Artwork[] = [
  {
    id: "1",
    title: "Sunset Dreams",
    artist: "Elena Rodriguez",
    price: 2500,
    image: "https://picsum.photos/400/600?random=1",
    description: "A breathtaking sunset over mountain peaks, capturing the golden hour's ethereal light.",
    category: "Landscape",
    year: 2023,
    medium: "Oil on Canvas",
    dimensions: { width: 24, height: 36, unit: "inches" },
    inStock: true,
    views: 1250,
    likes: 89
  },
  {
    id: "2",
    title: "Urban Rhythm",
    artist: "Marcus Chen",
    price: 1800,
    image: "https://picsum.photos/500/400?random=2",
    description: "Dynamic cityscape capturing the pulse of metropolitan life through bold strokes.",
    category: "Urban",
    year: 2024,
    medium: "Acrylic on Canvas",
    dimensions: { width: 30, height: 24, unit: "inches" },
    inStock: true,
    views: 890,
    likes: 67
  },
  {
    id: "3",
    title: "Silent Waters",
    artist: "Sophie Laurent",
    price: 3200,
    image: "https://picsum.photos/450/550?random=3",
    description: "Serene lake reflection exploring themes of tranquility and self-discovery.",
    category: "Abstract",
    year: 2023,
    medium: "Watercolor",
    dimensions: { width: 18, height: 22, unit: "inches" },
    inStock: false,
    views: 2100,
    likes: 156
  },
  {
    id: "4",
    title: "Digital Bloom",
    artist: "Alex Kumar",
    price: 1500,
    image: "https://picsum.photos/400/500?random=4",
    description: "Contemporary digital art blending nature and technology in vibrant harmony.",
    category: "Digital",
    year: 2024,
    medium: "Digital Print",
    dimensions: { width: 20, height: 25, unit: "inches" },
    inStock: true,
    views: 650,
    likes: 45
  },
  {
    id: "5",
    title: "Portrait of Time",
    artist: "Isabella Martinez",
    price: 4500,
    image: "https://picsum.photos/350/450?random=5",
    description: "Intimate portrait exploring the passage of time and human experience.",
    category: "Portrait",
    year: 2023,
    medium: "Oil on Wood",
    dimensions: { width: 16, height: 20, unit: "inches" },
    inStock: true,
    views: 3200,
    likes: 234
  },
  {
    id: "6",
    title: "Geometric Dreams",
    artist: "David Park",
    price: 2100,
    image: "https://picsum.photos/480/380?random=6",
    description: "Bold geometric compositions playing with form, color, and spatial relationships.",
    category: "Abstract",
    year: 2024,
    medium: "Mixed Media",
    dimensions: { width: 32, height: 24, unit: "inches" },
    inStock: true,
    views: 1100,
    likes: 78
  },
  {
    id: "7",
    title: "Ocean's Whisper",
    artist: "Marina Blue",
    price: 2800,
    image: "https://picsum.photos/420/520?random=7",
    description: "Capturing the ocean's mysterious depths and gentle surface rhythms.",
    category: "Seascape",
    year: 2023,
    medium: "Oil on Canvas",
    dimensions: { width: 28, height: 35, unit: "inches" },
    inStock: true,
    views: 1890,
    likes: 143
  },
  {
    id: "8",
    title: "Forest Light",
    artist: "Thomas Green",
    price: 1900,
    image: "https://picsum.photos/380/480?random=8",
    description: "Sunlight filtering through forest canopy, creating natural cathedral effects.",
    category: "Landscape",
    year: 2024,
    medium: "Photography",
    dimensions: { width: 24, height: 30, unit: "inches" },
    inStock: true,
    views: 780,
    likes: 56
  }
];
