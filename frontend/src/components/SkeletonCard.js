import React from 'react';

const SkeletonCard = ({ type = 'FOOD' }) => {
    return (
        <div className="bg-white rounded-[2rem] overflow-hidden border border-gray-100 shadow-sm animate-pulse">
            <div className={`bg-gray-200 ${type === 'FOOD' ? 'h-56' : 'h-48'}`}></div>
            <div className="p-6 space-y-4">
                <div className="flex justify-between items-center">
                    <div className="h-6 bg-gray-200 rounded-lg w-2/3"></div>
                    <div className="h-6 bg-gray-200 rounded-lg w-1/4"></div>
                </div>
                <div className="h-4 bg-gray-200 rounded-lg w-1/2"></div>
                <div className="h-12 bg-gray-200 rounded-xl w-full mt-4"></div>
            </div>
        </div>
    );
};

export default SkeletonCard;
