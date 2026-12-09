// CV facts, kept in one place so the sections stay simple.
export const profile = {
	name: 'Segun Femi-Fadiya',
	first: 'SEGUN',
	last: 'FEMI-FADIYA',
	role: 'Site Reliability Engineer',
	location: 'Lagos, Nigeria',
	email: 'femifadiya.segun@yahoo.com',
	phone: '+234 703 832 9044',
	linkedin: 'https://ng.linkedin.com/in/femi-fadiya-segun-pelumi',
	medium: 'https://medium.com/@femifadiya.segun',
	behance: 'https://www.behance.net/segunfadiya',
	whatsapp: 'http://wa.me/2347038329044',
	summary:
		'Site Reliability Engineer at a major Nigerian bank (Standard Bank Group), responsible for the reliability of 300+ microservices on OpenShift and monitoring about 200 GB of telemetry a day. I correlate metrics, traces and logs to isolate the failing component, restore service fast and remove the cause.',
	summary2:
		'I combine SLI/SLO-driven reliability practice with CI/CD and infrastructure automation. My record shows faster detection, fewer change-related incidents and less manual operations work.',
};

export const metrics = [
	{ value: 300, suffix: '+', label: 'Microservices kept alive', note: 'OpenShift production estate' },
	{ value: 200, suffix: ' GB', label: 'Telemetry a day', note: 'Metrics, traces and logs' },
	{ value: 15, suffix: '%', label: 'Faster detection', note: 'MTTD reduction from observability' },
	{ value: 100, suffix: '%', label: 'Incidents in SLA', note: 'No ticket breaches' },
	{ value: 60, suffix: '+', label: 'Services load tested', note: 'Capacity and SLO baselines' },
	{ value: 10, suffix: '%', label: 'Fewer change incidents', note: 'Change Advisory Board reviews' },
];

export const experience = [
	{
		id: 1,
		role: 'Site Reliability Engineer',
		focus: 'Observability and System Stability',
		company: 'Stanbic IBTC Bank',
		group: 'Member of the Standard Bank Group, South Africa',
		period: 'Mar 2023 — Present',
		place: 'Lagos, Nigeria',
		tag: 'CURRENT POST',
		summary:
			'Own production reliability for 300+ microservices. Lead war rooms, design SLIs and SLOs, and build the observability that finds faults before customers do.',
		points: [
			'Own production incident handling across 300+ microservices, resolving 100% of incidents and service cases within SLA with no ticket breaches.',
			'Lead war rooms that bring together internal engineering, stakeholders and OEM/vendor teams to speed up diagnosis, communication and restoration.',
			'Triage from alert to Elastic APM (latency, saturation, failure rate, dependencies) to transaction-level logs, using trace IDs to scope the blast radius.',
			'Built end-to-end observability with Elastic Stack, Grafana, AppDynamics and Dynatrace, contributing to a 15% reduction in MTTD. For Dangote IPO services this enabled issue detection in about two minutes.',
			'Designed SLIs and SLOs to quantify reliability, guide alerting and inform release decisions, and configured burn-rate and error-budget monitoring.',
			'Ran stress and load tests across 60+ critical microservices to set performance and capacity baselines that feed SLO definitions.',
			'Conducted deep-dive reliability reviews of critical systems: architecture, incident trends, single points of failure and engineering practice.',
			'Review changes at the Change Advisory Board for risk, dependencies, rollback plans and production impact, contributing to a 10% reduction in deployment-related incidents.',
			'Automate infrastructure and repetitive operations with Ansible and Bash, reducing toil for Support and Development teams.',
			'Engineered CI/CD pipelines on OpenShift for backend APIs and integration services, with ITIL-aligned approvals and controls.',
		],
		stack: ['OpenShift', 'Kubernetes', 'Elastic Stack', 'Dynatrace', 'AppDynamics', 'Grafana', 'Ansible', 'Bash', 'GitHub Actions'],
	},
	{
		id: 2,
		role: 'Technical Application Support',
		focus: 'Digital Channels',
		company: 'Access Bank Plc',
		group: 'Retail and digital banking channels',
		period: 'Jul 2021 — Dec 2022',
		place: 'Lagos, Nigeria',
		tag: 'FOUNDATION',
		summary:
			'First line of defence for digital banking channels. Traced customer failures through SQL and Oracle records, then handed escalation teams clear evidence.',
		points: [
			'Provided L1 support for digital banking channels, investigating customer-reported incidents and transaction failures within SLA.',
			'Used SQL and Oracle Database to examine transaction records, find anomalies and hand escalation teams clear, actionable findings.',
			'Monitored critical banking applications for outages, errors and slowdowns, and escalated to the right technical team with evidence.',
			'Worked with development, infrastructure, database and operations teams on customer-impacting incidents to speed up resolution.',
			'Analyzed recurring incidents to identify patterns and system weaknesses, and passed usability pain points to product teams.',
		],
		stack: ['SQL', 'Oracle Database', 'Application monitoring', 'Incident escalation', 'ITIL'],
	},
];

