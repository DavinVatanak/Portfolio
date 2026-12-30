/**
 * @typedef {{ slug: string, name: string, category: string, aliases: string[],
 *   logo: string, theme: "ink" | "detail" }} Technology
 */

/** @type {[string, string, string, string[], ("ink" | "detail")?][]} */
const technologyDefinitions = [
  ["javascript", "JavaScript", "languages", ["JS"]],
  ["typescript", "TypeScript", "languages", ["TS"]],
  ["java", "Java", "languages", []],
  ["python", "Python", "languages", []],
  ["php", "PHP", "languages", []],
  ["html", "HTML", "languages", ["HTML5"]],
  ["css", "CSS", "languages", ["CSS3"]],
  ["sass", "Sass", "frontend", ["SCSS"]],
  ["vue", "Vue", "frontend", ["Vue.js", "VueJS"]],
  ["react", "React", "frontend", ["React.js", "ReactJS"]],
  ["nextjs", "Next.js", "frontend", ["NextJS"]],
  ["tailwindcss", "Tailwind CSS", "frontend", ["Tailwind"]],
  ["vite", "Vite", "frontend", []],
  ["inertia", "Inertia.js", "frontend", ["Inertia Vue", "Inertia", "InertiaJS"]],
  ["vuerouter", "Vue Router", "frontend", []],
  ["pinia", "Pinia", "frontend", [], "detail"],
  ["thymeleaf", "Thymeleaf", "frontend", []],
  ["leaflet", "Leaflet", "frontend", []],
  ["nodejs", "Node.js", "backend", ["NodeJS"]],
  ["nestjs", "NestJS", "backend", ["Nest.js", "Nest"]],
  ["springboot", "Spring Boot", "backend", []],
  ["springsecurity", "Spring Security", "backend", []],
  ["laravel", "Laravel", "backend", ["Laravel 12"]],
  ["fortify", "Laravel Fortify", "backend", ["Fortify"]],
  ["actuator", "Spring Boot Actuator", "backend", ["Actuator"]],
  ["mapstruct", "MapStruct", "backend", []],
  ["graphql", "GraphQL", "backend", []],
  ["rest", "REST APIs", "backend", ["REST", "REST API"]],
  ["xmlrpc", "XML-RPC", "backend", ["SimpleXMLRPCServer"]],
  ["tkinter", "Tkinter", "frontend", []],
  ["mysql", "MySQL", "data", []],
  ["postgresql", "PostgreSQL", "data", ["Postgres"]],
  ["sqlite", "SQLite", "data", []],
  ["supabase", "Supabase", "data", []],
  ["prisma", "Prisma", "data", []],
  ["typeorm", "TypeORM", "data", []],
  ["minio", "MinIO", "data", []],
  ["hasura", "Hasura", "data", []],
  ["hibernate", "Hibernate", "data", []],
  ["jpa", "Jakarta Persistence", "data", ["JPA", "Java Persistence API"]],
  ["docker", "Docker", "cloud", []],
  ["dockercompose", "Docker Compose", "cloud", ["Compose"]],
  ["linux", "Linux", "cloud", []],
  ["aws", "AWS", "cloud", ["Amazon Web Services"]],
  ["cloudlabs", "Cloud labs", "cloud", []],
  ["ec2", "Amazon EC2", "aws", ["EC2"]],
  ["s3", "Amazon S3", "aws", ["S3"]],
  ["ebs", "Amazon EBS", "aws", ["EBS"]],
  ["efs", "Amazon EFS", "aws", ["EFS"]],
  ["vpc", "Amazon VPC", "aws", ["VPC"]],
  ["rds", "Amazon RDS", "aws", ["RDS"]],
  ["aurora", "Amazon Aurora", "aws", ["Aurora"]],
  ["dynamodb", "Amazon DynamoDB", "aws", ["DynamoDB"]],
  ["lambda", "AWS Lambda", "aws", ["Lambda"]],
  ["apigateway", "Amazon API Gateway", "aws", ["API Gateway"]],
  ["ecs", "Amazon ECS", "aws", ["ECS"]],
  ["loadbalancing", "Elastic Load Balancing", "aws", ["ELB"]],
  ["autoscaling", "AWS Auto Scaling", "aws", ["Auto Scaling"]],
  ["jenkins", "Jenkins", "cloud", []],
  ["git", "Git", "development", []],
  ["github", "GitHub", "development", []],
  ["githubdesktop", "GitHub Desktop", "development", [], "detail"],
  ["vscode", "Visual Studio Code", "development", ["VS Code", "VSCode"]],
  ["eslint", "ESLint", "development", []],
  ["prettier", "Prettier", "development", []],
  ["gradle", "Gradle", "development", []],
  ["telegram", "Telegram", "development", []],
  ["figma", "Figma", "design", []],
  ["canva", "Canva", "design", []],
  ["cypress", "Cypress", "testing", []],
  ["playwright", "Playwright", "testing", [], "detail"],
  ["vitest", "Vitest", "testing", []],
  ["pest", "Pest", "testing", ["Pest PHP", "PestPHP"]],
  ["phpunit", "PHPUnit", "testing", []],
  ["opencv", "OpenCV", "ai", []],
  ["streamlit", "Streamlit", "ai", []],
  ["yolo", "YOLO", "ai", ["YOLO11"]],
];

