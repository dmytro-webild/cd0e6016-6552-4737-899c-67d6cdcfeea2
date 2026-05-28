"use client";

import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import HeroBillboardTestimonial from '@/components/sections/hero/HeroBillboardTestimonial';
import MediaAbout from '@/components/sections/about/MediaAbout';
import FeatureCardNineteen from '@/components/sections/feature/FeatureCardNineteen';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import { ThemeProvider } from '@/providers/themeProvider/ThemeProvider';
import { Manrope } from "next/font/google";

const manrope = Manrope({
  variable: "--font-manrope",  subsets: ["latin"],
});

export default function Page() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-shift"
      defaultTextAnimation="background-highlight"
      borderRadius="soft"
      contentWidth="medium"
      sizing="largeSmallSizeMediumTitles"
      background="none"
      cardStyle="glass-depth"
      primaryButtonStyle="flat"
      secondaryButtonStyle="solid"
      headingFontWeight="light"
    >
      <div id="nav" data-section="nav" className={`${manrope.variable}`}>
        <NavbarStyleCentered
          brandName="Aloe Travel Lodge"
          navItems={[
            { name: "Home", id: "#hero" },
            { name: "About", id: "#about" },
            { name: "Amenities", id: "#amenities" },
            { name: "Rooms", id: "#rooms" },
            { name: "Testimonials", id: "#testimonials" },
            { name: "Contact", id: "#contact" }
          ]}
          button={{ text: "Book Now", href: "#contact" }}
        />
      </div>
      <div id="hero" data-section="hero" className={`${manrope.variable}`}>
        <HeroBillboardTestimonial
          title="Welcome to Aloe Travel Lodge"
          description="Discover a tranquil oasis where luxury meets nature. Your perfect escape awaits amidst serene landscapes and unparalleled comfort."
          background={{ variant: "plain" }}
          testimonials={[
            { name: "Sarah J.", handle: "@travelfan", testimonial: "An unforgettable experience! The lodge's charm and hospitality exceeded all expectations. Truly a hidden gem.", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/handsome-welldressed-arabian-man-smoke-cigar-with-glass-whiskey-balcony-pub_627829-5920.jpg?_wi=1", imageAlt: "Sarah J. testimonial" },
            { name: "Mark D.", handle: "@globetrotter", testimonial: "From the stunning views to the impeccable service, every moment at Aloe Travel Lodge was pure bliss. Highly recommend!", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/happy-young-man-shows-thumbs-up-takes-selfie-mobile-phone-poses-near-suitcase-blogger-goes_1258-270583.jpg?_wi=1", imageAlt: "Mark D. testimonial" },
            { name: "Emily R.", handle: "@wanderlust", testimonial: "The rooms are exquisite, the food is divine, and the staff are incredibly welcoming. A truly luxurious retreat.", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/young-stylish-hipster-couple-love-walking-playing-with-dog-tropical-beach_285396-988.jpg?_wi=1", imageAlt: "Emily R. testimonial" },
            { name: "David L.", handle: "@explorer", testimonial: "A perfect blend of adventure and relaxation. The amenities are fantastic, and the natural surroundings are breathtaking.", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/smiling-man-sitting-cafe-table-gesturing_1262-1141.jpg?_wi=1", imageAlt: "David L. testimonial" },
            { name: "Olivia M.", handle: "@vacationer", testimonial: "This lodge is my new happy place. Every detail is thoughtfully crafted for comfort and peace. Can't wait to return!", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/young-female-traveler-enjoying-peace-around-her_23-2148943446.jpg?_wi=1", imageAlt: "Olivia M. testimonial" }
          ]}
          testimonialRotationInterval={5000}
          useInvertedBackground={false}
          tag="Luxury Escapes"
          tagAnimation="slide-up"
          buttons={[
            { text: "Explore Rooms", href: "#rooms" },
            { text: "Book Your Stay", href: "#contact" }
          ]}
          buttonAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/cozy-streets-small-town-south-spain_72229-532.jpg?_wi=1"
          imageAlt="Aloe Travel Lodge exterior at sunset"
          mediaAnimation="opacity"
        />
      </div>
      <div id="about" data-section="about" className={`${manrope.variable}`}>
        <MediaAbout
          title="Your Serene Retreat Awaits"
          description="Aloe Travel Lodge is more than just a place to stay; it's an experience curated for relaxation and rejuvenation. Nestled amidst lush landscapes, our lodge offers a harmonious blend of modern luxury and natural tranquility. We are dedicated to providing personalized service, exquisite dining, and comfortable accommodations to make your stay truly memorable."
          useInvertedBackground={true}
          imageSrc="http://img.b2bpic.net/free-photo/friendly-cheerful-hotel-administrator-taking-guest-feedback-asking-about-their-stay-check-out-process-resort-staff-employees-working-front-desk-check-reception_482257-65130.jpg"
          imageAlt="Elegant interior of Aloe Travel Lodge lobby"
          tag="About Our Lodge"
          buttons={[
            { text: "Learn More", href: "#" },
            { text: "Contact Us", href: "#contact" }
          ]}
        />
      </div>
      <div id="amenities" data-section="amenities" className={`${manrope.variable}`}>
        <FeatureCardNineteen
          features={[
            { tag: "Relaxation", title: "Infinity Pool with Panoramic Views", subtitle: "Dive into serenity", description: "Our breathtaking infinity pool offers stunning panoramic views of the surrounding natural beauty, providing the perfect escape for relaxation.", imageSrc: "http://img.b2bpic.net/free-photo/beautiful-outdoor-infinity-swimming-pool-hotel-resort-with-sea-ocean-view-white-cloud-blue-sky_74190-9029.jpg", imageAlt: "Infinity pool with scenic view" },
            { tag: "Culinary", title: "Gourmet Dining Experiences", subtitle: "Savor exquisite flavors", description: "Indulge in a culinary journey with our gourmet restaurant, offering a menu crafted from local, fresh ingredients and an elegant ambiance.", imageSrc: "http://img.b2bpic.net/free-photo/couple-having-date-together-luxurious-restaurant_23-2150517414.jpg", imageAlt: "Elegant dining area" },
            { tag: "Nature", title: "Lush Tropical Gardens", subtitle: "Explore peaceful pathways", description: "Stroll through our beautifully landscaped tropical gardens, a haven of peace and natural beauty, perfect for a leisurely walk or quiet contemplation.", imageSrc: "http://img.b2bpic.net/free-photo/shanghai-urban-architecture-park_649448-2072.jpg", imageAlt: "Tropical gardens" }
          ]}
          title="Unwind with Our World-Class Amenities"
          description="At Aloe Travel Lodge, every detail is designed for your comfort and enjoyment. Immerse yourself in our exquisite facilities and discover true relaxation."
          textboxLayout="default"
          useInvertedBackground={false}
          tag="Our Offerings"
        />
      </div>
      <div id="rooms" data-section="rooms" className={`${manrope.variable}`}>
        <ProductCardOne
          products={[
            { id: "room-standard", name: "Standard Comfort Room", price: "From $150/night", imageSrc: "http://img.b2bpic.net/free-photo/3d-rendering-beautiful-luxury-dark-wood-european-classic-bedroom-suite-hotel_105762-2164.jpg", imageAlt: "Standard Comfort Room" },
            { id: "room-deluxe", name: "Deluxe View Room", price: "From $220/night", imageSrc: "http://img.b2bpic.net/free-photo/bed-with-canopy_1385-1800.jpg", imageAlt: "Deluxe View Room" },
            { id: "room-suite", name: "Executive Suite", price: "From $350/night", imageSrc: "http://img.b2bpic.net/free-photo/luxury-bedroom-interior-with-rich-furniture-scenic-view-from-walkout-deck_1258-111480.jpg", imageAlt: "Executive Suite" },
            { id: "room-family", name: "Family Haven Suite", price: "From $280/night", imageSrc: "http://img.b2bpic.net/free-photo/full-shot-young-friends-hostel_23-2150598852.jpg", imageAlt: "Family Haven Suite" },
            { id: "room-executive", name: "Business Class Room", price: "From $200/night", imageSrc: "http://img.b2bpic.net/free-photo/businessman-using-digital-tablet-waiting-area_107420-95817.jpg", imageAlt: "Business Class Room" },
            { id: "room-honeymoon", name: "Honeymoon Retreat", price: "From $400/night", imageSrc: "http://img.b2bpic.net/free-photo/man-sitting-bed-using-mobile-phone-with-his-wife-carrying-her-baby_23-2147923005.jpg", imageAlt: "Honeymoon Retreat" }
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          title="Our Luxurious Accommodations"
          description="Choose from our selection of elegantly designed rooms and suites, each offering unparalleled comfort and amenities to ensure a restful stay."
          textboxLayout="default"
          useInvertedBackground={true}
          tag="Rooms & Suites"
        />
      </div>
      <div id="testimonials" data-section="testimonials" className={`${manrope.variable}`}>
        <TestimonialCardTwo
          testimonials={[
            { id: "1", name: "John P.", role: "Frequent Traveler", testimonial: "Aloe Travel Lodge offers the perfect blend of luxury and tranquility. The staff's attention to detail is truly remarkable!", imageSrc: "http://img.b2bpic.net/free-photo/handsome-welldressed-arabian-man-smoke-cigar-with-glass-whiskey-balcony-pub_627829-5920.jpg?_wi=2", imageAlt: "John P." },
            { id: "2", name: "Maria K.", role: "Family Vacationer", testimonial: "Our family had an amazing time. The facilities were excellent, and the serene environment made for a truly relaxing holiday.", imageSrc: "http://img.b2bpic.net/free-photo/happy-young-man-shows-thumbs-up-takes-selfie-mobile-phone-poses-near-suitcase-blogger-goes_1258-270583.jpg?_wi=2", imageAlt: "Maria K." },
            { id: "3", name: "Alex T.", role: "Adventure Seeker", testimonial: "Beyond expectations! The location is stunning, and the lodge provided a fantastic base for exploring the local area.", imageSrc: "http://img.b2bpic.net/free-photo/young-stylish-hipster-couple-love-walking-playing-with-dog-tropical-beach_285396-988.jpg?_wi=2", imageAlt: "Alex T." },
            { id: "4", name: "Jessica L.", role: "Spa Enthusiast", testimonial: "The spa services were incredible. I felt completely rejuvenated. This is definitely my go-to place for wellness retreats.", imageSrc: "http://img.b2bpic.net/free-photo/smiling-man-sitting-cafe-table-gesturing_1262-1141.jpg?_wi=2", imageAlt: "Jessica L." },
            { id: "5", name: "Ben S.", role: "Business Traveller", testimonial: "Even on a business trip, Aloe Travel Lodge felt like a vacation. Professional and peaceful, with everything I needed.", imageSrc: "http://img.b2bpic.net/free-photo/young-female-traveler-enjoying-peace-around-her_23-2148943446.jpg?_wi=2", imageAlt: "Ben S." }
          ]}
          animationType="slide-up"
          title="What Our Guests Say"
          description="Hear directly from those who have experienced the magic of Aloe Travel Lodge."
          textboxLayout="default"
          useInvertedBackground={false}
          tag="Guest Experiences"
        />
      </div>
      <div id="social-proof" data-section="social-proof" className={`${manrope.variable}`}>
        <SocialProofOne
          names={[
            "Global Resorts Group",            "Luxury Travel Network",            "Adventure Escapes",            "Family Getaways Inc.",            "Spa & Wellness Collective",            "Executive Destinations",            "Honeymoon Planners",            "Travel Magazine",            "World Tour Operators"
          ]}
          title="Trusted by Leading Travel Partners"
          description="Our commitment to excellence is recognized by esteemed travel organizations worldwide."
          textboxLayout="default"
          useInvertedBackground={true}
          tag="Partnerships"
        />
      </div>
      <div id="faq" data-section="faq" className={`${manrope.variable}`}>
        <FaqSplitMedia
          faqs={[
            { id: "1", title: "What are the check-in and check-out times?", content: "Check-in is at 3:00 PM, and check-out is at 11:00 AM. Early check-in or late check-out may be available upon request and subject to availability." },
            { id: "2", title: "Do you offer airport transportation?", content: "Yes, we offer complimentary airport shuttle services for our guests. Please inform us of your flight details at least 24 hours prior to your arrival." },
            { id: "3", title: "Are pets allowed at the lodge?", content: "Unfortunately, pets are not permitted at Aloe Travel Lodge to ensure the comfort and safety of all our guests. Service animals are welcome with prior notification." },
            { id: "4", title: "What dining options are available?", content: "We have an on-site gourmet restaurant offering breakfast, lunch, and dinner, featuring local and international cuisine. Room service is also available during operational hours." },
            { id: "5", title: "Do you have Wi-Fi access?", content: "Yes, complimentary high-speed Wi-Fi is available throughout the lodge, including all rooms and common areas, for our guests' convenience." }
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/young-business-owners-preparing-their-store_23-2149300882.jpg"
          imageAlt="Lodge reception desk"
          mediaAnimation="opacity"
          mediaPosition="right"
          title="Frequently Asked Questions"
          description="Find quick answers to common inquiries about your stay at Aloe Travel Lodge."
          faqsAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          tag="Helpful Information"
        />
      </div>
      <div id="contact" data-section="contact" className={`${manrope.variable}`}>
        <ContactSplitForm
          title="Connect with Aloe Travel Lodge"
          description="Have questions or ready to book your dream getaway? Reach out to us, and our team will be delighted to assist you."
          inputs={[
            { name: "name", type: "text", placeholder: "Your Name", required: true },
            { name: "email", type: "email", placeholder: "Your Email", required: true }
          ]}
          textarea={{ name: "message", placeholder: "Your Message", rows: 4, required: true }}
          useInvertedBackground={true}
          imageSrc="http://img.b2bpic.net/free-photo/cozy-streets-small-town-south-spain_72229-532.jpg?_wi=2"
          imageAlt="Exterior of Aloe Travel Lodge"
          mediaAnimation="opacity"
          mediaPosition="left"
          buttonText="Send Inquiry"
        />
      </div>
      <div id="footer" data-section="footer" className={`${manrope.variable}`}>
        <FooterLogoReveal
          logoText="Aloe Travel Lodge"
          leftLink={{ text: "Privacy Policy", href: "#" }}
          rightLink={{ text: "Terms of Service", href: "#" }}
        />
      </div>
    </ThemeProvider>
  );
}
