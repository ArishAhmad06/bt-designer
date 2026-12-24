export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  verified?: boolean;
}

export const seedReviews: Review[] = [
  {
    id: '1',
    name: 'Rahul Sharma',
    rating: 5,
    comment:
      'Exceptional craftsmanship! The embroidered blazer I got for my wedding was absolutely stunning. Everyone at the ceremony asked where I got it stitched. Bablu Tailor is truly the best in Maihar!',
    date: '2024-11-15',
    verified: true,
  },
  {
    id: '2',
    name: 'Amit Verma',
    rating: 5,
    comment:
      'I had my sherwani custom-stitched here for my brother\'s baraat. The fit was perfect and the embroidery detail was breathtaking. 40 years of experience truly shows in every stitch.',
    date: '2024-10-08',
    verified: true,
  },
  {
    id: '3',
    name: 'Suresh Patel',
    rating: 5,
    comment:
      'Best tailor in Maihar without any doubt. Got a navy designer coat stitched — the gold embroidery work is museum-quality. Delivery was on time and the price was very reasonable.',
    date: '2024-09-22',
    verified: true,
  },
  {
    id: '4',
    name: 'Vikas Tiwari',
    rating: 4,
    comment:
      'Very professional service. The black tuxedo blazer looks absolutely royal. Minor alteration was needed but they fixed it the same day. Highly recommend for wedding season wardrobe.',
    date: '2024-08-30',
    verified: true,
  },
  {
    id: '5',
    name: 'Deepak Mishra',
    rating: 5,
    comment:
      'Came all the way from Satna for this. The purple embroidered blazer is truly one of a kind — people thought it was imported! The master tailor\'s skill is unmatched in all of Madhya Pradesh.',
    date: '2024-07-14',
    verified: true,
  },
];
