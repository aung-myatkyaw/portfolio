import { useState } from 'react';
import { motion } from 'framer-motion';
import PropTypes from 'prop-types';
import { useInView } from 'react-intersection-observer';
import {
  FiCloud,
  FiGitBranch,
  FiShield,
  FiCpu,
  FiCode,
  FiMonitor,
} from 'react-icons/fi';

const skillCategories = [
  {
    id: 'cloud',
    title: 'Cloud & Infrastructure',
    icon: FiCloud,
    chipClass: 'skill-chip-cloud',
    description: 'Multicloud IaC, EKS platform engineering, API Gateway, and Frappe ERPNext/HRMS on Kubernetes.',
    skills: [
      { name: 'Kubernetes', hint: 'EKS dev/prod clusters, Karpenter autoscaling, and Istio mesh' },
      { name: 'AWS', hint: 'EKS, IAM, multi-region VPCs, API Gateway — DevOps Engineer Professional' },
      { name: 'Terraform', hint: '50+ isolated projects, S3/DynamoDB remote state, KMS secrets' },
      { name: 'Karpenter', hint: 'Just-in-time node autoscaling on EKS' },
      { name: 'Docker', hint: 'Containerized microservices, custom Frappe images, and AI apps' },
      { name: 'Cloudflare', hint: 'Edge DNS, TLS, and Turnstile protection' },
      { name: 'Rancher', hint: 'Multi-cluster Kubernetes management' },
      { name: 'GCP / Azure / DO', hint: 'GKE, AKS, Azure DevOps, DigitalOcean Droplets & K8s' },
      { name: 'Internet Computer (ICP)', hint: 'Rust & asset canisters, HTTPS outcalls, custom domains' },
    ],
  },
  {
    id: 'cicd',
    title: 'DevOps & CI/CD',
    icon: FiGitBranch,
    chipClass: 'skill-chip-cicd',
    description: 'Automated pipelines with embedded security gates.',
    pipeline: ['commit', 'build', 'scan', 'deploy', 'monitor'],
    skills: [
      { name: 'GitLab CI/CD', hint: 'Enterprise banking microservices lifecycle at Yoma Bank' },
      { name: 'GitHub Actions', hint: 'Automated security scanning & canister deploys at GMT & MatrixLink' },
      { name: 'Helm / ArgoCD', hint: 'Custom Frappe ERPNext/HRMS Helm charts and GitOps on EKS' },
      { name: 'Jenkins', hint: 'Legacy CI pipeline maintenance and migration' },
    ],
  },
  {
    id: 'security',
    title: 'Security & Monitoring',
    icon: FiShield,
    chipClass: 'skill-chip-security',
    description: 'DevSecOps practices, service mesh, identity, and full-stack observability.',
    skills: [
      { name: 'DevSecOps', hint: 'Security-first automation across CI/CD and cluster baselines' },
      { name: 'Istio / Service Mesh', hint: 'Gateway, VirtualService, and mTLS on EKS' },
      { name: 'Prometheus & Grafana', hint: 'EKS monitoring stack, AlertManager, and SLO dashboards' },
      { name: 'Loki & Jaeger', hint: 'Centralized log aggregation and distributed tracing' },
      { name: 'Vulnerability Scanning', hint: 'Trivy & automated pipeline security gates' },
      { name: 'Keycloak & IAM', hint: 'Centralized SSO/identity, KMS secrets, and network security' },
    ],
  },
  {
    id: 'ai',
    title: 'AI & ML Infrastructure',
    icon: FiCpu,
    chipClass: 'skill-chip-ai',
    description: 'LiteLLM gateway, agentic AI workflows, LLM observability, and AI apps on EKS.',
    skills: [
      { name: 'AI App Deployment (K8s)', hint: 'Multi-product AI & agentic workloads on shared EKS' },
      { name: 'LiteLLM', hint: 'Multi-provider LLM proxy with rate limiting on Kubernetes' },
      { name: 'Hatchet & n8n', hint: 'Workflow orchestration for AI and agent pipelines' },
      { name: 'LLM Observability', hint: 'Jaeger distributed tracing, Prometheus SLOs, and Loki logs for AI services' },
      { name: 'AI Security (OWASP LLM)', hint: 'Prompt-injection awareness, rate limits, and gateway controls' },
    ],
  },
  {
    id: 'programming',
    title: 'Programming & Scripting',
    icon: FiCode,
    chipClass: 'skill-chip-code',
    description: 'Automation, platform tooling, and production CI/CD delivery across polyglot engineering teams.',
    skills: [
      { name: 'Python', hint: 'Infra automation, FastAPI (MatrixLink), and pipeline tooling' },
      { name: 'Rust', hint: 'ICP canister delivery, platform tooling, and portfolio backend' },
      { name: 'Go', hint: 'Platform services delivered via CI/CD — GMT' },
      { name: 'Node.js / TypeScript', hint: 'Delivered Node/React/Next.js stacks — GMT, Karzo, MatrixLink' },
      { name: 'Shell Scripting', hint: 'Pipeline, provisioning, and ops automation across all roles' },
      { name: 'Java', hint: 'Enterprise microservices delivery via GitLab CI/CD — Yoma Bank' },
      { name: 'Angular / Vue.js', hint: 'Frontend CI/CD release automation — Global Wave, Yoma, Karzo' },
      { name: 'C# / .NET', hint: 'Early application development background — Global Wave' },
      { name: 'Motoko', hint: 'ICP canister deployment — GMT' },
    ],
  },
  {
    id: 'sysadmin',
    title: 'System Administration',
    icon: FiMonitor,
    chipClass: 'skill-chip-ops',
    description: 'Linux operations, networking, hardening, and incident response.',
    skills: [
      { name: 'Linux / Unix', hint: 'Production server administration, hardening, and kernel tuning' },
      { name: 'Incident Response', hint: 'Root-cause triage, alerting runbooks, and service recovery' },
      { name: 'Network Engineering', hint: 'Multi-region VPCs, Ingress/TLS, DNS, and Outline fleets' },
      { name: 'Threat Assessment', hint: 'Attack-surface review, RBAC, and runtime security controls' },
    ],
  },
];

