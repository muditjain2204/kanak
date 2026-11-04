# Master Prompt: Build a Premium Luxury Jewellery E-Commerce Website with Next.js

## 1. Project Objective

Build a complete, premium-looking jewellery e-commerce website using **Next.js, TypeScript, Tailwind CSS, and a production-quality component architecture**.

I have provided two visual references:

1. **Header reference:** https://www.tanishq.co.in/shop/dailywear-bestsellers
2. **Main landing page reference:** The uploaded image titled “Timeless Brilliance – Luxury Jewelry Landing Page Design.”

The final website should combine these references as follows:

- Keep the existing frontend's top announcement bar, navigation header, icons, and overall header layout inspired by the Tanishq website.
- Recreate the remaining homepage using the uploaded Timeless Brilliance reference.
- Do not copy the entire Tanishq website. Use its header as inspiration and create an original jewellery brand identity for the rest of the website.
- Most importantly, **inspect the existing codebase before making changes**. Preserve working functionality, existing configuration, and reusable components wherever possible.

The result should feel like a real luxury jewellery brand, not a generic e-commerce template.

## 2. Mandatory First Step: Inspect Before Coding

Before writing or modifying code:

1. Inspect the existing project structure, `package.json`, installed dependencies, routes, components, styling system, database setup, authentication implementation, and environment variables.
2. Identify the framework and libraries already in use.
3. Run the existing application and inspect the current frontend.
4. Identify which components and features are already working.
5. Create a concise implementation plan.
6. Implement the website incrementally, preserving existing functionality.

Do not unnecessarily replace the project, recreate the repository, or remove existing features.

If the project is already built with Next.js, continue using the existing setup. If it is not, migrate only when necessary and preserve the existing functionality.

Do not claim that anything works without running the relevant checks.

## 3. Design Direction

Create a premium, elegant, editorial-style jewellery website inspired by high-end Indian jewellery brands and the uploaded reference.

### Visual identity

Use the following design direction:

- Background: warm ivory, pearl white, and subtle champagne.
- Primary accent: antique gold and muted metallic gold.
- Text: deep charcoal and elegant dark brown.
- Typography: refined serif typography for headlines and clean sans-serif typography for navigation, product details, and buttons.
- Layout: spacious, balanced, image-led, editorial composition.
- Product photography: realistic jewellery with detailed metalwork, natural shadows, soft studio lighting, and elegant backgrounds.
- Borders: subtle beige borders and understated dividers.
- Buttons: elegant gold-filled or outlined buttons with restrained hover transitions.
- Animations: smooth, subtle, premium transitions rather than excessive animation.

Avoid neon colors, oversized rounded cards, excessive shadows, generic gradients, and cluttered layouts.

The design must be responsive and polished on desktop, tablet, and mobile.

## 4. Header: Preserve Existing Layout

The top announcement bar and navigation header should remain consistent with the existing frontend and be inspired by the supplied Tanishq reference.

If the current project already contains this header, preserve its structure and behavior. Modify only what is necessary to achieve the desired appearance.

### Announcement bar

Include compact announcement items such as:

- Complimentary insured shipping on all orders
- Ethically sourced, beautifully crafted
- Book an appointment

### Main navigation

Include:

- Jewellery brand logo
- New In
- Collections
- Jewellery
- Bridal
- Gifts
- About Us
- Search icon
- Account icon
- Wishlist icon
- Shopping bag icon
- Private Consultation button

Implement dropdown menus for relevant navigation categories.

On mobile, use a responsive navigation menu with a functional menu toggle.

Make the header sticky if appropriate for the existing design. Ensure it does not overlap the hero section.

All navigation links must lead to meaningful routes or functional sections rather than empty links.

## 5. Homepage: Recreate the Uploaded Design

Follow the visual hierarchy and approximate proportions of the uploaded reference image.

### Section A: Luxury hero banner

Create a wide, immersive hero banner immediately below the header.

