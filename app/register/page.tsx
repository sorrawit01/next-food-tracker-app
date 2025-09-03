"use client";

import React, { useState, ChangeEvent, FormEvent, use } from 'react';

// Component for the Food Tracker registration page.
// This component provides a registration form with fields for personal information,
// a gender selection, and a profile picture upload with a real-time preview.
// The form is styled using Tailwind CSS for a modern and responsive look.

// Define the shape of the form data using a TypeScript interface.
interface FormData {
    fullName: string;
    email: string;
    password: string;
    gender: string;
}

export default function RegisterPage() {
    const [formData, setFormData] = useState<FormData>({
        fullName: '',
        email: '',
        password: '',
        gender: '',
    });
    const [profileImage, setProfileImage] = useState<string | null>(null);

    // Handles changes to text and select inputs.
    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prevState) => ({ ...prevState, [name]: value }));
    };

    // Handles changes to the file input and creates a URL for image preview.
    const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setProfileImage(URL.createObjectURL(file));
        }
    };

    // Handles form submission.
    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // In a real application, you would handle form submission here,
        // e.g., send data to a backend API.
        console.log('Form Submitted:', formData);
        console.log('Image Preview URL:', profileImage);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-teal-400 via-sky-500 to-indigo-600 p-4">
            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl max-w-lg w-full transform transition-all duration-300 ease-in-out">
                <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 text-center mb-6">
                    สร้างบัญชีของคุณ
                </h1>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Full Name Input */}
                    <div>
                        <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">
                            ชื่อ - สกุล
                        </label>
                        <input
                            type="text"
                            name="fullName"
                            id="fullName"
                            required
                            value={formData.fullName}
                            onChange={handleChange}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"
                        />
                    </div>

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
                            value={formData.email}
                            onChange={handleChange}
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
                            value={formData.password}
                            onChange={handleChange}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"
                        />
                    </div>

                    {/* Gender Selection */}
                    <div>
                        <label htmlFor="gender" className="block text-sm font-medium text-gray-700">
                            เพศ
                        </label>
                        <select
                            id="gender"
                            name="gender"
                            required
                            value={formData.gender}
                            onChange={handleChange}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"
                        >
                            <option value="">เลือกเพศ</option>
                            <option value="male">ชาย</option>
                            <option value="female">หญิง</option>
                            <option value="other">อื่นๆ</option>
                        </select>
                    </div>

                    {/* Profile Picture Upload and Preview */}
                    <div className="flex flex-col items-center space-y-4">
                        <label htmlFor="profileImage" className="block text-sm font-medium text-gray-700 w-full text-center">
                            รูปโปรไฟล์
                        </label>
                        <input
                            type="file"
                            name="profileImage"
                            id="profileImage"
                            accept="image/*"
                            onChange={handleImageChange}
                            className="hidden"
                        />
                        <button
                            type="button"
                            onClick={() => document.getElementById('profileImage')?.click()}
                            className="px-6 py-2 bg-gray-200 text-gray-800 font-semibold rounded-full shadow-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-transform transform hover:scale-105"
                        >
                            เลือกรูป
                        </button>
                        {profileImage && (
                            <img
                                src={profileImage}
                                alt="Profile Preview"
                                className="mt-2 rounded-full w-24 h-24 object-cover border-4 border-indigo-500 shadow-md"
                            />
                        )}
                    </div>

                    {/* Register Button */}
                    <div className="flex justify-center">
                        <button
                            type="submit"
                            className="w-full sm:w-auto px-8 py-3 bg-indigo-600 text-white font-semibold rounded-full shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-transform transform hover:scale-105"
                        >
                            ลงทะเบียน
                        </button>
                    </div>
                </form>

                {/* Login Link */}
                <div className="mt-6 text-center text-sm text-gray-500">
                    มีบัญชีอยู่แล้วใช่ไหม?{' '}
                    <a href="/login" className="font-semibold text-indigo-600 hover:text-indigo-500 cursor-pointer">
                        เข้าสู่ระบบที่นี่!
                    </a>
                </div>
            </div>
        </div>
    );
}
