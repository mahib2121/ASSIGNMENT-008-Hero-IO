import React, { Suspense, useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import AppS from './AppS';

const AllApps = () => {
    const data = useLoaderData(); // add ()
    const [allApps, setAllApps] = useState([]);

    useEffect(() => {
        fetch("appData.json")
            .then(res => res.json())
            .then(data => setAllApps(data));
    }, []);

    return (
        <div className="w-11/12 mx-auto my-10">
            <h1 className="text-3xl font-bold text-center p-6">Our All Applications</h1>
            <p className="text-center text-gray-600 leading-relaxed mb-8">
                Explore all apps developed by us
            </p>

            <Suspense fallback={<p className="text-center">Loading...</p>}>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 justify-items-center">
                    {allApps.map(app => (
                        <AppS key={app.id} singleApp={app} />
                    ))}
                </div>
            </Suspense>
        </div>
    );
};

export default AllApps;
