import PropTypes from 'prop-types';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaAward, FaBookOpen, FaExternalLinkAlt } from 'react-icons/fa';

const certColorMap = {
  blue: {
    border: 'border-blue-500/30 hover:border-blue-400/60',
    glow: 'from-blue-500/5',
    badge: 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300',
  },
  amber: {
    border: 'border-amber-500/30 hover:border-amber-400/60',
    glow: 'from-amber-500/5',
    badge: 'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300',
  },
  green: {
    border: 'border-emerald-500/30 hover:border-emerald-400/60',
    glow: 'from-emerald-500/5',
    badge: 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300',
  },
  red: {
    border: 'border-red-500/30 hover:border-red-400/60',
    glow: 'from-red-500/5',
    badge: 'bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300',
  },
  orange: {
    border: 'border-orange-500/30 hover:border-orange-400/60',
    glow: 'from-orange-500/5',
    badge: 'bg-orange-100 dark:bg-orange-900/40 text-orange-700 dark:text-orange-300',
  },
};

const industryCertifications = [
  {
    title: 'AWS Certified DevOps Engineer – Professional',
    issuer: 'Amazon Web Services · 2026',
    link: 'https://bit.ly/4yh5f27',
    category: 'Cloud',
    color: 'amber',
    status: 'Active',
    focus: 'CI/CD automation, IaC governance, monitoring, and operational excellence on AWS',
  },
  {
    title: 'Certified Kubernetes Security Specialist (CKS)',
    issuer: 'The Linux Foundation',
    link: 'https://bit.ly/3v2wEt0',
    category: 'Cloud Native',
    color: 'blue',
    status: 'Active',
    focus: 'Cluster hardening, supply chain security, RBAC, network policies, and runtime protection',
  },
  {
    title: 'Certified Kubernetes Administrator (CKA)',
    issuer: 'The Linux Foundation',
    link: 'https://bit.ly/48DAesj',
    category: 'Cloud Native',
    color: 'blue',
    status: 'Active',
    focus: 'Cluster architecture, scheduling, troubleshooting, storage, and networking',
  },
  {
    title: 'AWS Certified SysOps Administrator – Associate',
    issuer: 'Amazon Web Services · Dec 2024',
    link: 'https://bit.ly/4gavwWl',
    category: 'Cloud',
    color: 'amber',
    status: 'Active',
    focus: 'AWS operations, high availability, monitoring, and security controls',
  },
  {
    title: 'EF SET English Certificate 74/100 (C2 Proficient)',
    issuer: 'EF SET',
    link: 'https://cert.efset.org/e9fFTA',
    category: 'Language',
    color: 'green',
    status: 'Verified',
    focus: 'C2-level professional English communication across engineering and leadership',
  },
];

const coursesAndSpecializations = [
  {
    title: 'Istio by Solo.io Certifications',
    issuer: 'Credly',
    link: 'https://bit.ly/3Y1CIej',
    category: 'Cloud Native',
    color: 'blue',
    status: 'Completed',
    focus: 'Service mesh traffic management, gateways, and mTLS security',
  },
  {
    title: 'DevSecOps - Kubernetes DevOps & Security',
    issuer: 'KodeKloud',
    link: 'https://bit.ly/4d8QqV8',
    category: 'DevSecOps',
    color: 'red',
    status: 'Completed',
    focus: 'Security gates, image scanning, and policy checks in Kubernetes pipelines',
  },
  {
    title: 'GitLab CI/CD: Architecting, Deploying, and Optimizing Pipelines',
    issuer: 'KodeKloud',
    link: 'https://bit.ly/3xFN0ZQ',
    category: 'DevOps',
    color: 'orange',
    status: 'Completed',
    focus: 'Multi-stage pipeline architecture and runner optimization',
  },
  {
    title: 'DevOps on AWS Specialization',
    issuer: 'Coursera',
    link: 'https://bit.ly/3qFbwna',
    category: 'Cloud',
    color: 'amber',
    status: 'Completed',
    focus: 'AWS DevOps tooling, CI/CD, and cloud operations practices',
  },
  {
    title: 'Google Cloud Skills Boost Achievements',
    issuer: 'Google Cloud',
    link: 'https://bit.ly/3tP5x1O',
    category: 'Cloud',
    color: 'amber',
    status: 'Completed',
    focus: 'Hands-on GCP infrastructure, GKE, and cloud engineering labs',
  },
  {
    title: 'Preparing for Google Cloud Certification: Cloud DevOps Engineer',
    issuer: 'Coursera',
    link: 'https://bit.ly/31JoVSa',
    category: 'Cloud',
    color: 'amber',
    status: 'Completed',
    focus: 'SRE practices, observability, and GCP DevOps architecture',
  },
  {
    title: 'Learn DevOps: Docker, Kubernetes, Terraform and Azure DevOps',
    issuer: 'Udemy',
    link: 'https://bit.ly/3a7L915',
    category: 'DevOps',
    color: 'orange',
    status: 'Completed',
    focus: 'Containers, Kubernetes, Terraform IaC, and Azure DevOps fundamentals',
  },
];

