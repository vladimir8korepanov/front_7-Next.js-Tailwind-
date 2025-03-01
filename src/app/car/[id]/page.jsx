'use client';

import { useParams } from "next/navigation";
import { useSelector } from "react-redux";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import '../../../styles/globals.css';

const Car = () => {
    const cars = useSelector((state) => state.cars);
    const params = useParams();
    const {id} = params || {};
    const car = cars.find((c) => c.id == id);
    const [videoError,setVideoError] = useState(false);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
        return () => setIsMounted(false);

    }, []);

    if (!car) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-black p-4 text-center">
                    <h2 className="text-2xl sm:text-3xl mb-6 text-red-400 animate-pulse">
                        Автомобиль не найден!
                    </h2>
                    <Link
                    href="/"
                    className="px-6 py-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition-all
                    text-white text-sm sm:text-base font-medium shadow-drift-card hover:shadow-button-hover transform hover:-translate-y-0.5"
                    >
                        Вернуться на главную
                    </Link>
            </div>
        );        
    }

    return (
        <div className="relative min-h-screen bg-black text-gray-200 overflow-hidden">

            {/* Фоновое изображение с ленивой загрузкой */}
            <div className="absolute inset-0 z-0">    
                <Image 
                    src={car.image}
                    alt={`Изображение - ${car.name}`}
                    fill
                    className="opacity-50 object-cover blur-sm"
                    sizes="(max-width:768px) 100vw, 50vw"
                    priority
                    quality={80}
                />
            </div>

            {/* Полупрозрачный градиент */}
            <div className="fixed inset-5 z-10 bg-gradient-to-b from-black/80 via-black/50 to-black/30"/>

            {/* Контент(описание) */}
            <main className="relative z-20 p-4 sm:p-8 mx-auto space-y-3">
                {/* Заголовок */}
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-tanako text-center  bg-gradient-to-r from-red-500 to-green-500 bg-clip-text text-transparent animate-fade-in">
                    {car.name}
                </h1>

                {/* Описание */}
                <section className="prose prose-invert max-w-8xl mx-auto text-lg bg-glass-panel backdrop-blur-sm p-6 animate-slide-up">
                    <p className="leading-relaxed text-gray-300">
                        {car.description}
                    </p>
                </section>

                {/* Видео c обработкой ошибок*/}
                <section className="relative h-64 sm:h-80 w-full overflow-hidden border border-gray-700/50 animate-fade-in">
                        {videoError ? (
                            <div className="h-full flex flex-col items-center justify-center gap-4 bg-gray-900/50 text-red-400 p-6 text-center">
                                <span className="text-4xl">⚠️</span>
                                <p>Видео временно недоступно</p>
                                <button
                                    onClick={() => setVideoError(false)}
                                    className="text-sm px-4 py-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
                                >
                                    Попробовать снова
                                </button>
                            </div>

                        ) : (                           
                            <video
                                autoPlay
                                loop
                                muted
                                playsInline
                                className="w-full h-full object-cover"
                                onError={() => setVideoError(true)}
                                preload="metadata"
                                aria-label={`Видео: ${car.name} в действии`}
                            >
                                <source src={car.video} type="video/mp4" />
                                Ваш браузер не поддерживает видео
                            </video>
                        )}
                        
                </section>

                {/* Характеристики */}
                <section className="bg-glass-panel backdrop-blur-sm p-6 sm:p-8 mt-6 text-center shadow-drift-card animate-fade-in">
                    <h2 className="text-2xl sm:text-3xl font-bold mb-6">Характеристики</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm sm:text-base">
                        {Object.entries(car.specs).map(([key, value]) => (
                            <div 
                                key={key}
                                className="flex justify-between items-center p-3 sm:p-4 bg-black/20  hover:bg-black/60 transition-colors"
                            >
                                <span className="font-semibold text-gray-300">
                                    {key}:
                                </span>
                                <span className="font-medium text-white">
                                    {value}
                                </span>
                            </div>
                        ))}
                    </div>
                </section>

            </main>
            
            {/* Кнопка "Вернуться" */}
            <nav className="fixed bottom-6 right-6 z-30">
                <Link
                    href="/"
                    className="inline-flex items-center gap-1 px-4 py-2 bg-glass-panel backdrop-blur-sm text-white rounded-lg hover:bg-glass-panel/50 transition-all duration-300 shadow-drift-card hover:shadow-button-hover backdreop-blur-sm"
                    aria-label="Вернуться к списку автомобилей"
                >
                    <span aria-hidden="true">←</span>
                    На главную
                </Link>
            </nav>
        </div>
    );
}

export default Car;