// import React from 'react';
// import { CiStar } from "react-icons/ci";
// import { Link } from 'react-router';

// const AppS = ({ singleApp }) => {
//     const { image, downloads, ratingAvg, title, id } = singleApp;

//     return (
//         <Link to={`/AppDetails/${id}`}>
//             <div className="w-80 bg-white border border-gray-200 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 mx-auto">
//                 <figure className="bg-gray-100 p-4 rounded-xl flex justify-center">
//                     <img src={image} alt={title} className="h-30 w-30 object-contain" />
//                 </figure>

//                 <div className="p-5">
//                     <h2 className="text-lg font-semibold text-gray-800 text-center mb-2">
//                         {title}
//                     </h2>

//                     <div className="border-b border-dashed border-gray-300 my-3"></div>

//                     <div className="flex justify-between items-center mt-3">
//                         <span className="text-sm font-medium text-gray-600 flex items-center gap-1">
//                             📥 {downloads}
//                         </span>
//                         <span className="flex items-center gap-1 text-sm font-medium text-gray-700">
//                             {ratingAvg}
//                             <CiStar className="text-yellow-500 text-lg" />
//                         </span>
//                     </div>
//                 </div>
//             </div>
//         </Link>
//     );
// };

// export default AppS;


import React from 'react';
import { CiStar } from "react-icons/ci";
import { Link } from 'react-router';

const AppS = ({ singleApp }) => {
    const { image, downloads, ratingAvg, title, id } = singleApp;

    return (
        // Remove the block class and width constraints; the grid cell handles the width
        <Link to={`/AppDetails/${id}`} className="w-full">
            <div className="bg-white border border-gray-100 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden h-full flex flex-col">

                {/* Image Section - Increased padding for breathing room */}
                <figure className="bg-gray-50 p-6 flex justify-center h-40 flex-shrink-0">
                    <img src={image} alt={title} className="h-full w-full object-contain" />
                </figure>

                {/* Content Section - Use flex-grow for consistent card height */}
                <div className="p-4 sm:p-5 flex-grow flex flex-col">

                    {/* Title */}
                    <h2 className="text-lg font-bold text-gray-900 text-center truncate mb-3">
                        {title}
                    </h2>

                    {/* Divider */}
                    <div className="border-b border-gray-200 mb-4"></div>

                    {/* Stats Section - Pushed to the bottom */}
                    <div className="flex justify-between items-center mt-auto">
                        {/* Downloads */}
                        <span className="text-base font-medium text-gray-600 flex items-center gap-1">
                            <span className="text-blue-500 font-bold">📥</span> {downloads}
                        </span>

                        {/* Rating */}
                        <span className="flex items-center gap-1 text-base font-bold text-gray-800">
                            {ratingAvg}
                            <CiStar className="text-yellow-500 text-xl" />
                        </span>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default AppS;