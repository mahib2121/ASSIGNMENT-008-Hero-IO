
import React, { Suspense, useEffect, useState } from 'react';
import AppS from './AppS';
import { Link } from 'react-router';

const Appps = () => {
    const [allApps, setAllApps] = useState([]);

    useEffect(() => {
        fetch("appData.json")
            .then(res => res.json())
            .then(data => {
                // Sort 
                const topApps = data.sort((a, b) => b.ratingAvg - a.ratingAvg).slice(0, 8);
                setAllApps(topApps);
            });
    }, []);

    return (
        <div className="w-11/12 mx-auto my-10">
            <h1 className="text-3xl font-bold text-center p-6"> Trending Apps</h1>
            <p className="text-center text-gray-600 leading-relaxed mb-8">
                Explore the top-rated trending apps developed by us
            </p>

            <Suspense fallback={<p className="text-center">Loading...</p>}>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 justify-items-center">
                    {allApps.map(singleApp => (
                        <AppS key={singleApp.id} singleApp={singleApp} />
                    ))}
                </div>
            </Suspense>
            <Link to='/AllApps'>
                <div className="flex items-center justify-center ">
                    <button className="btn btn-sm bg-blue-500 hover:bg-green-600 text-white rounded-lg">
                        Show All
                    </button>
                </div>
            </Link>
        </div>
    );
};

export default Appps;
