import { Head, Link, useForm, router } from '@inertiajs/react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ContentManager({ auth, categories, galleries }) {
    const { user } = auth;

    // Category Forms
    const catForm = useForm({
        name: '',
        description: '',
        image: null
    });

    const submitCategory = (e) => {
        e.preventDefault();
        catForm.post(route('admin.content.category.store'), {
            onSuccess: () => catForm.reset()
        });
    };

    // Treatment Forms
    const treatForm = useForm({
        treatment_category_id: categories.length > 0 ? categories[0].id : '',
        name: '',
        duration_text: '',
        price_text: '',
        subtitle: ''
    });

    const submitTreatment = (e) => {
        e.preventDefault();
        treatForm.post(route('admin.content.treatment.store'), {
            onSuccess: () => treatForm.reset('name', 'duration_text', 'price_text', 'subtitle')
        });
    };

    // Gallery Forms
    const galForm = useForm({
        image: null
    });

    const submitGallery = (e) => {
        e.preventDefault();
        galForm.post(route('admin.content.gallery.store'), {
            onSuccess: () => galForm.reset()
        });
    };

    // Custom Confirmation Modal State
    const [confirmDialog, setConfirmDialog] = useState({ isOpen: false, message: '', onConfirm: null });

    const triggerConfirm = (message, onConfirmCallback) => {
        setConfirmDialog({
            isOpen: true,
            message,
            onConfirm: () => {
                onConfirmCallback();
                setConfirmDialog({ isOpen: false, message: '', onConfirm: null });
            }
        });
    };

    const cancelConfirm = () => {
        setConfirmDialog({ isOpen: false, message: '', onConfirm: null });
    };

    const deleteTreatment = (id) => {
        triggerConfirm("Are you sure you want to permanently delete this treatment?", () => {
            router.delete(route('admin.content.treatment.destroy', id), { preserveScroll: true });
        });
    };

    const deleteGallery = (id) => {
        triggerConfirm("Are you sure you want to permanently delete this gallery photo?", () => {
            router.delete(route('admin.content.gallery.destroy', id), { preserveScroll: true });
        });
    };

    // Treatment Update Form
    const [editingTreatmentId, setEditingTreatmentId] = useState(null);
    const updateForm = useForm({
        name: '',
        duration_text: '',
        price_text: '',
        subtitle: ''
    });

    const startUpdate = (t) => {
        setEditingTreatmentId(t.id);
        updateForm.setData({
            name: t.name,
            duration_text: t.duration_text,
            price_text: t.price_text,
            subtitle: t.subtitle || ''
        });
    };

    const submitUpdate = (e, id) => {
        e.preventDefault();
        updateForm.patch(route('admin.content.treatment.update', id), {
            onSuccess: () => setEditingTreatmentId(null)
        });
    };

    return (
        <div className="min-h-screen bg-[#F5F2F0] text-[#333333] font-sans selection:bg-[#C5A880] selection:text-white pb-24 lg:pb-0 overflow-x-hidden">
            <Head title="Content Manager | OMG Spa Admin" />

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
                        <Link href={route('staff.index')} className="text-xs uppercase tracking-widest text-[#555555] hover:text-[#C5A880] transition-colors pl-6 border-l border-[#EAEAEA]">
                            Team
                        </Link>
                        <Link href={route('admin.bookkeeping.index')} className="text-xs uppercase tracking-widest text-[#555555] hover:text-[#C5A880] transition-colors pl-6 border-l border-[#EAEAEA]">
                            Bookkeeping
                        </Link>
                        <Link href={route('admin.content.index')} className="text-xs uppercase tracking-widest text-[#C5A880] transition-colors pl-6 border-l border-[#EAEAEA] font-medium border-b border-[#C5A880] pb-1">
                            CMS
                        </Link>
                        <Link href={route('logout')} method="post" as="button" className="text-xs uppercase tracking-widest text-[#888888] hover:text-red-500 transition-colors ml-4">
                            Logout
                        </Link>
                    </div>
                </div>
            </nav>

            <main className="pt-32 pb-20 px-6 max-w-7xl mx-auto space-y-12">
                <div className="mb-8">
                    <h1 className="text-3xl font-serif text-[#333333] mb-2">Content Manager</h1>
                    <p className="text-[#888888] font-light text-sm uppercase tracking-widest">Update Menus and Galleries visible to Clients</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    
                    {/* Column 1: Manage Service Menu */}
                    <div className="space-y-12">
                        {/* Add New Category */}
                        <div className="bg-white p-8 border border-[#EAEAEA] shadow-sm">
                            <h2 className="text-lg font-serif text-[#333333] mb-6">Create New Category</h2>
                            <form onSubmit={submitCategory} className="space-y-4">
                                <div>
                                    <label className="block text-xs uppercase tracking-widest text-[#888888] mb-2">Category Name</label>
                                    <input 
                                        type="text" 
                                        className="w-full border border-[#EAEAEA] rounded-[2px] p-3 text-sm focus:border-[#C5A880] focus:ring-0" 
                                        placeholder="e.g. Body Treatment"
                                        value={catForm.data.name}
                                        onChange={e => catForm.setData('name', e.target.value)}
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs uppercase tracking-widest text-[#888888] mb-2">Description</label>
                                    <input 
                                        type="text" 
                                        className="w-full border border-[#EAEAEA] rounded-[2px] p-3 text-sm focus:border-[#C5A880] focus:ring-0" 
                                        placeholder="e.g. Holistic Body Relaxation"
                                        value={catForm.data.description}
                                        onChange={e => catForm.setData('description', e.target.value)}
                                    />
                                </div>
                                <button type="submit" disabled={catForm.processing} className="w-full bg-[#333333] text-white uppercase tracking-widest text-xs py-3 font-medium hover:bg-[#C5A880] transition-colors rounded-[2px]">
                                    Save Category
                                </button>
                            </form>
                        </div>

                        {/* Add New Treatment */}
                        <div className="bg-white p-8 border border-[#EAEAEA] shadow-sm">
                            <h2 className="text-lg font-serif text-[#333333] mb-6">Add Service to Menu</h2>
                            <form onSubmit={submitTreatment} className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="col-span-2">
                                        <label className="block text-xs uppercase tracking-widest text-[#888888] mb-2">Category</label>
                                        <select 
                                            className="w-full border border-[#EAEAEA] rounded-[2px] p-3 text-sm focus:border-[#C5A880] focus:ring-0"
                                            value={treatForm.data.treatment_category_id}
                                            onChange={e => treatForm.setData('treatment_category_id', e.target.value)}
                                            required
                                        >
                                            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                                        </select>
                                    </div>
                                    <div className="col-span-2">
                                        <label className="block text-xs uppercase tracking-widest text-[#888888] mb-2">Service Name</label>
                                        <input 
                                            type="text" 
                                            className="w-full border border-[#EAEAEA] rounded-[2px] p-3 text-sm focus:border-[#C5A880] focus:ring-0" 
                                            placeholder="e.g. Balinese Massage"
                                            value={treatForm.data.name}
                                            onChange={e => treatForm.setData('name', e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs uppercase tracking-widest text-[#888888] mb-2">Duration</label>
                                        <input 
                                            type="text" 
                                            className="w-full border border-[#EAEAEA] rounded-[2px] p-3 text-sm focus:border-[#C5A880] focus:ring-0" 
                                            placeholder="e.g. 60 mins"
                                            value={treatForm.data.duration_text}
                                            onChange={e => treatForm.setData('duration_text', e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs uppercase tracking-widest text-[#888888] mb-2">Price</label>
                                        <input 
                                            type="text" 
                                            className="w-full border border-[#EAEAEA] rounded-[2px] p-3 text-sm focus:border-[#C5A880] focus:ring-0" 
                                            placeholder="e.g. Rp 150K"
                                            value={treatForm.data.price_text}
                                            onChange={e => treatForm.setData('price_text', e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="col-span-2">
                                        <label className="block text-xs uppercase tracking-widest text-[#888888] mb-2">Subtitle Details (Optional)</label>
                                        <input 
                                            type="text" 
                                            className="w-full border border-[#EAEAEA] rounded-[2px] p-3 text-sm focus:border-[#C5A880] focus:ring-0" 
                                            placeholder="e.g. Cleansing, scrub, hot stone"
                                            value={treatForm.data.subtitle}
                                            onChange={e => treatForm.setData('subtitle', e.target.value)}
                                        />
                                    </div>
                                </div>
                                <button type="submit" disabled={treatForm.processing} className="w-full bg-[#333333] text-white uppercase tracking-widest text-xs py-3 font-medium hover:bg-[#C5A880] transition-colors rounded-[2px] mt-2">
                                    Add Service
                                </button>
                            </form>
                        </div>
                        
                        {/* Menus Overview */}
                        <div className="bg-white p-8 border border-[#EAEAEA] shadow-sm overflow-hidden text-sm">
                            <h2 className="text-lg font-serif text-[#333333] mb-6">Current Service Catalog</h2>
                            <div className="space-y-8">
                                {categories.map(c => (
                                    <div key={c.id}>
                                        <h3 className="font-serif text-[#C5A880] text-base mb-2">{c.name}</h3>
                                        <div className="space-y-3">
                                            {c.treatments.map(t => (
                                                <div
                                                    key={t.id}
                                                    className={`text-[#555] p-3 border shadow-sm rounded-[2px] transition-all cursor-default ${
                                                        editingTreatmentId === t.id
                                                            ? 'bg-[#FDF8F3] border-[#C5A880]/40'
                                                            : 'bg-[#F9F9F9] border-[#EAEAEA]'
                                                    }`}
                                                >
                                                    <div className="flex justify-between items-center group">
                                                        <div>
                                                            <span className="font-serif text-[#333] block text-lg mb-1">{t.name}</span>
                                                            <span className="text-sm text-[#888] tracking-wider">{t.duration_text} | {t.price_text}</span>
                                                        </div>
                                                        <div className="flex gap-6 opacity-0 group-hover:opacity-100 transition-opacity">
                                                            <button onClick={() => startUpdate(t)} className="text-xs uppercase tracking-widest text-[#C5A880] hover:text-[#A88B67] font-bold">Edit</button>
                                                            <button onClick={() => deleteTreatment(t.id)} className="text-xs uppercase tracking-widest text-red-500 hover:text-red-700 font-bold">Remove</button>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                            {c.treatments.length === 0 && <p className="text-xs italic text-[#888]">No treatments inside.</p>}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Column 2: Manage Gallery */}
                    <div className="space-y-12">
                        {/* Add Gallery Image */}
                        <div className="bg-white p-8 border border-[#EAEAEA] shadow-sm">
                            <h2 className="text-lg font-serif text-[#333333] mb-6">Upload to Gallery</h2>
                            <form onSubmit={submitGallery} className="space-y-4">
                                <div>
                                    <label className="block text-xs uppercase tracking-widest text-[#888888] mb-2">Image File</label>
                                    <input 
                                        type="file" 
                                        accept="image/*"
                                        className="w-full border border-[#EAEAEA] rounded-[2px] p-2 text-sm focus:border-[#C5A880] focus:ring-0" 
                                        onChange={e => galForm.setData('image', e.target.files[0])}
                                        required
                                    />
                                    {galForm.progress && (
                                        <progress value={galForm.progress.percentage} max="100" className="w-full mt-2">
                                            {galForm.progress.percentage}%
                                        </progress>
                                    )}
                                </div>
                                <button type="submit" disabled={galForm.processing} className="w-full bg-[#333333] text-white uppercase tracking-widest text-xs py-3 font-medium hover:bg-[#C5A880] transition-colors rounded-[2px]">
                                    Upload Photo
                                </button>
                            </form>
                        </div>

                        {/* Gallery Overview */}
                        <div className="bg-white p-8 border border-[#EAEAEA] shadow-sm">
                            <h2 className="text-lg font-serif text-[#333333] mb-6">Gallery Images</h2>
                            <div className="grid grid-cols-3 gap-4">
                                {galleries.map(g => (
                                    <div key={g.id} className="relative group aspect-square bg-[#F9F9F9] border border-[#EAEAEA]">
                                        <img src={g.image_path} className="w-full h-full object-cover" alt="Gallery item" />
                                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button onClick={() => deleteGallery(g.id)} className="bg-red-500 text-white text-[10px] uppercase font-bold px-3 py-1.5 rounded-full hover:bg-red-600">Delete</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>

                </div>
            </main>

            {/* Right Drawer - Edit Treatment */}
            <AnimatePresence>
                {editingTreatmentId && (() => {
                    const allTreatments = categories.flatMap(c => c.treatments);
                    const t = allTreatments.find(t => t.id === editingTreatmentId);
                    return t ? (
                        <div className="fixed inset-0 z-[200] flex justify-end">
                            {/* Backdrop */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="absolute inset-0 bg-black/20 backdrop-blur-[2px]"
                                onClick={() => setEditingTreatmentId(null)}
                            />

                            {/* Drawer Panel */}
                            <motion.div
                                initial={{ x: '100%' }}
                                animate={{ x: 0 }}
                                exit={{ x: '100%' }}
                                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                                className="relative w-full max-w-md bg-white shadow-2xl h-full flex flex-col z-10 border-l border-[#EAEAEA]"
                            >
                                {/* Drawer Header */}
                                <div className="flex items-center justify-between px-8 py-6 border-b border-[#EAEAEA] bg-[#F9F9F9]">
                                    <div>
                                        <span className="text-[11px] uppercase tracking-[0.3em] text-[#C5A880] block mb-1">Edit Treatment</span>
                                        <h3 className="text-xl font-serif text-[#333333] leading-tight">{t.name}</h3>
                                    </div>
                                    <button
                                        onClick={() => setEditingTreatmentId(null)}
                                        className="text-[#888] hover:text-[#333] transition-colors"
                                    >
                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                                    </button>
                                </div>

                                {/* Drawer Body - Form */}
                                <div className="flex-1 overflow-y-auto px-8 py-8">
                                    <form onSubmit={(e) => submitUpdate(e, t.id)} className="space-y-5" id="edit-treatment-form">
                                        <div>
                                            <label className="block text-[11px] uppercase tracking-widest text-[#888888] mb-2 font-medium">Service Name</label>
                                            <input
                                                type="text"
                                                className="w-full border border-[#EAEAEA] bg-[#F9F9F9] focus:bg-white rounded-[2px] p-3 text-sm focus:border-[#C5A880] focus:ring-0 transition-colors"
                                                value={updateForm.data.name}
                                                onChange={e => updateForm.setData('name', e.target.value)}
                                                placeholder="Service name"
                                                required
                                            />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-[11px] uppercase tracking-widest text-[#888888] mb-2 font-medium">Duration</label>
                                                <input
                                                    type="text"
                                                    className="w-full border border-[#EAEAEA] bg-[#F9F9F9] focus:bg-white rounded-[2px] p-3 text-sm focus:border-[#C5A880] focus:ring-0 transition-colors"
                                                    value={updateForm.data.duration_text}
                                                    onChange={e => updateForm.setData('duration_text', e.target.value)}
                                                    placeholder="e.g. 60 mins"
                                                    required
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-[11px] uppercase tracking-widest text-[#888888] mb-2 font-medium">Price</label>
                                                <input
                                                    type="text"
                                                    className="w-full border border-[#EAEAEA] bg-[#F9F9F9] focus:bg-white rounded-[2px] p-3 text-sm focus:border-[#C5A880] focus:ring-0 transition-colors"
                                                    value={updateForm.data.price_text}
                                                    onChange={e => updateForm.setData('price_text', e.target.value)}
                                                    placeholder="e.g. Rp 150K"
                                                    required
                                                />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-[11px] uppercase tracking-widest text-[#888888] mb-2 font-medium">Subtitle / Details <span className="normal-case text-[#A89F91]">(optional)</span></label>
                                            <input
                                                type="text"
                                                className="w-full border border-[#EAEAEA] bg-[#F9F9F9] focus:bg-white rounded-[2px] p-3 text-sm focus:border-[#C5A880] focus:ring-0 transition-colors"
                                                value={updateForm.data.subtitle}
                                                onChange={e => updateForm.setData('subtitle', e.target.value)}
                                                placeholder="e.g. Cleansing, scrub, hot stone..."
                                            />
                                        </div>
                                    </form>
                                </div>

                                {/* Drawer Footer */}
                                <div className="px-8 py-6 border-t border-[#EAEAEA] bg-[#F9F9F9] flex justify-end gap-3">
                                    <button
                                        type="button"
                                        onClick={() => setEditingTreatmentId(null)}
                                        className="px-5 py-2.5 text-xs uppercase tracking-widest text-[#555555] border border-[#EAEAEA] hover:bg-[#EAEAEA] transition-colors rounded-[2px]"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        form="edit-treatment-form"
                                        disabled={updateForm.processing}
                                        className="px-6 py-2.5 bg-[#C5A880] text-white text-xs uppercase tracking-widest font-bold hover:bg-[#A88B67] rounded-[2px] transition-colors disabled:opacity-50 shadow-sm"
                                    >
                                        {updateForm.processing ? 'Saving...' : 'Save Changes'}
                                    </button>
                                </div>
                            </motion.div>
                        </div>
                    ) : null;
                })()}
            </AnimatePresence>

            {/* Custom Confirmation Modal */}
            {confirmDialog.isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm transition-opacity">
                    <div className="bg-white p-8 max-w-sm w-full mx-4 shadow-2xl border border-[#EAEAEA] rounded-[2px] animate-[fadeIn_0.2s_ease-out]">
                        <h3 className="text-xl font-serif text-[#333333] mb-4">Confirm Action</h3>
                        <p className="text-sm text-[#555555] mb-8 font-light leading-relaxed">{confirmDialog.message}</p>
                        <div className="flex justify-end gap-3 border-t border-[#EAEAEA] pt-6">
                            <button 
                                onClick={cancelConfirm} 
                                className="text-xs uppercase tracking-widest text-[#888888] hover:text-[#333333] px-4 py-2 font-medium transition-colors"
                            >
                                Cancel
                            </button>
                            <button 
                                onClick={confirmDialog.onConfirm} 
                                className="bg-red-600 text-white text-xs uppercase tracking-widest px-6 py-2.5 hover:bg-red-700 font-bold rounded-[2px] transition-colors"
                            >
                                Yes, Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: scale(0.95); }
                    to { opacity: 1; transform: scale(1); }
                }
            `}</style>

            {/* Admin Footer */}
            <footer className="border-t border-[#EAEAEA] bg-[#F9F9F9] py-4 px-6 text-center">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#A89F91]">
                    © {new Date().getFullYear()} OMG Spa &amp; Salon &nbsp;·&nbsp; Admin Panel
                </p>
            </footer>
        </div>
    );
}
