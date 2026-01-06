import React from 'react';
import Navbar from '@/src/components/navbar';
import Upbar from '@/src/components/upbar';
import Sidenav from '@/src/components/sidenav';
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
              title="HP G6 ELITEBOOK GEN7 2025"
              description=""
              image="/image/HP G6 ELITEBOOK.png"
              icons={icons}
              size="small"
            />
          </div>
          <div>
            <ProductCard
              avatar="/icon/avatar.png"
              title="2021 Elantra Sharp"
              description="New styling, abundance of safety features, fuel-efficient engine choices"
              image="/image/cars.png"
              icons={icons}
              size="small"
            />
          </div>
          <div>
            <ProductCard
              avatar="/icon/avatar.png"
              title=""
              description="If you‘re interested in any furniture message me"
              image="/image/chairs.png"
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
