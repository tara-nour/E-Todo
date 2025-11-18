import React from "react";

export default function AlertInfo({ message, type= "info" }) {
    return(
    <div style= {{backgroundColor: colors[type], padding: "10px", borderRadius: "5px"}}>
     <strong>{type.toUpperCase()}: </strong> {message}
    </div>
    );
}

export function AlertError({message, type="error"}) {
    return (
        <div style={{backgroundColor: colors[type], padding: "10px", borderRadius: "5px"}}>
            <strong>{type.toUpperCase()}: </strong> {message}
        </div>
    );
}

export function AlertSuccess({message, type="success"}) {
    return (
        <div style={{backgroundColor: colors[type], padding: "10px", borderRadius: "5px"}}>
            <strong>{type.toUpperCase()}: </strong> {message}
        </div>
    );
}

export function AlertWarning({message, type="warning"}) {
    return (
        <div style={{backgroundColor: colors[type], padding: "10px", borderRadius: "5px"}}>
            <strong>{type.toUpperCase()}: </strong> {message}
        </div>
    );
}


const colors = {
    info: "grey",
    error: "red",
    success: "green",
    warning: "yellow"
};


