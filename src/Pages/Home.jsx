import React from 'react';
import Banner from '../Components/Banner/Banner';
import { useLoaderData } from 'react-router';
import Appps from './Appps';

const Home = () => {
    const data = useLoaderData()
    // console.log(data);
    return (
        <div>
            <Banner></Banner>
            <Appps data={data}></Appps>
        </div>
    );
};

export default Home;