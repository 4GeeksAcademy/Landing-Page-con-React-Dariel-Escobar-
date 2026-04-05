import React from "react";

const Card = ({ img, title, text, buttonLabel }) => {
    return (
        <div className="card h-100">
            <img src={img} className="card-img-top" alt="card" />
            <div className="card-body text-center">
                <h5 className="card-title">{title}</h5>
                <p className="card-text">{text}</p>
                <a href="#" className="btn btn-primary">
                    {buttonLabel}
                </a>
            </div>
        </div>
    );
};

export default Card;