Layout:

- Left side: editorial heading and supporting copy.
- Right side: premium jewellery model photography.
- Background: soft beige and ivory with natural lighting.
- Height: generous enough to create a luxurious first impression without overwhelming the page.

Suggested content:

Eyebrow: THE ART OF ADORNMENT

Headline:

“Timeless Brilliance”

Supporting text:

“Exquisite designs, masterfully crafted for life's most meaningful moments.”

Primary CTA: “Discover Signature Pieces”

Secondary CTA, if visually appropriate: “Explore Collections”

Use a high-quality jewellery editorial image that fills the banner naturally.

The headline should use a sophisticated serif font. Highlight “Brilliance” in italic gold typography.

The CTA should navigate to the relevant jewellery collection.

### Section B: Jewellery category selector

Create five visually consistent category tiles:

1. Rings
2. Necklaces
3. Earrings
4. Bracelets
5. Bridal Collection

Each tile should include:

- A premium product image
- Category name
- Subtle hover animation
- Appropriate cursor behavior
- Navigation to the corresponding collection page

The jewellery should be clearly visible against a light, neutral background.

On desktop, display the five categories in a horizontal grid. On smaller screens, make the section horizontally scrollable or use an adaptive grid.

### Section C: Editorial collection banners

Create four image-led promotional cards:

1. Modern Heirlooms
2. Color of Elegance
3. Everyday Essentials
4. Forever Begins Here

Each card should contain a background image, short editorial description, and an “Explore” link.

Use layered text over images with a subtle gradient or overlay only when necessary to maintain legibility.

Give the cards different but coordinated visual compositions.

Hovering over a card should create a restrained image zoom or position transition.

### Section D: Best-selling jewellery products

Create a section titled:

“Loved Most”

Include a “View All Best Sellers” link.

Display six jewellery products in the desktop layout.

Every product card must include:

- Main product image
- Product name
- Price in INR
- Optional product rating and review count
- Wishlist heart icon
- Product detail link
- Available metal, gemstone, or design information where relevant

Example products:

- Luminous Solitaire Ring
- Celeste Diamond Pendant
- Pearl Drop Earrings
- Eternal Grace Ring
- Venetian Link Bracelet
- Emerald Halo Necklace

Use realistic product imagery and consistent image dimensions.

The cards should have a clean white or warm ivory background with minimal borders.

Ensure that prices and product descriptions are read from product data rather than hardcoded independently across multiple components.

Do not invent certifications, gemstone specifications, diamond grades, or material claims for real products. For sample inventory, clearly treat these details as demonstration data.

## 6. Essential Feature: Interactive 360-Degree Jewellery Product Viewing

This is one of the most important features of the project.

Every product should support multiple viewing angles, allowing users to inspect the jewellery rather than seeing only a single static image.

### Product image interaction

For each product:

- Display the default product image.
- On hover, reveal left and right arrow controls over the image.
- Clicking the right arrow should show the next product image.
- Clicking the left arrow should show the previous product image.
- The images should cycle continuously.
- The arrows should disappear when the pointer leaves the image, unless the product is being viewed on a touch device.
- Add a smooth transition between images.
- Add a small image-position indicator, such as dots or “2 / 5”.
- Preserve the wishlist button and other product controls.

For example, a ring should have these images:

1. Front view
2. Side view
3. Three-quarter view
4. Top-down view
5. Detail or close-up view

A necklace should have front, side, close-up, and worn views where available.

### Implementation requirements

Represent the images as an array associated with each product.

Use React state to track the active image index independently for each product card.

Implement previous and next image functions with modular index arithmetic so navigation wraps correctly from the last image to the first.

Ensure that:

- One product's arrows never change another product's image.
- The first and last images cycle correctly.
- Images preserve their aspect ratio.
- The image container does not jump in height.
- Arrow controls have accessible labels.
- Touch devices can change images using visible controls.
- Keyboard interaction works where appropriate.

