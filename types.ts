
export interface Service {
  id: string;
  title: string;
  description: string;
  benefits: string[];
  expectation: string;
  imageUrl: string;
}

export interface Testimonial {
  id: number;
  author: string;
  content: string;
  rating: number;
}

export interface Doctor {
  name: string;
  title: string;
  experience: string;
  education: string;
  specialties: string[];
  bio: string;
  languages: string[];
}
