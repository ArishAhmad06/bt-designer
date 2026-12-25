import { useEffect, useState } from 'react';
import { getReviews, Review } from '@/services/dataService';
import { Star } from 'lucide-react';

export default function ReviewsSection({ title = 'Sample reviews' }: { title?: string }) {
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    getReviews().then(setReviews);
  }, []);

  // Create a grid that leaves no orphaned cards
  const items = [...reviews];
  // Add empty filler items to complete the grid (3 columns = 3 items per row)
  const cols = 3;
  const filledItems = Math.ceil(items.length / cols) * cols;
  const gridItems = [...items, ...Array(filledItems - items.length).fill(null)];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <h2 className="text-3xl font-display font-bold text-center mb-12 text-color">{title.replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase() === 'sample reviews' ? 'Sample reviews' : title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {gridItems.map((review, index) => {
          if (!review) {
            return (
              <div key={`filler-${index}`} className="hidden lg:block" />
            );
          }
          return (
            <div key={review.id} className="bg-surface p-6 rounded-xl border border-color">
              <div className="flex gap-1 mb-3">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-accent fill-accent" />
                ))}
              </div>
              <p className="text-color/70 mb-4 italic">"{review.comment}"</p>
              <p className="text-accent font-semibold text-sm">— {review.name}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
