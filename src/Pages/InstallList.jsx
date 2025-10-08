import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { getStoredApp } from '../Utility/AddtoStore';
import InstallPage from './InstallPage';

const InstallList = () => {
    const loadData = useLoaderData();
    const [install, setInstall] = useState([]);
    const [sort, setSort] = useState('');

    // Normalize data
    const data = Array.isArray(loadData)
        ? loadData
        : Array.isArray(loadData?.data)
            ? loadData.data
            : [];

    useEffect(() => {
        const storedAppData = getStoredApp(); // fixed variable name typo
        const convertToInt = storedAppData.map(id => parseInt(id));
        const myAppStoreList = data.filter(k => convertToInt.includes(k.id)); // fixed "include" → "includes"
        setInstall(myAppStoreList);
    }, [data]);

    return (
        <div className="max-w-3xl mx-auto p-6 bg-white shadow-xl rounded-lg">
            {/* Header Section */}
            <header className="text-center mb-10">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">
                    Your Installed Apps
                </h1>
                <p className="text-gray-500 text-base">
                    Explore all trending apps on the market developed by us.
                </p>
            </header>

            {/* Controls Bar */}
            <div className="flex justify-between items-center mb-4">
                <div className="text-xl font-medium text-gray-800">
                    {install.length} Apps Found
                </div>

                <div className="relative">
                    <button
                        className="flex items-center bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 text-sm py-1.5 px-3 rounded-md transition duration-150 ease-in-out"
                        aria-label="Sort By Size"
                        onClick={() => setSort('size')}
                    >
                        Sort By Size
                        <svg
                            className="w-4 h-4 ml-1"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M19 9l-7 7-7-7"
                            ></path>
                        </svg>
                    </button>
                </div>
            </div>

            {/* Installed Apps List */}
            <div>
                {install.map(app => (
                    <div key={app.id} className="border rounded-lg p-4 shadow-sm">
                        <InstallPage singleApp={app}></InstallPage>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default InstallList;
