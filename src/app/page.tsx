"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import TextAbout from '@/components/sections/about/TextAbout';
import BlogCardThree from '@/components/sections/blog/BlogCardThree';
import ContactText from '@/components/sections/contact/ContactText';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardThree from '@/components/sections/feature/featureCardThree/FeatureCardThree';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroSplitDoubleCarousel from '@/components/sections/hero/HeroSplitDoubleCarousel';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import { MapPin, BookOpen } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="medium"
        sizing="medium"
        background="noise"
        cardStyle="glass-elevated"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="solid"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
        <div id="nav" data-section="nav">
          <NavbarStyleFullscreen
            navItems={[
              { name: "Home", id: "hero" },
              { name: "Shops", id: "shops" },
              { name: "Contact", id: "contact" },
            ]}
            brandName="DeepWork Coffee"
          />
        </div>

        <div id="hero" data-section="hero">
          <HeroSplitDoubleCarousel
            title="Find Your Perfect Flow"
            description="Discover the best coffee shops for deep work across American Samoa. Quiet, reliable, and inspiring."
            background={{ variant: "sparkles-gradient" }}
            tag="Concentration First"
            tagIcon={MapPin}
            leftCarouselItems={[
              { imageSrc: "http://img.b2bpic.net/free-photo/top-view-coffee-cookies_23-2148571119.jpg?_wi=1" },
              { imageSrc: "http://img.b2bpic.net/free-photo/laptop-with-notepad-cafe-table_23-2147962616.jpg?_wi=1" }
            ]}
            rightCarouselItems={[
              { imageSrc: "http://img.b2bpic.net/free-photo/professional-artisan-job-workshop_23-2148801581.jpg?_wi=1" },
              { imageSrc: "http://img.b2bpic.net/free-photo/table-ready-lunch_1162-65.jpg?_wi=1" }
            ]}
          />
        </div>

        <div id="about" data-section="about">
          <TextAbout
            title="We curate spaces where productivity meets the perfect cup of coffee."
            tag="Our Philosophy"
            useInvertedBackground={false}
          />
        </div>

        <div id="shops" data-section="shops">
          <ProductCardFour
            title="Curated Workspaces"
            description="Only shops with proven Wi-Fi and quiet environments make our list."
            gridVariant="asymmetric-60-wide-40-narrow"
            animationType="blur-reveal"
            textboxLayout="split"
            useInvertedBackground={false}
            products={[
              { id: "s1", name: "Island Brew Studio", price: "$$ - Reliable Wi-Fi", variant: "Open", imageSrc: "http://img.b2bpic.net/free-photo/table-ready-lunch_1162-65.jpg?_wi=2" },
              { id: "s2", name: "Zen Bean Cafe", price: "$$$ - Silent Zone", variant: "Quiet", imageSrc: "http://img.b2bpic.net/free-photo/photo-concentrated-readhead-bearded-businessman-reading-contract-sitting-cafeteria_171337-9893.jpg" }
            ]}
          />
        </div>

        <div id="features" data-section="features">
          <FeatureCardThree
            title="What We Evaluate"
            description="Our criteria ensures that every recommended shop is perfect for deep work."
            gridVariant="four-items-2x2-equal-grid"
            animationType="slide-up"
            textboxLayout="inline-image"
            useInvertedBackground={false}
            features={[
              { title: "High Speed Wi-Fi", description: "Consistent, fiber-grade internet access.", imageSrc: "http://img.b2bpic.net/free-photo/interior-nice-bar_23-2147897025.jpg?_wi=1" },
              { title: "Locally Roasted", description: "Fresh beans from the best local roasters.", imageSrc: "http://img.b2bpic.net/free-photo/top-view-coffee-cookies_23-2148571119.jpg?_wi=2" },
              { title: "Ergonomics", description: "Comfortable seating for hours of focus.", imageSrc: "http://img.b2bpic.net/free-photo/laptop-with-notepad-cafe-table_23-2147962616.jpg?_wi=2" },
              { title: "Quiet Atmosphere", description: "Low noise, low traffic environments.", imageSrc: "http://img.b2bpic.net/free-photo/professional-artisan-job-workshop_23-2148801581.jpg?_wi=2" }
            ]}
          />
        </div>

        <div id="testimonials" data-section="testimonials">
          <TestimonialCardTwo
            title="What Workers Say"
            description="Success stories from our community."
            animationType="blur-reveal"
            textboxLayout="split"
            useInvertedBackground={false}
            testimonials={[
              { id: "t1", name: "Alex R.", role: "Remote Developer", testimonial: "I doubled my output in just one week by finding this spot. The quiet zone is a game changer!", icon: BookOpen }
            ]}
          />
        </div>

        <div id="faq" data-section="faq">
          <FaqSplitMedia
            title="Work-From-Cafe FAQs"
            faqs={[
              { id: "q1", title: "How is Wi-Fi speed verified?", content: "We perform speed tests at peak and off-peak hours." },
              { id: "q2", title: "Are these family friendly?", content: "We highlight the 'Deep Work' friendly shops, which are often quieter." }
            ]}
            description="Everything you need to know."
            imageSrc="http://img.b2bpic.net/free-photo/interior-nice-bar_23-2147897025.jpg?_wi=2"
            faqsAnimation="slide-up"
            textboxLayout="split"
            useInvertedBackground={false}
          />
        </div>

        <div id="blog" data-section="blog">
          <BlogCardThree
            title="Productivity Tips"
            description="Insights into maintaining focus while working from public spaces."
            animationType="blur-reveal"
            textboxLayout="split"
            useInvertedBackground={false}
            blogs={[
              { id: "b1", category: "Guide", title: "Deep Work Techniques", excerpt: "How to block distractions anywhere.", imageSrc: "http://img.b2bpic.net/free-photo/interior-nice-bar_23-2147897025.jpg?_wi=3", authorName: "Admin", authorAvatar: "", date: "Jan 2025" }
            ]}
          />
        </div>

        <div id="contact" data-section="contact">
          <ContactText
            text="Found a new quiet spot? Tell us about your favorite hidden gem for deep work."
            buttons={[{ text: "Submit a Location", href: "#contact" }]}
            background={{ variant: "sparkles-gradient" }}
            useInvertedBackground={false}
          />
        </div>

        <div id="footer" data-section="footer">
          <FooterBaseCard
            logoText="DeepWork Coffee"
            columns={[
              { title: "Links", items: [{ label: "Home", href: "#hero" }, { label: "Shops", href: "#shops" }] },
              { title: "Support", items: [{ label: "Privacy", href: "#" }, { label: "Contact", href: "#contact" }] }
            ]}
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
