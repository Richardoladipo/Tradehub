import React from 'react';
import Navbar from '@/src/components/navbar';
import Upbar from '@/src/components/upbar';

import Footer from '@/src/components/footer';
import ProductCard from '@/src/components/productcard'; // exact case matters

export default function HeroSection() {
  const icons = [
    {
      src: "/icon/like.png",
      alt: "Like",
      
      // you can also attach metadata here if you wish (not required by ProductCard)
    },
    { src: "/icon/forward.png", alt: "Share" },
    { src: "/icon/rate.png", alt: "Favorite"},
    { src: "/icon/chat.png", alt: "Comment" },
    { src: "/icon/share.png", alt: "Forward" },
  ];
  return (
    <>
      {' '}
      <Navbar />
      <Upbar />
      <section className="ml-20">
        

        <div className=" bg-white ml-20">
          <div className="max-w-4xl ">
            {' '}
            {/* ml-20 moves the card to the right */}
            <ProductCard
              avatar="/icon/avatar.png"
              title=""
              description="I need a smaller one, any willing to swap for this large power vacuum, still in good condition."
              image="/image/vaccume.png"
              icons={icons}
              size="small"
            />
          </div>
          <div>
            <ProductCard
              avatar="/icon/avatar.png"
              title=""
              description="Just realised that i don,t need this anymore, anyone willing to swap for a bike."
              image="/image/fan.png"
              icons={icons}
              size="small"
            />
          </div>
        </div>
        <Footer />
      </section>
    </>
  );
}
