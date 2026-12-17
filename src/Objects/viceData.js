// GTA-style framing for the CV facts. The facts stay in cvData.js.
export const chapters = [
	{ id: 'home', label: 'Home', code: 'VC-01', mission: 'Welcome to my site' },
	{ id: 'about', label: 'About', code: 'VC-02', mission: 'Who I am' },
	{ id: 'metrics', label: 'Numbers', code: 'VC-03', mission: 'Results at a glance' },
	{ id: 'skills', label: 'Skills', code: 'VC-04', mission: 'What I work with' },
	{ id: 'experience', label: 'Experience', code: 'VC-05', mission: 'Where I have worked' },
	{ id: 'project', label: 'Projects', code: 'VC-06', mission: 'Project details' },
	{ id: 'cert', label: 'Certificates', code: 'VC-07', mission: 'Proof of work' },
	{ id: 'contact', label: 'Contact', code: 'VC-08', mission: 'Get in touch' },
];

export const loadingTips = [
	'Tip: press 1 to 8 to jump between chapters.',
	'Tip: read the case files in the stats chapter. That is how incidents die.',
	'Tip: the garage holds production case files and a release blueprint.',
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

export const contacts = [
	{ id: 'mail', label: 'E-mail', note: 'Best for work' },
	{ id: 'phone', label: 'Phone', note: 'Lagos hours' },
	{ id: 'linkedin', label: 'LinkedIn', note: 'Full history' },
	{ id: 'medium', label: 'Medium', note: 'Field notes' },
	{ id: 'behance', label: 'Behance', note: 'Design work' },
];
