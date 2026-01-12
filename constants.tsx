
import { Service, Testimonial, Doctor } from './types';

export const SERVICES: Service[] = [
  {
    id: 'general-dentistry',
    title: 'General Dentistry',
    description: 'Comprehensive dental care for the whole family, including exams, cleanings, and digital X-rays.',
    benefits: ['Preventive care', 'Early detection of issues', 'Maintaining oral health'],
    expectation: 'A thorough cleaning and examination of your teeth and gums by our professional team.',
    imageUrl: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'cosmetic-dentistry',
    title: 'Cosmetic Dentistry',
    description: 'Transform your smile with professional teeth whitening, veneers, and bonding.',
    benefits: ['Boosted confidence', 'Aesthetically pleasing smile', 'Natural-looking results'],
    expectation: 'Personalized consultation and advanced cosmetic treatments tailored to your goals.',
    imageUrl: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'dental-implants',
    title: 'Dental Implants',
    description: 'The gold standard for replacing missing teeth with durable, natural-feeling implants.',
    benefits: ['Long-lasting solution', 'Restores chewing function', 'Preserves jaw bone'],
    expectation: 'A multi-step process involving precision surgical placement and custom crown restoration.',
    imageUrl: 'https://images.unsplash.com/photo-1468493858157-0da44aaf1d13?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'invisalign',
    title: 'Invisalign®',
    description: 'Straighten your teeth discretely without the need for traditional metal braces.',
    benefits: ['Nearly invisible', 'Removable for eating', 'Easier oral hygiene'],
    expectation: 'Custom clear aligners that gradually shift your teeth into the perfect position.',
    imageUrl: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    author: 'Maria G.',
    content: 'Dr. Petrosyan is amazing! I have always been nervous about the dentist, but his gentle approach completely changed my perspective.',
    rating: 5
  },
  {
    id: 2,
    author: 'James R.',
    content: 'The most modern dental office I have ever been to. The staff is professional, and my Invisalign results are incredible.',
    rating: 5
  },
  {
    id: 3,
    author: 'Elena S.',
    content: 'Very clean office and friendly atmosphere. They explain everything before starting. Highly recommend for families!',
    rating: 5
  }
];

export const DR_PETROSYAN: Doctor = {
  name: 'Dr. Arman Petrosyan',
  title: 'Lead Dentist',
  experience: '20+ Years',
  education: 'University of Southern California (USC) School of Dentistry',
  specialties: ['Cosmetic Dentistry', 'Dental Implants', 'General Dentistry'],
  bio: 'Dr. Arman Petrosyan graduated in the top 10% of his class at USC and has spent over two decades serving the San Fernando community with compassionate, high-quality care.',
  languages: ['English', 'Spanish', 'Armenian']
};
