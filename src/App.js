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
import Particles from './Components/Particles';
import Hud from './Components/Hud';
import LoadingScreen from './Components/LoadingScreen';
import MissionPassed from './Components/MissionPassed';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const App = () => {
	const [modalIsOn, setmodalIsOn] = useState(false);
	const [booted, setBooted] = useState(false);

	return (
		<div className='vice-grain crt-lines relative min-h-screen w-full overflow-x-hidden bg-[var(--bg)]'>
			<LoadingScreen onDone={() => setBooted(true)} />
			<CursorHUD />
			<Particles />
			<Hud />
			<MissionPassed />

			<main className={booted ? '' : 'pointer-events-none'}>
				<Hero modalIsOn={modalIsOn} setmodalIsOn={setmodalIsOn} />
				<About />
				<Metrics />
				<Skills />
				<Experience />
				<Project modalIsOn={modalIsOn} setmodalIsOn={setmodalIsOn} />
				<Certifications />
				<Contact />
				<Footer />
			</main>

			<ToastContainer
				className='z-[100000]'
				theme='dark'
				position='bottom-right'
				toastStyle={{
					background: '#150a2a',
					border: '1px solid #3a2459',
					color: '#f6ecff',
					fontFamily: '"IBM Plex Mono", monospace',
					fontSize: '12px',
				}}
			/>
		</div>
	);
};

export default App;
