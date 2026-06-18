import React, { useState } from 'react';

const SafeImage = ({ src, alt, className, ...props }) => {
    const [error, setError] = useState(false);
    const [loaded, setLoaded] = useState(false);
    const placeholder = 'https://via.placeholder.com/400x300?text=Product';

    return (
        <img
            src={error ? placeholder : src}
            alt={alt}
            className={`${className} transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
            onError={() => setError(true)}
            onLoad={() => setLoaded(true)}
            {...props}
        />
    );
};

export default SafeImage;
