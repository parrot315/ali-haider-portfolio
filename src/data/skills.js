// Proficiency values are self-assessed portfolio skill levels, not
// certification scores. They give recruiters a relative sense of
// depth across tools this candidate has hands-on project experience with.

export const skillCategories = [
  {
    id: 'soc',
    label: 'SOC & Monitoring',
    accent: 'cyan',
    skills: [
      { name: 'SOC Operations', level: 82 },
      { name: 'SIEM', level: 80 },
      { name: 'Wazuh', level: 85 },
      { name: 'ELK Stack', level: 75 },
      { name: 'Incident Detection', level: 78 },
      { name: 'Threat Intelligence', level: 74 },
    ],
  },
  {
    id: 'cloud',
    label: 'Cloud & GRC',
    accent: 'blue',
    skills: [
      { name: 'AWS', level: 76 },
      { name: 'Cloud Security', level: 78 },
      { name: 'GRC', level: 72 },
      { name: 'Wireshark', level: 70 },
    ],
  },
  {
    id: 'dev',
    label: 'Programming & Tooling',
    accent: 'violet',
    skills: [
      { name: 'Python', level: 84 },
      { name: 'C++', level: 70 },
      { name: 'Linux', level: 82 },
      { name: 'n8n', level: 80 },
      { name: 'Git / GitHub', level: 85 },
    ],
  },
]
