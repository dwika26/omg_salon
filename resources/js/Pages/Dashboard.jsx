import { useEffect, useState, useRef } from 'react';
import { Head, Link, useForm, router } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import Footer from '@/Components/Footer';

export default function Dashboard({ auth, appointments }) {
    const { user } = auth;
    
    // Status Indicator Logic
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const checkStatus = () => {
            const hour = new Date().getHours();
            setIsOpen(hour >= 9 && hour < 21);
        };
        checkStatus();
        const interval = setInterval(checkStatus, 60000);
        
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        
        return () => {
            clearInterval(interval);
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    // Catalog and Gallery data from Welcome.jsx
    const catalogTreatments = [
        { name: 'Body Treatment', desc: 'Holistic Body Relaxation', img: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800', link: '/treatment?category=body-treatment' },
        { name: 'Nail Treatment', desc: 'Luxury Mani & Pedi', img: 'https://images.unsplash.com/photo-1519014816548-bf5fe059e98b?auto=format&fit=crop&q=80&w=800', link: '/treatment?category=nail-treatment' },
        { name: 'Face Treatment', desc: 'Advanced Facial Care', img: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=800', link: '/treatment?category=face-treatment' },
        { name: 'Hair Treatment', desc: 'Premium Hair Spa', img: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800', link: '/treatment?category=hair-treatment' },
        { name: 'Waxing', desc: 'Gentle Hair Removal', img: 'https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&q=80&w=800', link: '/treatment?category=waxing' },
        { name: 'Packages', desc: 'Curated Spa Escapes', img: 'https://images.unsplash.com/photo-1540555700478-4cd40076cb4c?auto=format&fit=crop&q=80&w=800', link: '/treatment?category=packages' },
    ];
    
    const galleryImages = [
        'https://images.unsplash.com/photo-1600334129128-685c5582fcd8?auto=format&fit=crop&w=500&q=80',
        'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=500&q=80',
        'https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&w=500&q=80',
        'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=500&q=80',
        'https://images.unsplash.com/photo-1540555700478-4cd40076cb4c?auto=format&fit=crop&w=500&q=80',
        'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=500&q=80',
    ];
    const scrollingGallery = [...galleryImages, ...galleryImages];

    // Detailed Specific Treatments mapped with objects 
    const specificTreatmentsMap = {
        'Body Treatment': [
            { id: 1, name: 'Balinese Massage', time: '60 mins', price: 'Rp 150K' },
            { id: 2, name: 'Balinese Massage', time: '90 mins', price: 'Rp 230K' },
            { id: 3, name: 'Aloe Vera Body Massage', time: '60 mins', price: 'Rp 250K' },
            { id: 4, name: 'Lomi Lomi Massage', time: '60 mins', price: 'Rp 200K' },
            { id: 5, name: 'Swedish Massage', time: '60 mins', price: 'Rp 150K' },
            { id: 6, name: 'Reflexology', time: '45 mins', price: 'Rp 120K' },
            { id: 7, name: 'Hot Stone', time: '60 mins', price: 'Rp 300K' },
            { id: 8, name: 'Aromatherapy', time: '60 mins', price: 'Rp 180K' },
            { id: 9, name: 'Massage (Back/Foot/Face/Head)', time: '30 mins', price: 'Rp 100K' },
            { id: 10, name: 'Body Scrub', time: '30 mins', price: 'Rp 100K' }
        ],
        'Nail Treatment': [
            { id: 11, name: 'Manicure', time: 'Service', price: 'Rp 120K' },
            { id: 12, name: 'Pedicure', time: 'Service', price: 'Rp 150K' },
            { id: 13, name: 'Manicure Gel Polish', time: 'Service', price: 'Rp 230K' },
            { id: 14, name: 'Pedicure Gel Polish', time: 'Service', price: 'Rp 260K' },
            { id: 15, name: 'Nail Gel Polish', time: 'Service', price: 'Rp 120K' },
            { id: 16, name: 'Normal Polish', time: 'Service', price: 'Rp 100K' },
            { id: 17, name: 'Nail Gel Remove', time: 'Service', price: 'Rp 50K' },
            { id: 18, name: 'Nail Art Flowers', time: 'Per finger', price: 'Rp 10K' }
        ],
        'Face Treatment': [
            { id: 19, name: 'Traditional Facial', time: '30 mins', price: 'Rp 120K' },
            { id: 20, name: 'OMG Facial', time: '60 mins', price: 'Rp 170K' },
            { id: 21, name: 'Instant Glow', time: '70 mins', price: 'Rp 270K' },
            { id: 22, name: 'Ear Candle', time: '30 mins', price: 'Rp 80K' }
        ],
        'Hair Treatment': [
            { id: 23, name: 'Hair Creambath', time: '60 mins', price: 'Rp 150K' },
            { id: 24, name: 'Hair Mask', time: '60 mins', price: 'Rp 200K' },
            { id: 25, name: 'Hair Wash and Dry', time: 'Service', price: 'Rp 60K' },
            { id: 26, name: 'Hair Braiding', time: 'Service', price: 'Rp 300K - 500K' },
            { id: 27, name: 'Hair Wash + Iron Hair', time: 'Service', price: 'Rp 120K' }
        ],
        'Waxing': [
            { id: 28, name: 'Underarms', time: 'Service', price: 'Rp 100K' },
            { id: 29, name: 'Hands / Lower Legs', time: 'Service', price: 'Rp 150K' },
            { id: 30, name: 'Full Legs', time: 'Service', price: 'Rp 200K' },
            { id: 31, name: 'Bikini Line', time: 'Service', price: 'Rp 200K' }
        ],
        'Packages': [
            { id: 32, name: 'Package 1', time: '2.5 Hours', price: 'Rp 380K' },
            { id: 33, name: 'Package 2', time: '2 Hours', price: 'Rp 330K' },
            { id: 34, name: 'Package 3', time: '2 Hours', price: 'Rp 330K' },
            { id: 35, name: 'Package 4', time: '1.5 Hours', price: 'Rp 280K' },
            { id: 36, name: 'Package 5', time: '1 Hour', price: 'Rp 200K' }
        ]
    };

    // Modals state
    const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
    
    // Cancellation Modal state
    const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
    const [selectedCancelId, setSelectedCancelId] = useState(null);

    // Accordion State for Catalog
    const [expandedCategory, setExpandedCategory] = useState(null);

    // Logout Modal State
    const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

    // Profile Form
    const { data: profileData, setData: setProfileData, post: postProfile, processing: profileProcessing, errors: profileErrors, reset: resetProfile } = useForm({
        name: user.name,
        email: user.email,
        phone: user.phone || '',
        photo: null,
        _method: 'patch',
    });
    
    const handleProfileSubmit = (e) => {
        e.preventDefault();
        postProfile(route('profile.update'), {
            preserveScroll: true,
            onSuccess: () => setIsProfileModalOpen(false)
        });
    };

    // Appointment Form
    const { data: apptData, setData: setApptData, post: postAppt, processing: apptProcessing, errors: apptErrors, reset: resetAppt } = useForm({
        category: '',
        specific_treatment: '',
        duration: '',
        price: '',
        appointment_datetime: '',
        notes: '',
    });

    const handleSpecificTreatmentChange = (e) => {
        const selectionId = e.target.value;
        const treatmentsOptions = specificTreatmentsMap[apptData.category] || [];
        const selectedObj = treatmentsOptions.find(t => t.id.toString() === selectionId);
        if (selectedObj) {
            setApptData({ 
                ...apptData, 
                specific_treatment: selectedObj.name,
                duration: selectedObj.time,
                price: selectedObj.price
            });
        }
    };

    const handleApptSubmit = (e) => {
        e.preventDefault();
        postAppt(route('appointments.store'), {
            onSuccess: () => resetAppt()
        });
    };

    const confirmCancelPrompt = (id) => {
        setSelectedCancelId(id);
        setIsCancelModalOpen(true);
    };

    const performCancel = () => {
        if(selectedCancelId) {
            router.delete(route('appointments.destroy', selectedCancelId), {
                preserveScroll: true,
                onSuccess: () => setIsCancelModalOpen(false)
            });
        }
    };

    return (
        <div className="min-h-screen bg-[#F0F0F0] text-[#333333] font-sans selection:bg-[#C5A880] selection:text-white pb-24 lg:pb-0 overflow-x-hidden">
            <Head title="Dashboard | OMG Spa" />

            {/* Navbar */}
            <nav className={`fixed w-full z-40 transition-all duration-500 ${scrolled ? 'bg-[#F9F9F9] shadow-sm py-4' : 'bg-[#F9F9F9] py-4'}`}>
                <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between items-center">
                    <Link href="/" className="flex items-center gap-4 group">
                        <img
                            src="/logo.png"
                            alt="OMG Salon Logo"
                            className="h-12 w-auto transition-all duration-500 group-hover:scale-105"
                            style={{ filter: 'invert(0.8) sepia(1) hue-rotate(350deg) saturate(3) brightness(0.8)' }}
                        />
                        <span className="text-lg font-serif font-light tracking-[0.2em] hidden md:block text-[#333333]">
                            OMG SPA & SALON
                        </span>
                    </Link>
                    
                    <div className="flex items-center gap-6">
                        {/* Status Indicator */}
                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#EAEAEA] bg-white shadow-sm">
                            <span className={`w-2.5 h-2.5 rounded-full animate-pulse ${isOpen ? 'bg-green-500' : 'bg-red-500'}`}></span>
                            <span className="text-[11px] uppercase tracking-wider font-medium text-[#555555]">
                                {isOpen ? 'Open Now' : 'Closed'}
                            </span>
                        </div>

                        <div className="flex items-center gap-4 border-l border-[#EAEAEA] pl-6 ml-2">
                            <button 
                                onClick={() => setIsProfileModalOpen(true)}
                                className="flex items-center gap-3 group text-left"
                            >
                                <div className="w-9 h-9 rounded-full bg-[#EAEAEA] overflow-hidden border border-[#C5A880]/30 shadow-inner flex items-center justify-center relative">
                                    {user.photo ? (
                                        <img src={`/storage/${user.photo}`} className="w-full h-full object-cover group-hover:opacity-75 transition-opacity" alt="Profile" />
                                    ) : (
                                        <svg className="w-5 h-5 text-[#888888] group-hover:opacity-75 transition-opacity" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/></svg>
                                    )}
                                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                                    </div>
                                </div>
                                <div className="hidden sm:block">
                                    <span className="text-sm font-medium tracking-wider uppercase block text-[#333333] group-hover:text-[#C5A880] transition-colors">{user.name}</span>
                                    <span className="text-[10px] text-[#888888] uppercase tracking-widest">Edit Profile</span>
                                </div>
                            </button>

                            <button onClick={() => setIsLogoutModalOpen(true)} className="text-xs uppercase tracking-widest text-[#888888] hover:text-red-500 transition-colors ml-4 pl-4 border-l border-[#EAEAEA]">
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Profile Edit Modal using Framer Motion */}
            <AnimatePresence>
                {isProfileModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
                        <motion.div 
                            initial={{ opacity: 0 }} 
                            animate={{ opacity: 1 }} 
                            exit={{ opacity: 0 }} 
                            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                            onClick={() => setIsProfileModalOpen(false)}
                        ></motion.div>

                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            transition={{ duration: 0.3, ease: 'easeOut' }}
                            className="bg-[#F9F9F9] w-full max-w-lg rounded shadow-2xl relative z-10 overflow-hidden"
                        >
                            <div className="p-8">
                                <div className="flex justify-between items-center mb-6">
                                    <h2 className="text-2xl font-serif text-[#333333]">Edit Profile</h2>
                                    <button onClick={() => setIsProfileModalOpen(false)} className="text-[#888888] hover:text-[#333333]">
                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                                    </button>
                                </div>
                                
                                <form onSubmit={handleProfileSubmit} className="space-y-5">
                                    <div>
                                        <label className="block text-xs uppercase tracking-[0.1em] text-[#555555] mb-2 font-medium">Profile Photo</label>
                                        <input 
                                            type="file" 
                                            accept="image/*"
                                            onChange={(e) => setProfileData('photo', e.target.files[0])}
                                            className="w-full text-sm text-[#888888] file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-xs file:uppercase file:tracking-widest file:bg-[#EAEAEA] file:text-[#333333] hover:file:bg-[#C5A880] hover:file:text-white transition-colors cursor-pointer"
                                        />
                                        {profileErrors.photo && <p className="text-red-500 text-xs mt-1">{profileErrors.photo}</p>}
                                    </div>
                                    <div>
                                        <label className="block text-xs uppercase tracking-[0.1em] text-[#555555] mb-2 font-medium">Full Name</label>
                                        <input type="text" value={profileData.name} onChange={e => setProfileData('name', e.target.value)} className="w-full border border-[#EAEAEA] bg-white rounded-[4px] py-2.5 px-4 text-sm focus:border-[#C5A880] focus:ring-1 focus:ring-[#C5A880] shadow-sm transition-colors" />
                                        {profileErrors.name && <p className="text-red-500 text-xs mt-1">{profileErrors.name}</p>}
                                    </div>
                                    <div>
                                        <label className="block text-xs uppercase tracking-[0.1em] text-[#555555] mb-2 font-medium">Email Address</label>
                                        <input type="email" value={profileData.email} onChange={e => setProfileData('email', e.target.value)} className="w-full border border-[#EAEAEA] bg-white rounded-[4px] py-2.5 px-4 text-sm focus:border-[#C5A880] focus:ring-1 focus:ring-[#C5A880] shadow-sm transition-colors" />
                                        {profileErrors.email && <p className="text-red-500 text-xs mt-1">{profileErrors.email}</p>}
                                    </div>
                                    <div>
                                        <label className="block text-xs uppercase tracking-[0.1em] text-[#555555] mb-2 font-medium">Phone Number</label>
                                        <input type="text" value={profileData.phone} onChange={e => setProfileData('phone', e.target.value)} className="w-full border border-[#EAEAEA] bg-white rounded-[4px] py-2.5 px-4 text-sm focus:border-[#C5A880] focus:ring-1 focus:ring-[#C5A880] shadow-sm transition-colors" />
                                        {profileErrors.phone && <p className="text-red-500 text-xs mt-1">{profileErrors.phone}</p>}
                                    </div>
                                    <div className="pt-4 flex justify-end gap-3">
                                        <button type="button" onClick={() => setIsProfileModalOpen(false)} className="px-5 py-2.5 text-xs tracking-widest uppercase border border-[#EAEAEA] text-[#555555] hover:bg-[#EAEAEA] transition-colors rounded-[4px]">Cancel</button>
                                        <button type="submit" disabled={profileProcessing} className="px-5 py-2.5 text-xs tracking-widest uppercase bg-[#333333] text-white hover:bg-[#C5A880] transition-colors rounded-[4px] shadow-sm disabled:opacity-50">Save Changes</button>
                                    </div>
                                </form>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Custom Cancellation Confirmation Modal using Framer Motion */}
            <AnimatePresence>
                {isCancelModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
                        <motion.div 
                            initial={{ opacity: 0 }} 
                            animate={{ opacity: 1 }} 
                            exit={{ opacity: 0 }} 
                            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                            onClick={() => setIsCancelModalOpen(false)}
                        ></motion.div>

                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95, y: 10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 10 }}
                            transition={{ duration: 0.2, ease: 'easeOut' }}
                            className="bg-white w-full max-w-sm rounded shadow-2xl relative z-10 overflow-hidden text-center p-8 border-t-2 border-[#C5A880]"
                        >
                            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-100 mb-4">
                                <svg className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-serif text-[#333333] mb-2">Cancel Appointment</h3>
                            <p className="text-sm text-[#888888] mb-6 font-light">Are you absolutely sure you want to cancel this booking? This action cannot be undone.</p>
                            
                            <div className="flex flex-col gap-3 mt-4">
                                <button 
                                    onClick={performCancel}
                                    className="w-full bg-red-600 text-white rounded-[4px] py-3 text-xs tracking-widest uppercase hover:bg-red-700 transition-colors shadow-sm font-medium"
                                >
                                    Yes, Cancel It
                                </button>
                                <button 
                                    onClick={() => setIsCancelModalOpen(false)}
                                    className="w-full bg-transparent text-[#555555] border border-[#EAEAEA] rounded-[4px] py-3 text-xs tracking-widest uppercase hover:bg-[#F9F9F9] hover:text-[#333333] transition-colors"
                                >
                                    Keep Booking
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Custom Logout Confirmation Modal */}
            <AnimatePresence>
                {isLogoutModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
                        <motion.div 
                            initial={{ opacity: 0 }} 
                            animate={{ opacity: 1 }} 
                            exit={{ opacity: 0 }} 
                            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                            onClick={() => setIsLogoutModalOpen(false)}
                        ></motion.div>

                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95, y: 10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 10 }}
                            transition={{ duration: 0.2, ease: 'easeOut' }}
                            className="bg-white w-full max-w-sm rounded shadow-2xl relative z-10 overflow-hidden text-center p-8 border-t-2 border-[#C5A880]"
                        >
                            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 mb-4">
                                <svg className="h-6 w-6 text-orange-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-serif text-[#333333] mb-2">Log Out</h3>
                            <p className="text-sm text-[#888888] mb-6 font-light">Are you sure you want to log out from the dashboard?</p>
                            
                            <div className="flex flex-col gap-3 mt-4">
                                <Link 
                                    href={route('logout')} method="post" as="button" onClick={() => setIsLogoutModalOpen(false)}
                                    className="w-full bg-[#333333] text-white rounded-[4px] py-3 text-xs tracking-widest uppercase hover:bg-[#C5A880] transition-colors shadow-sm font-medium"
                                >
                                    Yes, Log Out
                                </Link>
                                <button 
                                    onClick={() => setIsLogoutModalOpen(false)}
                                    className="w-full bg-transparent text-[#555555] border border-[#EAEAEA] rounded-[4px] py-3 text-xs tracking-widest uppercase hover:bg-[#F9F9F9] hover:text-[#333333] transition-colors"
                                >
                                    Stay Logged In
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Main Content Area */}
            <main className="pt-32 pb-20 px-6 max-w-7xl mx-auto lg:px-12">
                <div className="flex flex-col lg:flex-row gap-12 items-start">
                    
                    {/* Left Column - Booking Form */}
                    <div className="w-full lg:w-1/3 bg-[#F9F9F9] border border-[#EAEAEA] p-8 shadow-sm">
                        <div className="mb-8">
                            <span className="text-xs md:text-[13px] tracking-[0.3em] text-[#C5A880] uppercase mb-2 block">Reservation</span>
                            <h2 className="text-2xl font-serif text-[#333333]">Book Appointment</h2>
                        </div>

                        <form onSubmit={handleApptSubmit} className="space-y-6">
                            <div>
                                <label className="block text-xs md:text-[13px] uppercase tracking-[0.1em] text-[#555555] mb-2 font-medium">Service Category</label>
                                <select 
                                    value={apptData.category}
                                    onChange={e => setApptData({ 
                                        ...apptData, 
                                        category: e.target.value, 
                                        specific_treatment: '',
                                        duration: '',
                                        price: ''
                                    })}
                                    className="w-full border border-[#EAEAEA] bg-white rounded-[4px] py-3 px-4 text-sm text-[#333333] focus:border-[#C5A880] focus:ring-1 focus:ring-[#C5A880] shadow-sm appearance-none"
                                    required
                                >
                                    <option value="" disabled>Select a category...</option>
                                    {catalogTreatments.map((t, i) => (
                                        <option key={i} value={t.name}>{t.name}</option>
                                    ))}
                                </select>
                                {apptErrors.category && <p className="text-red-500 text-xs mt-1">{apptErrors.category}</p>}
                            </div>

                            {apptData.category && (
                                <div>
                                    <label className="block text-xs md:text-[13px] uppercase tracking-[0.1em] text-[#555555] mb-2 font-medium">Specific Treatment</label>
                                    <select 
                                        value={
                                            specificTreatmentsMap[apptData.category]?.find(t => 
                                                t.name === apptData.specific_treatment && t.time === apptData.duration
                                            )?.id || ""
                                        }
                                        onChange={handleSpecificTreatmentChange}
                                        className="w-full border border-[#EAEAEA] bg-white rounded-[4px] py-3 px-4 text-sm text-[#333333] focus:border-[#C5A880] focus:ring-1 focus:ring-[#C5A880] shadow-sm appearance-none"
                                        required
                                    >
                                        <option value="" disabled>Select a specific treatment...</option>
                                        {specificTreatmentsMap[apptData.category]?.map((t) => (
                                            <option key={t.id} value={t.id}>
                                                {t.name} {t.time !== 'Service' && t.time !== 'Per finger' ? `(${t.time})` : ''} - {t.price}
                                            </option>
                                        ))}
                                    </select>
                                    {apptErrors.specific_treatment && <p className="text-red-500 text-xs mt-1">{apptErrors.specific_treatment}</p>}
                                </div>
                            )}

                            <div>
                                <label className="block text-xs md:text-[13px] uppercase tracking-[0.1em] text-[#555555] mb-2 font-medium">Date & Time</label>
                                <input 
                                    type="datetime-local" 
                                    value={apptData.appointment_datetime}
                                    onChange={e => setApptData('appointment_datetime', e.target.value)}
                                    className="w-full border border-[#EAEAEA] bg-white rounded-[4px] py-3 px-4 text-sm text-[#333333] focus:border-[#C5A880] focus:ring-1 focus:ring-[#C5A880] shadow-sm"
                                    required
                                />
                                {apptErrors.appointment_datetime && <p className="text-red-500 text-xs mt-1">{apptErrors.appointment_datetime}</p>}
                            </div>

                            <div>
                                <label className="block text-xs md:text-[13px] uppercase tracking-[0.1em] text-[#555555] mb-2 font-medium">Additional Notes</label>
                                <textarea 
                                    rows="3"
                                    value={apptData.notes}
                                    onChange={e => setApptData('notes', e.target.value)}
                                    placeholder="Any special requests or details..."
                                    className="w-full border border-[#EAEAEA] bg-white rounded-[4px] py-3 px-4 text-sm text-[#333333] focus:border-[#C5A880] focus:ring-1 focus:ring-[#C5A880] shadow-sm resize-none"
                                ></textarea>
                                {apptErrors.notes && <p className="text-red-500 text-xs mt-1">{apptErrors.notes}</p>}
                            </div>

                            <button 
                                type="submit"
                                disabled={apptProcessing}
                                className="w-full bg-[#333333] text-white py-4 text-xs md:text-sm tracking-[0.2em] uppercase hover:bg-[#C5A880] transition-colors shadow-sm disabled:opacity-50"
                            >
                                Confirm Booking
                            </button>
                        </form>
                    </div>

                    {/* Right Column - Appointments Table */}
                    <div className="w-full lg:w-2/3">
                        <div className="mb-6 flex justify-between items-end border-b border-[#EAEAEA] pb-4">
                            <div>
                                <span className="text-xs md:text-[13px] tracking-[0.3em] text-[#C5A880] uppercase mb-2 block">History</span>
                                <h2 className="text-2xl font-serif text-[#333333]">My Appointments</h2>
                            </div>
                        </div>

                        {appointments && appointments.length > 0 ? (
                            <div className="overflow-x-auto bg-white border border-[#EAEAEA] shadow-sm">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="bg-[#F9F9F9] border-b border-[#EAEAEA]">
                                            <th className="py-4 px-6 text-xs uppercase tracking-widest font-medium text-[#888888] w-24">Date</th>
                                            <th className="py-4 px-6 text-xs uppercase tracking-widest font-medium text-[#888888]">Service Details</th>
                                            <th className="py-4 px-6 text-xs uppercase tracking-widest font-medium text-[#888888]">Status</th>
                                            <th className="py-4 px-6 text-xs uppercase tracking-widest font-medium text-[#888888] text-right">Settings</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {appointments.map((appt) => {
                                            const createdTime = new Date(appt.created_at).getTime();
                                            const nowTime = new Date().getTime();
                                            const isCancellable = (nowTime - createdTime) < (60 * 60 * 1000); 

                                            return (
                                                <tr key={appt.id} className="border-b border-[#F9F9F9] hover:bg-[#FAFAFA] transition-colors">
                                                    <td className="py-4 px-6 text-sm text-[#333333]">
                                                        {new Date(appt.appointment_datetime).toLocaleString('en-GB', { 
                                                            day: '2-digit', month: 'short', year: 'numeric',
                                                            hour: '2-digit', minute: '2-digit'
                                                        })}
                                                    </td>
                                                    <td className="py-4 px-6 text-sm text-[#333333] font-medium leading-relaxed">
                                                        <span className="block text-[#C5A880] text-xs uppercase tracking-widest mb-1">{appt.category}</span>
                                                        {appt.specific_treatment}
                                                        <div className="text-[11px] font-normal text-[#888888] mt-1 pt-1 border-t border-[#EAEAEA] border-dotted w-fit flex gap-3">
                                                            <span>⏳ {appt.duration}</span>
                                                            <span className="font-semibold text-[#555555]">💰 {appt.price}</span>
                                                        </div>
                                                    </td>
                                                    <td className="py-4 px-6">
                                                        <span className={`inline-flex px-2.5 py-1 text-[10px] uppercase tracking-widest rounded-full font-medium border
                                                            ${appt.status === 'Pending' ? 'bg-amber-50 text-amber-600 border-amber-200' : 
                                                              appt.status === 'Responded' ? 'bg-blue-50 text-blue-600 border-blue-200' : 
                                                              'bg-green-50 text-green-600 border-green-200'}`}>
                                                            {appt.status}
                                                        </span>
                                                    </td>
                                                    <td className="py-4 px-6 text-right">
                                                        {isCancellable && appt.status === 'Pending' ? (
                                                            <button 
                                                                onClick={() => confirmCancelPrompt(appt.id)}
                                                                className="px-3 py-1.5 text-[10px] uppercase tracking-widest text-[#555555] bg-white border border-[#EAEAEA] hover:border-red-300 hover:text-red-500 rounded-[2px] transition-colors shadow-sm"
                                                            >
                                                                Cancel
                                                            </button>
                                                        ) : (
                                                            <span className="text-[11px] text-[#A89F91] uppercase tracking-wider">-</span>
                                                        )}
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <div className="bg-[#F9F9F9] border border-[#EAEAEA] p-12 text-center">
                                <p className="text-[#888888] font-light mb-4 text-base md:text-lg">You haven't made any appointments yet.</p>
                                <p className="text-[#A89F91] text-xs md:text-sm">Use the booking form to schedule your first wellness session.</p>
                            </div>
                        )}
                    </div>
                </div>
            </main>

            {/* Mirrored Content - Catalog */}
            <section className="py-24 px-6 bg-[#F0F0F0] relative z-10 border-t border-[#EAEAEA]">
                <div className="max-w-7xl mx-auto lg:px-12">
                     <div className="text-center mb-16">
                        <span className="text-xs md:text-[13px] tracking-[0.3em] text-[#C5A880] uppercase mb-4 block">Explore</span>
                        <h2 className="text-3xl md:text-5xl font-serif text-[#333333]">Our Offerings</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 text-left">
                        {catalogTreatments.map((item, index) => (
                            <div 
                                key={index} 
                                onClick={() => setExpandedCategory(expandedCategory === item.name ? null : item.name)}
                                className="group relative bg-[#F9F9F9] transition-all duration-500 shadow-sm hover:shadow-xl hover:-translate-y-1 cursor-pointer border border-[#EAEAEA] overflow-hidden flex flex-col"
                            >
                                <div className={`overflow-hidden w-full relative transition-all duration-500 ${expandedCategory === item.name ? 'h-24 md:h-32' : 'aspect-[4/3]'}`}>
                                    <div className="absolute inset-0 bg-black/20 z-10 group-hover:bg-black/10 transition-colors duration-500"></div>
                                    <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out" loading="lazy" />
                                </div>
                                <div className={`p-8 text-center bg-[#F9F9F9] z-20 relative transition-all duration-300 ${expandedCategory === item.name ? 'border-b border-[#EAEAEA]' : ''}`}>
                                    <h3 className="text-xl font-serif text-[#333333] mb-2 group-hover:text-[#C5A880] transition-colors flex items-center justify-center gap-2">
                                        {item.name}
                                        <svg className={`w-4 h-4 transition-transform duration-300 ${expandedCategory === item.name ? 'rotate-180 text-[#C5A880]' : 'text-[#888888]'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                                    </h3>
                                    <p className="text-[#888888] text-xs tracking-widest uppercase font-light">{item.desc}</p>
                                </div>

                                <AnimatePresence>
                                    {expandedCategory === item.name && (
                                        <motion.div 
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3, ease: 'easeOut' }}
                                            className="bg-white w-full"
                                        >
                                            <div className="py-2 px-6">
                                                {specificTreatmentsMap[item.name]?.map((t) => (
                                                    <div key={t.id} className="flex justify-between items-start border-b border-[#F5F5F5] py-4 last:border-0 hover:bg-[#FAFAFA] transition-colors px-2 -mx-2">
                                                        <div className="flex flex-col text-left">
                                                            <span className="font-serif text-[#333333] mb-1 text-sm md:text-[15px] leading-tight">{t.name}</span>
                                                            <span className="text-[10px] md:text-xs uppercase tracking-wider text-[#A89F91]">{t.time}</span>
                                                        </div>
                                                        <div className="font-medium text-[#C5A880] text-sm md:text-[15px] whitespace-nowrap pl-4 pt-0.5">
                                                            {t.price}
                                                        </div>
                                                    </div>
                                                ))}
                                                <div className="pt-4 pb-6 text-center">
                                                    <button 
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            setApptData({ ...apptData, category: item.name, specific_treatment: '', duration: '', price: '' });
                                                            window.scrollTo({ top: 0, behavior: 'smooth' });
                                                        }}
                                                        className="text-xs uppercase tracking-[0.2em] text-[#555555] hover:text-[#C5A880] font-medium border-b border-transparent hover:border-[#C5A880] transition-colors pb-1"
                                                    >
                                                        Book This Category
                                                    </button>
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Mirrored Content - Gallery */}
            <section className="py-24 bg-[#F9F9F9] relative z-10 border-t border-[#F0F0F0] overflow-hidden">
                <div className="text-center mb-16 px-6 relative z-20">
                    <span className="text-xs md:text-[13px] tracking-[0.3em] text-[#C5A880] uppercase mb-4 block">Gallery</span>
                    <h2 className="text-3xl md:text-5xl font-serif text-[#333333]">Our Moments</h2>
                </div>
                <div className="w-full relative group">
                    <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-[#F9F9F9] to-transparent z-20"></div>
                    <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-[#F9F9F9] to-transparent z-20"></div>
                    <div className="flex w-[200%] md:w-[150%] lg:w-[120%] animate-[scrollLeft_30s_linear_infinite] group-hover:[animation-play-state:paused]">
                        {scrollingGallery.map((img, idx) => (
                            <div key={idx} className="w-[280px] md:w-[350px] aspect-[4/5] mx-4 shrink-0 overflow-hidden relative shadow-sm">
                                <img src={img} className="w-full h-full object-cover hover:scale-110 transition-transform duration-700 ease-in-out" alt="Spa Moment" loading="lazy" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <style>{`
                @keyframes scrollLeft {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
            `}</style>
            <Footer />
        </div>
    );
}
