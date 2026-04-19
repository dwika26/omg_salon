import { Head, Link, useForm, router } from '@inertiajs/react';
import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';

export default function AdminDashboard({ auth, appointments, staffs, stats }) {
    const { user } = auth;
    
    // State to hold temporary staff selections for appointments ready to be completed
    const [selectedStaffs, setSelectedStaffs] = useState({});

    // Live Update State
    const REFRESH_INTERVAL = 30; // seconds
    const [countdown, setCountdown] = useState(REFRESH_INTERVAL);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [lastUpdated, setLastUpdated] = useState(new Date());
    const [isLive, setIsLive] = useState(true);

    const doRefresh = useCallback(() => {
        setIsRefreshing(true);
        router.reload({ preserveScroll: true, onFinish: () => {
            setIsRefreshing(false);
            setLastUpdated(new Date());
            setCountdown(REFRESH_INTERVAL);
        }});
    }, []);

    // Auto-polling countdown
    useEffect(() => {
        if (!isLive) return;
        const timer = setInterval(() => {
            setCountdown(prev => {
                if (prev <= 1) {
                    doRefresh();
                    return REFRESH_INTERVAL;
                }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(timer);
    }, [isLive, doRefresh]);

    const handleConfirm = (id) => {
        router.patch(route('admin.appointments.respond', id), {}, {
            preserveScroll: true
        });
    };

    const handleComplete = (id) => {
        if (!selectedStaffs[id]) {
            alert('Please select a staff member to handle this service!');
            return;
        }
        router.patch(route('admin.appointments.complete', id), { staff_id: selectedStaffs[id] }, {
            preserveScroll: true
        });
    };

    const formatRupiah = (number) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(number);
    };

    const formatWA = (phone, name, service, date) => {
        // Strip out non-numeric
        let cleanPhone = phone ? phone.replace(/\D/g, '') : '';
        // If it starts with 0, replace with 62
        if (cleanPhone.startsWith('0')) {
            cleanPhone = '62' + cleanPhone.substring(1);
        }
        
        const friendlyDate = new Date(date).toLocaleString('en-GB', { 
            day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
        });

        const message = `Halo ${name},\n\nTerima kasih telah melakukan reservasi di OMG Spa & Salon.\n\nDetail Reservasi:\nLayanan: ${service}\nWaktu: ${friendlyDate}\n\nKami mengonfirmasi jadwal ini. Sampai jumpa! ðŸŒŸ`;

        return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
    };

    return (
        <div className="min-h-screen bg-[#F5F2F0] text-[#333333] font-sans selection:bg-[#C5A880] selection:text-white pb-24 lg:pb-0 overflow-x-hidden">
            <Head title="Admin Dashboard | OMG Spa" />

            {/* Navbar */}
            <nav className="fixed w-full z-40 bg-[#F9F9F9] border-b border-[#EAEAEA] py-4 shadow-sm">
                <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
                    <Link href="/" className="flex items-center gap-4 group">
                        <span className="text-lg font-serif font-medium tracking-[0.2em] text-[#333333]">
                            OMG SPA <span className="text-[#C5A880]">ADMIN</span>
                        </span>
                    </Link>
                    
                    <div className="flex items-center gap-6">
                        <div className="text-right hidden sm:block">
                            <span className="text-sm font-medium tracking-wider uppercase block text-[#333333]">{user.name}</span>
                            <span className="text-[10px] text-[#C5A880] uppercase tracking-widest font-bold">Administrator</span>
                        </div>

                        {/* Live Update Controls */}
                        <div className="flex items-center gap-3 border-l border-[#EAEAEA] pl-6 ml-2">
                            {/* Live indicator + toggle */}
                            <button
                                onClick={() => { setIsLive(v => !v); setCountdown(REFRESH_INTERVAL); }}
                                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border text-[10px] uppercase tracking-widest font-bold transition-all ${
                                    isLive
                                        ? 'bg-green-50 text-green-600 border-green-200 hover:bg-green-100'
                                        : 'bg-gray-100 text-[#888888] border-[#EAEAEA] hover:bg-gray-200'
                                }`}
                            >
                                <span className={`w-1.5 h-1.5 rounded-full ${isLive ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`}></span>
                                {isLive ? `Live Â· ${countdown}s` : 'Paused'}
                            </button>

                            {/* Manual Refresh Button */}
                            <button
                                onClick={doRefresh}
                                disabled={isRefreshing}
                                title="Refresh data now"
                                className="flex items-center gap-1.5 px-3 py-1.5 text-[10px] uppercase tracking-widest font-bold border border-[#EAEAEA] text-[#555555] hover:text-[#C5A880] hover:border-[#C5A880] transition-all rounded-sm disabled:opacity-50"
                            >
                                <svg
                                    className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`}
                                    fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                </svg>
                                {isRefreshing ? 'Loading...' : 'Refresh'}
                            </button>
                        </div>

                        <Link href={route('staff.index')} className="text-xs uppercase tracking-widest text-[#555555] hover:text-[#C5A880] transition-colors border-l border-[#EAEAEA] pl-6">
                            Team
                        </Link>
                        <Link href={route('admin.bookkeeping.index')} className="text-xs uppercase tracking-widest text-[#555555] hover:text-[#C5A880] transition-colors border-l border-[#EAEAEA] pl-6">
                            Bookkeeping
                        </Link>
                        <Link href={route('admin.content.index')} className="text-xs uppercase tracking-widest text-[#555555] hover:text-[#C5A880] transition-colors border-l border-[#EAEAEA] pl-6">
                            CMS
                        </Link>
                        <Link href={route('logout')} method="post" as="button" className="text-xs uppercase tracking-widest text-[#888888] hover:text-red-500 transition-colors ml-4 border-l border-[#EAEAEA] pl-6">
                            Logout
                        </Link>
                    </div>
                </div>
            </nav>

            <main className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
                <div className="mb-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
                    <div>
                        <h1 className="text-3xl font-serif text-[#333333] mb-2">Salon Overview</h1>
                        <p className="text-[#888888] font-light text-sm uppercase tracking-widest">Real-time Administration &amp; Booking Logistics</p>
                    </div>
                    <p className="text-[10px] uppercase tracking-widest text-[#A89F91]">
                        Last updated: {lastUpdated.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                    </p>
                </div>

                {/* Statistic Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white p-8 border border-[#EAEAEA] shadow-sm relative overflow-hidden group">
                        <div className="absolute -right-4 -top-4 w-24 h-24 bg-[#F9F9F9] rounded-full opacity-50 group-hover:scale-150 transition-transform duration-700"></div>
                        <span className="text-xs uppercase tracking-[0.2em] text-[#888888] mb-2 block relative z-10">Today's Bookings</span>
                        <div className="text-4xl font-serif text-[#333333] relative z-10">{stats.today}</div>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white p-8 border border-[#EAEAEA] shadow-sm relative overflow-hidden group">
                        <div className="absolute -right-4 -top-4 w-24 h-24 bg-orange-50 rounded-full opacity-50 group-hover:scale-150 transition-transform duration-700"></div>
                        <span className="text-xs uppercase tracking-[0.2em] text-[#888888] mb-2 block relative z-10">Pending Requests</span>
                        <div className="text-4xl font-serif text-orange-600 relative z-10">{stats.pending}</div>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-white p-8 border border-[#EAEAEA] shadow-sm relative overflow-hidden group">
                        <div className="absolute -right-4 -top-4 w-24 h-24 bg-green-50 rounded-full opacity-50 group-hover:scale-150 transition-transform duration-700"></div>
                        <span className="text-xs uppercase tracking-[0.2em] text-[#888888] mb-2 block relative z-10">Revenue Estimate</span>
                        <div className="text-2xl lg:text-3xl font-serif text-green-700 relative z-10">{formatRupiah(stats.revenue)}</div>
                    </motion.div>
                </div>

                {/* Massive Table */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="bg-white border border-[#EAEAEA] shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-[#EAEAEA] bg-[#F9F9F9] flex justify-between items-center">
                        <h2 className="text-lg font-serif text-[#333333]">Appointment Logistics</h2>
                    </div>
                    
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse whitespace-nowrap">
                            <thead>
                                <tr className="bg-white border-b border-[#EAEAEA]">
                                    <th className="py-5 px-6 text-xs uppercase tracking-[0.2em] font-medium text-[#888888]">ID</th>
                                    <th className="py-5 px-6 text-xs uppercase tracking-[0.2em] font-medium text-[#888888]">Client Profile</th>
                                    <th className="py-5 px-6 text-xs uppercase tracking-[0.2em] font-medium text-[#888888]">Service Details</th>
                                    <th className="py-5 px-6 text-xs uppercase tracking-[0.2em] font-medium text-[#888888]">Date & Time</th>
                                    <th className="py-5 px-6 text-xs uppercase tracking-[0.2em] font-medium text-[#888888]">Status</th>
                                    <th className="py-5 px-6 text-xs uppercase tracking-[0.2em] font-medium text-[#888888] text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {appointments.length > 0 ? appointments.map((appt) => (
                                    <tr key={appt.id} className="border-b border-[#F9F9F9] hover:bg-[#FAFAFA] transition-colors">
                                        <td className="py-5 px-6 text-sm text-[#555555]">#{appt.id.toString().padStart(4, '0')}</td>
                                        <td className="py-5 px-6">
                                            <div className="flex flex-col">
                                                <span className="text-base font-medium text-[#333333] tracking-wide">{appt.user?.name || 'Unknown'}</span>
                                                <span className="text-sm text-[#888888] mt-1 flex items-center gap-1">
                                                    ðŸ“ž {appt.user?.phone || 'No Phone'}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="py-5 px-6">
                                            <div className="flex flex-col">
                                                <span className="text-xs uppercase tracking-widest text-[#C5A880] mb-1">{appt.category}</span>
                                                <span className="text-base font-medium text-[#333333]">{appt.specific_treatment}</span>
                                                <span className="text-sm text-[#888888] mt-1">{appt.duration} | {appt.price}</span>
                                            </div>
                                        </td>
                                        <td className="py-5 px-6 text-base text-[#333333]">
                                            {new Date(appt.appointment_datetime).toLocaleString('en-GB', { 
                                                day: '2-digit', month: 'short', year: 'numeric',
                                                hour: '2-digit', minute: '2-digit'
                                            })}
                                        </td>
                                        <td className="py-5 px-6">
                                            <span className={`inline-flex px-3 py-1.5 text-xs uppercase tracking-widest rounded-full font-medium border
                                                ${appt.status === 'Pending' ? 'bg-orange-50 text-orange-600 border-orange-200' : 
                                                  appt.status === 'Responded' ? 'bg-blue-50 text-blue-600 border-blue-200' : 
                                                  'bg-green-50 text-green-600 border-green-200'}`}>
                                                {appt.status}
                                            </span>
                                        </td>
                                        <td className="py-5 px-6 text-right">
                                            <div className="flex items-center justify-end gap-3">
                                                {appt.user?.phone && (
                                                    <a 
                                                        href={formatWA(appt.user.phone, appt.user.name, appt.specific_treatment, appt.appointment_datetime)} 
                                                        target="_blank" 
                                                        rel="noreferrer"
                                                        className="px-4 py-2.5 bg-[#25D366] text-white text-xs uppercase tracking-widest rounded-[2px] font-medium hover:bg-[#1DA851] transition-colors shadow-sm flex items-center gap-2"
                                                    >
                                                        WhatsApp
                                                    </a>
                                                )}

                                                {appt.status === 'Pending' && (
                                                    <button 
                                                        onClick={() => handleConfirm(appt.id)}
                                                        className="px-4 py-2.5 bg-[#333333] text-white text-xs uppercase tracking-widest rounded-[2px] font-medium hover:bg-[#C5A880] transition-colors shadow-sm"
                                                    >
                                                        Confirm
                                                    </button>
                                                )}
                                                
                                                {appt.status === 'Responded' && (
                                                    <div className="flex items-center gap-2">
                                                        <select
                                                            className="text-sm border-[#EAEAEA] text-[#555555] rounded-[2px] py-1.5 px-3 pr-8"
                                                            value={selectedStaffs[appt.id] || ''}
                                                            onChange={(e) => setSelectedStaffs({...selectedStaffs, [appt.id]: e.target.value})}
                                                        >
                                                            <option value="" disabled>Select Staff</option>
                                                            {staffs.map(staff => (
                                                                <option key={staff.id} value={staff.id}>{staff.name} ({staff.salary_type === 'Fixed' ? 'Fix' : 'Com'})</option>
                                                            ))}
                                                        </select>
                                                        <button 
                                                            onClick={() => handleComplete(appt.id)}
                                                            className="px-4 py-2.5 bg-[#C5A880] text-white text-xs uppercase tracking-widest rounded-[2px] font-medium hover:bg-[#A88C64] transition-colors shadow-sm"
                                                        >
                                                            Mark Done
                                                        </button>
                                                    </div>
                                                )}

                                                {appt.status === 'Completed' && (
                                                    <span className="px-4 py-2 text-[#888888] text-xs uppercase tracking-widest font-medium border border-[#EAEAEA] bg-[#F9F9F9] rounded-[2px] opacity-70 cursor-not-allowed">
                                                        Completed
                                                    </span>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan="6" className="py-12 text-center text-[#888888] text-sm">No appointments found in the system.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </motion.div>
            </main>

            {/* Admin Footer */}
            <footer className="border-t border-[#EAEAEA] bg-[#F9F9F9] py-4 px-6 text-center">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#A89F91]">
                    Â© {new Date().getFullYear()} OMG Spa &amp; Salon &nbsp;Â·&nbsp; Admin Panel
                </p>
            </footer>
        </div>
    );
}

