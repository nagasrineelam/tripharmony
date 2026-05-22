import React from 'react';
// Create an icons section in the components directory
// File: /home/naagaraj/Downloads/trip-harmony-explorer-main/src/components/icons/Plane.tsx


interface PlaneProps extends React.SVGProps<SVGSVGElement> {}

const Plane: React.FC<PlaneProps> = (props) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        {...props}
    >
        <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V18l-2 1v2l3-1 3 1v-2l-2-1v-4.5l8 2.5z" />
    </svg>
);

export default Plane;