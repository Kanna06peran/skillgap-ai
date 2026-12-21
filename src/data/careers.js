export const demo = { skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'MongoDB', 'Git'], demo: true }
export const groups = [
  ['Frontend', '#7949ea', 'HTML|CSS|JavaScript|React|TypeScript|Vue|Angular|Next.js|Tailwind CSS|Accessibility'],
  ['Backend', '#a586fb', 'Node.js|Express.js|Java|Spring Boot|Python|Django|FastAPI|REST APIs|GraphQL'],
  ['Database', '#c4aefc', 'MongoDB|SQL|PostgreSQL|MySQL|Redis'],
  ['Tools & DevOps', '#e0d3ff', 'Git|Docker|Kubernetes|Terraform|Jenkins|CI/CD|Linux|GitHub Actions'],
  ['Data & AI', '#e77bb2', 'Excel|Power BI|Tableau|Statistics|Pandas|NumPy|Scikit-learn|PyTorch|TensorFlow|Machine Learning|Deep Learning|MLOps'],
  ['Cloud & Security', '#63b6d8', 'AWS|Azure|Google Cloud|Networking|SIEM|Incident Response|Security Auditing|IAM'],
]
export const allSkills = groups.flatMap(([, , skills]) => skills.split('|'))
export const roles = [
  ['Frontend Developer','Frontend','Entry level',65,105,'HTML|CSS|JavaScript|React|Git'],
  ['MERN Developer','Full-stack','Mid level',75,125,'HTML|CSS|JavaScript|React|Node.js|Express.js|MongoDB'],
  ['Backend Developer','Backend','Mid level',80,135,'Node.js|Express.js|SQL|Git|REST APIs|Docker'],
  ['Full-Stack Engineer','Full-stack','Senior',115,175,'React|TypeScript|Node.js|PostgreSQL|Git|Docker|REST APIs'],
  ['Data Analyst','Data Analytics','Entry level',60,95,'Python|SQL|Excel|Power BI|Statistics'],
  ['Data Scientist','Data Science','Mid level',90,145,'Python|SQL|Statistics|Pandas|Scikit-learn|Machine Learning'],
  ['Machine Learning Engineer','AI & ML','Senior',120,185,'Python|PyTorch|Deep Learning|Docker|MLOps'],
  ['Cloud Engineer','Cloud','Mid level',90,150,'AWS|Linux|Networking|Terraform|IAM'],
  ['Security Analyst','Cybersecurity','Entry level',70,110,'Linux|Networking|SIEM|Incident Response|Security Auditing'],
  ['DevOps Engineer','DevOps','Mid level',95,155,'Linux|Git|Docker|Kubernetes|Terraform|CI/CD|AWS'],
].map(([name,category,level,low,high,skills]) => ({ name,category,level,low,high,required: skills.split('|') }))

const resources = { 'Express.js': 'https://expressjs.com/en/starter/installing.html', 'SQL': 'https://www.khanacademy.org/computing/computer-programming/sql', 'Docker': 'https://docs.docker.com/get-started/', 'REST APIs': 'https://developer.mozilla.org/en-US/docs/Glossary/REST', 'React': 'https://react.dev/learn', 'Git': 'https://git-scm.com/book/en/v2' }
export const resource = skill => resources[skill] || `https://www.coursera.org/search?query=${encodeURIComponent(skill)}`
