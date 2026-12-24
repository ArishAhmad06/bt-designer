import { useEffect, useState } from 'react';
import { getReviews, Review } from '@/services/dataService';
import { Star } from 'lucide-react';

export default function ReviewsSection() {
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    getReviews().then(setReviews);
  }, []);

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-12 text-white">Sample reviews</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {reviews.map((review) => (
          <div key={review.id} className="bg-zinc-900 p-6 rounded-xl border border-white/10">
            <div className="flex gap-1 mb-3">
              {[...Array(review.rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-gold fill-gold" />
              ))}
            </div>
            <p className="text-white/70 mb-4 italic">"{review.comment}"</p>
            <p className="text-gold font-semibold text-sm">— {review.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
