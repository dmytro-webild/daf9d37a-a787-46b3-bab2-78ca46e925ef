"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import AboutMetric from '@/components/sections/about/AboutMetric';
import BlogCardThree from '@/components/sections/blog/BlogCardThree';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardSeven from '@/components/sections/feature/FeatureCardSeven';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroSplitDualMedia from '@/components/sections/hero/HeroSplitDualMedia';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import { Coffee, Users, Wifi } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="small"
        sizing="largeSmall"
        background="aurora"
        cardStyle="glass-depth"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="layered"
        headingFontWeight="bold"
    >
      <ReactLenis root>
        <div id="nav" data-section="nav">
            <NavbarStyleCentered
            navItems={[
              { name: "Home", id: "hero" },
              { name: "About", id: "about" },
              { name: "Shops", id: "shops" },
              { name: "Contact", id: "contact" },
            ]}
            brandName="Samoa Coffee Work"
          />
        </div>

        <div id="hero" data-section="hero">
            <HeroSplitDualMedia
            background={{ variant: "plain" }}
            title="Deep Work in Paradise"
            description="Discover the most quiet, reliable, and inspiring coffee shops across Tualauta and Iliili Asuemu for your productive sessions."
            tag="Coffee & Focus"
            mediaItems={[
              { imageSrc: "http://img.b2bpic.net/free-photo/top-view-coffee-cookies_23-2148571119.jpg", imageAlt: "cozy coffee shop interior warm lighting" },
              { imageSrc: "http://img.b2bpic.net/free-photo/black-wedding-background-restaurant-tableware_1203-3980.jpg", imageAlt: "bright cafe workspace window view" }
            ]}
            mediaAnimation="slide-up"
            rating={5}
            ratingText="Trusted by 500+ remote workers"
          />
        </div>

        <div id="about" data-section="about">
            <AboutMetric
            useInvertedBackground={false}
            title="Quality Workspace Metrics"
            metrics={[
              { icon: Wifi, label: "Reliable Wi-Fi", value: "100%" },
              { icon: Coffee, label: "Local Beans", value: "20+" },
              { icon: Users, label: "Quiet Zones", value: "15" }
            ]}
            metricsAnimation="blur-reveal"
          />
        </div>

        <div id="shops" data-section="shops">
            <ProductCardTwo
            animationType="slide-up"
            textboxLayout="split-description"
            gridVariant="uniform-all-items-equal"
            useInvertedBackground={false}
            products={[
              { id: "s1", brand: "Tualauta", name: "Island Brew Studio", price: "$$$", rating: 5, reviewCount: "120 reviews", imageSrc: "http://img.b2bpic.net/free-photo/table-ready-lunch_1162-65.jpg" },
              { id: "s2", brand: "Leasina", name: "Quiet Haven Cafe", price: "$$", rating: 4, reviewCount: "85 reviews", imageSrc: "http://img.b2bpic.net/free-photo/professional-artisan-job-workshop_23-2148801581.jpg" },
              { id: "s3", brand: "Iliili", name: "Zen Bean Workspace", price: "$$", rating: 5, reviewCount: "95 reviews", imageSrc: "http://img.b2bpic.net/free-photo/photo-concentrated-readhead-bearded-businessman-reading-contract-sitting-cafeteria_171337-9893.jpg" }
            ]}
            title="Top Recommended Spots"
            description="Curated selection of coffee shops in Iliili Asuemu and surroundings optimized for deep work."
          />
        </div>

        <div id="features" data-section="features">
            <FeatureCardSeven
            animationType="slide-up"
            textboxLayout="split"
            useInvertedBackground={false}
            features={[
              { title: "Ultra-Fast Wi-Fi", description: "High-speed connection guaranteed for all your video calls.", imageSrc: "http://img.b2bpic.net/free-photo/cocktail-wooden-table-restaurant_23-2147936121.jpg", imageAlt: "modern coffee shop interior" },
              { title: "Ergonomic Comfort", description: "Tables and chairs designed for long-term comfort.", imageSrc: "http://img.b2bpic.net/free-photo/hands-african-american-woman-yellow-dreess-with-cup-cappuccino_627829-12947.jpg", imageAlt: "bright cafe workspace window view" }
            ]}
            title="Why Work Here?"
            description="We evaluate based on essential criteria for professionals looking for concentration and comfort."
          />
        </div>

        <div id="testimonials" data-section="testimonials">
            <TestimonialCardSix
            animationType="slide-up"
            textboxLayout="split"
            useInvertedBackground={false}
            testimonials={[
              { id: "t1", name: "Sarah Miller", handle: "@sarahworks", testimonial: "The best spot in Tualauta to get deep work done during the day.", imageSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-blond-female-model-showing-thumbs-up-sitting-with-laptop-study-material_1258-205399.jpg" },
              { id: "t2", name: "David Chen", handle: "@davecodes", testimonial: "Excellent internet and the coffee is truly locally sourced and rich.", imageSrc: "http://img.b2bpic.net/free-photo/bearded-freelancer-connecting-wireless-network-via-laptop-thoughtful-man-working-notebook-while-sitting-wooden-table-modern-coffee-shop-interior-student-reading-book-cafe_273609-1943.jpg" }
            ]}
            title="Community Voices"
            description="Hear from locals and visitors alike on their favorite productive coffee spots."
          />
        </div>

        <div id="faq" data-section="faq">
            <FaqDouble
            textboxLayout="split"
            useInvertedBackground={false}
            faqs={[
              { id: "q1", title: "Are power outlets always available?", content: "Most of our selected shops prioritize workspaces with easy access to power outlets." },
              { id: "q2", title: "How do you rate these shops?", content: "We visit each location personally to test Wi-Fi, noise levels, and comfort." }
            ]}
            title="Common Questions"
            description="Have questions about our selection or locations? Here are some quick answers."
            faqsAnimation="slide-up"
          />
        </div>

        <div id="blog" data-section="blog">
            <BlogCardThree
            animationType="slide-up"
            textboxLayout="split"
            useInvertedBackground={false}
            title="Productivity Insights"
            description="Tips for getting the most out of your cafe working sessions."
            blogs={[
              { id: "b1", category: "Guide", title: "Mastering Deep Work in Cafes", excerpt: "How to stay focused amid distractions.", imageSrc: "http://img.b2bpic.net/free-photo/laptop-with-notepad-cafe-table_23-2147962616.jpg", authorName: "Admin", authorAvatar: "http://img.b2bpic.net/free-photo/happy-businesswoman-talking-smartphone-while-holding-glass-chocolate-milkshake-restaurant_23-2147970873.jpg", date: "Jan 10, 2025" },
              { id: "b2", category: "Tips", title: "Best Times for Quiet Coffee", excerpt: "The quietest hours in Tualauta shops.", imageSrc: "http://img.b2bpic.net/free-photo/interior-nice-bar_23-2147897025.jpg", authorName: "Admin", authorAvatar: "http://img.b2bpic.net/free-photo/working-woman-cafe-using-laptop-studying-remotely-freelancing-from-restaurant-drinking-coffee_1258-199157.jpg", date: "Jan 12, 2025" }
            ]}
          />
        </div>

        <div id="contact" data-section="contact">
            <ContactCenter
            useInvertedBackground={false}
            background={{ variant: "plain" }}
            tag="Newsletter"
            title="Stay Updated"
            description="Join our newsletter for weekly updates on the best quiet spots."
          />
        </div>

        <div id="footer" data-section="footer">
            <FooterBaseCard
            logoText="Samoa Coffee Work"
            columns={[
              { title: "Links", items: [{ label: "Home", href: "#hero" }, { label: "Shops", href: "#shops" }, { label: "Contact", href: "#contact" }] },
              { title: "Legal", items: [{ label: "Privacy Policy", href: "#" }, { label: "Terms of Service", href: "#" }] }
            ]}
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
