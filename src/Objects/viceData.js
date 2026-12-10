// GTA-style framing for the CV facts. The facts stay in cvData.js.
export const chapters = [
	{ id: 'home', label: 'Intro', code: 'VC-01', mission: 'Welcome to Leonida' },
	{ id: 'about', label: 'Character', code: 'VC-02', mission: 'Meet the operator' },
	{ id: 'metrics', label: 'Stats', code: 'VC-03', mission: 'The scoreboard' },
	{ id: 'skills', label: 'Loadout', code: 'VC-04', mission: 'Pick your weapon' },
	{ id: 'experience', label: 'Missions', code: 'VC-05', mission: 'Job history' },
	{ id: 'project', label: 'Garage', code: 'VC-06', mission: 'Rides and designs' },
	{ id: 'cert', label: 'Trophies', code: 'VC-07', mission: 'Proof of work' },
	{ id: 'contact', label: 'Payphone', code: 'VC-08', mission: 'Make the call' },
];

export const radioStations = [
	{ id: 'dev', name: 'Wave 103', freq: '103.7', line: 'Front-end builds, all day.', color: '#3ee9ff' },
	{ id: 'design', name: 'Flash FM', freq: '92.1', line: 'Interfaces with a tan.', color: '#ff2e88' },
	{ id: 'devops', name: 'K-Chat', freq: '88.4', line: 'Logs, labs and late nights.', color: '#ffc247' },
];

export const loadingTips = [
	'Tip: press 1 to 8 to jump between chapters.',
	'Tip: read the case files in the stats chapter. That is how incidents die.',
	'Tip: the garage holds live products and design work.',
	'Tip: 300+ microservices stay up. That is not luck.',
	'Tip: use the payphone at the end. It goes straight to my inbox.',
];

// Player-style stats, built from the CV numbers.
export const playerStats = [
	{ label: 'Reliability', value: 96 },
	{ label: 'Observability', value: 95 },
	{ label: 'Incident command', value: 94 },
	{ label: 'Automation', value: 90 },
	{ label: 'Platforms', value: 92 },
	{ label: 'Design', value: 82 },
];

export const garageTabs = [
	{ id: 'dev', label: 'Rides', note: 'Live builds' },
	{ id: 'design', label: 'Wraps', note: 'UI / UX' },
	{ id: 'devops', label: 'Chop shop', note: 'Logs & labs' },
];

export const contacts = [
	{ id: 'mail', label: 'E-mail', note: 'Best for work' },
	{ id: 'phone', label: 'Phone', note: 'Lagos hours' },
	{ id: 'linkedin', label: 'LinkedIn', note: 'Full history' },
	{ id: 'medium', label: 'Medium', note: 'Field notes' },
	{ id: 'behance', label: 'Behance', note: 'Design work' },
];
