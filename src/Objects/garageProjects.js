import {
	FiActivity,
	FiAward,
	FiBookOpen,
	FiCode,
	FiGitBranch,
	FiLayers,
	FiLayout,
	FiPenTool,
	FiShoppingBag,
} from 'react-icons/fi';
import { selectedProjects } from './cvData';

const [dynatraceProject, elasticProject] = selectedProjects;

export const garageProjects = [
	{
		...dynatraceProject,
		id: 'dynatrace-observability',
		code: '01',
		status: 'FIELD REPORT',
		icon: FiActivity,
		tools: dynatraceProject.stack,
		artClass: 'bg-[linear-gradient(135deg,#100322,#061728)]',
		repo: 'https://github.com/KodenOps',
		focus: 'Full-stack observability and problem-to-owner automation',
		outcome: [
			{ value: '1', label: 'ActiveGate', note: 'Secure SaaS link' },
			{ value: '2', label: 'OpenShift sites', note: 'Production and DR' },
			{ value: '3', label: 'Banking channels', note: 'With real user monitoring' },
		],
		summary:
			'Unify application health and customer experience across production and DR OpenShift environments, then connect detected problems to an accountable support owner.',
		problem:
			'Critical applications needed consistent telemetry across production and disaster recovery, plus a reliable path from detected issues to the engineer responsible for resolution.',
		brainstorming:
			'Start from the operator journey: secure platform connectivity, map the critical services, make telemetry consistent across both environments, and include real user journeys so teams can see customer impact.',
		decisions:
			'Use an ActiveGate for secure SaaS communication, OneAgent for application and infrastructure telemetry, and an automated problem-to-case handoff. Add real user monitoring to cover the experience beyond backend health.',
		implementation: dynatraceProject.points,
		challenges: [
			'Keeping SaaS communication secure while covering production and DR networks.',
			'Making application signals actionable by linking detected problems to clear ownership.',
		],
		lesson:
			'Observability only changes outcomes when a signal reaches someone who can act. Instrumentation, ownership and customer context belong in the same operating loop.',
		biggerProblem:
			'Shortens the path from an unseen fault to a customer-aware response, improving service reliability across critical digital channels.',
	},
	{
		...elasticProject,
		id: 'production-elastic-observability',
		code: '02',
		status: 'FIELD REPORT',
		icon: FiLayers,
		tools: elasticProject.stack,
		artClass: 'bg-[linear-gradient(135deg,#061728,#100322)]',
		repo: 'https://github.com/KodenOps',
		focus: 'Shared telemetry platform for 24/7 monitoring',
		outcome: [
			{ value: '3', label: 'Elastic nodes', note: 'Secured Docker cluster' },
			{ value: '300+', label: 'Microservices', note: 'Onboarded with APM' },
			{ value: '24/7', label: 'Coverage', note: 'Alerts and availability report' },
		],
		summary:
			'Bring application, infrastructure and transaction telemetry into a secured Elastic observability platform for 24/7 monitoring and SLO-aware response.',
		problem:
			'Signals were spread across 300+ microservices, Windows and Linux hosts, and Oracle-backed services. Responders needed a dependable shared view for detection, diagnosis and availability reporting.',
		brainstorming:
			'Trace the data journey from source to operator: collect service and host signals, feed Oracle data into searchable dashboards, and define alerts around service objectives rather than isolated events.',
		decisions:
			'Run a secured three-node Elastic cluster, use Logstash for Oracle SQL ingestion, deploy Elastic Agents to services and hosts, and pair alerting with burn-rate, error-budget and synthetic checks.',
		implementation: elasticProject.points,
		challenges: [
			'Normalizing telemetry from application, host and database sources into a useful shared view.',
			'Keeping monitoring useful at scale by tying alerts to SLOs and customer-facing API health.',
		],
		lesson:
			'A monitoring platform is more than dashboards: clean ingestion, useful context and disciplined alert thresholds determine whether it helps during an incident.',
		biggerProblem:
			'Gives teams earlier warning and a common evidence trail, supporting faster diagnosis and more dependable digital services.',
	},
	{
		id: 'production-cicd-blueprint',
		code: '03',
		status: 'FIELD REPORT',
		icon: FiGitBranch,
		artClass: 'bg-[linear-gradient(135deg,#1b0b27,#082126)]',
		title: 'Production CI/CD Release Pipeline',
		period: 'Portfolio concept',
		tools: ['GitHub Actions', 'Git', 'Docker / OCI', 'OpenShift', 'Kubernetes', 'Helm', 'Ansible', 'Prometheus', 'Grafana'],
		repo: 'https://github.com/KodenOps',
		focus: 'Safe, repeatable and observable software releases',
		outcome: [
			{ value: '5', label: 'Release stages', note: 'From pull request to production' },
			{ value: '1', label: 'Immutable artifact', note: 'Built once, promoted everywhere' },
			{ value: 'Auto', label: 'Rollback', note: 'Triggered by health signals' },
		],
		summary:
			'A production-safe delivery blueprint for shipping critical services through repeatable checks, controlled approvals and observable rollouts.',
		problem:
			'Manual releases make production changes slow and inconsistent, while weak rollback paths and limited post-deploy checks increase the risk of customer-impacting incidents.',
		brainstorming:
			'Design the release path around failure containment: validate early, produce one traceable artifact, prove it in a production-like stage, then promote gradually with clear human approval and health signals.',
		decisions:
			'Use GitHub Actions for repeatable CI, immutable container images for promotion, Helm-managed OpenShift deployments, policy and test gates, CAB approval for production, and health-based canary progression with rollback.',
		implementation: [
			'Run lint, unit, dependency and container security checks on every pull request; block promotion when a required gate fails.',
			'Build and label an immutable OCI image, publish provenance and deploy that same artifact to an isolated test namespace.',
			'Run integration and smoke tests, validate configuration and secrets references, then require a documented change approval before production.',
			'Deploy progressively to OpenShift, watch error rate and latency against release thresholds, and automatically halt or roll back on unhealthy signals.',
			'Record the change, artifact, approval and rollout result so responders can quickly identify what changed.',
		],
		challenges: [
			'Balancing delivery speed with security, change control and production approval requirements.',
			'Defining health thresholds that distinguish normal traffic variation from a release-related regression.',
		],
		lesson:
			'Automation should make the safe path the easiest path. A pipeline is only production-ready when it can stop, explain and reverse a bad change.',
		biggerProblem:
			'Reduces deployment risk and recovery time while helping teams ship changes predictably without sacrificing service availability.',
	},
];

