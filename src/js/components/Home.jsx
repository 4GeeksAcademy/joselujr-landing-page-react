import React from "react";

//include images into your bundle
import { Card } from "./Card"
import { Navbar } from "./Navbar"
import { Jumbotron } from "./Jumbotron"
import { Footer } from "./Footer"

//create your first component
const Home = () => {
	return (
		<>
			<Navbar />
			<Jumbotron />

			<div className="container-fluid py-5">
				<div className="row">
					<Card
						titulo="El Ávila Caracas"
						texto="Un imponente parque nacional que abraza la ciudad de Caracas, ofreciendo senderos, naturaleza exuberante y vistas panorámicas inolvidables desde sus alturas."
						imagen="https://www.meer.com/attachments/188b462da42b5418f6eb11d4dbd6214fab6ef039/store/fill/1090/613/96d34153fe81196b88433da1f4e5fdd61b2dd3de54e339e1fdf8667ed6b8/Cerro-El-Avila-Venezuela.jpg"
					/>
					<Card
						titulo="Guacamaya Caraqueña"
						texto="Una colorida guacamaya se posa frente al Ávila, símbolo de la fauna venezolana que convive con el paisaje urbano y montañoso de la capital."
						imagen="https://i.pinimg.com/originals/1c/9a/aa/1c9aaac3e0cde998e49806425585855f.jpg?nii=t"
					/>
					<Card
						titulo="Isla la Tortuga"
						texto="Playas de arena blanca y aguas turquesas hacen de este archipiélago venezolano un paraíso caribeño ideal para el descanso y el buceo."
						imagen="https://www.doslocosdeviaje.com/cdn/shop/articles/blogpost.tortuga.jpg?v=1652113650"
					/>
					<Card
						titulo="Salto Ángel"
						texto="La catarata más alta del mundo, ubicada en el Parque Nacional Canaima, es una maravilla natural que impresiona por su majestuosidad y altura."
						imagen="https://media.istockphoto.com/id/1457972072/es/foto/vista-panor%C3%A1mica-de-la-cascada-m%C3%A1s-alta-del-mundo-angel-fall-en-venezuela.jpg?s=612x612&w=0&k=20&c=Ik8sZBKp83zXAAuQZOVy_HGslSi_gLUeVDtE8FxBmiI="
					/>
				</div>
			</div>

			<Footer />
		</>
	);
};

export default Home;