import React from 'react';
import { removeId } from '../Utility/AddtoStore';

const InstallPage = ({ singleApp }) => {
    if (!singleApp) return null;

    const { title, companyName, ratingAvg, downloads, size, image, id } = singleApp;

    const Handledelete = (id) => {
        removeId(id)
    }
    return (
        <div className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
            {/* Left Section: Icon and Details */}
            <div className="flex items-center flex-grow">
                {/* App Icon Placeholder */}
                <div className="w-12 h-12 bg-gray-200 rounded mr-4 flex-shrink-0">
                    <img src={image} alt="" />
                </div>

                {/* App Details */}
                <div className="flex flex-col">
                    <div className="text-base font-medium text-gray-700">{title}</div>
                    <div className="text-sm text-gray-500">{companyName}</div>

                    <div className="flex items-center text-sm mt-1 space-x-4 text-gray-500">
                        {/* Downloads */}
                        <div className="flex items-center">
                            <span className="text-green-500 mr-1">↓</span>
                            <span className="font-semibold">{downloads}</span>
                        </div>

                        {/* Rating */}
                        <div className="flex items-center">
                            <span className="text-yellow-400 mr-1">★</span>
                            <span className="font-semibold">{ratingAvg}</span>
                        </div>

                        {/* Size */}
                        <span className="font-medium text-sm">{size} MB</span>
                    </div>
                </div>
            </div>

            {/* Right Section: Uninstall Button */}
            <button className="bg-green-500 hover:bg-red-600 text-white font-medium py-1.5 px-4 rounded transition duration-150 ease-in-out flex-shrink-0"
                onClick={() => Handledelete(id)}>
                Uninstall
            </button>
        </div>
    );
};

export default InstallPage;



