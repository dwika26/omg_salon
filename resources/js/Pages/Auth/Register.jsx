import { useEffect } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    useEffect(() => {
        return () => {
            reset('password', 'password_confirmation');
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('register'));
    };

    return (
        <div className="min-h-screen flex text-[#333333] font-sans selection:bg-[#C5A880] selection:text-white">
            <Head title="Register" />

            {/* Left side Image - Mirrored or different image */}
            <div className="hidden lg:block lg:w-1/2 relative bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=1200')" }}>
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute inset-0 flex flex-col justify-between p-12 z-10">
                    <Link href="/">
                        <img src="/logo.png" alt="OMG Logo" className="h-16 brightness-0 invert hover:scale-105 transition-transform duration-500" />
                    </Link>
                    <div className="text-white">
                        <h2 className="font-serif text-4xl mb-4 tracking-wider uppercase">Join Our Sanctuary</h2>
                        <p className="font-light tracking-wide opacity-90 max-w-md leading-relaxed text-sm">
                            Create an account to book treatments, track your appointments, and enjoy exclusive member privileges in our luxurious retreat.
                        </p>
                    </div>
                </div>
            </div>

            {/* Right side form */}
            <div className="w-full lg:w-1/2 bg-[#F9F9F9] flex flex-col justify-center px-8 sm:px-16 md:px-24 xl:px-32 relative py-12 lg:py-0">
                
                {/* Mobile Logo */}
                <div className="absolute top-8 left-8 lg:hidden">
                    <Link href="/">
                        <img src="/logo.png" alt="OMG Logo" className="h-12 opacity-80" />
                    </Link>
                </div>
                
                <div className="w-full max-w-md mx-auto pt-24 sm:pt-16 lg:pt-12 pb-24 lg:pb-12">
                    <div className="mb-10">
                        <span className="text-xs md:text-[13px] tracking-[0.3em] text-[#C5A880] uppercase mb-3 block">Create Account</span>
                        <h1 className="text-3xl font-serif text-[#333333] mb-2">Register with Us</h1>
                        <p className="text-[#888888] font-light text-sm">Fill in your details below to become a member.</p>
                    </div>

                    <form onSubmit={submit} className="space-y-6">
                        <div>
                            <label className="block text-[13px] uppercase tracking-[0.1em] text-[#555555] mb-2 font-medium">Full Name</label>
                            <input
                                id="name"
                                name="name"
                                value={data.name}
                                className="w-full border border-[#EAEAEA] bg-white rounded-[4px] py-3 px-4 text-[#333333] focus:outline-none focus:border-[#C5A880] focus:ring-1 focus:ring-[#C5A880] shadow-sm transition-colors"
                                autoComplete="name"
                                onChange={(e) => setData('name', e.target.value)}
                                required
                            />
                            {errors.name && <p className="text-red-500 text-xs mt-2">{errors.name}</p>}
                        </div>

                        <div>
                            <label className="block text-[13px] uppercase tracking-[0.1em] text-[#555555] mb-2 font-medium">Email Address</label>
                            <input
                                id="email"
                                type="email"
                                name="email"
                                value={data.email}
                                className="w-full border border-[#EAEAEA] bg-white rounded-[4px] py-3 px-4 text-[#333333] focus:outline-none focus:border-[#C5A880] focus:ring-1 focus:ring-[#C5A880] shadow-sm transition-colors"
                                autoComplete="username"
                                onChange={(e) => setData('email', e.target.value)}
                                required
                            />
                            {errors.email && <p className="text-red-500 text-xs mt-2">{errors.email}</p>}
                        </div>

                        <div>
                            <label className="block text-[13px] uppercase tracking-[0.1em] text-[#555555] mb-2 font-medium">Password</label>
                            <input
                                id="password"
                                type="password"
                                name="password"
                                value={data.password}
                                className="w-full border border-[#EAEAEA] bg-white rounded-[4px] py-3 px-4 text-[#333333] focus:outline-none focus:border-[#C5A880] focus:ring-1 focus:ring-[#C5A880] shadow-sm transition-colors"
                                autoComplete="new-password"
                                onChange={(e) => setData('password', e.target.value)}
                                required
                            />
                            {errors.password && <p className="text-red-500 text-xs mt-2">{errors.password}</p>}
                        </div>

                        <div>
                            <label className="block text-[13px] uppercase tracking-[0.1em] text-[#555555] mb-2 font-medium">Confirm Password</label>
                            <input
                                id="password_confirmation"
                                type="password"
                                name="password_confirmation"
                                value={data.password_confirmation}
                                className="w-full border border-[#EAEAEA] bg-white rounded-[4px] py-3 px-4 text-[#333333] focus:outline-none focus:border-[#C5A880] focus:ring-1 focus:ring-[#C5A880] shadow-sm transition-colors"
                                autoComplete="new-password"
                                onChange={(e) => setData('password_confirmation', e.target.value)}
                                required
                            />
                            {errors.password_confirmation && <p className="text-red-500 text-xs mt-2">{errors.password_confirmation}</p>}
                        </div>

                        <div className="pt-4">
                            <button
                                disabled={processing}
                                className="w-full bg-[#333333] text-white py-4 text-sm tracking-[0.2em] uppercase hover:bg-[#C5A880] transition-all duration-300 disabled:opacity-50 shadow-md hover:shadow-lg"
                            >
                                Register Now
                            </button>
                        </div>
                    </form>

                    <div className="mt-8 text-center text-sm text-[#888888] border-t border-[#EAEAEA] pt-6">
                        Already registered?{' '}
                        <Link href={route('login')} className="text-[#C5A880] font-medium hover:underline tracking-wide underline-offset-4">
                            Log in here
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
