import { FiActivity, FiGitBranch, FiLayers } from 'react-icons/fi';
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