const CredentialCard = ({ cert, featured = false, variants }) => {
  const colors = certColorMap[cert.color] || certColorMap.blue;
  const Icon = featured ? FaAward : FaBookOpen;

  return (
    <motion.div
      className="h-full"
      variants={variants}
      whileHover={{ scale: 1.015 }}
    >
      <div
        className={`credential-card border ${colors.border} bg-gradient-to-br ${colors.glow} to-transparent`}
      >
        <div className="flex items-start gap-3 mb-3">
          <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 flex-shrink-0">
            <Icon className="w-5 h-5 text-primary-500" />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-semibold text-gray-800 dark:text-white leading-snug">
              {cert.title}
            </h4>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{cert.issuer}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap mb-3">
          {featured ? (
            <span className="status-badge">
              <span className="status-badge-dot" />
              {cert.status}
            </span>
          ) : (
            <span className="px-2 py-0.5 text-[10px] font-mono rounded-full bg-slate-200/80 dark:bg-slate-800 text-gray-600 dark:text-gray-400 border border-slate-300/60 dark:border-slate-700/60">
              {cert.status}
            </span>
          )}
          <span className={`px-2 py-0.5 text-[10px] font-mono rounded-full ${colors.badge}`}>
            {cert.category}
          </span>
        </div>

        <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
          {cert.focus}
        </p>

        {cert.link && (
          <a
            href={cert.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto inline-flex items-center gap-1.5 text-[11px] font-mono text-primary-600 dark:text-primary-400 hover:underline self-start"
          >
            Verify credential <FaExternalLinkAlt className="w-2.5 h-2.5" />
          </a>
        )}
      </div>
    </motion.div>
  );
};

CredentialCard.propTypes = {
  cert: PropTypes.shape({
    title: PropTypes.string.isRequired,
    issuer: PropTypes.string.isRequired,
    link: PropTypes.string,
    category: PropTypes.string.isRequired,
    color: PropTypes.string.isRequired,
    status: PropTypes.string.isRequired,
    focus: PropTypes.string.isRequired,
  }).isRequired,
  featured: PropTypes.bool,
  variants: PropTypes.object,
};

const Certificates = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
  };

  const itemVariants = {
    hidden: { y: 16, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.4 } },
  };

  return (
    <motion.div
      ref={ref}
      className="container mx-auto px-4 py-16 max-w-6xl"
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={containerVariants}
    >
      <motion.div variants={itemVariants} className="text-center mb-12">
        <h2 className="section-title mb-2">Credential Vault</h2>
        <p className="text-gray-500 dark:text-gray-400 font-mono text-sm">
          {'// proctored industry certifications and completed specializations'}
        </p>
      </motion.div>

      <motion.section variants={itemVariants} className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
            Industry Certifications
          </h3>
          <span className="text-xs font-mono text-gray-400 dark:text-gray-500">
            {industryCertifications.length} verified credentials
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {industryCertifications.map((cert) => (
            <CredentialCard key={cert.title} cert={cert} featured variants={itemVariants} />
          ))}
        </div>
      </motion.section>

      <motion.section variants={itemVariants}>
        <div className="flex items-center gap-3 mb-6">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
            Courses & Specializations
          </h3>
          <span className="text-xs font-mono text-gray-400 dark:text-gray-500">
            {coursesAndSpecializations.length} completed
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {coursesAndSpecializations.map((cert) => (
            <CredentialCard key={cert.title} cert={cert} variants={itemVariants} />
          ))}
        </div>
      </motion.section>
    </motion.div>
  );
};

export default Certificates;
