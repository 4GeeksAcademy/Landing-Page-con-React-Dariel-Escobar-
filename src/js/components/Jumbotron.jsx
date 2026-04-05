import React from "react";

const Jumbotron = () => {
    return (
        <div className="container mt-4">
            <div className="p-5 bg-light rounded-3">
                <div className="container-fluid py-5">
                    <h1 className="display-4 fw-bold">Welcome to our Community!</h1>
                    <p className="col-md-8 fs-5">
                       Discover this stunning property in the highly sought-after The Braxton community. Enjoy a perfect blend of comfort, style, and convenience in a neighborhood known for its friendly atmosphere and top-notch amenities.
                    </p>
                    <button className="btn btn-primary btn-lg">
                        Contact us!
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Jumbotron;