const SkillChips = ({ skills, chipClass, activeSkill, onHover, onSelect }) => (
  <ul className="flex flex-wrap gap-2" role="list">
    {skills.map((skill) => {
      const isSelected = activeSkill?.name === skill.name;
      return (
        <li key={skill.name}>
          <button
            type="button"
            onMouseEnter={() => onHover(skill)}
            onMouseLeave={() => onHover(null)}
            onFocus={() => onHover(skill)}
            onBlur={() => onHover(null)}
            onClick={() => onSelect(isSelected ? null : skill)}
            aria-pressed={isSelected}
            className={`${chipClass} cursor-pointer text-left focus:outline-none focus:ring-2 focus:ring-primary-500/40 ${
              isSelected ? 'ring-1 ring-primary-500/60' : ''
            }`}
          >
            {skill.name}
          </button>
        </li>
      );
    })}
  </ul>
);

SkillChips.propTypes = {
  skills: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      hint: PropTypes.string.isRequired,
    })
  ).isRequired,
  chipClass: PropTypes.string.isRequired,
  activeSkill: PropTypes.shape({ name: PropTypes.string, hint: PropTypes.string }),
  onHover: PropTypes.func.isRequired,
  onSelect: PropTypes.func.isRequired,
};

const MiniPipeline = ({ stages }) => (
  <div className="flex items-center gap-1 py-2 mb-1 overflow-x-auto">
    {stages.map((stage, i) => (
      <div key={stage} className="flex items-center flex-shrink-0">
        <div className={`pipeline-node ${i <= 3 ? 'pipeline-node-active' : ''}`}>
          {stage[0].toUpperCase()}
        </div>
        {i < stages.length - 1 && <div className="pipeline-connector" />}
      </div>
    ))}
  </div>
);

