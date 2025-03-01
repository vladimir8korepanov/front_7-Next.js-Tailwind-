'use client';

import Image from "next/image";
import Link from "next/link";

const Home = () => {
    return (
        <div className="relative min-h-screen bg-black text-white overflow-hidden">

            <div className="absolute inset-0 z-0">    
                <Image 
                    src={"/images/about_background.jpg"}
                    alt="О нашем проекте'" // Добавлен атрибут alt
                    fill
                    className="opacity-50 object-cover"
                    sizes="100vw"
                    priority
                />
            </div>

            {/* Полупрозрачный оверлей */}
            <div className="absolute inset-5 bg-black/50 z-10"></div>

            <div className="relative z-20 p-4 sm:p-8 text-center">
                <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-center py-9 mb-4 sm:mb-6 animate-fade-in">
                    О нас
                </h1>

                <div className="max-w-2xl mx-auto space-y-4">    
                    <p className="text-sm sm:text-base md:text-lg text-gray-200 animate-fade-in">
                        Мы - команда энтузиастов, увлеченных дрифтом и японскими автомобилями. Наша цель - собрать лучшие машины JDM, которые стали легендами в мире автоспорта.
                    </p>
                    <p  className="text-sm sm:text-base md:text-lg text-gray-200 animate-fade-in">
                        Здесь вы найдете подробную информацию о каждой модели, ее истории и технических характеристиках.
                    </p>
                    <p className="text-sm sm:text-base md:text-lg text-gray-200 animate-fade-in">
                        Присоединяйся к нашему сообществу и узнавайте больше о мире дрифта!
                    </p>
                </div>
            </div>

            <div className="fixed bottom-6 right-6 z-30">
                <Link
                    href="/"
                    className="inline-flex items-center gap-1 px-4 py-2 bg-glass-panel backdrop-blur-sm text-white rounded-lg hover:bg-glass-panel/50 transition-all duration-300 shadow-drift-card hover:shadow-button-hover"
                    aria-label="Вернуться"
                >
                    <span aria-hidden="true">←</span>
                    Вернуться   
                </Link>
            </div>
        </div>
    );
}

export default Home;