export const caseStudy = {
	title: 'The transfer service that timed out',
	subtitle: 'Root-cause walkthrough',
	steps: [
		{
			k: 'SIGNAL',
			t: 'A transfer service degraded: 18% failure rate and a sharp latency rise.',
		},
		{
			k: 'TRACE',
			t: 'The service map and traces pointed to a POST call to a downstream backend averaging about 60 seconds, where client timeouts were firing.',
		},
		{
			k: 'PROOF',
			t: 'Trace IDs matched against request and response logs confirmed repeated read timeouts that began after a recent release.',
		},
		{
			k: 'POD',
			t: 'For pods not yet shipping logs, oc logs and oc describe pod showed connection-pool exhaustion on a single replica running at its resource limit.',
		},
		{
			k: 'REPLAY',
			t: 'Replaying the call in Postman confirmed the slow downstream response.',
		},
		{
			k: 'RESTORE',
			t: 'Scaled out to restore service, then fixed the manifest: resource requests and limits, minimum replicas, HorizontalPodAutoscaler, readiness and liveness probes. Failure rate returned to baseline within 5 minutes.',
		},
		{
			k: 'PREVENT',
			t: 'Onboarded the backend to APM and log shipping, and added alerts on CPU throttling, usage against limits, pod restarts, p95 latency and connection-pool usage.',
		},
	],
};

export const certifications = [
	{
		id: 1,
		name: 'Kubernetes and Cloud Native Associate (KCNA)',
		issuer: 'Cloud Native Computing Foundation',
		year: '2025',
		mark: 'KCNA',
	},
	{
		id: 2,
		name: 'ITIL 4 Foundation',
		issuer: 'PeopleCert',
		year: 'Oct 2024',
		mark: 'ITIL 4',
	},
	{
		id: 3,
		name: 'AZ-900 Microsoft Azure Fundamentals',
		issuer: 'Microsoft',
		year: '2019',
		mark: 'AZ-900',
	},
];

export const education = {
	school: 'Obafemi Awolowo University',
	degree: 'BSc Microbiology',
	period: 'May 2015 — Aug 2019',
};

