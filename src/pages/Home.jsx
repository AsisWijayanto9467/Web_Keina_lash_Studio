import React from 'react';
import Hero from '../components/Home/Hero';
import FeaturedTreatment from '../components/Home/FeaturedTreatment';
import AboutPreview from '../components/Home/AboutPreview';
import GalleryPreview from '../components/Home/GalleryPreview';
import Testimonials from '../components/Home/Testimonials';

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedTreatment />
      <div id="about">
        <AboutPreview />
      </div>
      <div id="gallery">
        <GalleryPreview />
      </div>
      <Testimonials />
    </>
  );
}