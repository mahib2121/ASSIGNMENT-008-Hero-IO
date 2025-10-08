import React from 'react';
import { CiStar } from "react-icons/ci";
import { Link } from 'react-router';

const AppS = ({ singleApp }) => {
    const { image, downloads, ratingAvg, title, id } = singleApp;

    return (
        <Link to={`/AppDetails/${id}`}>
            <div className="w-80 bg-white border border-gray-200 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 mx-auto">
                <figure className="bg-gray-100 p-4 rounded-xl flex justify-center">
                    <img src={image} alt={title} className="h-30 w-30 object-contain" />
                </figure>

                <div className="p-5">
                    <h2 className="text-lg font-semibold text-gray-800 text-center mb-2">
                        {title}
                    </h2>

                    <div className="border-b border-dashed border-gray-300 my-3"></div>

                    <div className="flex justify-between items-center mt-3">
                        <span className="text-sm font-medium text-gray-600 flex items-center gap-1">
                            📥 {downloads}
                        </span>
                        <span className="flex items-center gap-1 text-sm font-medium text-gray-700">
                            {ratingAvg}
                            <CiStar className="text-yellow-500 text-lg" />
                        </span>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default AppS;


