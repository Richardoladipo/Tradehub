
import Navbar from '@/src/components/navbar';
import Upbar from '@/src/components/upbar';
import Footer from '@/src/components/footer';
import AuctionCard from '@/src/components/AuctionCard';



export default function HeroSection() {
    
  return (
    <>
      {' '}
      <Navbar />
      <Upbar />
      <section className="pl-20 pt-30">
        <div>
            <AuctionCard 
            auctionId='user001'
            initialImage="/image/HP G6 ELITEBOOK.png"
            socketUrl="http://localhost:3000/Auction" // replace with your socket server URL
            showControls={true}
            className="max-w-4xl pl-20 "
          />
        </div>
        <Footer />
      </section>
    </>
  );
}