MiniPipeline.propTypes = {
  stages: PropTypes.arrayOf(PropTypes.string).isRequired,
};

const BentoTile = ({ category, variants }) => {
  const Icon = category.icon;
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const displayedSkill = hoveredSkill || selectedSkill;

  return (
    <motion.div
      className="bento-tile h-full self-stretch w-full"
      variants={variants}
      whileHover={{ scale: 1.005 }}
    >
      <div className="flex items-start gap-3 mb-3">
        <div className="p-2 rounded-lg bg-primary-500/10 text-primary-600 dark:text-primary-400 flex-shrink-0">
          <Icon className="w-5 h-5" />
        </div>
        <div className="min-w-0">
          <h3 className="text-base font-semibold text-gray-800 dark:text-white leading-snug">
            {category.title}
          </h3>
          {category.description && (
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">
              {category.description}
            </p>
          )}
        </div>
      </div>

      {category.pipeline && <MiniPipeline stages={category.pipeline} />}

      <SkillChips
        skills={category.skills}
        chipClass={category.chipClass}
        activeSkill={selectedSkill}
        onHover={setHoveredSkill}
        onSelect={setSelectedSkill}
      />

      <p className="mt-auto pt-3 text-[11px] font-mono text-gray-500 dark:text-gray-400 min-h-[2.25rem] leading-relaxed">
        {displayedSkill ? (
          <>
            <span className="text-primary-600 dark:text-primary-400">{displayedSkill.name}:</span>{' '}
            {displayedSkill.hint}
          </>
        ) : (
          <span className="text-gray-400 dark:text-gray-500">
            {'// hover or tap a skill for production context'}
          </span>
        )}
      </p>
    </motion.div>
  );
};

BentoTile.propTypes = {
  category: PropTypes.shape({
    title: PropTypes.string.isRequired,
    icon: PropTypes.elementType.isRequired,
    chipClass: PropTypes.string.isRequired,
    description: PropTypes.string,
    pipeline: PropTypes.arrayOf(PropTypes.string),
    skills: PropTypes.array.isRequired,
  }).isRequired,
  variants: PropTypes.object,
};

const Skills = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { y: 12, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.35 } },
  };

  return (
    <motion.div
      ref={ref}
      className="container mx-auto px-4 py-16 max-w-6xl"
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={containerVariants}
    >
      <motion.div variants={itemVariants} className="text-center mb-10">
        <h2 className="section-title mb-2">Capability Matrix</h2>
        <p className="text-gray-500 dark:text-gray-400 font-mono text-sm">
          {'// technologies in production — hover or tap a chip for context'}
        </p>
      </motion.div>

      <div className="space-y-4">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch"
          variants={containerVariants}
        >
          {skillCategories.slice(0, 2).map((cat) => (
            <BentoTile key={cat.id} category={cat} variants={itemVariants} />
          ))}
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch"
          variants={containerVariants}
        >
          {skillCategories.slice(2, 4).map((cat) => (
            <BentoTile key={cat.id} category={cat} variants={itemVariants} />
          ))}
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch"
          variants={containerVariants}
        >
          {skillCategories.slice(4).map((cat) => (
            <BentoTile key={cat.id} category={cat} variants={itemVariants} />
          ))}
        </motion.div>
      </div>

      <motion.div variants={itemVariants} className="mt-10">
        <h3 className="text-lg font-semibold mb-4 text-center text-gray-800 dark:text-white">
          Languages
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto">
          {[
            { name: 'Burmese', detail: 'Native' },
            { name: 'English', detail: 'C2 Proficient (CEFR · EF SET 74/100)' },
          ].map((lang) => (
            <motion.div key={lang.name} className="bento-tile" whileHover={{ scale: 1.01 }}>
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-gray-600 dark:text-gray-300">{lang.name}</span>
                <span className="text-xs font-mono text-gray-400 dark:text-gray-500">{lang.detail}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Skills;