export const selectedProjects = [
	{
		id: 1,
		title: 'Dynatrace Observability Platform',
		period: 'Jan 2026 — Jun 2026',
		stack: ['Dynatrace', 'OneAgent', 'ActiveGate', 'OpenShift', 'AWS', 'Terraform', 'Ansible', 'Bash'],
		points: [
			'Set up an ActiveGate server for secure communication with the Dynatrace SaaS environment and deployed the platform on AWS.',
			'Onboarded critical applications with OneAgent, and deployed OneAgent as a DaemonSet across both the Production and DR OpenShift environments for metrics, tracing and logs.',
			'Built an automated problem-management pipeline: each detected issue opens a case and is assigned to the right support engineer for troubleshooting and close-out.',
			'Added real user monitoring across Internet Banking, SME Banking and the Quick Service Portal to track user journeys and experience.',
		],
	},
	{
		id: 2,
		title: 'Production Elastic Observability',
		period: 'Apr 2025',
		stack: ['Elasticsearch', 'Kibana', 'Logstash', 'Elastic Agent', 'Docker', 'OpenShift', 'Linux'],
		points: [
			'Built a secured three-node Elastic cluster on Docker, with Logstash feeding data from Oracle SQL into Elasticsearch for Kibana dashboards.',
			'Deployed Elastic Agents to 300+ microservices on OpenShift for APM, and to Windows and Linux servers for baseline infrastructure monitoring.',
			'Set up 24/7 monitoring and alerting across the bank’s digital and internal channels, with a monthly availability report for management.',
			'Configured SLO monitoring for burn rate and error budget, and synthetic monitoring on critical APIs exposed to external users (MFBs and fintechs).',
		],
	},
];

export const skillGroups = [
	{
		id: 'observability',
		title: 'Observability',
		mark: 'I',
		line: 'See the whole desert before the storm.',
		items: [
			{ name: 'Elastic Stack (APM, Kibana, Logstash, Elastic Agent)', level: 95 },
			{ name: 'Dynatrace', level: 92 },
			{ name: 'AppDynamics', level: 85 },
			{ name: 'Grafana', level: 88 },
			{ name: 'Distributed tracing', level: 93 },
			{ name: 'Centralized log analysis', level: 92 },
			{ name: 'Synthetic & real user monitoring', level: 86 },
			{ name: 'Alert design', level: 90 },
		],
	},
	{
		id: 'reliability',
		title: 'Reliability Engineering',
		mark: 'II',
		line: 'The spice must flow. So must the service.',
		items: [
			{ name: 'SLI / SLO design and error budgets', level: 94 },
			{ name: 'Incident, problem and change management', level: 95 },
			{ name: 'Root-cause analysis', level: 94 },
			{ name: 'Stress and load testing', level: 88 },
			{ name: 'Capacity baselines', level: 87 },
			{ name: 'Disaster recovery planning', level: 85 },
			{ name: 'On-call operations', level: 92 },
		],
	},
	{
		id: 'platforms',
		title: 'Platforms',
		mark: 'III',
		line: 'Ground you can stand on.',
		items: [
			{ name: 'OpenShift', level: 93 },
			{ name: 'Kubernetes', level: 91 },
			{ name: 'Docker', level: 90 },
			{ name: 'Linux', level: 92 },
			{ name: 'AWS', level: 84 },
		],
	},
	{
		id: 'automation',
		title: 'Automation & Delivery',
		mark: 'IV',
		line: 'Let the machine carry the water.',
		items: [
			{ name: 'Terraform', level: 82 },
			{ name: 'Ansible', level: 90 },
			{ name: 'Bash', level: 92 },
			{ name: 'CI/CD (GitHub Actions, Jenkins)', level: 88 },
			{ name: 'Configuration management', level: 86 },
		],
	},
	{
		id: 'data',
		title: 'Data & Tooling',
		mark: 'V',
		line: 'Read the records. Find the lie.',
		items: [
			{ name: 'SQL', level: 88 },
			{ name: 'Oracle Database', level: 82 },
			{ name: 'Postman', level: 86 },
			{ name: 'oc CLI', level: 90 },
			{ name: 'ITSM tooling / ITIL 4', level: 88 },
		],
	},
];

export const glossary = {
	arrakis: 'Arrakis: the desert planet. Here, it is production: hot, dry, and full of things that want to page you.',
	sietch: 'Sietch: a safe place in the desert. Here, it is a system that stays up.',
	spice: 'Spice: the most valuable substance in the universe. Here, it is telemetry.',
	worm: 'Shai-Hulud: the great worm. Here, it is the incident that eats your weekend.',
	fremen: 'Fremen: desert people who survive by reading the land. Here, it is on-call engineers.',
	kanly: 'Kanly: formal vendetta. Here, it is a flaky test you never forgive.',
};
