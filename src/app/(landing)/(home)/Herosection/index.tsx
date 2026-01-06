import Image from 'next/image';
import Navbar from '../../../../components/navbar';
import Sidenav from '../../../../components/sidenav';
import Upbar from '../../../../components/upbar';


export default function Find() {
  const categories = [
    { id: 'games', label: 'GAMES', image: '/image/laptop.png' },
    { id: 'kitchen', label: 'KITCHEN', image: '/image/pot.png' },
    { id: 'cars', label: 'CARS', image: '/image/cars.png' }
  ];

  return (
    <>
      <Navbar />
      <Upbar />
      <Sidenav />

      <section className="bg-linear-to-br from-[#1a0066] to-[#3d005c]  pt-35 relative overflow-hidden w-full h-120">
        <div className="w-full bg-white rounded-lg shadow-md overflow-hidden mb-4 md:mb-5 h-25 md:h-3.5" />

        <div
          className="pt-3 grid gap-4 md:gap-5 mb-4 md:mb-5 max-w-full"
          style={{
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))'
          }}
        >
          {categories.map((category) => (
            <div
              key={category.id}
              className="flex flex-col items-center cursor-pointer transition-transform duration-200 ease-in-out hover:-translate-y-1"
            >
              <Image
                src={category.image}
                alt={category.label}
                width={140}
                height={140}
                className="w-25 h-25 md:w-35 md:h-35 rounded-xl object-cover shadow-lg mb-2"
              />
              <p className="text-white text-xs md:text-sm font-semibold text-center m-0">
                {category.label}
              </p>
            </div>
          ))}
        </div>   
      </section>
    </>
  );
}
