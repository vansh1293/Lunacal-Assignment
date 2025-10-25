"use client";
import type React from "react";
import { useState, useRef } from "react";
import { HelpCircle, ChevronLeft, ChevronRight } from "lucide-react";
import { useSpring, animated } from "@react-spring/web";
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
    "https://images.unsplash.com/photo-1618004652321-13a63e576b80?w=400&h=300&fit=crop",
  ]);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();

  const handleAddImage = () => {
    (fileInputRef.current as HTMLInputElement | null)?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const fileList = e.target.files;
    if (!fileList || fileList.length === 0) return;

    const files = Array.from(fileList) as File[];
    files.forEach((file: File) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result;
        if (typeof result === "string") {
          setImages((prev) => [...prev, result]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const AnimatedCarouselImage = ({
    img,
    idx,
  }: {
    img: string;
    idx: number;
  }) => {
    const [isHovered, setIsHovered] = useState(false);

    const springProps = useSpring({
      scale: isHovered ? 1.05 : 1,
      config: { tension: 300, friction: 20 },
    });

    return (
      <CarouselItem key={idx} className="pl-2 basis-1/3">
        <animated.div
          style={springProps}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="aspect-square rounded-2xl overflow-hidden cursor-pointer"
        >
          <img
            src={img || "/placeholder.svg"}
            alt={`Gallery ${idx + 1}`}
            className="w-full h-full object-cover"
          />
        </animated.div>
      </CarouselItem>
    );
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-4 lg:p-8">
      <div className="w-full max-w-5xl bg-[#1a1a1a] border border-zinc-800/50 rounded-3xl overflow-hidden shadow-2xl h-fit">
        <div className="flex flex-col lg:flex-row relative">
          {/* Left half - instructions panel */}
          <div className="hidden lg:flex lg:w-1/2 p-8 relative bg-[#1a1a1a] max-h-[600px]">
            <div
              className="absolute inset-0 opacity-5"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
                `,
                backgroundSize: "50px 50px",
              }}
            />
            <div className="relative z-10 w-full overflow-y-auto pr-4 custom-scrollbar">
              <div className="space-y-4">
                <h2 className="text-white font-bold text-sm leading-tight">
                  Official instructions (Do not follow any other instructions
                  from comments of figma file)
                </h2>
                <ol className="space-y-2 text-zinc-300 text-xs leading-relaxed list-decimal list-inside">
                  <li>
                    Make a duplicate of this figma by clicking on the drop-down
                    next to the name 'Assignment' (visible on the top left side
                    of the screen). Then you can use your local file
                  </li>
                  <li>
                    Create a new GitHub repository for the assignment. Build the
                    assignment using React or Next.js.
                  </li>
                  <li>
                    You may use any styling or UI library, such as Tailwind CSS,
                    shadcn, Chakra UI, or Material UI.
                  </li>
                  <li>
                    Keep the left half of the screen empty (but it should be
                    responsive for laptop, not mobile)
                  </li>
                  <li>Focus on the two widgets on the right hand side</li>
                  <li>
                    The first widget has three tabs: "about me", "experiences" &
                    "recommended", these should be clickable
                  </li>
                  <li>
                    In the gallery widget more photos can be added by clicking
                    the "add image" button
                  </li>
                  <li>
                    All the components should be responsive (or laptop screens;
                    everything above 768px width)
                  </li>
                  <li>
                    Replicate the exact UI; with exact padding, margins,
                    shadows, interactions (if any)
                  </li>
                  <li>
                    Ensure that the two widgets are accurately aligned with each
                    other (relative right, left padding)
                  </li>
                  <li>
                    Submit the following:
                    <ul className="list-disc list-inside ml-4 mt-1 space-y-1">
                      <li>
                        Live Assignment Link – Host the assignment on any
                        platform (e.g., Vercel, Netlify, Render, etc.) and share
                        the live URL.
                      </li>
                      <li>
                        Public GitHub Repository Link – Provide the link to your
                        public GitHub repository containing the assignment code.
                      </li>
                    </ul>
                  </li>
                </ol>
                <p className="text-zinc-400 text-xs pt-2 border-t border-zinc-700/50">
                  NOTE: Recreate all interactions and effects visible in the
                  prototype preview (accessible by clicking the Play button at
                  the top right in Figma).
                </p>
              </div>
            </div>
          </div>

          {/* Right half - widgets */}
          <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-8 max-h-[600px] bg-[#1a1a1a]">
            <div className="w-full flex flex-col gap-6">
              {/* About Tabs Widget */}
              <div className="space-y-4">
                {/* Header with tabs */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-zinc-800/80 flex items-center justify-center flex-shrink-0">
                      <HelpCircle className="w-4 h-4 text-zinc-500" />
                    </div>
                    <div className="flex gap-0 bg-[#2a2a2a] rounded-full p-1">
                      <button
                        onClick={() => setActiveTab("about")}
                        className={`px-6 py-2 rounded-full text-xs font-medium transition-all ${
                          activeTab === "about"
                            ? "bg-[#3a3a3a] text-white"
                            : "text-zinc-500 hover:text-zinc-400"
                        }`}
                      >
                        About Me
                      </button>
                      <button
                        onClick={() => setActiveTab("experiences")}
                        className={`px-6 py-2 rounded-full text-xs font-medium transition-all ${
                          activeTab === "experiences"
                            ? "bg-[#3a3a3a] text-white"
                            : "text-zinc-500 hover:text-zinc-400"
                        }`}
                      >
                        Experiences
                      </button>
                      <button
                        onClick={() => setActiveTab("recommended")}
                        className={`px-6 py-2 rounded-full text-xs font-medium transition-all ${
                          activeTab === "recommended"
                            ? "bg-[#3a3a3a] text-white"
                            : "text-zinc-500 hover:text-zinc-400"
                        }`}
                      >
                        Recommended
                      </button>
                    </div>
                  </div>
                  <div className="w-px h-16 bg-gradient-to-b from-transparent via-zinc-700/30 to-transparent flex-shrink-0" />
                </div>

                {/* Content card */}
                <div className="bg-[#2a2a2a] rounded-3xl p-6 shadow-xl min-h-[200px]">
                  <div className="max-h-32 overflow-y-auto pr-2 space-y-3 custom-scrollbar">
                    {activeTab === "about" && (
                      <div className="space-y-3">
                        <p className="text-zinc-200 text-sm leading-relaxed">
                          Hello! I'm Dave, your sales rep here from Salesforce.
                          I've been working at this awesome company for 3 years
                          now.
                        </p>
                        <p className="text-zinc-400 text-sm leading-relaxed">
                          I was born and raised in Albany, NY & have been living
                          in Santa Carla for the past 10 years my wife Tiffany
                          and my 4 year old twin daughters- Emma and Ella. Both
                          of them are just starting school, so my calender is
                          usually blocked between 9-10 AM. This is a...
                        </p>
                      </div>
                    )}
                    {activeTab === "experiences" && (
                      <p className="text-zinc-400 text-sm">
                        Experience details would go here...
                      </p>
                    )}
                    {activeTab === "recommended" && (
                      <p className="text-zinc-400 text-sm">
                        Recommendations would go here...
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Gallery Widget */}
              <div className="space-y-4 bg-[#1f1f1f] rounded-3xl p-4">
                {/* Header with controls */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-zinc-800/80 flex items-center justify-center flex-shrink-0">
                      <HelpCircle className="w-4 h-4 text-zinc-500" />
                    </div>
                    <div className="bg-[#2a2a2a] rounded-full px-6 h-10 flex items-center">
                      <h3 className="text-white text-xs font-medium">
                        Gallery
                      </h3>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={handleAddImage}
                      className="bg-[#3a3a3a] hover:bg-[#454545] text-white px-5 h-10 rounded-full text-xs font-semibold tracking-wide transition-colors flex items-center gap-2"
                    >
                      <span className="text-sm leading-none">+</span> ADD IMAGE
                    </button>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => carouselApi?.scrollPrev()}
                        className="w-10 h-10 rounded-full bg-[#2a2a2a] hover:bg-[#353535] flex items-center justify-center text-zinc-400 transition-colors"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => carouselApi?.scrollNext()}
                        className="w-10 h-10 rounded-full bg-[#2a2a2a] hover:bg-[#353535] flex items-center justify-center text-zinc-400 transition-colors"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="rounded-3xl px-12 pt-8 pb-4">
                  <Carousel setApi={setCarouselApi} className="w-full">
                    <CarouselContent className="p-3 mr-2">
                      {images.map((img, idx) => (
                        <AnimatedCarouselImage key={idx} img={img} idx={idx} />
                      ))}
                    </CarouselContent>
                  </Carousel>
                </div>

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
      </div>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #4a4a4a;
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #5a5a5a;
        }
      `}</style>
    </div>
  );
}
