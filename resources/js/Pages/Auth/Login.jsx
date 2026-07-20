import { useEffect, useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';

const LOGIN_IMAGES = [
    'https://images.unsplash.com/photo-1540555700478-4cd40076cb4c?auto=format&fit=crop&q=80&w=1200',
    'https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    'https://images.pexels.com/photos/3997990/pexels-photo-3997990.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
];

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });
    const [imgIndex, setImgIndex] = useState(0);
    const [imgLoaded, setImgLoaded] = useState(false);

    useEffect(() => {
        // Preload image to test if it loads
        const img = new Image();
        img.onload = () => setImgLoaded(true);
        img.onerror = () => {
            if (imgIndex < LOGIN_IMAGES.length - 1) {
                setImgIndex(prev => prev + 1);
            } else {
                setImgLoaded(false); // use gradient fallback
            }
        };
        img.src = LOGIN_IMAGES[imgIndex];
        return () => {
            reset('password');
        };
    }, [imgIndex]);

    const submit = (e) => {
        e.preventDefault();
        post(route('login'));
    };

    return (
        <div className="min-h-screen flex text-[#333333] font-sans selection:bg-[#C5A880] selection:text-white">
            <Head title="Log in" />

            {/* Left side Image */}
            <div
                className="hidden lg:block lg:w-1/2 relative bg-cover bg-center"
                style={{
                    backgroundImage: imgLoaded
                        ? `url('${LOGIN_IMAGES[imgIndex]}')`
                        : 'linear-gradient(135deg, #2d2418 0%, #4a3728 30%, #6b4f3a 60%, #8B6F55 100%)',
                }}
            >
                <div className="absolute inset-0 bg-black/30"></div>
                <div className="absolute inset-0 flex flex-col justify-between p-12">
                    <Link href="/">
                        <img src="/logo.png" alt="OMG Logo" className="h-16 brightness-0 invert hover:scale-105 transition-transform duration-500" />
                    </Link>
                    <div className="text-white">
                        <h2 className="font-serif text-4xl mb-4 tracking-wider uppercase">Welcome Back</h2>
                        <p className="font-light tracking-wide opacity-90 max-w-md leading-relaxed text-sm">
                            Return to your personal sanctuary. Book treatments, manage your appointments, and continue your wellness journey with OMG Spa & Salon.
                        </p>
                    </div>
                </div>
            </div>

            {/* Right side form */}
            <div className="w-full lg:w-1/2 bg-[#F9F9F9] flex flex-col justify-center px-8 sm:px-16 md:px-24 xl:px-32 relative">
                
                {/* Mobile Logo */}
                <div className="absolute top-8 left-8 lg:hidden">
                    <Link href="/">
                        <img src="/logo.png" alt="OMG Logo" className="h-12 opacity-80" />
                    </Link>
                </div>
                
                <div className="w-full max-w-md mx-auto pt-16 lg:pt-0 pb-24 lg:pb-12">
                    <div className="mb-12">
                        <span className="text-xs md:text-[13px] tracking-[0.3em] text-[#C5A880] uppercase mb-3 block">Log In</span>
                        <h1 className="text-3xl font-serif text-[#333333] mb-2">Access Your Account</h1>
                        <p className="text-[#888888] font-light text-sm">Please log in to manage your bookings and profile.</p>
                    </div>

                    {status && <div className="mb-6 font-medium text-sm text-green-600 bg-green-50 p-3 rounded-md border border-green-200">{status}</div>}

                    <form onSubmit={submit} className="space-y-6">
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
                                autoComplete="current-password"
                                onChange={(e) => setData('password', e.target.value)}
                                required
                            />
                            {errors.password && <p className="text-red-500 text-xs mt-2">{errors.password}</p>}
                        </div>

                        <div className="flex items-center justify-between mt-6">
                            <label className="flex items-center cursor-pointer group hover:bg-transparent">
                                <div className="relative flex items-center">
                                    <input
                                        type="checkbox"
                                        name="remember"
                                        checked={data.remember}
                                        onChange={(e) => setData('remember', e.target.checked)}
                                        className="appearance-none w-4 h-4 border border-[#C5A880] rounded-[2px] checked:bg-[#C5A880] focus:ring-0 focus:ring-offset-0 cursor-pointer transition-colors text-[#C5A880]"
                                    />
                                    {data.remember && (
                                        <svg className="absolute w-3 h-3 pointer-events-none text-white left-[2px] top-[2px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                        </svg>
                                    )}
                                </div>
                                <span className="ml-3 text-sm text-[#888888] group-hover:text-[#555555] transition-colors">Remember me</span>
                            </label>

                            {canResetPassword && (
                                <Link
                                    href={route('password.request')}
                                    className="text-[13px] text-[#A89F91] hover:text-[#C5A880] transition-colors"
                                >
                                    Forgot password?
                                </Link>
                            )}
                        </div>

                        <div className="pt-4">
                            <button
                                disabled={processing}
                                className="w-full bg-[#333333] text-white py-4 text-sm tracking-[0.2em] uppercase hover:bg-[#C5A880] transition-all duration-300 disabled:opacity-50 shadow-md hover:shadow-lg"
                            >
                                Log In
                            </button>
                        </div>
                    </form>

                    <div className="mt-8 text-center text-sm text-[#888888]">
                        Don't have an account?{' '}
                        <Link href={route('register')} className="text-[#C5A880] font-medium hover:underline tracking-wide underline-offset-4">
                            Register here
                        </Link>
                    </div>

                    <div className="mt-12 text-center text-sm text-[#888888] border-t border-[#EAEAEA] pt-6">
                        © {new Date().getFullYear()} OMG Spa &amp; Salon. All rights reserved.
                    </div>
                </div>
            </div>
        </div>
    );
}
