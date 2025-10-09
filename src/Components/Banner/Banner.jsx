import React from "react";
import heroImg from "../../assets/hero.png";
import apple from "../../assets/appleStore.jpeg"
import playStore from "../../assets/Playstorelogo.jpg"
import { Link } from "react-router";
const Banner = () => {
    return (
        <section className="bg-gray-50 py-16 flex flex-col items-center text-center relative overflow-hidden">
            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-800">
                We Build <span className="text-purple-600">Productive</span> Apps
            </h1>

            {/* Description */}
            <p className="mt-6 max-w-2xl text-gray-600 leading-relaxed">
                At <span className="font-semibold">HERO.IO</span>, we craft innovative apps designed to make everyday life
                simpler, smarter, and more exciting. Our goal is to turn your ideas into digital
                experiences that truly make an impact.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap justify-center gap-4 mt-8">
                <Link to='https://play.google.com/'>
                    <button className="flex items-center gap-2 bg-white border px-5 py-2 rounded-md shadow hover:shadow-lg transition">
                        <img src={playStore} alt="Google Play" className="w-5 h-5" />
                        <span className="font-medium">Google Play</span>
                    </button>
                </Link>
                <Link to='https://www.apple.com/app-store/'>
                    <button className="flex items-center gap-2 bg-white border px-5 py-2 rounded-md shadow hover:shadow-lg transition">
                        <img src={apple} alt="App Store" className="w-5 h-5" />
                        <span className="font-medium">App Store</span>
                    </button>
                </Link>
            </div>

            {/* Main Hero Image */}
            <div className="relative mt-12 flex justify-center">
                <img
                    src={heroImg}
                    alt="App Mockup"
                    className="w-64 sm:w-80 md:w-96 drop-shadow-2xl z-10"
                />
            </div>
            <section class="flex justify-center">
                <div class="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] rounded-2xl p-10 md:p-16 text-center shadow-lg flex flex-col items-center gap-5">
                    <h3 class="text-white text-4xl font-bold  mb-5">
                        Trusted by Millions, Built for You
                    </h3>
                    <div class="flex flex-col md:flex-row gap-8 md:gap-16">
                        <div class="flex flex-col items-center">
                            <p class="text-lg text-white">Total Downlaods </p>
                            <p class="text-6xl font-bold text-white mb-1">29.6M</p>
                            <p class="text-lg text-white">21 % More then Last Month</p>
                        </div>
                        <div class="flex flex-col items-center">
                            <p class="text-lg text-white">Total Reviews </p>
                            <p class="text-6xl font-bold text-white mb-1">906K</p>
                            <p class="text-lg text-white">46% More Then Last Month</p>
                        </div>
                        <div class="flex flex-col items-center">
                            <p class="text-lg text-white">Active Apps </p>
                            <p class="text-6xl font-bold text-white mb-1">132+</p>
                            <p class="text-lg text-white">31 More Will Lanch </p>
                        </div>
                    </div>
                </div>
            </section>

        </section>
    );
};

export default Banner;
