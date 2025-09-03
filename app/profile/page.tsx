"use client";
import React, { useState, ChangeEvent, FormEvent } from 'react';

// Define the shape of the form data using a TypeScript interface.
// This interface is used for managing the state of the form.
interface ProfileData {
    profileName: string;
    profileImage: File | null;
    profileImageUrl: string | null;
}

// Mock data to simulate existing user profile information.
const MOCK_PROFILE: ProfileData = {
    profileName: 'ผู้ใช้ Food Tracker',
    profileImage: null, // In a real app, this would be null initially
    profileImageUrl: 'https://placehold.co/150x150/60A5FA/ffffff?text=Profile', // Placeholder image URL
};

// Component for the user's profile page, allowing them to edit their information.
// This page includes a form with input fields and a photo upload feature with a preview.
export default function ProfilePage() {
    const [profileData, setProfileData] = useState<ProfileData>(MOCK_PROFILE);

    // Handles changes to the profile name input.
    const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setProfileData(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    // Handles profile image file selection and creates a preview URL.
    const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;
        if (file) {
            setProfileData(prev => ({
                ...prev,
                profileImage: file,
                profileImageUrl: URL.createObjectURL(file),
            }));
        }
    };

    // Handles form submission, simulating an update operation.
    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // In a real application, you would handle the update logic here,
        // e.g., upload the new profile image and save data to a database.
        console.log('Profile updated with:', profileData);
        // After a successful update, you might redirect the user or show a success message.
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-r from-teal-400 via-sky-500 to-indigo-600">
            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl max-w-lg w-full transform transition-all duration-300 ease-in-out">
                <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 text-center mb-6">
                    แก้ไขโปรไฟล์
                </h1>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Profile Image and Upload */}
                    <div className="flex flex-col items-center space-y-4">
                        <div className="relative w-48 h-48 rounded-full overflow-hidden shadow-lg">
                            <img
                                src={profileData.profileImageUrl || 'https://placehold.co/150x150/60A5FA/ffffff?text=Profile'}
                                alt="Profile preview"
                                className="w-full h-full object-cover"
                            />
                            <label className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40 hover:bg-opacity-60 transition-opacity cursor-pointer">
                                <span className="text-white text-sm font-semibold">แก้ไขรูป</span>
                                <input
                                    type="file"
                                    name="profileImage"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                    className="hidden"
                                />
                            </label>
                        </div>
                    </div>

                    {/* Profile Name Input */}
                    <div>
                        <label htmlFor="profileName" className="block text-sm font-medium text-gray-700">
                            ชื่อโปรไฟล์
                        </label>
                        <input
                            type="text"
                            name="profileName"
                            id="profileName"
                            required
                            value={profileData.profileName}
                            onChange={handleInputChange}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"
                        />
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4 pt-4">
                        <button
                            type="submit"
                            className="w-full sm:w-auto px-8 py-3 bg-indigo-600 text-white font-semibold rounded-full shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-transform transform hover:scale-105"
                        >
                            บันทึก
                        </button>
                        <a
                            href="/dashboard"
                            className="w-full sm:w-auto px-8 py-3 bg-gray-400 text-white font-semibold rounded-full text-center shadow-md hover:bg-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-300 focus:ring-offset-2 transition-transform transform hover:scale-105"
                        >
                            ย้อนกลับ
                        </a>
                    </div>
                </form>
            </div>
        </div>
    );
}