// Side gigs: web development work made for fun and for other people.
export const sideGigs = [
	{
		id: 'mary-boateng',
		code: 'S1',
		status: 'SIDE GIG',
		icon: FiLayout,
		artClass: 'bg-[linear-gradient(135deg,#2a0b1d,#1b0b27)]',
		showDiagram: false,
		title: 'Mary Boateng Portfolio',
		period: '2026 · Personal client build',
		tools: ['React', 'TypeScript', 'Vite', 'Tailwind CSS v4', 'Motion', 'Lenis'],
		repo: 'https://github.com/KodenOps/boateng',
		live: 'https://mary-boateng.vercel.app',
		focus: 'Portfolio site for a social media creative and editor',
		outcome: [
			{ value: '3', label: 'Case studies', note: 'Told with real numbers' },
			{ value: '1', label: 'Reel player', note: 'Full-screen scroll player' },
			{ value: '2', label: 'Pages', note: 'Home and Reels' },
		],
		summary:
			'A portfolio site for Mary Boateng, a social media creative and editor in West Africa. It shows the story behind her work, her services and a full-screen player for her video reels.',
		problem:
			'Her work lives in short videos and social posts, so a normal grid of images would not show it well. The site needed to feel like her content: bold, fast and easy to scroll.',
		brainstorming:
			'Build the site around her story. Use case studies with real results, show her content formats and services, and give the video samples a full-screen vertical player that works on a phone.',
		decisions:
			'Use Vite, React and TypeScript for a fast, typed build. Use Tailwind CSS v4 for the look, Motion for movement and Lenis for smooth scrolling. Keep the reel list in one data file so clips are easy to add or swap.',
		implementation: [
			'Set up the Vite, React and TypeScript project with Tailwind CSS v4 and shared font imports.',
			'Build the home page: hero, about, case studies, craft, reels teaser, services, toolkit, reasons to hire her and contact.',
			'Add a small route helper for / and /reels, with smooth scroll setup on page change.',
			'Build the full-screen Reels page with swipe or scroll to move to the next clip.',
			'Keep bio, case studies, services and contact text in one data file for easy edits.',
		],
		challenges: [
			'Making a vertical video player that feels natural on both phone and desktop.',
			'Keeping the page light while it holds large video and image files.',
		],
		lesson:
			'When the content is video, the site should get out of the way. A simple player and fast pages help people watch more work.',
		biggerProblem:
			'Gives a creative a clear place to send clients, so her best work and her results are easy to find.',
	},
	{
		id: 'john-okon',
		code: 'S2',
		status: 'SIDE GIG',
		icon: FiPenTool,
		artClass: 'bg-[linear-gradient(135deg,#062a2a,#0b1b2e)]',
		showDiagram: false,
		title: 'Okon John Portfolio',
		period: '2026 · Personal client build',
		tools: ['React', 'TypeScript', 'Vite', 'CSS', 'Motion'],
		repo: 'https://github.com/KodenOps/okon-john',
		live: 'https://okon-john.vercel.app',
		focus: 'Single-page portfolio for a graphic designer and 3D artist',
		outcome: [
			{ value: '4', label: 'Case studies', note: 'Full story pages' },
			{ value: '14', label: 'Archive pieces', note: 'With category filters' },
			{ value: '1', label: 'Studio lamp', note: 'Logo, favicon and loader' },
		],
		summary:
			'A portfolio for Okon John, a graphic designer and 3D artist in Lagos. It has a warm night studio look, four full case studies and a filterable archive of past work.',
		problem:
			'He needed one place that shows both finished client work and the range of his personal pieces, without losing the feel of a design studio.',
		brainstorming:
			'Make the brand part of the site. A small smiling studio lamp can act as the logo, the favicon and the loader. Each flagship piece gets its own case study page with the brief, goals, process and images.',
		decisions:
			'Use React 19, TypeScript and Vite with a small set of motion moments. Keep case studies behind hash links so each one can be shared. Add an archive with filters for 3D, brand, illustration and motion, plus a viewer with arrow keys and Esc.',
		implementation: [
			'Set up React, TypeScript and Vite with the chosen display and body fonts.',
			'Draw the studio lamp and use it as the logo, favicon and page loader.',
			'Build the hero with a portrait card that tilts and a spotlight that follows the pointer.',
			'Write the four case studies with a brief, goals, a four-step approach and an image gallery.',
			'Add the archive grid with category filters and a keyboard-friendly viewer.',
		],
		challenges: [
			'Keeping many images fast to load without losing quality on large screens.',
			'Making the case study pages shareable from a single-page site.',
		],
		lesson:
			'A designer portfolio works best when the site itself shows the same care as the work inside it.',
		biggerProblem:
			'Lets a designer show depth: not just a gallery, but the thinking behind each piece.',
	},
	{
		id: 'boateng-two',
		code: 'S3',
		status: 'SIDE GIG',
		icon: FiCode,
		artClass: 'bg-[linear-gradient(135deg,#3a1240,#4a1d2a)]',
		showDiagram: false,
		title: 'Boateng Two · Paper-Cut Portfolio',
		period: '2026 · Personal client build',
		tools: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS v4', 'Motion', 'Lenis'],
		repo: 'https://github.com/KodenOps/boateng-two',
		live: 'https://boateng-two.vercel.app',
		focus: 'A second, paper-cut version of the Mary Boateng portfolio',
		outcome: [
			{ value: '7', label: 'Chapters', note: 'One story flow' },
			{ value: '7', label: 'Paper tones', note: 'Cream, berry, plum and more' },
			{ value: '1', label: 'Paper loader', note: 'Cut-paper loading state' },
		],
		summary:
			'A paper-cut portfolio for Mary Boateng. It uses torn edges, hard shadows, cut-out letters and stickers to tell her story in seven chapters.',
		problem:
			'After the first site, we wanted a second look with a very different mood. It had to feel handmade and playful, but still be fast and easy to read.',
		brainstorming:
			'Treat the page like sheets of paper placed on top of each other. Each chapter is a sheet, torn paper dividers separate them, and small stickers add notes in a hand-written style.',
		decisions:
			'Keep this as a separate repo on purpose. Use the same Vite, React 19 and TypeScript stack, with Tailwind CSS v4 for the paper system: grain, torn edges and shadows. Use Fraunces, Inter and Caveat for the type.',
		implementation: [
			'Create the paper system in CSS: cream and blush sheets, torn edges, grain and hard shadows.',
			'Build a paper-cut preloader and a simple navigation that fits the cut-paper look.',
			'Lay out seven chapters with torn paper dividers between them.',
			'Add Motion for small page moves and Lenis for smooth scrolling.',
			'Check that the long illustrated page still reads well on a phone.',
		],
		challenges: [
			'Making torn edges and shadows look real without slowing down the page.',
			'Keeping text clear on top of textured paper backgrounds.',
		],
		lesson:
			'A strong theme works when the details agree. When the loader, dividers and type all speak the same paper language, the site feels complete.',
		biggerProblem:
			'Shows that the same story can be told in two very different ways, so a client can pick the mood that fits the brand.',
	},
	{
		id: 'mycertifyhub',
		code: 'S4',
		status: 'SIDE GIG',
		icon: FiAward,
		artClass: 'bg-[linear-gradient(135deg,#0b1b3a,#062a2a)]',
		showDiagram: false,
		title: 'MyCertifyHub · Exam Prep Platform',
		period: '2026 · Side project',
		tools: ['Next.js 15', 'TypeScript', 'Supabase', 'Tailwind CSS', 'PWA'],
		repo: 'https://github.com/KodenOps/itil_test',
		live: 'https://itil-v4.vercel.app',
		focus: 'Exam practice platform with real exam conditions',
		outcome: [
			{ value: '5+', label: 'Exam tracks', note: 'ITIL, KCNA, AWS and more' },
			{ value: '3', label: 'Roles', note: 'Learner, instructor, admin' },
			{ value: '1', label: 'Admin studio', note: 'Courses, blog and banks' },
		],
		summary:
			'MyCertifyHub is an exam practice platform. Each track gives a short recap, key videos and sample questions that run the same way as the real paper. It has learner, instructor and admin roles, plus an admin studio for courses, question banks and a blog.',
		problem:
			'People who study for certificates need more than notes. They need to practise under real exam conditions, see their score, and get help when a question looks wrong. The owner also needed a way to add courses without editing code.',
		brainstorming:
			'Make every track a short path: recap, videos, then a timed assessment. Put roles in the database so learners can join any course, while instructors and admins are added by invite. Build a studio so new courses, question banks and blog posts can be managed from the browser.',
		decisions:
			'Use Next.js 15 with the App Router, Supabase for auth, Postgres and storage, and Tailwind for the look. Enforce roles in the database with Row Level Security, again in server code and in middleware. Keep questions in Postgres and let admins edit or publish banks without a deploy.',
		implementation: [
			'Set up the Next.js app, Supabase schema, row level rules and the global client store for session, role and enrollments.',
			'Build the course catalogue, enrollment flow and the section-by-section track pages with progress tracking.',
			'Build the timed exam runner, scoring and the section plus assessment score split.',
			'Add the admin dashboard: invites, course JSON import, question bank drafts, reports, alerts and a blog studio.',
			'Add email and password auth with a six-digit reset code, a request-a-course form and installable app support.',
		],
		challenges: [
			'Keeping role checks safe at three layers so a user can never reach admin pages or skip enrollment.',
			'Letting admins change courses and question banks safely while learners keep using the live version.',
		],
		lesson:
			'When the database holds the rules, the app becomes easier to trust. Clear roles and safe drafts let the owner run the platform without a developer.',
		biggerProblem:
			'Gives learners a fair way to practise for real certificates and gives the owner a platform that can grow with new tracks.',
	},
	{
		id: 'queenfizzie',
		code: 'S5',
		status: 'SIDE GIG',
		icon: FiShoppingBag,
		artClass: 'bg-[linear-gradient(135deg,#3a1b2a,#2a1430)]',
		showDiagram: false,
		title: 'QueenFizzie · Beauty Storefront',
		period: '2026 · Side client build',
		tools: ['Next.js 13', 'React 18', 'Supabase', 'Redux Toolkit', 'Tailwind CSS', 'PWA'],
		repo: 'https://github.com/KodenOps/ecommerce',
		live: 'https://queens-plum.vercel.app',
		focus: 'Full-stack online store for a Nigerian skincare brand',
		outcome: [
			{ value: '1', label: 'Storefront', note: 'Shop, cart, favourites, account' },
			{ value: '7', label: 'Admin pages', note: 'Orders, stock, promos and more' },
			{ value: '100%', label: 'Server rules', note: 'Prices and stock checked in SQL' },
		],
		summary:
			'QueenFizzie is an online store for a Nigerian skincare brand in Lagos. It sells skincare, body routines, candles and gift sets. Shoppers can browse, save favourites and track orders, and the owner can run orders, stock and promos from an admin panel.',
		problem:
			'The brand needed one place to sell and to manage orders. Payments in the local market often arrive as transfer receipts, so checkout had to accept a receipt file and let an admin confirm it. Stock, prices and promo codes had to be checked on the server so a shopper could not change them.',
		brainstorming:
			'Use Supabase as the whole backend: auth, database, row level security and file storage. Keep business rules in SQL functions so orders, stock and promo checks run in one safe step. Let guests fill a bag, but ask them to sign in before they place an order. Give the owner a clear admin panel with orders, stock and a way to message customers.',
		decisions:
			'Use Next.js 13 with Tailwind and Redux Toolkit for cart and favourites. Store data in Supabase with row level rules on every table. Create orders only through a place_order function that checks stock and promos, and keep receipts in a private bucket. Add push notices so customers hear about order updates.',
		implementation: [
			'Write the Supabase schema, triggers, row level rules, storage buckets and the core order and promo functions.',
			'Build the storefront: home, shop with filters and search, product pages, cart, favourites and promo codes.',
			'Add accounts with phone at sign-up, an address book, avatar upload and a password change page.',
			'Build checkout with receipt upload, order tracking and a notification bell, then add the admin panel.',
			'Add installable app support, offline page and web push for customer notices.',
		],
		challenges: [
			'Taking orders safely when payment is a receipt file that a person must confirm.',
			'Keeping customer data private while admins need to see orders, receipts and contacts.',
		],
		lesson:
			'A store must fit how people really pay. When checkout matches local habits and the server guards prices and stock, the owner can trust the shop.',
		biggerProblem:
			'Gives a small brand a proper online shop and a simple back office, so it can take orders across Nigeria without manual tracking.',
	},
	{
		id: 'techwithlumi',
		code: 'S6',
		status: 'SIDE GIG',
		icon: FiBookOpen,
		artClass: 'bg-[linear-gradient(135deg,#1b1630,#0a2428)]',
		showDiagram: false,
		title: 'Tech With Lumi · Training & Books',
		period: '2026 · Side project',
		tools: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Nodemailer'],
		repo: 'https://github.com/KodenOps/techwithlumii',
		live: 'https://techwithlumi.vercel.app',
		focus: 'Site for tech training, bootcamps, books and consulting',
		outcome: [
			{ value: '3', label: 'Bootcamp paths', note: 'Web, DevOps and data' },
			{ value: '6', label: 'Services', note: 'From training to outsourcing' },
			{ value: '2', label: 'Themes', note: 'Light and dark, saved' },
		],
		summary:
			'A site for Tech With Lumi, a tech training and consulting brand. It shows courses and bootcamp paths, a book shop, services, testimonials and a contact form. People can sign up for a bootcamp and get a registration ticket by email.',
		problem:
			'The brand offers many things in one place: training, bootcamps, consulting, outsourcing and books. It needed a site that makes each offer clear and lets people sign up or send a request without back-and-forth messages.',
		brainstorming:
			'Use one home page to tell the full story: stats, services, course previews, testimonials and a contact form with a clear reason list. Give bootcamp paths and courses their own pages, put books on a separate page with a link to buy, and send all form details to the team by email.',
		decisions:
			'Use Next.js 14 with the App Router, TypeScript and Tailwind CSS. Self-host Archivo and IBM Plex Sans for a clean look. Use Framer Motion for small moves, a saved light and dark theme, and server routes with Nodemailer for contact and bootcamp sign-ups.',
		implementation: [
			'Set up the Next.js, TypeScript and Tailwind project with the local font files and shared layout parts.',
			'Build the home page: count-up stats, services, course previews, testimonials and the contact form.',
			'Add the bootcamp page with three paths, a sign-up form and a registration ticket step.',
			'Add course detail pages, a books page with a pop-up detail view and buy links, and a light and dark theme switch.',
			'Connect the contact and sign-up forms to server routes that send email through Nodemailer.',
		],
		challenges: [
			'Showing many services and offers on one site without making it feel crowded.',
			'Making sign-up forms simple to fill while still collecting all the details the team needs.',
		],
		lesson:
			'A service brand needs a clear path for each offer. When the page, the form and the follow-up email agree, more visitors finish the step.',
		biggerProblem:
			'Gives a growing training brand one clear front door for learners, book buyers and business clients.',
	},
];

export const allProjects = [...garageProjects, ...sideGigs];
