import Image from 'next/image';
import CategoryTabs from '@/src/components/CategoryTab';

const categories = [
  { id: 'laptop', image: '/image/laptop.png' },
  { id: 'watch',  image: '/image/watch.png' },
  { id: 'shoes',  image: '/image/shoe.png' },
  { id: 'phone',  image: '/image/phone.png' },
  { id: 'shirt',  image: '/image/shirt.png' }
];

export default function ToppicksWider() {
  return (
    <div className="w-full bg-white py-6">
      <div className="max-w-full mx-auto px-4">
        <h2 className='text-black font-extrabold text-2xl pl-16'>Top picks for Nigeria</h2>

        <div className="ml-12 flex items-center overflow-visible mt-12">
          {categories.map((c, i) => (
            <div
              key={c.id}
              className={`${i === 0 ? '' : '-ml-10'} relative w-56 h-40 md:w-72 md:h-48`}
              style={{ zIndex: 10 + i }}
            >
              <div className="rounded-xl w-full h-full overflow-hidden shadow-lg flex items-center justify-center">
                <Image
                  src={c.image}
                  alt={c.id}
                  width={1200}  
                  height={800}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          ))}
        </div>

        <div>
          <CategoryTabs />
        </div>
      </div>
    </div>
  );
}