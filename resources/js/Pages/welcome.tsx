import { dashboard, login, register, CDCS } from '@/routes';
import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { motion } from 'framer-motion';

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;

    return (
        <div className="min-h-screen flex flex-col relative bg-gradient-to-br from-gray-50 to-gray-200 dark:from-gray-900 dark:to-gray-800 overflow-hidden">

            {/* Background blurred circles */}
            <div className="absolute inset-0 -z-10 overflow-hidden">
                <div className="absolute left-10 top-20 w-72 h-72 bg-purple-400/30 rounded-full blur-3xl"></div>
                <div className="absolute right-20 bottom-10 w-80 h-80 bg-blue-400/20 rounded-full blur-[90px]"></div>
            </div>

            {/* Navbar */}
            <nav className="absolute top-5 right-6 flex items-center gap-4">
                {auth?.user ? (
                    <Link
                        href={CDCS()}
                        className="px-5 py-2 text-sm rounded-md bg-white/60 dark:bg-gray-800/60 backdrop-blur-md shadow-sm 
                        border border-white/20 dark:border-gray-700/30 text-gray-900 dark:text-gray-200 
                        hover:bg-white/80 dark:hover:bg-gray-800/80 transition"
                    >
                        CDCS
                    </Link>
                ) : (
                    <>
                        {/* <Link
                            href={login()}
                            className="px-5 py-2 text-sm rounded-md text-gray-900 dark:text-gray-100 transition
                            hover:bg-white/30 hover:backdrop-blur-sm dark:hover:bg-gray-800/40"
                        >
                            Log in
                        </Link> */}

                        {/* <Link
                            href={register()}
                            className="px-5 py-2 text-sm rounded-md bg-white/60 dark:bg-gray-800/60 backdrop-blur-md shadow-sm 
                            border border-white/20 dark:border-gray-700/30 text-gray-900 dark:text-gray-200 
                            hover:bg-white/80 dark:hover:bg-gray-800/80 transition"
                        >
                            Register
                        </Link> */}
                    </>
                )}
            </nav>

            {/* Main Content */}
            <main className="flex flex-col items-center justify-center flex-1 text-center px-4">

                {/* Animated Title */}
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="text-5xl font-extrabold tracking-tight 
                    text-gray-900 dark:text-white drop-shadow-sm"
                >
                    Welcome to <span className="bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
                        CDCS-PL
                    </span>
                </motion.h1>

                {/* Animated Subtitle */}
                <motion.p
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    className="mt-4 max-w-3xl text-gray-600 dark:text-gray-300 text-lg leading-relaxed"
                >
                    <span className="font-semibold text-gray-800 dark:text-gray-100">
                        CDCS-WEB
                    </span>{" "}
                    is a web-based correspondence management system designed to handle both
                    inbound and outbound communications for enterprises and projects.
                    It provides complete tracking and control throughout the internal
                    correspondence lifecycle.
                    <br /><br />
                    The system enables organizations to manage correspondence from multiple
                    sources such as scanned letters, emails, faxes, and electronic documents.
                    Automated workflows ensure accurate processing, timely responses, and
                    efficient request handling.
                    <br /><br />
                    CDCS-WEB also offers secure document storage with controlled access,
                    protecting sensitive information and preventing document loss.
                </motion.p>

                {/* Call to action button */}
                {!auth?.user && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                    >
                        <Link
                            href={login()}
                            className="mt-8 inline-block px-7 py-3 text-lg font-semibold rounded-xl 
                            bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg 
                            hover:shadow-xl hover:scale-105 transition-transform"
                        >
                            Log in
                        </Link>
                    </motion.div>
                )}
            </main>
        </div>
    );
}
