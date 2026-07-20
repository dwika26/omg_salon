import { Link, Head } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import Footer from '@/Components/Footer';

export default function Welcome({ auth, categories, galleries }) {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const dummyReviews = [
        { name: 'Sarah A.', rating: 5, time: '2 hours ago', text: 'Pelayanan sangat mewah, facialnya bikin wajah instantly glowing! Tempatnya juga sangat bersih dan tenang.' },
        { name: 'Jessica T.', rating: 5, time: '1 day ago', text: 'Tempatnya eksklusif dan vibe Balinya dapet banget. Sangat direkomendasikan untuk relaksasi akhir pekan.' },
        { name: 'Amanda P.', rating: 4, time: '3 days ago', text: 'Massage therapist-nya sangat profesional. Sayang weekend full booked jadi harus reservasi jauh hari.' }
    ];

    // Double the array to allow for seamless infinite scrolling
    const scrollingGallery = [...galleries, ...galleries];

    return (
        <div className="min-h-screen bg-[#F0F0F0] text-[#333333] font-sans selection:bg-[#C5A880] selection:text-white pb-24 lg:pb-0 overflow-x-hidden">
            <Head title="OMG Spa & Salon | A Symphony of Tranquility" />

            {/* Navbar */}
            <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-[#F9F9F9] shadow-sm py-4' : 'bg-transparent py-8'}`}>
                <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between items-center">
                    <Link href="/" className="flex items-center gap-4 group">
                        <img
                            src="/logo.png"
                            alt="OMG Salon Logo"
                            className="h-16 md:h-20 w-auto transition-all duration-500 group-hover:scale-105"
                            style={{
                                filter: scrolled
                                    ? 'invert(0.8) sepia(1) hue-rotate(350deg) saturate(3) brightness(0.8)'
                                    : 'brightness(0) invert(1)'
                            }}
                        />
                        <span className={`text-lg md:text-xl font-serif font-light tracking-[0.2em] hidden sm:block transition-colors duration-500 ${scrolled ? 'text-[#333333]' : 'text-white'}`}>
                            OMG SPA & SALON
                        </span>
                    </Link>
                    <div className={`hidden md:flex space-x-10 items-center text-[13px] lg:text-sm tracking-[0.2em] uppercase font-light transition-colors duration-500 ${scrolled ? 'text-[#555555]' : 'text-white/90'}`}>
                        <Link href="/" className="hover:text-[#C5A880] transition-colors duration-300 text-[#C5A880]">Home</Link>
                        <Link href="/treatment" className="hover:text-[#C5A880] transition-colors duration-300">Treatments</Link>
                        <a href="#reviews" className="hover:text-[#C5A880] transition-colors duration-300">Reviews</a>
                        <a href="#location" className="hover:text-[#C5A880] transition-colors duration-300">Sanctuary</a>
                        {auth.user ? (
                            <Link href={route('dashboard')} className="hover:text-[#C5A880] transition-colors duration-300">Dashboard</Link>
                        ) : (
                            <Link href={route('login')} className="hover:text-[#C5A880] transition-colors duration-300">Log In</Link>
                        )}
                        <Link href={route('register')} className={`border px-8 py-3 transition-all duration-500 ${scrolled ? 'border-[#C5A880] text-[#C5A880] hover:bg-[#C5A880] hover:text-white' : 'border-white text-white hover:bg-white hover:text-gray-900'}`}>
                            BOOK APPOINTMENT
                        </Link>
                    </div>

                    {/* Hamburger Button */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className={`md:hidden p-2 rounded-md focus:outline-none transition-colors duration-300 ${scrolled ? 'text-[#333333] hover:text-[#C5A880]' : 'text-white hover:text-[#C5A880]'}`}
                    >
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            {mobileMenuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>
            </nav>

            {/* Mobile Menu Panel */}
            {mobileMenuOpen && (
                <div className="fixed inset-0 z-[100] bg-black/60 md:hidden transition-opacity duration-300" onClick={() => setMobileMenuOpen(false)}>
                    <div 
                        className="fixed top-0 right-0 w-4/5 max-w-sm h-full bg-[#F9F9F9] shadow-2xl p-8 flex flex-col z-[101] animate-[slideIn_0.3s_ease-out]"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex justify-between items-center mb-12">
                            <span className="font-serif tracking-widest text-[#333333] text-lg font-light">MENU</span>
                            <button onClick={() => setMobileMenuOpen(false)} className="text-[#333333] hover:text-[#C5A880]">
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        <div className="flex flex-col space-y-6 text-sm tracking-[0.2em] uppercase font-light text-[#555555]">
                            <Link href="/" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#C5A880] transition-colors py-2 border-b border-[#EAEAEA]">Home</Link>
                            <Link href="/treatment" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#C5A880] transition-colors py-2 border-b border-[#EAEAEA]">Treatments</Link>
                            <a href="#reviews" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#C5A880] transition-colors py-2 border-b border-[#EAEAEA]">Reviews</a>
                            <a href="#location" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#C5A880] transition-colors py-2 border-b border-[#EAEAEA]">Sanctuary</a>
                            {auth.user ? (
                                <Link href={route('dashboard')} onClick={() => setMobileMenuOpen(false)} className="hover:text-[#C5A880] transition-colors py-2 border-b border-[#EAEAEA]">Dashboard</Link>
                            ) : (
                                <Link href={route('login')} onClick={() => setMobileMenuOpen(false)} className="hover:text-[#C5A880] transition-colors py-2 border-b border-[#EAEAEA]">Log In</Link>
                            )}
                            <Link href={route('register')} onClick={() => setMobileMenuOpen(false)} className="border border-[#C5A880] text-[#C5A880] hover:bg-[#C5A880] hover:text-white px-6 py-3 text-center transition-all duration-300 mt-4">
                                BOOK APPOINTMENT
                            </Link>
                        </div>
                    </div>
                </div>
            )}

            {/* Hero Section */}
            <main className="relative min-h-screen flex items-center justify-center pt-20">
                <div
                    className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
                    style={{ backgroundImage: "url('/home.jpg')" }}
                >
                    <div className="absolute inset-0 bg-black/50"></div>
                </div>

                <div className="relative z-10 text-center max-w-5xl mx-auto px-6 flex flex-col items-center">
                    <h1 className="text-4xl md:text-6xl lg:text-[5.5rem] font-serif uppercase tracking-widest text-white leading-tight mb-8">
                        A SYMPHONY OF TRANQUILITY
                    </h1>
                    <p className="text-white/90 max-w-3xl text-base md:text-xl mb-14 font-light leading-[2] tracking-wide">
                        Experience a weightless escape in the heart of Bali. Where professional artistry meets the soul of relaxation, curated specifically for your total rejuvenation.
                    </p>
                    <Link href="#featured" className="border border-white/70 text-white px-12 py-5 uppercase tracking-[0.2em] text-sm md:text-[15px] hover:bg-white hover:text-gray-900 transition-all duration-500 backdrop-blur-sm flex items-center gap-3">
                        Discover More
                    </Link>
                </div>
            </main>

            {/* Treatment Catalog Section */}
            <section id="featured" className="py-32 px-6 bg-[#F0F0F0] relative z-10">
                <div className="max-w-7xl mx-auto lg:px-12">
                    <div className="text-center mb-20">
                        <span className="text-xs md:text-[13px] tracking-[0.3em] text-[#C5A880] uppercase mb-4 block">Our Offerings</span>
                        <h2 className="text-3xl md:text-5xl font-serif text-[#333333] mb-6">Service Categories</h2>
                        <div className="w-[60px] h-[1px] bg-[#C5A880] mx-auto"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                        {categories.map((item) => (
                            <Link
                                href={'/treatment?category=' + item.slug}
                                key={item.id}
                                className="group relative bg-[#F9F9F9] transition-all duration-500 ease-out shadow-[0_5px_15px_rgba(0,0,0,0.05)] hover:shadow-2xl hover:-translate-y-4 cursor-pointer block border border-transparent hover:border-[#EAEAEA]"
                            >
                                <div className="aspect-[4/3] overflow-hidden w-full relative">
                                    <div className="absolute inset-0 bg-black/10 z-10 group-hover:bg-transparent transition-colors duration-500"></div>
                                    <img
                                        src={item.image_path}
                                        alt={item.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-all duration-1000 ease-in-out"
                                        loading="lazy"
                                    />
                                    <div className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-[#F9F9F9]/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-2 group-hover:translate-x-0">
                                        <svg className="w-4 h-4 text-[#333]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                                    </div>
                                </div>
                                <div className="p-8 text-center bg-[#F9F9F9] z-20 relative">
                                    <h3 className="text-xl md:text-2xl font-serif text-[#333333] mb-3 group-hover:text-[#C5A880] transition-colors duration-500">{item.name}</h3>
                                    <p className="text-[#888888] text-xs md:text-[13px] tracking-[0.2em] uppercase font-light">{item.description}</p>
                                </div>
                            </Link>
                        ))}
                    </div>

                    <div className="text-center mt-24">
                        <Link href="/treatment" className="inline-flex items-center gap-3 border-b border-[#C5A880] text-[#C5A880] pb-1 uppercase tracking-[0.2em] text-[15px] hover:text-[#333333] hover:border-[#333333] transition-colors duration-300">
                            See Detailed Service Menu
                        </Link>
                    </div>
                </div>
            </section>

            {/* Our Moments - Infinite Auto-Scrolling Gallery */}
            <section className="py-24 bg-[#F9F9F9] relative z-10 border-t border-[#F0F0F0] overflow-hidden">
                <div className="text-center mb-16 px-6 relative z-20">
                    <span className="text-xs md:text-[13px] tracking-[0.3em] text-[#C5A880] uppercase mb-4 block">Gallery</span>
                    <h2 className="text-3xl md:text-5xl font-serif text-[#333333]">Our Moments</h2>
                </div>

                {/* Scrolling Track Container */}
                <div className="w-full relative group">
                    {/* Left and Right Fade overlays for seamless effect */}
                    <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-[#F9F9F9] to-transparent z-20"></div>
                    <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-[#F9F9F9] to-transparent z-20"></div>

                    <div className="flex w-[200%] md:w-[150%] lg:w-[120%] animate-[scrollLeft_30s_linear_infinite] group-hover:[animation-play-state:paused]">
                        {scrollingGallery.map((imgObj, idx) => (
                            <div key={idx} className="w-[280px] md:w-[350px] aspect-[4/5] mx-4 shrink-0 overflow-hidden relative shadow-sm">
                                <img
                                    src={imgObj.image_path}
                                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-700 ease-in-out"
                                    alt="Spa Moment"
                                    loading="lazy"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Client Reviews Section */}
            <section id="reviews" className="py-24 px-6 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-[#F4F1ED] relative z-10 border-t border-[#EAEAEA]">
                <div className="max-w-7xl mx-auto lg:px-12">
                    <div className="text-center mb-16">
                        <span className="text-xs md:text-[13px] tracking-[0.3em] text-[#C5A880] uppercase mb-4 flex justify-center items-center gap-2">
                            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                            Live Google Reviews
                        </span>
                        <h2 className="text-3xl md:text-5xl font-serif text-[#333333]">What Our Clients Say</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {dummyReviews.map((review, i) => (
                            <div key={i} className="bg-[#F9F9F9] p-8 border border-[#EAEAEA] shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500 relative flex flex-col justify-between h-full">
                                <div className="absolute top-0 right-8 -translate-y-1/2 w-10 h-10 bg-[#C5A880] rounded-full flex items-center justify-center text-white text-lg font-serif">
                                    "
                                </div>
                                <div>
                                    <div className="flex gap-1 mb-4">
                                        {[...Array(review.rating)].map((_, j) => (
                                            <svg key={j} className="w-4 h-4 text-[#C5A880]" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                                        ))}
                                    </div>
                                    <p className="font-serif text-[#333333] text-base md:text-[17px] leading-relaxed italic mb-6">
                                        {review.text}
                                    </p>
                                </div>
                                <div className="flex justify-between items-center border-t border-[#FAFAFA] pt-4">
                                    <p className="text-[13px] md:text-sm uppercase tracking-widest font-medium text-[#555555]">{review.name}</p>
                                    <p className="text-[11px] md:text-xs text-[#A89F91]">{review.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-16">
                        <a href="https://www.google.com/maps/search/OMG+SPA+%26+SALON/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 border-b border-[#C5A880] text-[#C5A880] pb-1 uppercase tracking-[0.2em] text-[13px] md:text-[15px] hover:text-[#333333] hover:border-[#333333] transition-colors duration-300">
                            See More Reviews on Google
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                        </a>
                    </div>
                </div>
            </section>

            {/* Location & Social Section */}
            <section id="location" className="py-32 px-6 bg-[#F9F9F9] relative z-10 border-t border-[#F0F0F0]">
                <div className="max-w-7xl mx-auto lg:px-12 flex flex-col lg:flex-row gap-16 items-center">
                    <div className="lg:w-1/3 text-center lg:text-left">
                        <span className="text-xs md:text-[13px] tracking-[0.3em] text-[#C5A880] uppercase mb-4 block">Location</span>
                        <h2 className="text-3xl md:text-5xl font-serif text-[#333333] mb-6">Find Our Sanctuary</h2>
                        <p className="text-[#666666] md:text-lg font-light leading-[2] mb-12">
                            Step into our luxurious retreat. A place where time slows down, allowing you to breathe deeply and focus solely on your wellness journey.
                        </p>
                    </div>

                    <div className="lg:w-2/3 w-full h-[450px]">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3384.372674937243!2d115.49149097428855!3d-8.676796088338097!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd2738b5e34eba3%3A0x7daca6175dd2646d!2sOMG%20SPA%20%26%20SALON!5e1!3m2!1sid!2sid!4v1775977761072!5m2!1sid!2sid"
                            className="w-full h-full border-0 shadow-sm relative z-20"
                            allowFullScreen=""
                            loading="lazy"
                            title="OMG Spa & Salon Location"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                    </div>
                </div>
            </section>

            {/* Floating WhatsApp Button & Tooltip */}
            <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end gap-3 group/wa">
                {/* Floating 'Any Questions' Bubble */}
                <div className="bg-[#F9F9F9] px-5 py-3 text-[#555555] font-light shadow-xl border border-[#F0F0F0] rounded-2xl rounded-br-[4px] max-w-[220px] transition-all duration-500 animate-[float_4s_ease-in-out_infinite] pointer-events-none group-hover/wa:opacity-0 group-hover/wa:-translate-y-2 opacity-100">
                    <p className="font-serif text-[#333333] mb-0.5 font-medium">Any Questions?</p>
                    <p className="text-xs md:text-[13px] leading-relaxed opacity-80 mt-1">Tanya seputar layanan salon, treatment, atau reservasi Anda.</p>
                </div>

                <div className="flex items-center gap-4">
                    <span className="bg-[#F9F9F9] px-4 py-2 text-[15px] text-[#333333] shadow-lg border border-[#EAEAEA] rounded-full opacity-0 translate-x-4 group-hover/wa:opacity-100 group-hover/wa:translate-x-0 transition-all duration-300 font-medium whitespace-nowrap">
                        Book Now
                    </span>
                    <a
                        href="https://wa.me/6281234567890"
                        target="_blank"
                        className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-2xl hover:scale-110 transition-all duration-300 animate-bounce"
                    >
                        <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.888-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.347-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.876 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                        </svg>
                    </a>
                </div>
            </div>

            <Footer />

            <style>{`
                ::selection {
                    background-color: #C5A880;
                    color: white;
                }
                
                html {
                    scroll-behavior: smooth;
                }

                @keyframes float {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-3px); }
                }

                @keyframes scrollLeft {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }

                @keyframes slideIn {
                    0% { transform: translateX(100%); }
                    100% { transform: translateX(0); }
                }
            `}</style>
        </div>
    );
}
