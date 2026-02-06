import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import Hero from './Hero';
import Footer from './Footer';
import Chatbot from './ui/Chatbot';

const Layout = ({ children, showHero = false }) => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            {showHero && (
                <Hero
                    onExploreMinisters={() => navigate('/ministers')}
                    onViewAnalytics={() => navigate('/')}
                />
            )}
            <main className="flex-grow container mx-auto px-4 mt-6">
                {children}
            </main>
            <Footer />
            <Chatbot />
        </div>
    );
};

export default Layout;
