'use client';

import Link from "next/link";
import Image from "next/image";
import { useSelector } from "react-redux";

const Home = () => {
  const cars = useSelector((state) => state.cars);

  return (
    <div className='relative min-h-screen overflow-auto'>
      {/* Видео фон с Fallback */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className=" w-full h-full object-cover"
        >
          <source src="/videos/background.mp4" type="video/mp4" /> // Для оптимизации можно в формате webm
          <Image
            src="/images/fallback-bg.jpg"
            alt="Фон дрифта"
            fill
            className="object-cover"
          />
        </video>
      </div>

      {/* Полупрозрачный оверлей */}
      <div className="absolute inset-5 bg-black/60 z-10"></div>
      
      {/* Контент */}
      <div className="relative z-20 p-4 sm:p-8 font-tanako">
        {/* Заголовок */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl text-white text-center mb-6">
          Top drift car
        </h1> 

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {cars.map((car) => (
            <li 
              key={car.id}
              className="bg-white bg-opacity-20 rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:scale-105 group"
            >
              <Link 
                href={`/car/${car.id}`} 
                className="block group h-40 sm:h-48 w-full"
              >
                {/* Контейнер для изображения и текста */}
                <div className="relative h-48 w-full overflow-hidden">
                  <Image 
                    src={car.image}
                    alt={car.name}
                    fill 
                    className="object-cover transition-transform duration-300 group-hover:scale-110 brightness-75 group-hover:brightness-100"
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" // Best practice
                  />

                  <div className="absolute bottom-2 left-2 bg-black bg-opacity-60 px-2 py-1 rounded text-white text-sm sm:text-3xl opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
                    {car.name}
                  </div>
                </div>  
              </Link>
            </li>
          ))}
        </ul>

        <div className="fixed bottom-5 right-4 z-30">
          <Link 
            href="/about"
            className="inline-flex items-center gap-1 px-4 py-2 bg-white/10 backdrop-blur-sm text-white rounded-lg hover:bg-white/20 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            О нас
          </Link>
        </div>
      </div>   
    </div>
  );
}

export default Home;
