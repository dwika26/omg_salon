import { Head, Link, useForm, router } from '@inertiajs/react';
import { useState } from 'react';
import { motion } from 'framer-motion';

export default function StaffManager({ auth, staffs }) {
    const { user } = auth;

    // Form
    const { data, setData, post, processing, reset, errors } = useForm({
        name: '',
        phone: '',
        salary_type: 'Commission', // Freelance by default
        base_amount: ''
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('staff.store'), {
            onSuccess: () => reset()
        });
    };

    const deleteStaff = (id) => {
        if (confirm("Are you sure you want to remove this staff member?")) {
            router.delete(route('staff.destroy', id), { preserveScroll: true });
        }
    };

    const formatRupiah = (number) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(number);

    return (
        <div className="min-h-screen bg-[#F5F2F0] text-[#333333] font-sans selection:bg-[#C5A880] selection:text-white pb-24 lg:pb-0 overflow-x-hidden">
            <Head title="Team Management | OMG Spa Admin" />

            {/* Navbar */}
            <nav className="fixed w-full z-40 bg-[#F9F9F9] border-b border-[#EAEAEA] py-4 shadow-sm">
                <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
                    <Link href={route('admin.dashboard')} className="flex items-center gap-4 group">
                        <span className="text-lg font-serif font-medium tracking-[0.2em] text-[#333333]">
                            OMG SPA <span className="text-[#C5A880]">ADMIN</span>
                        </span>
                    </Link>
                    
                    <div className="flex items-center gap-6">
                        <Link href={route('admin.dashboard')} className="text-xs uppercase tracking-widest text-[#555555] hover:text-[#C5A880] transition-colors border-[#EAEAEA]">
                            Dashboard
                        </Link>
                        <Link href={route('staff.index')} className="text-xs uppercase tracking-widest text-[#C5A880] transition-colors pl-6 border-l border-[#EAEAEA] font-medium border-b border-[#C5A880] pb-1">
                            Team
                        </Link>
                        <Link href={route('admin.bookkeeping.index')} className="text-xs uppercase tracking-widest text-[#555555] hover:text-[#C5A880] transition-colors pl-6 border-l border-[#EAEAEA]">
                            Bookkeeping
                        </Link>
                        <Link href={route('admin.content.index')} className="text-xs uppercase tracking-widest text-[#555555] hover:text-[#C5A880] transition-colors border-l border-[#EAEAEA] pl-6">
                            CMS
                        </Link>
                        <Link href={route('logout')} method="post" as="button" className="text-xs uppercase tracking-widest text-[#888888] hover:text-red-500 transition-colors ml-4 pl-6 border-l border-[#EAEAEA]">
                            Logout
                        </Link>
                    </div>
                </div>
            </nav>

            <main className="pt-32 pb-20 px-6 max-w-7xl mx-auto space-y-12">
                <div className="mb-8">
                    <h1 className="text-3xl font-serif text-[#333333] mb-2">Team & Staff</h1>
                    <p className="text-[#888888] font-light text-sm uppercase tracking-widest">Manage Therapists, Freelancers, and Permanent Employees</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    
                    {/* Left Column: Register Form */}
                    <div className="col-span-1">
                        <div className="bg-white p-8 border border-[#EAEAEA] shadow-sm sticky top-32">
                            <h2 className="text-lg font-serif text-[#333333] mb-6">Register New Therapist</h2>
                            <form onSubmit={submit} className="space-y-4">
                                <div>
                                    <label className="block text-[11px] uppercase tracking-widest text-[#888888] mb-2 font-medium">Full Name</label>
                                    <input 
                                        type="text" 
                                        className="w-full border border-[#EAEAEA] rounded-[2px] p-3 text-sm focus:border-[#C5A880] focus:ring-0 bg-[#F9F9F9] focus:bg-white transition-colors" 
                                        placeholder="e.g. Sinta"
                                        value={data.name}
                                        onChange={e => setData('name', e.target.value)}
                                        required
                                    />
                                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                                </div>
                                <div>
                                    <label className="block text-[11px] uppercase tracking-widest text-[#888888] mb-2 font-medium">Contact Number</label>
                                    <input 
                                        type="tel" 
                                        className="w-full border border-[#EAEAEA] rounded-[2px] p-3 text-sm focus:border-[#C5A880] focus:ring-0 bg-[#F9F9F9] focus:bg-white transition-colors" 
                                        placeholder="e.g. 08123456789"
                                        value={data.phone}
                                        onChange={e => setData('phone', e.target.value)}
                                    />
                                </div>
                                <div>
                                    <label className="block text-[11px] uppercase tracking-widest text-[#888888] mb-2 font-medium">Employment Status</label>
                                    <select
                                        className="w-full border border-[#EAEAEA] rounded-[2px] p-3 text-sm focus:border-[#C5A880] focus:ring-0 bg-[#F9F9F9] focus:bg-white transition-colors"
                                        value={data.salary_type}
                                        onChange={e => setData('salary_type', e.target.value)}
                                    >
                                        <option value="Commission">Freelancer (Commission Based)</option>
                                        <option value="Fixed">Pegawai Tetap (Fixed Salary)</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-[11px] uppercase tracking-widest text-[#888888] mb-2 font-medium">
                                        {data.salary_type === 'Commission' ? 'Commission Rate (%)' : 'Fixed Base Salary (Rp)'}
                                    </label>
                                    <input 
                                        type="number"
                                        step="0.01"
                                        className="w-full border border-[#EAEAEA] rounded-[2px] p-3 text-sm focus:border-[#C5A880] focus:ring-0 bg-[#F9F9F9] focus:bg-white transition-colors" 
                                        placeholder={data.salary_type === 'Commission' ? 'e.g. 30 for 30%' : 'e.g. 100000'}
                                        value={data.base_amount}
                                        onChange={e => setData('base_amount', e.target.value)}
                                        required
                                    />
                                    <p className="text-[10px] text-[#A89F91] mt-1">
                                        {data.salary_type === 'Commission' ? 'Use whole numbers (e.g. enter 30 for 30% cut, will be stored as 0.3)' : 'Amount paid per attendance/visit.'}
                                    </p>
                                </div>
                                
                                <button type="submit" disabled={processing} className="w-full bg-[#333333] text-white uppercase tracking-widest text-xs py-3 font-medium hover:bg-[#C5A880] transition-colors rounded-[2px] mt-4 shadow-sm">
                                    {processing ? 'Registering...' : 'Register Staff'}
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Right Column: Staff List */}
                    <div className="col-span-1 lg:col-span-2">
                        <div className="bg-white border border-[#EAEAEA] shadow-sm overflow-hidden">
                            <div className="p-6 border-b border-[#EAEAEA] bg-[#F9F9F9]">
                                <h2 className="text-lg font-serif text-[#333333]">Current active staffs</h2>
                            </div>
                            
                            <div className="overflow-x-auto">
                                <table className="w-full text-left whitespace-nowrap">
                                    <thead>
                                        <tr className="bg-white border-b border-[#EAEAEA]">
                                            <th className="py-4 px-6 text-[10px] uppercase tracking-[0.2em] font-medium text-[#888888]">Therapist ID</th>
                                            <th className="py-4 px-6 text-[10px] uppercase tracking-[0.2em] font-medium text-[#888888]">Profile Info</th>
                                            <th className="py-4 px-6 text-[10px] uppercase tracking-[0.2em] font-medium text-[#888888]">Contract Type</th>
                                            <th className="py-4 px-6 text-[10px] uppercase tracking-[0.2em] font-medium text-[#888888] text-right">Settings</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {staffs.length > 0 ? staffs.map((staff) => (
                                            <tr key={staff.id} className="border-b border-[#F9F9F9] hover:bg-[#FAFAFA] transition-colors">
                                                <td className="py-5 px-6 text-sm text-[#555555]">
                                                    OMG-{staff.id.toString().padStart(3, '0')}
                                                </td>
                                                <td className="py-5 px-6">
                                                    <div className="flex flex-col">
                                                        <span className="text-base font-medium text-[#333333] tracking-wide">{staff.name}</span>
                                                        <span className="text-sm text-[#888888] mt-1 flex items-center gap-1">
                                                            📞 {staff.phone || 'No Contact Info'}
                                                        </span>
                                                    </div>
                                                </td>
                                                <td className="py-5 px-6">
                                                    <div className="flex flex-col gap-1">
                                                        {staff.salary_type === 'Commission' ? (
                                                            <span className="inline-block px-3 py-1 bg-blue-50 text-blue-600 border border-blue-200 text-[10px] uppercase tracking-wider rounded-sm w-max">
                                                                Freelance
                                                            </span>
                                                        ) : (
                                                            <span className="inline-block px-3 py-1 bg-green-50 text-green-600 border border-green-200 text-[10px] uppercase tracking-wider rounded-sm w-max">
                                                                Pegawai Tetap
                                                            </span>
                                                        )}
                                                        <span className="text-xs uppercase tracking-widest text-[#888888] mt-1">
                                                            Rate: <span className="text-[#333333]">
                                                                {staff.salary_type === 'Commission' 
                                                                    ? `${parseFloat(staff.base_amount) * 100}%` 
                                                                    : formatRupiah(staff.base_amount)}
                                                            </span>
                                                        </span>
                                                    </div>
                                                </td>
                                                <td className="py-5 px-6 text-right">
                                                    <button 
                                                        onClick={() => deleteStaff(staff.id)}
                                                        className="text-[10px] uppercase tracking-widest text-red-500 font-bold hover:text-red-700 transition-colors"
                                                    >
                                                        Remove
                                                    </button>
                                                </td>
                                            </tr>
                                        )) : (
                                            <tr>
                                                <td colSpan="4" className="py-12 text-center text-[#888888] text-sm tracking-wide">
                                                    No therapists registered yet.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Admin Footer */}
            <footer className="border-t border-[#EAEAEA] bg-[#F9F9F9] py-4 px-6 text-center">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#A89F91]">
                    © {new Date().getFullYear()} OMG Spa &amp; Salon &nbsp;·&nbsp; Admin Panel
                </p>
            </footer>
        </div>
    );
}