**Important:** Multiple photographs are not automatically a true 360-degree viewer. For the initial version, implement a reliable multi-angle image carousel. If a genuine 360-degree experience is available, support dragging to rotate through a sequence of product frames. Do not fake 360-degree rotation using a simple zoom animation.

If the repository contains existing product images, reuse them where suitable. Otherwise, create a coherent sample image dataset with multiple views per product. Never point every angle to the same image.

## 7. Product Details Page

When a user clicks a product, open a dedicated product details page.

Suggested route:

`/products/[slug]`

Include:

- Large product image gallery
- Thumbnail selector
- Previous and next image controls
- Product name and price
- Product description
- Metal and gemstone details, when available
- Size selection for applicable jewellery
- Quantity selector
- Wishlist toggle
- Add to Bag button
- Shipping information
- Return policy information
- Product care instructions
- Related products

The gallery must support switching between multiple angles.

If product data is missing, display appropriate sample information instead of breaking the page.

Do not invent stock availability or shipping promises.

## 8. Cart and Wishlist

Implement functional cart and wishlist features without a payment gateway.

### Shopping bag

Users should be able to:

- Add a product to the bag.
- Change quantity.
- Remove a product.
- See the subtotal.
- View the number of items in the header.
- Navigate to the cart page.
- Retain the cart after refreshing the page.

For a demonstration project, local persistence can be used for the cart. If the application already has a database-backed cart, preserve and extend it.

Display an empty-cart state with a button to continue shopping.

Do not collect payment details or pretend to process payments.

### Wishlist

Users should be able to:

- Add or remove products from their wishlist.
- See the wishlist count.
- Open a wishlist page.
- Move a wishlist item to the shopping bag.
- Retain their wishlist across refreshes.

For authenticated users, associate wishlists with their accounts where the existing backend supports it. For guests, use local persistence and merge or reconcile items after login where feasible.

## 9. Authentication and Authorization

Authentication and authorization must actually work.

First inspect whether the existing project already uses Auth.js, Clerk, Supabase Auth, or another authentication system. Extend the existing implementation instead of adding an unnecessary second authentication provider.

If no authentication system exists, choose a compatible approach based on the existing database and project architecture.

Implement:

- Sign-up page
- Sign-in page
- Sign-out
- Appropriate form validation
- Password hashing when using a custom credentials-based authentication implementation
- Secure session handling
- User account page
- Protected account routes
- Authentication-aware wishlist behavior
- Clear loading, success, and error states

### Authorization rules

- Guests may browse the homepage, categories, and product details.
- Guests may use the demonstration shopping bag.
- Account-specific pages require authentication.
- Users must only be able to access their own account information.
- Users must not be able to read or modify another user's private data by changing a URL or request payload.
- Administrative operations must be restricted to authorized administrators if an admin role exists.
- Enforce access control on the server, not just by hiding frontend buttons.

If authentication requires external credentials, document the required environment variables and setup steps. Do not hardcode secrets, bypass authentication checks, or pretend that a missing provider is configured.

## 10. Contact Us and Private Consultation

Create a complete contact page at:

`/contact`

Include:

- Contact form
- Full name
- Email address
- Phone number (optional)
- Subject
- Message
- Preferred contact method (optional)
- Submit button
- Validation and accessible error messages
- Loading, success, and failure states

The form must actually submit to a server endpoint or server action.

Store submissions in the existing database if one is configured. If email delivery is configured, send a notification through the configured provider. Do not claim an email was sent if no email service is configured.

Protect the form against invalid input, spam, and excessive submissions where appropriate.

Create a Private Consultation section or page at:

`/consultation`

Include a consultation request form with:

- Name
- Email
- Preferred date
- Preferred time
- Jewellery interest
- Additional message

Use a clear confirmation state after successful submission.

If no scheduling integration exists, treat this as a consultation request rather than a confirmed appointment.

