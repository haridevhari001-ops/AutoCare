
import React, { useEffect, useState } from 'react';

function Loader() {
    const [loading, setLoading] = useState(true);
    const [fadeOut, setFadeOut] = useState(false);

    useEffect(() => {
        const fadeTimer = setTimeout(() => {
            setFadeOut(true);
        }, 1800);

        const removeTimer = setTimeout(() => {
            setLoading(false);
        }, 2300);

        return () => {
            clearTimeout(fadeTimer);
            clearTimeout(removeTimer);
        };
    }, []);

    if (!loading) return null;

    return (
        <div className={`loader ${fadeOut ? 'loader-hide' : ''}`}>
            <div className="loader-content">

                <h1>
                    AUTO<span>CARE</span>
                </h1>

                <p>PREMIUM AUTOMOTIVE EXPERIENCE</p>

                <div className="loader-track">
                    <div className="loader-progress"></div>
                </div>

                <span className="loader-text">PREPARING YOUR EXPERIENCE...</span>

            </div>
        </div>
    );
}

export default Loader;
