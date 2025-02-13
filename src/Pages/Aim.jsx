import React from "react";
import gp1 from "../assets/images/gp1.jpg";
const VillagePage = () => {
    return (
        <div className="flex flex-col items-center bg-gray-100 min-h-screen p-4">
            <div className="flex flex-col md:flex-row bg-white shadow-lg rounded-lg overflow-hidden w-full max-w-5xl">
                {/* Left Section */}
                <div className="w-full md:w-1/3 p-6 text-center border-r">
                    <h2 className="text-red-600 text-xl font-bold underline">
                        aim
                    </h2>
                    <p className="text-gray-700 mt-2">
                        "Our goal is to make our gram panchayat a model gram
                        panchayat so that our village is developed. Panchayat
                        can also become a part of Digital India" - Gram Pradhan
                    </p>
                    <img
                        src="https://source.unsplash.com/200x200/?farmer"
                        alt="Farmer"
                        className="mt-4 mx-auto rounded-lg shadow-md"
                    />
                </div>

                {/* Right Section */}
                <div className="w-full md:w-2/3 p-4 flex flex-col items-center">
                    <img
                        src={gp1}
                        alt="Village Scene"
                        className="rounded-lg shadow-md w-full"
                    />
                    <div className="bg-green-200 text-white font-bold text-lg text-center py-2 mt-2 w-full">
                        Clean Village - Beautiful Country
                    </div>
                </div>
            </div>

            {/* Back Button */}
            <button className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-md shadow-md hover:bg-blue-700">
                Back
            </button>
        </div>
    );
};

export default VillagePage;