## 11. Craftsmanship and Brand Story

Recreate the reference's craftsmanship section with an editorial split layout.

Left side:

Heading: “The Beauty Behind Every Detail”

Supporting copy:

“Every creation is a celebration of artistry, thoughtful design, and attention to detail.”

Include three concise values:

- Ethically Sourced Materials
- Handcrafted by Master Artisans
- Thoughtful Design

Right side:

Use a close-up image of an artisan carefully working on jewellery.

Maintain a natural transition between the light text area and the warm photographic area.

Treat these brand values as demonstration copy unless the business can substantiate the corresponding claims.

## 12. Trust and Service Benefits

Below the craftsmanship section, create a horizontal row of five service benefits:

1. Certified Quality
2. Secure Shopping
3. Signature Packaging
4. Worldwide Shipping
5. Hassle-Free Returns

Use simple line icons, short descriptions, and subtle dividers.

Do not make unsupported claims about certifications, shipping coverage, or return eligibility. These are sample content and must be configurable.

On mobile, use a compact grid rather than forcing the entire row into a single line.

## 13. Customer Testimonials

Create a section titled:

“Treasured by Our Clients”

Display three or four testimonial cards with:

- Short review text
- Customer display name
- Star rating, if appropriate
- Consistent card styling

Use clearly identified placeholder testimonials for the demonstration website. Do not present invented reviews as verified customer feedback.

If no genuine reviews are available, make the sample status clear or omit the verification claim.

## 14. Journal and Editorial Stories

Create a section titled:

“Inspiration & Stories”

Display four editorial cards with image, date, headline, and a “Read Story” link.

Example articles:

- Choosing the Perfect Engagement Ring
- Summer Jewellery Trends to Love
- Inside Our New Atelier
- The Art of Gift Giving

If practical, implement a dynamic article detail page at:

`/journal/[slug]`

For the first version, a data-driven collection of sample articles is sufficient.

## 15. Footer

Build a premium footer containing:

- Brand logo and a short brand description
- Shop: Rings, Necklaces, Earrings, Bracelets
- Customer Service: Contact Us, Shipping, Returns, FAQs
- About: Our Story, Craftsmanship, Journal
- Account: Sign In, My Account, Wishlist
- Social media links
- Newsletter subscription form
- Privacy Policy
- Terms and Conditions

All links must lead to valid pages or appropriate sections.

The newsletter form should use a functional backend endpoint or clearly indicate that it is a demonstration if no subscription provider is configured.

## 16. Recommended Technical Architecture

Use the following technologies where compatible with the existing project:

- Next.js with App Router
- TypeScript with strict type checking
- Tailwind CSS
- Reusable React components
- Lucide icons or an existing compatible icon library
- Next.js Image component for optimized image rendering
- React Hook Form and Zod, if appropriate for form validation
- Prisma with the existing PostgreSQL database, if already configured
- The existing authentication provider, or a compatible implementation if authentication is absent

Do not install every recommended library automatically. Reuse existing dependencies and introduce only what is necessary.

Suggested organization:

`app/`
- `page.tsx`
- `layout.tsx`
- `products/[slug]/page.tsx`
- `collections/[slug]/page.tsx`
- `cart/page.tsx`
- `wishlist/page.tsx`
- `account/page.tsx`
- `sign-in/page.tsx`
- `sign-up/page.tsx`
- `contact/page.tsx`
- `consultation/page.tsx`
- `journal/[slug]/page.tsx`
- Appropriate API routes or server actions

`components/`
- `AnnouncementBar.tsx`
- `SiteHeader.tsx`
- `NavigationMenu.tsx`
- `HeroSection.tsx`
- `CategoryGrid.tsx`
- `EditorialCollections.tsx`
- `ProductCard.tsx`
- `ProductImageCarousel.tsx`
- `ProductGallery.tsx`
- `ProductGrid.tsx`
- `CraftsmanshipSection.tsx`
- `ServiceBenefits.tsx`
- `Testimonials.tsx`
- `JournalSection.tsx`
- `SiteFooter.tsx`
- `ContactForm.tsx`
- `ConsultationForm.tsx`

