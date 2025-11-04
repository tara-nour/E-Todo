import React from "react";
import { Link } from "react-router-dom";

const ListElement = ({ to, href, children }) => {
    const linkClasses = "text-[#1d1d1f] no-underline text-[12px] font-normal transition-all duration-200 hover:text-[#06c]";

    return (
        <li>
            {to ? (
                <Link to={to} className={linkClasses}>
                    {children}
                </Link>
            ) : (
                <a href={href} className={linkClasses}>
                    {children}
                </a>
            )}
        </li>
    );
};

export default ListElement;