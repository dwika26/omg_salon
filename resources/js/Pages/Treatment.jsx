import { Link, Head } from '@inertiajs/react';
import Footer from '@/Components/Footer';
import { useEffect, useState } from 'react';

export default function Treatment({ auth, categories }) {
    const [scrolled, setScrolled] = useState(false);
    const [activeCategory, setActiveCategory] = useState(categories[0]?.slug || '');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);

        // Parse URL parameters for category
        const urlParams = new URLSearchParams(window.location.search);
        const categoryParam = urlParams.get('category');
        if (categoryParam) {
            setActiveCategory(categoryParam);
        }

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleCategorySwitch = (catId) => {
        setActiveCategory(catId);
        // Optional: Update URL smoothly without reload
        const url = new URL(window.location);
        url.searchParams.set('category', catId);
        window.history.pushState({}, '', url);
    };

    const activeData = categories.find(c => c.slug === activeCategory) || categories[0];

    // Early return if not setup
    if (!activeData) return <div className="p-8 text-center text-[#888888]">No treatments found in database. Let's add them via Admin page.</div>;

    return (
        <div className="min-h-screen bg-[#F0F0F0] text-[#333333] font-sans selection:bg-[#C5A880] selection:text-white">
            <Head title={`OMG Spa | ${activeData.name}`} />

            {/* Navbar */}
            <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-[#F9F9F9] shadow-sm py-4' : 'bg-transparent py-8'}`}>
                <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between items-center">
                    <Link href="/" className="flex items-center gap-4 group">
                        <img
                            src="/logo.png"
                            alt="OMG Salon Logo"
                            className="h-16 md:h-20 w-auto transition-all duration-500 group-hover:scale-105"
                            style={{ filter: scrolled ? 'invert(0.8) sepia(1) hue-rotate(350deg) saturate(3) brightness(0.8)' : 'brightness(0) invert(1)' }}
                        />
                        <span className={`text-lg md:text-xl font-serif font-light tracking-[0.2em] hidden sm:block transition-colors duration-500 ${scrolled ? 'text-[#333333]' : 'text-white'}`}>
                            OMG SPA & SALON
                        </span>
                    </Link>
                    <div className={`hidden md:flex space-x-10 items-center text-[13px] lg:text-sm tracking-[0.2em] uppercase font-light transition-colors duration-500 ${scrolled ? 'text-[#555555]' : 'text-white/90'}`}>
                        <Link href="/" className="hover:text-[#C5A880] transition-colors duration-300">Home</Link>
                        <Link href="/treatment" className="hover:text-[#C5A880] transition-colors duration-300 text-[#C5A880]">Treatments</Link>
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

            {/* Header Hero */}
            <main className="relative pt-40 pb-20 bg-[#333333]">
                <div className="relative z-10 text-center max-w-5xl mx-auto px-6">
                    <h1 className="text-3xl md:text-5xl font-serif uppercase tracking-widest text-[#C5A880] mb-6">
                        Service Menu
                    </h1>
                </div>
            </main>

            {/* Tab Navigation */}
            <section className="bg-[#F9F9F9] relative z-20 shadow-sm sticky top-0 md:top-[80px]">
                <div className="max-w-7xl mx-auto px-6 overflow-x-auto hide-scrollbar">
                    <div className="flex gap-8 min-w-max md:justify-center">
                        {categories.map((cat) => (
                            <button
                                key={cat.slug}
                                onClick={() => handleCategorySwitch(cat.slug)}
                                className={`uppercase tracking-[0.1em] text-[12px] md:text-[13px] py-5 transition-all duration-300 border-b-2 ${activeCategory === cat.slug ? 'border-[#C5A880] text-[#333333] font-medium' : 'border-transparent text-[#888888] hover:text-[#333333]'}`}
                            >
                                {cat.name}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Menu List for the Active Category */}
            <section className="py-24 px-6 bg-[#F0F0F0] relative z-10 min-h-[60vh]">
                <div className="max-w-3xl mx-auto animate-[fadeIn_0.5s_ease-out]">
                    <div className="text-center mb-16">
                        <span className="text-[11px] md:text-xs tracking-[0.3em] text-[#C5A880] uppercase mb-4 block">Selected Category</span>
                        <h2 className="text-3xl md:text-4xl font-serif text-[#333333] mb-4">{activeData.name}</h2>
                        <p className="text-[#888888] font-light text-base md:text-lg max-w-md mx-auto">{activeData.description}</p>
                    </div>

                    <div className="bg-[#F9F9F9] p-8 md:p-12 shadow-sm border border-[#EAEAEA]">
                        <div className="space-y-6">
                            {activeData.treatments.map((item) => (
                                <div key={item.id} className="flex justify-between items-start border-b border-[#F5F5F5] pb-6 hover:bg-[#F0F0F0] p-3 transition-colors duration-300 group">
                                    <div className="flex flex-col max-w-[70%]">
                                        <h3 className="font-serif text-lg md:text-xl text-[#333333] group-hover:text-[#C5A880] transition-colors duration-300 leading-tight mb-2">{item.name}</h3>
                                        {item.subtitle && (
                                            <p className="text-[#888888] text-[13px] md:text-sm font-light leading-relaxed mb-2">{item.subtitle}</p>
                                        )}
                                        <span className="text-[11px] md:text-xs uppercase tracking-widest text-[#A89F91]">{item.duration_text}</span>
                                    </div>
                                    <div className="text-base md:text-lg font-serif text-[#333333] text-right mt-1 whitespace-nowrap">
                                        {item.price_text}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Floating WA Button */}
            <div className="fixed bottom-8 right-8 z-50 flex items-center gap-4 group">
                <span className="bg-[#F9F9F9] px-4 py-2 text-[15px] text-[#333333] shadow-lg border border-[#EAEAEA] rounded-full opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 font-medium whitespace-nowrap">
                    Book Now
                </span>
                <a href="https://wa.me/6281234567890" target="_blank" className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-2xl hover:scale-110 transition-all duration-300 animate-bounce">
                    <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.888-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.347-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.876 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" /></svg>
                </a>
            </div>

            <style>{`
                html { scroll-behavior: smooth; }
                
                .hide-scrollbar::-webkit-scrollbar {
                    display: none;
                }
                .hide-scrollbar {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }

                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }

                @keyframes slideIn {
                    0% { transform: translateX(100%); }
                    100% { transform: translateX(0); }
                }
            `}</style>
            <Footer />
        </div>
    );
}
