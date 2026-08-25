export const projectCategories = ['All', 'Automation', 'Cloud', 'Forensics', 'Research']

export const projects = [
  {
    id: 'wazuh-n8n-soc',
    title: 'Wazuh + n8n SOC Automation',
    category: 'Automation',
    description:
      'Automated pipeline that detects brute-force login attempts in Wazuh and routes alerts through n8n for filtering, deduplication, and email notification — cutting manual triage time.',
    tech: ['Wazuh', 'n8n', 'Webhooks', 'Email API'],
    metrics: [
      { label: 'Alert Noise', value: '−60%' },
      { label: 'Response', value: 'Automated' },
    ],
    links: { github: null, demo: null },
  },

  {
    id: 'aws-compliance-auditor',
    title: 'AWS Security & Compliance Auditor',
    category: 'Cloud',
    description:
      'Python tool that runs a battery of AWS security checks across IAM policies and service configurations, then generates structured HTML/JSON audit reports.',
    tech: ['Python', 'AWS', 'IAM', 'Boto3'],
    metrics: [
      { label: 'Checks', value: '41' },
      { label: 'Output', value: 'HTML / JSON' },
    ],
    links: { github: null, demo: null },
  },

  {
    id: 'malicious-ip-detector',
    title: 'Automated Malicious IP Detection',
    category: 'Automation',
    description:
      'Python and n8n workflow that cross-references incoming IPs against VirusTotal and AbuseIPDB to automate reputation checks and flag high-risk sources.',
    tech: ['Python', 'n8n', 'VirusTotal API', 'AbuseIPDB API'],
    metrics: [
      { label: 'Sources', value: '2 threat APIs' },
      { label: 'Flow', value: 'Fully automated' },
    ],
    links: {
      github: 'https://github.com/parrot315/Automated-Malicious-IP-Detection-n8n-',
      demo: null,
    },
  },

  {
    id: 'elk-security-monitoring',
    title: 'ELK Security Monitoring',
    category: 'Automation',
    description:
      'Centralized log ingestion and monitoring setup on the ELK stack for parsing security events and surfacing anomalies through custom dashboards.',
    tech: ['Elasticsearch', 'Logstash', 'Kibana'],
    metrics: [
      { label: 'Focus', value: 'Log analysis' },
      { label: 'Type', value: 'Dashboarding' },
    ],
    links: { github: null, demo: null },
  },

  {
    id: 'digital-forensics-case',
    title: 'Digital Forensics Case Investigation',
    category: 'Forensics',
    description:
      'A structured forensics case study covering evidence acquisition, chain-of-custody documentation, and an end-to-end investigation workflow.',
    tech: ['Digital Forensics', 'Evidence Analysis'],
    metrics: [
      { label: 'Format', value: 'Case study' },
      { label: 'Scope', value: 'Full workflow' },
    ],
    links: { github: null, demo: null },
  },

  {
    id: 'fibonacci-lsb-steganography',
    title: 'Fibonacci LSB Steganography Tool',
    category: 'Research',
    description:
      'C++ tool implementing a Fibonacci-sequence variant of least-significant-bit steganography for hiding and extracting data inside image files.',
    tech: ['C++', 'LSB Steganography'],
    metrics: [
      { label: 'Language', value: 'C++' },
      { label: 'Category', value: 'Data hiding' },
    ],
    links: {
      github: 'https://github.com/parrot315/fibonacci-lsb-steganography',
      demo: null,
    },
  },

  {
    id: 'cpp-keylogger-research',
    title: 'C++ System-Level Keylogger',
    category: 'Research',
    description:
      'Educational, system-level keylogger built in C++ to study low-level input hooking and endpoint attack techniques for defensive research purposes.',
    tech: ['C++', 'Windows API', 'Security Research'],
    metrics: [
      { label: 'Purpose', value: 'Educational' },
      { label: 'Level', value: 'System / kernel-adjacent' },
    ],
    links: { github: null, demo: null },
  },

  {
    id: 'grc-risk-register',
    title: 'GRC Risk Register',
    category: 'Cloud',
    description:
      'Flask-based Governance, Risk and Compliance application for managing, assessing, and tracking organizational security risks.',
    tech: ['GRC', 'Flask', 'Python', 'Risk Management'],
    metrics: [
      { label: 'Type', value: 'Web Application' },
      { label: 'Focus', value: 'Risk Management' },
    ],
    links: {
      github: 'https://github.com/parrot315/GRC-Risk-Register',
      demo: null,
    },
  },
]

export default projects