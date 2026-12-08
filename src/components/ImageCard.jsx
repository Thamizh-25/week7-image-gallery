
import React from "react";

function ImageCard(props) {
    return (
        <div className="image-card">

            <img
                src={props.image.url}
                alt={props.image.title}
            />

            <div className="image-info">

                <h3>{props.image.title}</h3>

                <p>{props.image.description}</p>

            </div>

        </div>
    );
}

export default ImageCard;
