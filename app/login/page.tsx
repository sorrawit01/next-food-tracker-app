"use client";
import Link from 'next/link';
import React, { useState, ChangeEvent, FormEvent } from 'react';
import { useRouter } from 'next/navigation';

// Component for the Food Tracker login page.
// This component provides a login form with fields for email and password.
// The form is styled using Tailwind CSS for a modern and responsive look.
export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const router = useRouter();

    const handleLoginClick = () => {
        router.push('/dashboard');
    };

    // Handles changes to the email input.
    const handleEmailChange = (e: ChangeEvent<HTMLInputElement>) => {
        setEmail(e.target.value);
    };

    // Handles changes to the password input.
    const handlePasswordChange = (e: ChangeEvent<HTMLInputElement>) => {
        setPassword(e.target.value);
    };

    // Handles form submission.
    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // In a real application, you would handle form submission here,
        // e.g., send data to a backend API for authentication.
        console.log('Login attempt with:', { email, password });
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-teal-400 via-sky-500 to-indigo-600 p-4">
            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl max-w-lg w-full transform transition-all duration-300 ease-in-out">
                <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 text-center mb-6">
                    เข้าสู่ระบบ
                </h1>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Email Input */}
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                            อีเมล
                        </label>
                        <input
                            type="email"
                            name="email"
                            id="email"
                            required
                            value={email}
                            onChange={handleEmailChange}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"
                        />
                    </div>

                    {/* Password Input */}
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                            รหัสผ่าน
                        </label>
                        <input
                            type="password"
                            name="password"
                            id="password"
                            required
                            value={password}
                            onChange={handlePasswordChange}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"
                        />
                    </div>

                    {/* Login Button */}
                    <div className="flex justify-center">
                        <button
                            type="submit"
                            className="w-full sm:w-auto px-8 py-3 bg-indigo-600 text-white font-semibold rounded-full shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-transform transform hover:scale-105"
                        >
                            เข้าสู่ระบบ
                        </button>
                    </div>
                </form>

                {/* Registration Link */}
                <div className="mt-6 text-center text-sm text-gray-500">
                    "Dont't have an account? Register here"?{' '}
                    <Link href="/register" className="font-semibold text-indigo-600 hover:text-indigo-500 cursor-pointer">
                        ลงทะเบียนที่นี่!
                    </Link>
                </div>
            </div>
        </div>
    );
}
