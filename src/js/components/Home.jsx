import React from "react";
import Navbar from "./Navbar";
import Jumbotron from "./Jumbotron";
import Card from "./Card";
import Footer from "./Footer";

const Home = () => {
    const cards = [
        { title: "Pool", text: "Our rooftop pool offers the best views in he city.", img: "https://files.hellolanding.com/file_server/Property/36985/images/29772707/2%20Cropped%20(1).png?width=960&height=960" },
        { title: "Leasing Lobby", text: "Come in and become part of our community.", img: "https://photos.zillowstatic.com/fp/fc828fee6b43add93db25e76bcc4171a-uncropped_scaled_within_1536_1152.webp" },
        { title: "Kitchen features", text: "The beautiful finishes in our kitchen create a tryly specail space.", img: "https://photos.zillowstatic.com/fp/cc0b69a5fb97950191c77474d4493c06-uncropped_scaled_within_1536_1152.webp" },
        { title: "Bedroom", text: "Its not just a room - Its your personal relaxation spa.", img: "https://photos.zillowstatic.com/fp/654b163e38712847cdea62fe57857e0f-uncropped_scaled_within_1536_1152.webp" }
    ];

    return (
        <>
            <Navbar />
            <Jumbotron />

            <div className="container mt-4">
                <div className="row">
                    {cards.map((card, index) => (
                        <div key={index} className="col-12 col-md-6 col-lg-3 mb-4">
                            <Card 
                                img={card.img}
                                title={card.title}
                                text={card.text}
                                buttonLabel="Find Out More!"
                            />
                        </div>
                    ))}
                </div>
            </div>

            <Footer />
        </>
    );
};

export default Home;
