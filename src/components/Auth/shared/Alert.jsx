import React from "react";

function AlertInfo({ message, type= "info" }) {
    return(
    <div style= {{backgroundColor: colors[type], padding: "10px", borderRadius: "5px"}}>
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

export default AlertInfo;