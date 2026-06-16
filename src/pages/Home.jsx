import React from 'react';
import HeroSection from '../components/home/HeroSection';
import ShopByCategory from '../components/home/ShopByCategory';
import WhyChooseUs from '../components/home/WhyChooseUs';
import ScienceSection from '../components/home/ScienceSection';
import TestimonialsSection from '../components/home/TestimonialSection';
import FAQSection from '../components/home/FAQSection';
import CTABanner from '../components/home/CTABanner';
import BlogSection from '../components/home/BlogSection';

export default function Home() {
  return (
    <div>
      <HeroSection />
      <ShopByCategory />
      <WhyChooseUs />
      <ScienceSection />
      <TestimonialsSection />
      <FAQSection />
      <BlogSection />
      <CTABanner />
    </div>
  );
}