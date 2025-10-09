import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from 'recharts';
import { addToStoredDB } from '../Utility/AddtoStore';

const AppDetails = () => {
    const data = useLoaderData();
    const { id } = useParams();
    const appId = Number(id);

    // Confirm data structure
    const apps = Array.isArray(data) ? data : data?.apps || [];
    const singleApp = apps.find(a => Number(a.id) === appId);

    if (!singleApp) {
        return (
            <div className="text-center text-red-500 mt-10">
                App not found or invalid data format.
            </div>
        );
    }

    const {
        title,
        companyName,
        downloads,
        ratingAvg,
        image,
        description,
        reviews,
        size,
        ratings,
    } = singleApp;
    const handleInstall = (id, e) => {
        addToStoredDB(id, e)
    }

    return (
        <div className="w-11/12 mx-auto mt-10 bg-white shadow-sm p-6 rounded-lg">
            <div className="flex items-center gap-8">
                <img
                    src={image}
                    alt={title}
                    className="w-40 h-40 object-contain border rounded-xl"
                />

                <div className="flex-1">
                    <h2 className="text-2xl font-bold mb-1">{title}</h2>
                    <p className="text-gray-500 text-sm mb-4">
                        Developed by <span className="text-blue-600">{companyName}</span>
                    </p>

                    <div className="flex items-center gap-10 mb-4">
                        <div className="text-center">
                            <p className="text-gray-500 text-sm">Downloads</p>
                            <p className="text-xl font-bold">{downloads}</p>
                        </div>
                        <div className="text-center">
                            <p className="text-gray-500 text-sm">Average Rating</p>
                            <p className="text-xl font-bold">{ratingAvg}</p>
                        </div>
                        <div className="text-center">
                            <p className="text-gray-500 text-sm">Total Reviews</p>
                            <p className="text-xl font-bold">{reviews}</p>
                        </div>
                    </div>

                    <button className="bg-green-500 text-white px-5 py-2 rounded-md font-semibold" onClick={(e) => handleInstall(id, e)}>
                        Install Now ({size} MB)
                    </button>
                </div>
            </div>

            {/* Ratings Distribution Chart */}
            {ratings && (
                <div className="mt-10">
                    <h3 className="text-xl font-semibold mb-4">
                        Ratings
                    </h3>
                    <div style={{ width: '100%', height: 300 }}>
                        <ResponsiveContainer>
                            <BarChart
                                data={ratings} margin={{ top: 20, right: 32, left: 0, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Bar dataKey="count" fill="#FFA500" barSize={40} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            )}
            <h3 className="text-xl font-semibold mb-4">
                Description
            </h3>
            <p>{description}</p>
        </div>
    );
};

export default AppDetails;
