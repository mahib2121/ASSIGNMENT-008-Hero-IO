
import React, { Suspense, useEffect, useState } from 'react';
import AppS from './AppS';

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
        </div>
    );
};

export default Appps;
