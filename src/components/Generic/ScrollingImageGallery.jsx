// src/components/FanGallery.tsx
import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// GSAP plugin ko register karna zaroori hai
gsap.registerPlugin(ScrollTrigger);

// --- Sample Image Data ---
const images = [
    'https://images.unsplash.com/photo-1542291026-7eec264c27ab?w=800&q=80',
    'https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?w=800&q=80',
    'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=80',
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80',
    'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=800&q=80',
    'https://images.unsplash.com/photo-1561336313-079e09070438?w=800&q=80',
];

const FanGallery = () => {
    // Refs
    const componentRef = useRef < HTMLDivElement > (null);      // Poora section (scroll trigger ke liye)
    const pinnedContainerRef = useRef < HTMLDivElement > (null); // Screen-sized container jo pin hoga
    const wheelRef = useRef < HTMLDivElement > (null);          // Central rotating wheel

    useLayoutEffect(() => {
        // GSAP context banana best practice hai cleanup ke liye
        const ctx = gsap.context(() => {
            const imageElements = gsap.utils.toArray < HTMLDivElement > ('.gallery-item');
            const numImages = imageElements.length;

            // --- 1. Images ko Wheel par Initially Position karna ---
            // Yeh sirf ek baar chalega, animation se pehle.
            const wheelRadius = wheelRef.offsetWidth / 2;
            const fanAngle = 100; // Fan kitna degree tak phailega (e.g., 100 degrees)
            const angleStep = fanAngle / (numImages - 1);

            // Arc ko center mein rakhne ke liye starting angle
            const startAngle = -fanAngle / 2;

            imageElements.forEach((img, index) => {
                const angle = startAngle + index * angleStep;

                // CSS transform ka istemal karke images ko circle par place karna
                // 1. Center mein lao (left-1/2, top-1/2)
                // 2. Apne angle par ghumaao (rotate)
                // 3. Radius ke barabar "upar" bhejo (translateY)
                // 4. Image ko wapas seedha karo (ulta rotate)
                gsap.set(img, {
                    transformOrigin: '50% 50%',
                    // translateX/Y se bachne ke liye direct transform string use karna aasan hai
                    transform: `
            translate(-50%, -50%) 
            rotate(${angle}deg) 
            translateY(-${wheelRadius}px) 
            rotate(${-angle}deg)
          `,
                });
            });

            // --- 2. Scroll-based Animation Setup ---
            // Hum sirf `wheelRef` ko rotate karenge.
            gsap.to(wheelRef.current, {
                rotation: -80, // Scroll karne par kitna rotate karna hai
                ease: 'none',
                scrollTrigger: {
                    trigger: componentRef.current,
                    pin: pinnedContainerRef.current, // Poore scene ko pin karo
                    start: 'top top',
                    end: '+=2500', // Scroll ki lambai
                    scrub: 1.2,    // Smoothness
                    // markers: true, // Debugging ke liye
                },
            });

        }, componentRef); // Context ko component se scope karna

        return () => ctx.revert(); // Cleanup function
    }, []);

    return (
        // Yeh hamara main section hai jo scrollable area banayega
        <section ref={componentRef} className="gallery-trigger h-[300vh] bg-black">

            {/* Yeh container poori screen lega aur scroll pe 'pin' ho jayega */}
            <div ref={pinnedContainerRef} className="pinned-container h-screen w-full overflow-hidden">

                {/* YEH HAI HAMARA CENTRAL WHEEL */}
                {/* Yeh relative hai aur iske andar images absolute rahengi */}
                <div
                    ref={wheelRef}
                    className="
            wheel 
            absolute 
            bottom-0 
            left-1/2 
            w-[150vw] max-w-[1200px] 
            aspect-square 
            rounded-full
            -translate-x-1/2 
            translate-y-[50%]
          "
                // DEBUGGING ke liye border add kar sakte hain: border-2 border-red-500
                >
                    {images.map((src, index) => (
                        <div
                            key={index}
                            className="gallery-item absolute left-1/2 top-1/2" // Har image shuru mein center mein rahegi
                        >
                            <div className="h-auto w-[35vw] max-w-[250px] overflow-hidden rounded-xl bg-neutral-800 shadow-2xl md:w-[20vw] md:max-w-[220px]">
                                <img
                                    src={src}
                                    alt={`Gallery item ${index + 1}`}
                                    className="aspect-[3/4] w-full object-cover"
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FanGallery;