"use client";
import Link from 'next/link';
import React, { useState, ChangeEvent, FormEvent } from 'react';

// Define the shape of the form data using a TypeScript interface.
interface FormData {
    foodName: string;
    mealType: string;
    imageFile: File | null;
    imagePreviewUrl: string | null;
}

// Component for the Food Tracker add food page.
// This component provides a form to add a new food entry, including an image preview.
// The form and page are styled with Tailwind CSS.
export default function AddFoodPage() {
    const [formData, setFormData] = useState<FormData>({
        foodName: '',
        mealType: 'Breakfast',
        imageFile: null,
        imagePreviewUrl: null,
    });

    // Handles changes to text inputs and select dropdowns.
    const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    // Handles image file selection and creates a preview URL.
    const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;
        if (file) {
            setFormData(prev => ({
                ...prev,
                imageFile: file,
                imagePreviewUrl: URL.createObjectURL(file),
            }));
        }
    };

    // Handles form submission.
    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // In a real application, you would handle form submission here,
        // e.g., upload image and save food data to a database.
        console.log('Form submitted with:', formData);
        // You might then clear the form or redirect the user.
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-r from-teal-400 via-sky-500 to-indigo-600">
            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl max-w-lg w-full transform transition-all duration-300 ease-in-out">
                <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 text-center mb-6">
                    เพิ่มอาหาร
                </h1>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Food Name Input */}
                    <div>
                        <label htmlFor="foodName" className="block text-sm font-medium text-gray-700">
                            ชื่ออาหาร
                        </label>
                        <input
                            type="text"
                            name="foodName"
                            id="foodName"
                            required
                            value={formData.foodName}
                            onChange={handleInputChange}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"
                        />
                    </div>

                    {/* Meal Type Selection */}
                    <div>
                        <label htmlFor="mealType" className="block text-sm font-medium text-gray-700">
                            มื้ออาหาร
                        </label>
                        <select
                            name="mealType"
                            id="mealType"
                            required
                            value={formData.mealType}
                            onChange={handleInputChange}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"
                        >
                            <option value="Breakfast">อาหารเช้า</option>
                            <option value="Lunch">อาหารกลางวัน</option>
                            <option value="Dinner">อาหารเย็น</option>
                            <option value="Snack">ของว่าง</option>
                            <option value="Dessert">ของหวาน</option>
                        </select>
                    </div>

                    {/* Image Upload and Preview */}
                    <div className="flex flex-col items-center space-y-4">
                        <label className="w-full text-center">
                            <span className="block text-sm font-medium text-gray-700 mb-2">
                                เลือกรูปอาหาร
                            </span>
                            <span className="cursor-pointer inline-block w-full px-8 py-3 bg-gray-200 text-gray-700 font-semibold rounded-full shadow-md hover:bg-gray-300 transition-colors">
                                อัปโหลดรูป
                            </span>
                            <input
                                type="file"
                                name="imageFile"
                                accept="image/*"
                                onChange={handleImageChange}
                                className="hidden"
                            />
                        </label>
                        {formData.imagePreviewUrl && (
                            <div className="mt-4">
                                <img
                                    src={formData.imagePreviewUrl}
                                    alt="Image preview"
                                    className="w-48 h-48 rounded-xl object-cover shadow-lg"
                                />
                            </div>
                        )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4 pt-4">
                        <button
                            type="submit"
                            className="w-full sm:w-auto px-8 py-3 bg-indigo-600 text-white font-semibold rounded-full shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-transform transform hover:scale-105"
                        >
                            บันทึก
                        </button>
                        <Link
                            href="/dashboard"
                            className="w-full sm:w-auto px-8 py-3 bg-gray-400 text-white font-semibold rounded-full text-center shadow-md hover:bg-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-300 focus:ring-offset-2 transition-transform transform hover:scale-105"
                        >
                            ย้อนกลับ
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
}
