import React from "react";

//include images into your bundle
import {Card} from "./Card"
import {Navbar} from "./Navbar"
import {Jumbotron} from "./Jumbotron"
import {Footer} from "./Footer"

//create your first component
const Home = () => {
	return (
		<>
			<Navbar />
			<Jumbotron />
			<Card />
			<Footer />
		</>
	);
};

export default Home;