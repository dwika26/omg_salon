import { Head, Link, useForm, router } from '@inertiajs/react';
import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Bookkeeping({ auth, staffs, transactions }) {
    const { user } = auth;
    const [activeTab, setActiveTab] = useState('ledger'); // 'ledger' or 'payroll'
    
    // Ledger Walk-in Form
    const { data: walkinData, setData: setWalkinData, post: postWalkin, processing: walkinProcessing, reset: resetWalkin } = useForm({
        walkin_client_name: '',
        service_name: '',
        price: '',
        staff_id: ''
    });

    const submitWalkin = (e) => {
        e.preventDefault();
        postWalkin(route('admin.bookkeeping.walkin'), {
            preserveScroll: true,
            onSuccess: () => resetWalkin()
        });
    };

    // Payroll Filters
    const [payrollStaffId, setPayrollStaffId] = useState('');
    const [periodStart, setPeriodStart] = useState('');
    const [periodEnd, setPeriodEnd] = useState('');

    const formatRupiah = (number) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(number);

    // Compute active Payroll Data using Javascript Filters + Reducers
    const payrollData = useMemo(() => {
        if (!payrollStaffId) return null;
        const staff = staffs.find(s => s.id === parseInt(payrollStaffId));
        if (!staff) return null;

        let filteredTransactions = staff.transactions;
        let filteredAttendances = staff.attendances;

        // Apply Date Filters
        if (periodStart && periodEnd) {
            const start = new Date(periodStart);
            const end = new Date(periodEnd);
            end.setHours(23, 59, 59); // Include entire end day

            filteredTransactions = filteredTransactions.filter(t => {
                const d = new Date(t.created_at);
                return d >= start && d <= end;
            });

            filteredAttendances = filteredAttendances.filter(a => {
                const d = new Date(a.visit_date);
                return d >= start && d <= end;
            });
        }

        const totalCommissionFromTransactions = filteredTransactions.reduce((acc, t) => acc + (parseFloat(t.commission_amount) || 0), 0);
        const totalGrossRevenue = filteredTransactions.reduce((acc, t) => acc + (parseFloat(t.price) || 0), 0);
        const totalVisits = filteredAttendances.length;

        const totalFixedPay = staff.salary_type === 'Fixed' ? totalVisits * parseFloat(staff.base_amount) : 0;
        const totalFinalPay = staff.salary_type === 'Fixed' ? totalFixedPay : totalCommissionFromTransactions;

        return {
            staff,
            transactionsCount: filteredTransactions.length,
            grossRevenue: totalGrossRevenue,
            totalVisits,
            totalCommission: totalCommissionFromTransactions,
            totalFixedPay,
            totalFinalPay
        };
    }, [payrollStaffId, periodStart, periodEnd, staffs]);

    // Ledger Summary Stats
    const todayTransactions = transactions.filter(t => new Date(t.created_at).toDateString() === new Date().toDateString());
    const totalIncomeToday = todayTransactions.reduce((acc, t) => acc + parseFloat(t.price), 0);
    const estimatedPayrollExpense = todayTransactions.reduce((acc, t) => acc + (parseFloat(t.commission_amount) || 0), 0);
    // Note: This estimated payroll expense only covers commissions instantly mapped today, fixed pays accumulate later!

    return (
        <div className="min-h-screen bg-[#F5F2F0] text-[#333333] font-sans printable-bg pb-24 lg:pb-0">
            <Head title="Bookkeeping & Payroll | Admin" />

            {/* Print CSS Injection */}
            <style dangerouslySetInnerHTML={{__html: `
                @media print {
                    .no-print { display: none !important; }
                    .print-only { display: block !important; }
                    .printable-bg { background: white !important; }
                    body { margin: 0; padding: 20px; font-family: serif; color: black; }
                }
            `}} />

            {/* Navbar (Hidden on Print) */}
            <nav className="fixed w-full z-40 bg-[#F9F9F9] border-b border-[#EAEAEA] py-4 shadow-sm no-print">
                <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
                    <Link href="/admin/dashboard" className="flex items-center gap-4 group">
                        <span className="text-lg font-serif font-medium tracking-[0.2em] text-[#333333]">
                            OMG SPA <span className="text-[#C5A880]">FINANCIALS</span>
                        </span>
                    </Link>
                    
                    <div className="flex items-center gap-6">
                        <div className="text-right hidden sm:block">
                            <span className="text-sm font-medium tracking-wider uppercase block text-[#333333]">{user.name}</span>
                            <span className="text-[10px] text-[#C5A880] uppercase tracking-widest font-bold">Admin Ledger</span>
                        </div>
                        <Link href="/admin/dashboard" className="text-xs uppercase tracking-widest text-[#555555] hover:text-[#C5A880] transition-colors border-l border-[#EAEAEA] pl-6 ml-2">
                            Back to Ops
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Salary Slip Print Overlay (Visible ONLY on Print) */}
            <div className="hidden print-only max-w-4xl mx-auto pt-8">
                {payrollData && (
                    <div className="border border-black p-12">
                        <div className="text-center mb-12 border-b-2 border-black pb-8">
                            <h1 className="text-4xl font-serif mb-2">OMG SPA & SALON</h1>
                            <p className="text-sm uppercase tracking-widest text-gray-600">Official Salary Slip Document</p>
                        </div>
                        <div className="grid grid-cols-2 gap-8 mb-12 text-sm uppercase tracking-widest">
                            <div>
                                <p className="mb-2"><span className="text-gray-500">Employee Name:</span> <br/><span className="text-xl font-serif text-black normal-case">{payrollData.staff.name}</span></p>
                                <p><span className="text-gray-500">Contract Rate:</span> <br/>{payrollData.staff.salary_type} ({payrollData.staff.salary_type === 'Fixed' ? formatRupiah(payrollData.staff.base_amount) + '/visit' : (payrollData.staff.base_amount * 100) + '% Commission'})</p>
                            </div>
                            <div className="text-right">
                                <p className="mb-2"><span className="text-gray-500">Period Start:</span> <br/><span className="font-medium">{periodStart || 'All Time'}</span></p>
                                <p><span className="text-gray-500">Period End:</span> <br/><span className="font-medium">{periodEnd || 'All Time'}</span></p>
                            </div>
                        </div>

                        <table className="w-full text-left border-collapse mb-12">
                            <thead>
                                <tr className="border-b-2 border-black">
                                    <th className="py-4 text-xs tracking-widest uppercase text-gray-500 font-medium">Description</th>
                                    <th className="py-4 text-xs tracking-widest uppercase text-gray-500 font-medium text-right">Value / Count</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border-b border-gray-200">
                                    <td className="py-4 text-sm font-serif">Total Transactions Handled</td>
                                    <td className="py-4 text-sm text-right">{payrollData.transactionsCount} Services</td>
                                </tr>
                                <tr className="border-b border-gray-200">
                                    <td className="py-4 text-sm font-serif">Gross Revenue Generated</td>
                                    <td className="py-4 text-sm text-right">{formatRupiah(payrollData.grossRevenue)}</td>
                                </tr>
                                {payrollData.staff.salary_type === 'Fixed' && (
                                    <tr className="border-b border-gray-200">
                                        <td className="py-4 text-sm font-serif">Total Work Visits Documented</td>
                                        <td className="py-4 text-sm text-right">{payrollData.totalVisits} Days</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>

                        <div className="flex justify-between items-center border-t-4 border-black pt-6">
                            <span className="text-lg uppercase tracking-widest font-bold">Total Authorized Payment :</span>
                            <span className="text-3xl font-serif font-bold">{formatRupiah(payrollData.totalFinalPay)}</span>
                        </div>
                        <div className="mt-24 text-center text-xs tracking-widest text-gray-400">
                            SYSTEM GENERATED ON {new Date().toLocaleDateString('en-GB')}
                        </div>
                    </div>
                )}
            </div>

            {/* Main Interface */}
            <main className="pt-32 pb-20 px-6 max-w-7xl mx-auto no-print">
                <div className="flex justify-center gap-6 mb-12 border-b border-[#EAEAEA] pb-4">
                    <button 
                        onClick={() => setActiveTab('ledger')}
                        className={`text-sm tracking-[0.2em] uppercase font-medium pb-2 transition-colors ${activeTab === 'ledger' ? 'text-[#C5A880] border-b-2 border-[#C5A880]' : 'text-[#888888] hover:text-[#333333]'}`}
                    >
                        General Ledger
                    </button>
                    <button 
                        onClick={() => setActiveTab('payroll')}
                        className={`text-sm tracking-[0.2em] uppercase font-medium pb-2 transition-colors ${activeTab === 'payroll' ? 'text-[#C5A880] border-b-2 border-[#C5A880]' : 'text-[#888888] hover:text-[#333333]'}`}
                    >
                        Staff Payroll
                    </button>
                </div>

                {activeTab === 'ledger' && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                        {/* Financial Snapshot */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-white p-8 border border-[#EAEAEA] shadow-sm">
                                <span className="text-xs uppercase tracking-[0.2em] text-[#888888] mb-1 block">Total Income (Today)</span>
                                <div className="text-3xl font-serif text-green-700">{formatRupiah(totalIncomeToday)}</div>
                            </div>
                            <div className="bg-white p-8 border border-[#EAEAEA] shadow-sm">
                                <span className="text-xs uppercase tracking-[0.2em] text-[#888888] mb-1 block">Total Treatments (Today)</span>
                                <div className="text-3xl font-serif text-[#333333]">{todayTransactions.length}</div>
                            </div>
                            <div className="bg-white p-8 border border-[#EAEAEA] shadow-sm">
                                <span className="text-xs uppercase tracking-[0.2em] text-[#888888] mb-1 block">Est. Commission Paid (Today)</span>
                                <div className="text-3xl font-serif text-orange-600">{formatRupiah(estimatedPayrollExpense)}</div>
                            </div>
                        </div>

                        {/* Walk-in Form */}
                        <div className="bg-white p-8 border border-[#EAEAEA] shadow-sm relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-[#C5A880]/10 rounded-bl-full -z-0"></div>
                            <h3 className="text-xl font-serif mb-6 relative z-10">Add Walk-In Manual Transaction</h3>
                            <form onSubmit={submitWalkin} className="grid grid-cols-1 md:grid-cols-5 gap-4 relative z-10 items-end">
                                <div>
                                    <label className="block text-xs uppercase tracking-widest text-[#888888] mb-2">Client Name</label>
                                    <input type="text" required value={walkinData.walkin_client_name} onChange={e => setWalkinData('walkin_client_name', e.target.value)} className="w-full text-sm py-3 px-3 border border-[#EAEAEA] rounded-[2px]" placeholder="e.g. Maria" />
                                </div>
                                <div>
                                    <label className="block text-xs uppercase tracking-widest text-[#888888] mb-2">Service</label>
                                    <input type="text" required value={walkinData.service_name} onChange={e => setWalkinData('service_name', e.target.value)} className="w-full text-sm py-3 px-3 border border-[#EAEAEA] rounded-[2px]" placeholder="Eyebrow Threading" />
                                </div>
                                <div>
                                    <label className="block text-xs uppercase tracking-widest text-[#888888] mb-2">Price (Rp)</label>
                                    <input type="number" required value={walkinData.price} onChange={e => setWalkinData('price', e.target.value)} className="w-full text-sm py-3 px-3 border border-[#EAEAEA] rounded-[2px]" placeholder="150000" />
                                </div>
                                <div>
                                    <label className="block text-xs uppercase tracking-widest text-[#888888] mb-2">Handled By</label>
                                    <select required value={walkinData.staff_id} onChange={e => setWalkinData('staff_id', e.target.value)} className="w-full text-sm py-3 px-3 border border-[#EAEAEA] rounded-[2px]">
                                        <option value="" disabled>Select Staff</option>
                                        {staffs.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <button disabled={walkinProcessing} type="submit" className="w-full bg-[#333333] hover:bg-[#C5A880] text-white text-xs uppercase tracking-widest py-3.5 rounded-[2px] transition-colors">
                                        + Record
                                    </button>
                                </div>
                            </form>
                        </div>

                        {/* Transactions Master Table */}
                        <div className="bg-white border border-[#EAEAEA] shadow-sm">
                            <div className="p-6 border-b border-[#EAEAEA] bg-[#F9F9F9]">
                                <h2 className="text-xl font-serif">Unified General Ledger</h2>
                                <p className="text-xs text-[#888888] uppercase tracking-widest mt-1">Both Online Flow and Walk-In Records Tracked Live</p>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left whitespace-nowrap">
                                    <thead>
                                        <tr className="bg-white border-b border-[#EAEAEA]">
                                            <th className="py-5 px-6 text-xs uppercase tracking-[0.2em] text-[#888888]">Type / Date</th>
                                            <th className="py-5 px-6 text-xs uppercase tracking-[0.2em] text-[#888888]">Client</th>
                                            <th className="py-5 px-6 text-xs uppercase tracking-[0.2em] text-[#888888]">Treatment & Staff</th>
                                            <th className="py-5 px-6 text-xs uppercase tracking-[0.2em] text-[#888888] text-right">Revenue</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {transactions.map(t => (
                                            <tr key={t.id} className="border-b border-[#F9F9F9] hover:bg-[#FAFAFA] transition-colors">
                                                <td className="py-5 px-6">
                                                    <div className="flex flex-col gap-1">
                                                        {t.appointment_id ? (
                                                            <span className="inline-block px-3 py-1 bg-blue-50 text-blue-600 border border-blue-200 text-[10px] uppercase tracking-wider rounded-sm w-max">Online Appt</span>
                                                        ) : (
                                                            <span className="inline-block px-3 py-1 bg-green-50 text-green-600 border border-green-200 text-[10px] uppercase tracking-wider rounded-sm w-max">Walk In</span>
                                                        )}
                                                        <span className="text-sm text-[#555555]">{new Date(t.created_at).toLocaleString('en-GB', { day: '2-digit', month: 'short', hour:'2-digit', minute:'2-digit' })}</span>
                                                    </div>
                                                </td>
                                                <td className="py-5 px-6 text-base font-medium text-[#333333]">
                                                    {t.appointment_id ? t.appointment.user.name : t.walkin_client_name}
                                                </td>
                                                <td className="py-5 px-6">
                                                    <div className="flex flex-col gap-1">
                                                        <span className="text-base text-[#333333]">{t.service_name}</span>
                                                        <span className="text-xs uppercase tracking-widest text-[#888888]">Staff: <span className="text-[#C5A880]">{t.staff.name}</span></span>
                                                    </div>
                                                </td>
                                                <td className="py-5 px-6 text-right">
                                                    <span className="text-base font-medium text-green-700">{formatRupiah(t.price)}</span>
                                                </td>
                                            </tr>
                                        ))}
                                        {transactions.length === 0 && (
                                            <tr><td colSpan="4" className="py-12 text-center text-sm text-[#888888]">No ledger transactions found.</td></tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                    </motion.div>
                )}

                {activeTab === 'payroll' && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                        
                        {/* Payroll Config & Filter Console */}
                        <div className="bg-white p-8 border border-[#EAEAEA] shadow-sm">
                            <h3 className="text-lg font-serif mb-6 border-b border-[#EAEAEA] pb-4">Generate Recap & Export</h3>
                            <div className="flex flex-col md:flex-row gap-6">
                                <div className="flex-1">
                                    <label className="block text-xs uppercase tracking-widest text-[#888888] mb-2">Target Staff</label>
                                    <select value={payrollStaffId} onChange={e => setPayrollStaffId(e.target.value)} className="w-full text-base py-3 px-4 border border-[#EAEAEA] rounded-[2px] bg-[#F9F9F9] focus:bg-white transition-colors">
                                        <option value="">Select an Employee...</option>
                                        {staffs.map(s => <option key={s.id} value={s.id}>{s.name} ({s.salary_type})</option>)}
                                    </select>
                                </div>
                                <div className="flex-1">
                                    <label className="block text-xs uppercase tracking-widest text-[#888888] mb-2">Period Start</label>
                                    <input type="date" value={periodStart} onChange={e => setPeriodStart(e.target.value)} className="w-full text-base py-3 px-4 border border-[#EAEAEA] rounded-[2px] bg-[#F9F9F9]" />
                                </div>
                                <div className="flex-1">
                                    <label className="block text-xs uppercase tracking-widest text-[#888888] mb-2">Period End</label>
                                    <input type="date" value={periodEnd} onChange={e => setPeriodEnd(e.target.value)} className="w-full text-base py-3 px-4 border border-[#EAEAEA] rounded-[2px] bg-[#F9F9F9]" />
                                </div>
                            </div>

                            {payrollData && payrollData.staff.salary_type === 'Fixed' && (
                                <div className="mt-8 pt-6 border-t border-[#EAEAEA]">
                                    <button 
                                        onClick={() => {
                                            router.post(route('admin.bookkeeping.visit'), { staff_id: payrollData.staff.id }, { preserveScroll: true });
                                        }}
                                        className="bg-[#C5A880] text-white px-6 py-3 rounded-[2px] text-xs uppercase tracking-widest font-medium hover:bg-[#A88C64] transition-colors"
                                    >
                                        + Log Visit for {payrollData.staff.name} Today
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Payroll Output Interface */}
                        {payrollData ? (
                            <div className="bg-white border border-[#EAEAEA] shadow-sm rounded-[2px] overflow-hidden">
                                <div className="flex items-center justify-between p-8 bg-[#333333] text-white">
                                    <div>
                                        <h2 className="text-3xl font-serif mb-1">{payrollData.staff.name}</h2>
                                        <p className="text-xs uppercase tracking-[0.2em] text-[#A89F91]">{payrollData.staff.salary_type} Contract</p>
                                    </div>
                                    <button 
                                        onClick={() => window.print()}
                                        className="border border-[#C5A880] text-[#C5A880] px-6 py-3 text-xs uppercase tracking-widest hover:bg-[#C5A880] hover:text-white transition-colors"
                                    >
                                        Export Salary Slip
                                    </button>
                                </div>

                                <div className="p-8">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 border-b border-[#EAEAEA] pb-8">
                                        <div>
                                            <span className="text-xs uppercase tracking-[0.2em] text-[#888888] mb-2 block">Accumulated Base Revenue</span>
                                            <div className="text-3xl font-serif text-[#333333]">{formatRupiah(payrollData.grossRevenue)}</div>
                                            <p className="text-sm text-[#888888] mt-1">From {payrollData.transactionsCount} specific treatments.</p>
                                        </div>
                                        {payrollData.staff.salary_type === 'Fixed' ? (
                                            <div>
                                                <span className="text-xs uppercase tracking-[0.2em] text-[#888888] mb-2 block">Logged Work Visits</span>
                                                <div className="text-3xl font-serif text-[#333333]">{payrollData.totalVisits} Days</div>
                                                <p className="text-sm text-[#888888] mt-1">Calculated at {formatRupiah(payrollData.staff.base_amount)}/day.</p>
                                            </div>
                                        ) : (
                                            <div>
                                                <span className="text-xs uppercase tracking-[0.2em] text-[#888888] mb-2 block">Commission Structure Base</span>
                                                <div className="text-3xl font-serif text-[#333333]">{payrollData.staff.base_amount * 100}% of Earnings</div>
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex justify-between items-center bg-[#F9F9F9] p-6 border border-[#EAEAEA]">
                                        <span className="text-sm uppercase tracking-widest font-medium text-[#555555]">Total Payment Verified</span>
                                        <span className="text-4xl font-serif font-bold text-[#C5A880]">{formatRupiah(payrollData.totalFinalPay)}</span>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="p-16 text-center border-2 border-dashed border-[#EAEAEA]">
                                <p className="text-sm uppercase tracking-widest text-[#888888]">Select a staff member from the filter to view their payroll.</p>
                            </div>
                        )}

                    </motion.div>
                )}

            </main>

            {/* Admin Footer */}
            <footer className="border-t border-[#EAEAEA] bg-[#F9F9F9] py-4 px-6 text-center no-print">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#A89F91]">
                    © {new Date().getFullYear()} OMG Spa &amp; Salon &nbsp;·&nbsp; Admin Panel
                </p>
            </footer>
        </div>
    );
}
