
import React, { useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import ProviderDetailsCard from '../Components/ProviderDetailsCard';

const TopProviderDetails = () => {
    const providerData = useLoaderData()
    const {id} = useParams()
    const [provider, setProvider] = useState({})
    useEffect(()=>{
        const providerDataFind = providerData.find(provider=> provider.id === Number(id))
    setProvider(providerDataFind)

    },[id, providerData])
    
    return (
        <div>
            <header>
                <nav>
                    <Navbar/>
                </nav>
            </header>
            <main>
               
                   <ProviderDetailsCard provider={provider}/>
               

            </main>
            <footer>
                <Footer/>
            </footer>
            
        </div>
    );
};

export default TopProviderDetails;














// import { motion } from "framer-motion";
// import { FaStar, FaArrowLeft } from "react-icons/fa";


 




