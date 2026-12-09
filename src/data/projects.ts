export interface Project {
  id: number;
  src: string;
  alt: string;
  title?: string; // optional – useful later
  category?: string; // optional
}

export const projects: Project[] = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    alt: "Cottage garden with flowers",
    title: "Cottage Garden",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80",
    alt: "Garden path through trees",
    title: "Woodland Path",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&q=80",
    alt: "Rose arch pathway",
    title: "Rose Arch",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=800&q=80",
    alt: "Wooden garden structure",
    title: "Garden Pavilion",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80",
    alt: "Outdoor dining table",
    title: "Outdoor Dining",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80",
    alt: "Indoor plant conservatory",
    title: "Conservatory",
  },
];
