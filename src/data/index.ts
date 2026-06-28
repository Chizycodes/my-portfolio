const data = {
	name: "Joy Okwudire",
	fullName: "Joy Chisom Okwudire",
	image: "/avatar-opt.jpg",
	username: "chizycodes",
	location: "Gothenburg, Sweden",
	yearsExperience: 6,
	email: "okwudirejoy@gmail.com",
	resumeUrl: "/resume/Joy-Okwudire-CV.pdf",
	keywords:
		"Joy Okwudire, Joy Chisom Okwudire, Full-stack Software Engineer, Software Engineer, Frontend Engineer, Backend Developer, React Developer, Next.js, TypeScript, Node.js, Java, Spring Boot, AWS, Sweden",
	profession: "Full-stack Software Engineer",
	intro:
		"I build cloud-native web applications across the stack, from scalable React and TypeScript frontends to reliable backend APIs in Node.js and Java. I am currently delivering healthcare software in Sweden.",
	about: [
		`Hi, I'm Joy, a Full-stack Software Engineer with 6 years of experience building cloud-native web applications. I currently build healthcare software in Gothenburg, Sweden, delivering end-to-end features across React, Spring Boot, MySQL and AWS, from product requirements through to production.`,

		`I work comfortably across the stack with React, TypeScript, Next.js and Node.js, and I am equally at home in Java and Spring Boot on the backend. I care about scalable frontend architecture, clean reusable patterns and dependable APIs that hold up as products grow.`,

		`I have shipped real-time video and audio with LiveKit and WebSockets, designed REST APIs and relational data models, and built component libraries that standardize work across teams. I am also a certified AWS Cloud Practitioner and a strong believer in modern engineering practices like CI/CD, automated testing and continuous refactoring.`,

		`I use AI-assisted development daily with tools like Claude Code to move faster on implementation, debugging and documentation, while keeping quality high through engineering reviews. If you want to build something together or simply talk shop, feel free to reach out.`,
	],

	stats: [
		{ value: "6+", label: "Years of experience" },
		{ value: "8+", label: "Projects shipped" },
		{ value: "5", label: "Certifications" },
		{ value: "15+", label: "Technologies" },
	],

	badges: [
		{
			name: "AWS Cloud Practitioner",
			image: "/images/aws-certified-cloud-practitioner.png",
			link: "https://www.credly.com/badges/07a7666c-c210-4d88-b80c-4f4bcd3874b7/public_url",
		},
	],

	skills: [
		{
			category: "Languages",
			items: [
				{ name: "JavaScript", icon: "SiJavascript" },
				{ name: "TypeScript", icon: "SiTypescript" },
				{ name: "Python", icon: "SiPython" },
				{ name: "Java", icon: "FaJava" },
				{ name: "SQL", icon: "FaDatabase" },
				{ name: "HTML5", icon: "SiHtml5" },
				{ name: "CSS3", icon: "SiCss3" },
			],
		},
		{
			category: "Frontend",
			items: [
				{ name: "React", icon: "SiReact" },
				{ name: "Next.js", icon: "SiNextdotjs" },
				{ name: "React Native", icon: "SiReact" },
				{ name: "Vue.js", icon: "SiVuedotjs" },
				{ name: "Angular", icon: "SiAngular" },
				{ name: "TailwindCSS", icon: "SiTailwindcss" },
				{ name: "Material UI", icon: "SiMui" },
				{ name: "Zustand", icon: "" },
				{ name: "TanStack Query", icon: "SiReactquery" },
			],
		},
		{
			category: "Backend",
			items: [
				{ name: "Node.js", icon: "SiNodedotjs" },
				{ name: "Express", icon: "SiExpress" },
				{ name: "NestJS", icon: "SiNestjs" },
				{ name: "Spring Boot", icon: "SiSpringboot" },
				{ name: "PostgreSQL", icon: "SiPostgresql" },
				{ name: "MySQL", icon: "SiMysql" },
				{ name: "MongoDB", icon: "SiMongodb" },
				{ name: "GraphQL", icon: "SiGraphql" },
			],
		},
		{
			category: "Cloud & DevOps",
			items: [
				{ name: "AWS", icon: "FaAws" },
				{ name: "Docker", icon: "SiDocker" },
				{ name: "GitHub Actions", icon: "SiGithubactions" },
				{ name: "CI/CD", icon: "" },
			],
		},
		{
			category: "Testing",
			items: [
				{ name: "Jest", icon: "SiJest" },
				{ name: "Cypress", icon: "SiCypress" },
			],
		},
	],

	projects: [
		{
			title: "Project Management App",
			img: "/images/project-mgt.png",
			about:
				"A full-stack project management app with multi-view task tracking, user authentication, and cloud-based PostgreSQL, deployed on AWS.",
			tags: ["React.js", "Redux Toolkit", "RTK Query", "TailwindCSS", "Node.js", "Express", "PostgreSQL", "AWS"],
			links: {
				github: "https://github.com/Chizycodes/Project-Management-App",
				live: "https://main.d17d58bkzc7x8p.amplifyapp.com/",
			},
			role: "Fullstack Developer",
			id: 8,
		},
		{
			title: "Yaraa.io",
			img: "/images/yaraa2.png",
			about:
				"An ERP system for managing projects, sales, procurement, and contracts. I built the project management module and integrations for ERPs like QuickBooks and Xero.",
			tags: ["React", "Next.js", "TailwindCSS", "SCSS", "Ant Design", "Jira"],
			links: {
				live: "https://www.yaraa.io",
			},
			role: "Senior Frontend Engineer",
			id: 7,
		},
		{
			title: "Wallpaper App",
			img: "/images/wallpaper_app.png",
			about:
				"A mobile app for browsing, filtering, sharing, and downloading high-quality wallpapers using the Pixabay API.",
			tags: ["React Native", "Expo", "Pixabay API", "StyleSheet", "Android", "iOS"],
			links: {
				github: "https://github.com/Chizycodes/react-native-wallpaper-app",
				live: "https://expo.dev/preview/update?message=First%20eas%20update&updateRuntimeVersion=1.0.0&createdAt=2024-09-30T21%3A11%3A04.063Z&slug=exp&projectId=dccb92dd-64b2-4425-a786-a3fa70fd7885&group=a1944d0c-8a0c-4ef9-b6b9-c53834e43382",
			},
			role: "Mobile Developer",
			id: 6,
		},
		{
			title: "Swiftwaze",
			img: "/images/swiftwaze.png",
			about: "A fintech app for sending and receiving money, data, gift cards and airtime across borders.",
			tags: ["React.js", "Redux", "MUI", "React Query"],
			links: {
				live: "https://demo.swiftwaze.com/",
			},
			role: "Frontend Developer",
			id: 5,
		},
		{
			title: "Feegor",
			img: "/images/feegor.png",
			about: "An e-commerce platform where retailers can source goods directly from suppliers and manufacturers.",
			tags: ["Next.js", "React Native", "TailwindCSS", "Daisy UI", "Mobile"],
			links: {
				live: "https://www.feegor.com/",
			},
			role: "Frontend Developer",
			id: 4,
		},
		{
			title: "DiagnoSync AI",
			img: "/images/diagnosync.png",
			about:
				"Built during the 7-day Klusterthon 2023 Hackathon. DiagnoSync provides answers to health related questions and concerns.",
			tags: ["Next.js", "TailwindCSS", "Node.js", "Express", "MongoDB", "OpenAI API", "AI"],
			links: {
				github: "https://github.com/Chizycodes/klusterthon-326",
				live: "https://klusterthon-326.vercel.app",
			},
			role: "Fullstack Developer",
			id: 3,
		},
		{
			title: "Avatar AI",
			img: "/images/avatarai.png",
			about: "A web app for creating AI generated avatars, built as a final project in the HNGi9 Internship.",
			tags: ["React.js", "Vite", "TailwindCSS", "Daisy UI", "Jest", "Storybook"],
			links: {
				github: "https://github.com/Chizycodes/avatarai.web",
				live: "https://avatarai-web-eight.vercel.app/",
			},
			role: "Frontend Developer",
			id: 2,
		},
		{
			title: "Game Info Site",
			img: "/images/ignite.png",
			about:
				"A game site leveraging the Rawg API, letting users explore, search, and access detailed information about various games.",
			tags: ["React.js", "Redux", "Styled Components", "Rawg API"],
			links: {
				github: "https://github.com/Chizycodes/react-game_site",
				live: "https://ignite-game-site.vercel.app/",
			},
			role: "Frontend Developer",
			id: 1,
		},
	],

	experience: [
		{
			company: "Healthmakers Technologies AB",
			role: "Fullstack Developer",
			start: "Feb 2026",
			end: "Present",
			location: "Gothenburg, Sweden",
			points: [
				"Build Kura, a cloud-based healthcare platform, delivering end-to-end features across React, Spring Boot, MySQL and AWS.",
				"Design scalable frontend architecture with React, TypeScript, Zustand and TanStack Query and Router.",
				"Integrate LiveKit and WebSockets for reliable real-time video and audio with resilient connection handling.",
			],
			stack: ["React", "TypeScript", "Spring Boot", "MySQL", "AWS S3", "Docker", "LiveKit", "Zustand", "TanStack Query"],
		},
		{
			company: "Gaddr",
			role: "Fullstack Developer",
			start: "Sep 2025",
			end: "Jan 2026",
			location: "Gothenburg, Sweden",
			points: [
				"Developed full-stack product features with Next.js, Node.js, PostgreSQL and TypeScript, from database to user interface.",
				"Designed REST APIs, backend business logic and database models supporting scalable application growth.",
				"Built responsive, accessible React interfaces with a focus on maintainable component architecture.",
			],
			stack: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Docker", "AWS"],
		},
		{
			company: "Yaraa.io",
			role: "Senior Frontend Engineer",
			start: "Jun 2024",
			end: "May 2025",
			location: "Ontario, Canada",
			points: [
				"Led frontend architecture and development of ERP modules with a focus on scalability and maintainability.",
				"Established reusable API integration patterns and shared frontend standards adopted across teams.",
				"Improved performance, code quality and deployment reliability through architectural and CI/CD work.",
			],
			stack: ["React", "Next.js", "TypeScript", "Tailwind", "Chart.js", "AWS"],
		},
		{
			company: "Pericius Technologies",
			role: "Frontend Developer",
			start: "Feb 2023",
			end: "Nov 2024",
			location: "Bangalore, India",
			points: [
				"Built enterprise telecom applications with React and TypeScript in large cross-functional teams.",
				"Maintained a reusable Storybook component library that standardized development across platforms.",
				"Led the migration from Webpack to Vite, improving build performance and developer experience.",
			],
			stack: ["React", "TypeScript", "Storybook", "Material UI", "SCSS", "Vite"],
		},
		{
			company: "Startup Builder",
			role: "Frontend Developer",
			start: "Jul 2022",
			end: "Jan 2024",
			location: "Lagos, Nigeria",
			points: [
				"Delivered full-stack web and mobile solutions for startups, working directly with founders to validate ideas.",
				"Built scalable React and React Native apps integrated with REST APIs and third-party services.",
				"Introduced Cypress end-to-end testing to improve release confidence and reduce regressions.",
			],
			stack: ["React", "Next.js", "React Native", "Expo", "TypeScript", "Cypress"],
		},
		{
			company: "Feegor",
			role: "Frontend Developer",
			start: "Apr 2022",
			end: "Jan 2023",
			location: "Lagos, Nigeria",
			points: [
				"Developed customer-facing web and mobile apps for e-commerce and logistics operations.",
				"Integrated payment gateways and backend APIs while keeping experiences responsive and fast.",
				"Improved SEO visibility and performance through frontend optimization and structured metadata.",
			],
			stack: ["React", "Next.js", "React Native", "Expo", "Context API", "REST"],
		},
		{
			company: "Talenttic Tech Hub",
			role: "Frontend Developer",
			start: "May 2021",
			end: "Mar 2022",
			location: "Kaduna, Nigeria",
			points: [
				"Built responsive features for a food delivery platform with Angular, integrated with REST APIs.",
				"Created reusable UI components and a modular codebase that simplified future feature work.",
				"Took part in code reviews, sprint planning and knowledge sharing to strengthen best practices.",
			],
			stack: ["Angular", "TypeScript", "HTML5", "CSS3", "REST APIs", "Git"],
		},
	],

	education: [
		{
			title: "AWS Certified Cloud Practitioner",
			organization: "Amazon Web Services",
			year: "2025",
			link: "https://www.credly.com/badges/07a7666c-c210-4d88-b80c-4f4bcd3874b7/public_url",
		},
		{
			title: "AI Programming with Python Nanodegree",
			organization: "Udacity",
			year: "Feb 2025",
		},
		{
			title: "Developing Back-End Apps with Node.js and Express",
			organization: "IBM",
			year: "Jan 2024",
		},
		{
			title: "Diploma, Frontend Engineering",
			organization: "AltSchool Africa, School of Engineering",
			year: "Jun 2023",
		},
		{
			title: "Bachelor of Science",
			organization: "University of Nigeria, Nsukka",
			year: "2019",
		},
	],

	links: [
		{
			name: "GitHub",
			icon: "github.svg",
			link: "https://github.com/chizycodes",
		},
		{
			name: "Mail me",
			icon: "mail.svg",
			link: "mailto:okwudirejoy@gmail.com",
		},
		{
			name: "LinkedIn",
			icon: "linkedin.svg",
			link: "https://www.linkedin.com/in/joyokwudire",
		},
	],
};

export default data;
