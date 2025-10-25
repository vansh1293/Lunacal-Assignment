"use client";
import type React from "react";
import { useState, useRef } from "react";
import { HelpCircle, ChevronLeft, ChevronRight } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";

export default function SalesProfileUI() {
  const [activeTab, setActiveTab] = useState<string>("about");
  const [images, setImages] = useState<string[]>([
    "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1618172193622-ae2d025f4032?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1618004652321-13a63e576b80?w=400&h=300&fit=crop",
  ]);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();

  const handleAddImage = () => fileInputRef.current?.click();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const fileList = e.target.files;
    if (!fileList || fileList.length === 0) return;

    const files = Array.from(fileList);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          setImages((prev) => [...prev, reader.result as string]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const AnimatedCarouselImage = ({ img, idx }: { img: string; idx: number }) => (
    <CarouselItem
      key={idx}
      className="basis-[calc(33.333%-11px)] md:basis-[calc(50%-10px)] sm:basis-full"
    >
      <div className="aspect-square rounded-3xl overflow-hidden cursor-pointer grayscale hover:grayscale-0 transition-all duration-300">
        <img
          src={img}
          alt={`Gallery ${idx + 1}`}
          className="w-full h-full object-cover"
        />
      </div>
    </CarouselItem>
  );

  return (
    <div className="min-h-screen bg-[#000000] flex items-center justify-center">
      <div
        className="w-full flex flex-col lg:flex-row rounded-[32px] overflow-hidden"
        style={{ minHeight: "85vh" }}
      >
        {/* LEFT SIDE PANEL */}
        <div className="hidden lg:flex lg:w-1/2 items-center justify-center bg-[#272C30] relative">
          <div className="relative rounded-[24px] p-10 w-[80%] h-[85%] flex items-center justify-center text-[#b8b8b8] text-center bg-[#5d5e5f] border border-[#0d64aa] shadow-[0_0_18px_rgba(255,255,255,0.05)]">
            <div
              className="absolute inset-0 rounded-[24px] pointer-events-none"
              style={{
                boxShadow:
                  "0 0 16px rgba(255,255,255,0.06), inset 0 0 8px rgba(255,255,255,0.04)",
              }}
            />
          </div>
        </div>

        {/* RIGHT SIDE CONTENT */}
        <div className="w-full lg:w-1/2 flex items-start justify-start pt-[60px] sm:pt-[75px] pb-16 sm:pb-20 px-5 sm:px-10 md:px-16 bg-[#272C30]">
          <div className="w-full max-w-[720px] flex flex-col gap-8 sm:gap-10">
            {/* About Tabs Widget */}
            <div className="space-y-6 bg-[#363C44] rounded-[20px] px-5 sm:px-7 py-6 sm:py-7 shadow-[8px_10px_28px_rgba(0,0,0,0.4)]">
              <div className="flex flex-wrap items-center gap-4 sm:gap-8">
                <div className="w-[42px] h-[42px] sm:w-[46px] sm:h-[46px] rounded-full bg-[#52565c] flex items-center justify-center shrink-0 shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)]">
                  <HelpCircle className="w-[16px] h-[16px] sm:w-[18px] sm:h-[18px] text-[#787b80]" />
                </div>

                <div className="flex items-center flex-wrap gap-2 bg-[#151617] rounded-full p-[5px] shadow-[inset_0_6px_14px_rgba(0,0,0,0.6)]">
                  {["about", "experiences", "recommended"].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-[18px] sm:px-[22px] py-[7px] sm:py-[9px] rounded-full text-[12px] sm:text-[13px] font-medium whitespace-nowrap transition-all duration-300 ${
                        activeTab === tab
                          ? "bg-[#1f2123] text-white shadow-[0_8px_24px_rgba(0,0,0,0.6)]"
                          : "text-[#a1a3a5] hover:text-zinc-200"
                      }`}
                    >
                      {tab === "about"
                        ? "About Me"
                        : tab === "experiences"
                        ? "Experiences"
                        : "Recommended"}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div className="max-h-[150px] overflow-y-auto pr-2 space-y-4 custom-scrollbar">
                  {activeTab === "about" && (
                    <div className="space-y-4 animate-fadeIn">
                      <p className="text-[#bfc0c1] text-[14px] sm:text-[14.5px] leading-[1.6]">
                        Hello! I'm Dave, your sales rep here from Salesforce.
                        I've been working at this awesome company for 3 years
                        now.
                      </p>
                      <p className="text-[#8a8b8c] text-[14px] sm:text-[14.5px] leading-[1.6]">
                        I was born and raised in Albany, NY & have been living
                        in Santa Carla for the past 10 years my wife Tiffany
                        and my 4 year old twin daughters- Emma and Ella.
                      </p>
                    </div>
                  )}
                  {activeTab === "experiences" && (
                    <p className="text-[#8a8b8c] text-[14px] animate-fadeIn">
                      Experience details would go here...
                    </p>
                  )}
                  {activeTab === "recommended" && (
                    <p className="text-[#8a8b8c] text-[14px] animate-fadeIn">
                      Recommendations would go here...
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Gallery Widget */}
            <div className="space-y-6 sm:space-y-8 bg-[#363C44] rounded-[20px] px-5 sm:px-7 py-6 sm:py-7 shadow-[8px_10px_28px_rgba(0,0,0,0.4)]">
              <div className="flex flex-wrap items-center justify-between gap-4 sm:gap-6">
                <div className="flex items-center gap-4 sm:gap-8">
                  <div className="w-[42px] h-[42px] sm:w-[46px] sm:h-[46px] rounded-full bg-[#52565c] flex items-center justify-center shrink-0 shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)]">
                    <HelpCircle className="w-[16px] h-[16px] sm:w-[18px] sm:h-[18px] text-[#787b80]" />
                  </div>
                  <div className="bg-[#1e2023] rounded-full px-[22px] sm:px-[30px] h-[40px] sm:h-[44px] flex items-center shadow-[inset_0_3px_10px_rgba(0,0,0,0.5)]">
                    <h3 className="text-white text-[13px] sm:text-[14px] font-medium tracking-[-0.01em]">
                      Gallery
                    </h3>
                  </div>
                </div>
                <div className="flex items-center gap-4 sm:gap-6">
                  <button
                    onClick={handleAddImage}
                    className="bg-white/[0.03] hover:bg-white/[0.06] text-white px-[20px] sm:px-[26px] h-[40px] sm:h-[44px] rounded-full text-[10px] sm:text-[11px] font-semibold tracking-[0.8px] transition-all flex items-center gap-2 shadow-[inset_0_3.5px_3.5px_0_rgba(255,255,255,0.16),5px_6px_32px_6px_rgba(14,16,18,0.55)] uppercase"
                  >
                    <span className="text-[16px] sm:text-[18px] leading-none font-normal">
                      +
                    </span>{" "}
                    ADD IMAGE
                  </button>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => carouselApi?.scrollPrev()}
                      className="w-[40px] sm:w-[44px] h-[40px] sm:h-[44px] rounded-full bg-gradient-to-b from-[#434549] to-[#1a1b1e] flex items-center justify-center text-[#707479]"
                    >
                      <ChevronLeft className="w-[16px] sm:w-[18px] h-[16px] sm:h-[18px]" />
                    </button>
                    <button
                      onClick={() => carouselApi?.scrollNext()}
                      className="w-[40px] sm:w-[44px] h-[40px] sm:h-[44px] rounded-full bg-gradient-to-b from-[#434549] to-[#1a1b1e] flex items-center justify-center text-[#707479]"
                    >
                      <ChevronRight className="w-[16px] sm:w-[18px] h-[16px] sm:h-[18px]" />
                    </button>
                  </div>
                </div>
              </div>

              <Carousel setApi={setCarouselApi} className="w-full">
                <CarouselContent className="gap-[10px] sm:gap-[14px] pr-3 sm:pr-5">
                  {images.map((img, idx) => (
                    <AnimatedCarouselImage key={idx} img={img} idx={idx} />
                  ))}
                </CarouselContent>
              </Carousel>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={handleFileChange}
                className="hidden"
              />
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #2f3238;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #8f9094 0%, #4e5159 100%);
          border-radius: 10px;
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-in-out;
        }
      `}</style>
    </div>
  );
}
