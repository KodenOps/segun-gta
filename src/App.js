import Contact from './sections/Contact';
import React, { useState } from 'react';
import Skills from './sections/skills';
import './index.css';
import About from './sections/About';
import Hero from './sections/Hero';
import Project from './sections/Project';
import Metrics from './sections/Metrics';
import Experience from './sections/Experience';
import Certifications from './sections/Certifications';
import Footer from './sections/Footer';
import CursorHUD from './Components/CursorHUD';
import SandStorm from './Components/SandStorm';
import SpiceMeter from './Components/SpiceMeter';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const App = () => {
	const [modalIsOn, setmodalIsOn] = useState(false);

	return (
		<div className='dune-grain scanlines relative min-h-screen w-full overflow-x-hidden bg-[var(--bg)]'>
			<CursorHUD />
			<SandStorm />
			<SpiceMeter />

			<Hero modalIsOn={modalIsOn} setmodalIsOn={setmodalIsOn} />
			<About />
			<Metrics />
			<Skills />
			<Experience />
			<Project modalIsOn={modalIsOn} setmodalIsOn={setmodalIsOn} />
			<Certifications />
			<Contact />
			<Footer />

			<ToastContainer
				className='z-[100000]'
				theme='dark'
				position='bottom-right'
				toastStyle={{
					background: '#14100a',
					border: '1px solid #4a3a24',
					color: '#e6ceaa',
					fontFamily: '"IBM Plex Mono", monospace',
					fontSize: '12px',
				}}
			/>
		</div>
	);
};

export default App;