`lib/`
- `products.ts`
- `cart.ts`
- `wishlist.ts`
- `auth.ts`
- `validations.ts`
- Database utilities and other shared helpers as required

`types/`
- Shared TypeScript types and interfaces

This is a suggested structure, not a requirement to reorganize a functioning repository unnecessarily.

## 17. Product Data Model

Use a consistent, typed product model.

Example fields:

- `id`
- `slug`
- `name`
- `description`
- `price`
- `currency`
- `category`
- `images`
- `materials`
- `gemstoneDetails`
- `availableSizes`
- `featured`
- `isBestSeller`
- `createdAt`

The `images` field should support multiple image URLs or image records for each product.

Keep product data in a single source of truth. Do not independently hardcode different prices, names, and image sequences in multiple UI components.

If a database already exists, use the established schema where practical rather than introducing a conflicting duplicate model.

## 18. Performance, Accessibility, and SEO

Implement:

- Responsive layouts across common screen sizes.
- Optimized image delivery and sensible image dimensions.
- Lazy loading for below-the-fold imagery.
- Proper alt text for product and editorial images.
- Semantic HTML.
- Keyboard-accessible navigation and product controls.
- Accessible form labels and error messages.
- Visible focus states.
- Appropriate contrast.
- Page titles and metadata.
- Product-specific metadata where applicable.
- Sensible loading, empty, and error states.
- No hydration errors.
- No unnecessary client-side rendering of static content.

Avoid layout shifts, broken image links, unnecessary animations, and excessive JavaScript.

## 19. Functional Testing and Verification

Do not stop after building the homepage.

Run the project and verify the following:

### Visual checks

- The header remains consistent with the supplied reference.
- The homepage follows the uploaded Timeless Brilliance design.
- Product cards are aligned and visually consistent.
- Product images have appropriate aspect ratios.
- The layout works on mobile, tablet, and desktop.
- Hover states and transitions behave correctly.

### Interaction checks

- Navigation links work.
- Collection links open the appropriate pages.
- Product detail pages open correctly.
- Every product carousel cycles through its own image sequence.
- Wishlist buttons work.
- Cart quantity updates work.
- Cart contents persist after refresh.
- Authentication works using the configured provider.
- Protected routes enforce authentication and authorization.
- Contact and consultation forms submit successfully to their configured backend.
- Forms show validation errors and submission results.
- No payment gateway is included.

### Engineering checks

Run the available project scripts, including:

- Lint
- TypeScript checks
- Production build
- Relevant unit or integration tests

Fix errors introduced by your changes. Investigate existing failures and distinguish them from newly introduced problems.

If browser automation is available, test the major user journeys in the running application.

Do not report a successful build, authentication flow, database write, or form submission unless you have actually verified it.

## 20. Final Deliverables

Deliver a complete, runnable jewellery website rather than a static UI mockup.

The final result must include:

1. A premium landing page based on the supplied reference.
2. The preserved Tanishq-inspired header layout.
3. Interactive jewellery product cards with multiple viewing angles.
4. Working collection and product detail pages.
5. A functional cart and wishlist.
6. Authentication and server-enforced authorization.
7. Working contact and consultation request flows.
8. Responsive styling and accessible controls.
9. Clear environment variable and database setup instructions.
10. A concise summary of implemented features and any external integrations still requiring configuration.

**Priority order:** First, preserve and understand the existing codebase. Second, build the visual experience. Third, implement and verify functionality. Fourth, polish responsiveness, accessibility, and performance.

Do not build a beautiful frontend that breaks existing functionality. Do not create decorative buttons that do nothing. Do not fake successful backend operations. Build the website as a cohesive, working product.