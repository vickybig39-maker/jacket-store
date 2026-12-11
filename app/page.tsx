

"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Autoplay,
  EffectFade,
  Parallax,
} from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import gsap from "gsap";

import "swiper/css";
import "swiper/css/effect-fade";

// BROWSER MOUNT DETECTION
const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

type Jacket = {
  name: string;
  description: string;
  price: string;
  image: string;
  color: string;
};

const jackets: Jacket[] = [
  {
    name: "Resistance",
    description:
      "Jackets designed to withstand anything. Durable materials, reinforced seams, and wind and rain protection to accompany you through any challenge.",
    price: "$105.00",
    image: "/img/jacket-1.png",
    color: "home-green",
  },
  {
    name: "Comfy Snug",
    description:
      "Softness you feel from the first moment. These jackets hug your body with lightweight warmth, perfect for cold days without sacrificing style.",
    price: "$99.00",
    image: "/img/jacket-2.png",
    color: "home-orange",
  },
  {
    name: "Relaxed Fit",
    description:
      "Uncompromising comfort with a relaxed fit that gives you freedom of movement. Ideal for a casual, modern look that adapts to your daily routine.",
    price: "$110.00",
    image: "/img/jacket-3.png",
    color: "home-sky-blue",
  },
  {
    name: "Protective Type",
    description:
      "More than a jacket, a barrier against the weather. Designed to offer maximum protection with thermal and waterproof technology, keeping you safe.",
    price: "$135.00",
    image: "/img/jacket-4.png",
    color: "home-purple",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  // DETECT WHEN THE COMPONENT IS RUNNING IN THE BROWSER
  const isMounted = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  );

  const swiperRef = useRef<SwiperType | null>(null);
  const pageRef = useRef<HTMLElement | null>(null);

  // HEADER SCROLL EFFECT
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY >= 50);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // // GSAP INITIAL ANIMATIONS
  // useEffect(() => {
  //   if (!pageRef.current) return;

  //   const context = gsap.context(() => {
  //     const timeline = gsap.timeline();

  //     timeline
  //       .fromTo(
  //         ".nav > *",
  //         { y: -30, opacity: 0 },
  //         {
  //           y: 0,
  //           opacity: 1,
  //           stagger: 0.12,
  //           duration: 1,
  //         }
  //       )
  //       .fromTo(
  //         ".swiper-slide-active .home__logos img",
  //         { y: 200, opacity: 0 },
  //         {
  //           y: 0,
  //           opacity: 0.4,
  //           stagger: 0.15,
  //           duration: 1.4,
  //         },
  //         0.3
  //       )
  //       .fromTo(
  //         ".swiper-slide-active .home__data",
  //         { y: 60, opacity: 0 },
  //         { y: 0, opacity: 1, duration: 1.2 },
  //         1.2
  //       )
  //       .fromTo(
  //         ".swiper-slide-active .home__image-motion",
  //         { y: 100, opacity: 0 },
  //         { y: 0, opacity: 1, duration: 1.2 },
  //         1.5
  //       )
  //       .fromTo(
  //         ".home__pagination",
  //         { scale: 0 },
  //         { scale: 1, duration: 0.8 },
  //         1.5
  //       );

  //     // FLOATING JACKET ANIMATION
  //     gsap.to(".home__img", {
  //       y: "+=30",
  //       duration: 2,
  //       repeat: -1,
  //       yoyo: true,
  //       opacity: 1,
  //       ease: "sine.inOut",
  //     });
  //   }, pageRef);

  //   return () => {
  //     context.revert();
  //   };
  // }, []);


  // GSAP INITIAL ANIMATIONS
  useEffect(() => {
    if (!pageRef.current) return;

    const context = gsap.context(() => {
      const navigation = pageRef.current?.querySelectorAll(".nav > *");
      const pagination = pageRef.current?.querySelector(".home__pagination");

      if (navigation && navigation.length > 0) {
        gsap.fromTo(
          navigation,
          { y: -30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.12,
            duration: 1,
            ease: "power2.out",
          }
        );
      }

      if (pagination) {
        gsap.fromTo(
          pagination,
          { scale: 0 },
          {
            scale: 1,
            duration: 0.8,
            delay: 1,
            ease: "back.out(1.7)",
          }
        );
      }
    }, pageRef);

    return () => {
      context.revert();
    };
  }, []);

  // // ANIMATE EACH NEW SLIDE
  // const handleSlideChange = (swiper: SwiperType) => {
  //   setActiveSlide(swiper.realIndex);

  //   const activeElement = swiper.slides[swiper.activeIndex];

  //   if (!activeElement) return;

  //   const image = activeElement.querySelector(
  //     ".home__image-motion"
  //   );

  //   const data = activeElement.querySelector(".home__data");

  //   const logos = activeElement.querySelectorAll(
  //     ".home__logos img"
  //   );

  //   gsap.killTweensOf([
  //     image,
  //     data,
  //     ...Array.from(logos),
  //   ]);

  //   gsap.fromTo(
  //     logos,
  //     { y: 70, opacity: 0 },
  //     {
  //       y: 0,
  //       opacity: 0.4,
  //       duration: 1,
  //       stagger: 0.12,
  //       overwrite: true,
  //     }
  //   );

  //   gsap.fromTo(
  //     image,
  //     { y: 80, opacity: 0 },
  //     {
  //       y: 0,
  //       opacity: 1,
  //       duration: 1.1,
  //       overwrite: true,
  //     }
  //   );

  //   gsap.fromTo(
  //     data,
  //     { y: 50, opacity: 0 },
  //     {
  //       y: 0,
  //       opacity: 1,
  //       duration: 1.1,
  //       overwrite: true,
  //     }
  //   );
  // };


  // ANIMATE THE ACTIVE SLIDE
  const animateActiveSlide = (swiper: SwiperType) => {
    const activeElement = swiper.slides[swiper.activeIndex];

    if (!activeElement) return;

    const imageMotion = activeElement.querySelector<HTMLElement>(
      ".home__image-motion"
    );

    const jacketImage = activeElement.querySelector<HTMLElement>(
      ".home__img"
    );

    const data = activeElement.querySelector<HTMLElement>(
      ".home__data"
    );

    const logos = Array.from(
      activeElement.querySelectorAll<HTMLElement>(
        ".home__logos img"
      )
    );

    // Stop previous animations on all jacket images
    const allJacketImages = Array.from(swiper.slides).flatMap(
      (slide) => {
        const image = slide.querySelector<HTMLElement>(".home__img");
        return image ? [image] : [];
      }
    );

    gsap.killTweensOf(allJacketImages);

    if (imageMotion) {
      gsap.killTweensOf(imageMotion);

      gsap.fromTo(
        imageMotion,
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.1,
          ease: "power2.out",
          overwrite: true,
        }
      );
    }

    if (data) {
      gsap.killTweensOf(data);

      gsap.fromTo(
        data,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.1,
          ease: "power2.out",
          overwrite: true,
        }
      );
    }

    if (logos.length > 0) {
      gsap.killTweensOf(logos);

      gsap.fromTo(
        logos,
        { y: 70, opacity: 0 },
        {
          y: 0,
          opacity: 0.4,
          duration: 1,
          stagger: 0.12,
          overwrite: true,
        }
      );
    }

    // FLOATING JACKET ANIMATION
    if (jacketImage) {
      gsap.to(jacketImage, {
        y: -35,
        duration: 1.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        overwrite: true,
      });
    }
  };

  // INITIALIZE AND ANIMATE SWIPER
  const handleSwiperInit = (swiper: SwiperType) => {
    swiperRef.current = swiper;

    requestAnimationFrame(() => {
      if (!swiper.destroyed) {
        animateActiveSlide(swiper);
      }
    });
  };

  // ANIMATE EACH NEW SLIDE
  const handleSlideChange = (swiper: SwiperType) => {
    setActiveSlide(swiper.realIndex);

    requestAnimationFrame(() => {
      if (!swiper.destroyed) {
        animateActiveSlide(swiper);
      }
    });
  };


  // CLOSE MOBILE MENU
  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <main className="main" ref={pageRef}>
      {/* HEADER */}
      <header
        className={`header ${
          scrolled ? "scroll-header" : ""
        }`}
        id="header"
      >
        <nav className="nav container">
          {/* LOGO */}
          <a href="#" className="nav__logo">
            <Image
              src="/img/logo-nike-name.svg"
              alt="Nike"
              width={120}
              height={45}
              priority
            />
          </a>

          {/* NAVIGATION MENU */}
          <div
            className={`nav__menu ${
              menuOpen ? "show-menu" : ""
            }`}
          >
            <ul className="nav__list">
              <li>
                <a
                  href="#"
                  className="nav__link active-link"
                  onClick={closeMenu}
                >
                  Home
                </a>
              </li>

              <li>
                <a
                  href="#categories"
                  className="nav__link"
                  onClick={closeMenu}
                >
                  Categories
                </a>
              </li>

              <li>
                <a
                  href="#about"
                  className="nav__link"
                  onClick={closeMenu}
                >
                  About Us
                </a>
              </li>

              <li>
                <a
                  href="#special"
                  className="nav__link"
                  onClick={closeMenu}
                >
                  Special
                </a>
              </li>

              <li>
                <a
                  href="#contact"
                  className="nav__link"
                  onClick={closeMenu}
                >
                  Contact
                </a>
              </li>
            </ul>

            {/* CLOSE MENU */}
            <button
              className="nav__close"
              onClick={closeMenu}
              aria-label="Close menu"
            >
              <i className="ri-close-large-line" />
            </button>
          </div>

          {/* NAVIGATION ACTIONS */}
          <div className="nav__actions">
            <button
              className="nav__shop"
              aria-label="Shopping cart"
            >
              <i className="ri-shopping-bag-4-fill" />
            </button>

            <button
              className="nav__search"
              aria-label="Search products"
            >
              <i className="ri-search-2-fill" />
            </button>

            {/* OPEN MOBILE MENU */}
            <button
              className="nav__toggle"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              <i className="ri-apps-2-fill" />
            </button>
          </div>
        </nav>
      </header>

      {/* MAIN HOME SECTION */}
      <section className="home">
        <div className="home__container">
          {/* SWIPER */}
          {isMounted && (
            <Swiper
              modules={[Autoplay, EffectFade, Parallax]}
              effect="fade"
              fadeEffect={{ crossFade: true }}
              parallax={true}
              loop={true}
              speed={1200}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
                pauseOnMouseEnter: false,
              }}
              slidesPerView={1}
              onSwiper={(swiper) => {
                // swiperRef.current = swiper;
                handleSwiperInit(swiper);
                swiper.autoplay.start();
              }}
              onSlideChange={handleSlideChange}
            >
              {jackets.map((jacket) => (
                <SwiperSlide key={jacket.name}>
                  <article
                    className={`home__slider ${jacket.color}`}
                  >
                    {/* DECORATIVE NIKE LOGOS */}
                    <div className="home__logos">
                      <Image
                        src="/img/logo-nike.svg"
                        alt=""
                        width={790}
                        height={300}
                        className="home__logo-1"
                      />

                      <Image
                        src="/img/logo-nike.svg"
                        alt=""
                        width={790}
                        height={300}
                        className="home__logo-2"
                      />

                      <Image
                        src="/img/logo-nike.svg"
                        alt=""
                        width={790}
                        height={300}
                        className="home__logo-3"
                      />
                    </div>

                    {/* JACKET IMAGE */}
                    <div
                      className="home__image"
                      data-swiper-parallax="-800"
                    >
                      <div className="home__image-motion">
                        <Image
                          src={jacket.image}
                          alt={`${jacket.name} jacket`}
                          width={550}
                          height={550}
                          className="home__img"
                          priority={
                            jacket.name === "Resistance"
                          }
                        />
                      </div>
                    </div>

                    {/* JACKET INFORMATION */}
                    <div className="home__data container">
                      <div className="home__info">
                        <h3 className="home__name">
                          {jacket.name}
                        </h3>

                        <p className="home__description">
                          {jacket.description}
                        </p>
                      </div>

                      <p className="home__price">
                        {jacket.price}
                      </p>

                      <button className="home__button">
                        <i className="ri-shopping-bag-4-fill" />
                        Buy Now
                      </button>
                    </div>
                  </article>
                </SwiperSlide>
              ))}
            </Swiper>
          )}

          {/* CUSTOM CIRCULAR PAGINATION */}
          <div className="home__pagination">
            {jackets.map((jacket, index) => (
              <button
                key={jacket.name}
                className={`pagination__button ${
                  activeSlide === index ? "active" : ""
                }`}
                onClick={() => {
                  swiperRef.current?.slideToLoop(index);
                }}
                aria-label={`Go to ${jacket.name}`}
                aria-current={
                  activeSlide === index ? "true" : undefined
                }
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

