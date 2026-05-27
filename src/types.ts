export interface Benefit {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  avatarUrl: string;
  text: string;
  verified: boolean;
}

export interface SuccessCase {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  callToAction: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