/** @type {Technology[]} */
const technologies = technologyDefinitions.map(([slug, name, category, aliases, theme = 'ink']) => ({
  slug, name, category, aliases, logo: `assets/tech/${slug}.svg`, theme
}));

/** @param {string} name */
const technologyKey = (name) => name.normalize('NFKC').toLowerCase().replace(/[^a-z0-9]/g, '');

/** @type {Map<string, Technology>} */
const technologiesByName = new Map();
for (const technology of technologies) {
  for (const name of [technology.slug, technology.name, ...technology.aliases]) {
    const key = technologyKey(name);
    const previous = technologiesByName.get(key);
    if (previous && previous !== technology) throw new Error(`Duplicate technology alias: ${name}`);
    technologiesByName.set(key, technology);
  }
}

/** @param {string} name */
function getTechnology(name) {
  const technology = technologiesByName.get(technologyKey(name));
  if (!technology) throw new Error(`Technology is missing from the registry: ${name}`);
  return technology;
}

/**
 * The adjacent technology name supplies the accessible label, so the logo is decorative.
 * @param {string} name
 * @param {"skill" | "badge"} [size]
 */
function TechnologyIcon(name, size = 'badge') {
  const technology = getTechnology(name);
  const pixels = size === 'skill' ? 42 : 16;
  return `<img class="technology-icon" data-logo-theme="${technology.theme}" src="${technology.logo}" alt="" width="${pixels}" height="${pixels}" loading="lazy" decoding="async" />`;
}

const skillColorArtwork = new Set(["inertia", "aws", "canva", "githubdesktop", "figma", "java", "nestjs", "nextjs", "opencv", "php", "pinia", "playwright", "postgresql", "python", "react", "tailwindcss", "typescript", "vitest", "vscode", "vue"]);
const skillBrandColors = {
  "javascript": "#F7DF1E",
  "html": "#E34F26",
  "css": "#663399",
  "sass": "#CC6699",
  "vite": "#9135FF",
  "thymeleaf": "#005F0F",
  "leaflet": "#199900",
  "nodejs": "#5FA04E",
  "springsecurity": "#6DB33F",
  "springboot": "#6DB33F",
  "laravel": "#FF2D20",
  "graphql": "#E10098",
  "mysql": "#4479A1",
  "sqlite": "#003B57",
  "supabase": "#3FCF8E",
  "prisma": "#2D3748",
  "typeorm": "#FE0803",
  "minio": "#C72E49",
  "hasura": "#1EB4D4",
  "hibernate": "#59666C",
  "docker": "#6172FF",
  "dockercompose": "#2496ED",
  "linux": "#FCC624",
  "ec2": "#ED7100",
  "s3": "#7AA116",
  "ebs": "#7AA116",
  "efs": "#7AA116",
  "vpc": "#8C4FFF",
  "rds": "#C925D1",
  "aurora": "#C925D1",
  "dynamodb": "#C925D1",
  "lambda": "#ED7100",
  "apigateway": "#E7157B",
  "ecs": "#ED7100",
  "loadbalancing": "#8C4FFF",
  "autoscaling": "#E7157B",
  "jenkins": "#D24939",
  "git": "#F03C2E",
  "github": "#181717",
  "eslint": "#4B32C3",
  "prettier": "#F7B93E",
  "gradle": "#02303A",
  "telegram": "#26A5E4",
  "cypress": "#69D3A7",
  "pest": "#F472B6",
  "phpunit": "#356388",
  "streamlit": "#FF4B4B",
  "yolo": "#111F68"
};
