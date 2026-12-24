# Client Demo Implementation Plan

## Demo Journeys
1. **The "Curious Customer" Journey**: Lands on Home, reads about the 40-year legacy, clicks "View Collections", browses product grid, and finally lands on "Place Order" form.
2. **The "Serious Shopper" Journey**: Navigates directly to "Collections", explores craftsmanship, and uses the WhatsApp integration to enquire about a specific product.
3. **The "Local Visitor" Journey**: Navigates to "Contact" to locate the atelier on the map and check business hours.

## Proposed Data Flow
Transition from hardcoded imports in components (`import { products } from '@/lib/products'`) to a simple service layer:
- `src/services/dataService.ts`: Exports functions like `getProducts()`, `getReviews()`.
- Components call these service functions instead of direct imports.

## Phases
### Phase 1 (P0): Core Foundation & Review Integration
- **Features**: Implement `ReviewsSection` component for `ReviewsPage`, implement service layer for products/reviews.
- **Files**: Create `src/services/dataService.ts`, create `src/components/ReviewsSection.tsx`, update `src/pages/reviews.tsx`.
- **Criteria**: Product and Review pages display data dynamically.

### Phase 2 (P1): Polish & Polish
- **Features**: UI cleanup, map embed verification, mobile responsive checks.
- **Files**: Minor style tweaks in CSS/Tailwind configs.

## Demo-Day Checklist
- [ ] Laptop/device screen resolution set for demo.
- [ ] WhatsApp client open or simulated (do not send real messages).
- [ ] Data service is pointing to mock files.
- [ ] 404 page tested by navigating to `/invalid-route`.
- [ ] Map embed is loading and displaying the Maihar location correctly.
