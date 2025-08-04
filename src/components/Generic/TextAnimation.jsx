// src/components/AboutTextReveal.tsx

import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register the ScrollTrigger plugin with GSAP
gsap.registerPlugin(ScrollTrigger);

// The text content for the paragraph


const TextAnimation = ({ textContent }) => {
    // A ref for the main component container, used for GSAP context and scoping
    const componentRef = useRef(null);
    // A ref for the paragraph element that will be the trigger for the animation
    const textRef = useRef(null);

    useLayoutEffect(() => {
        // A helper function to split the text into words wrapped in spans
        const splitText = () => {
            if (textRef.current) {
                // Use innerHTML to allow for a clean replacement
                const words = textRef.current.innerText.split(/\s+/);
                textRef.current.innerHTML = words
                    .map((word) => `<span class="word-span inline-block">${word}</span>`)
                    .join(' ');
            }
        };

        splitText();

        // The GSAP context provides proper cleanup for animations in React
        const ctx = gsap.context(() => {
            // Target all the individual word spans
            const words = gsap.utils.toArray('.word-span');

            // Create the animation
            gsap.to(words, {
                color: '#ffffff', // Target color
                stagger: 0.1,     // The magic! Adds a 0.1s delay between each word's animation
                scrollTrigger: {
                    trigger: textRef.current, // The paragraph is the trigger
                    start: 'top 75%',         // Start animation when the top of the paragraph is 75% down the viewport
                    end: 'bottom 60%',      // End animation when the bottom of the paragraph is 60% down the viewport
                    scrub: true,              // Smoothly links the animation progress to the scrollbar
                    // markers: true,           // Uncomment for debugging to see start/end markers
                },
            });
        }, componentRef); // Scope the context to our component

        // Cleanup function to run when the component unmounts
        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={componentRef}
            className="about-section  text-white "
        >
            <div className="mx-auto container px-4">
                {/* Left side title */}
                {/* <div className="w-full md:w-[40%]">
                        <h2 className="text-2xl border-b border-neutral-400 pb-2 md:pb-4 font-semibold uppercase tracking-widest max-md:text-center">
                            Who Are We?
                        </h2>
                    </div> */}

                {/* Right side paragraph */}
                <div className=" w-full ">
                    <p
                        ref={textRef}
                        className=" font-semibold leading-relaxed text-neutral-500  md:leading-loose max-md:text-center"
                    >
                        {textContent}
                    </p>
                </div>
            </div>
        </section>
    );
};

export default TextAnimation;