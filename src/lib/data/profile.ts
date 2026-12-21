export const profile = {
	name: 'José Gustavo Coelho',
	role: 'Professor of Higher Education & Researcher in Mathematics',
	affiliation: 'Instituto Federal de Minas Gerais (IFMG) — Campus Governador Valadares',
	email: 'jose.coelho@ifmg.edu.br',
	orcid: '0009-0005-1520-5564',
	orcidUrl: 'https://orcid.org/0009-0005-1520-5564',
	lattesUrl: 'https://lattes.cnpq.br/2949868804762852',
	githubUrl: 'https://github.com/jgcoelho',
	location: 'Governador Valadares, Minas Gerais, Brazil',
	summary:
		'I am a mathematician and educator with a PhD in Mathematics from the Universidade Federal de Minas Gerais (UFMG). My research sits at the intersection of algebra, finite fields, number theory, and applications to coding theory and cryptography. I am currently exploring error-correcting codes in digital applications, as well as the use of codes as tools for studying algebraic objects. I teach at the Instituto Federal de Minas Gerais (IFMG), Campus Governador Valadares, and remain committed to both rigorous research and accessible, thoughtful mathematics teaching.',
	researchStatement:
		'My work explores the arithmetic of finite fields and the algebraic structures that connect number theory, coding theory, and cryptography. I am particularly interested in Diophantine equations over finite fields, Gauss sums, polynomial root counting, and the weight distribution of cyclic codes. I am also exploring error-correcting codes with an eye toward reliable digital applications, and the use of codes as a lens for studying algebraic objects.',
	languages: 'Portuguese (native) · English (advanced/fluent)'
};

export type ResearchArea = {
	title: string;
	description: string;
	tags: string[];
	accent: 'olive' | 'pink' | 'purple';
};

export const researchAreas: ResearchArea[] = [
	{
		title: 'Finite Fields & Number Theory',
		description:
			'Arithmetic of finite fields, Gauss sums, character sums, polynomial root counting, and Diophantine equations over finite fields.',
		tags: ['Finite fields', 'Number theory', 'Gauss sums', 'Diophantine equations'],
		accent: 'olive'
	},
	{
		title: 'Coding Theory & Applications',
		description:
			'Error-correcting codes in digital applications, algebraic coding theory, and the use of codes to investigate algebraic objects. Current work also touches weight distributions, cyclic codes, and cryptographic applications.',
		tags: ['Error-correcting codes', 'Digital applications', 'Algebraic objects', 'Cryptography'],
		accent: 'pink'
	},
	{
		title: 'Algebraic Curves & Geometry',
		description:
			'Elliptic curves over finite fields and algebraic curves, connecting geometric intuition with arithmetic questions over finite fields.',
		tags: ['Elliptic curves', 'Algebraic geometry', 'Algebraic curves'],
		accent: 'purple'
	}
];

export type Publication = {
	type: 'Journal article' | 'Preprint' | 'PhD thesis';
	year: string;
	title: string;
	authors: string;
	venue: string;
	note?: string;
};

export const publications: Publication[] = [
	{
		type: 'Journal article',
		year: '2024',
		title: 'Low-weight codewords in cyclic codes',
		authors: 'José Gustavo Coelho; Fabio Enrique Brochero Martínez',
		venue: 'Designs, Codes and Cryptography'
	},
	{
		type: 'Journal article',
		year: '2024',
		title: 'Counting roots of fully triangular polynomials over finite fields',
		authors: 'José Gustavo Coelho; Fabio Enrique Brochero Martínez',
		venue: 'Finite Fields and Their Applications, vol. 94, 102345'
	},
	{
		type: 'Preprint',
		year: '2024',
		title: 'Solutions of full equations related to diagonal equations',
		authors: 'José Gustavo Coelho',
		venue: 'arXiv'
	},
	{
		type: 'Preprint',
		year: '2024',
		title: 'Low-weight codewords in cyclic codes',
		authors: 'José Gustavo Coelho; Fabio Enrique Brochero Martínez',
		venue: 'arXiv'
	},
	{
		type: 'Preprint',
		year: '2024',
		title: 'Counting roots of fully triangular polynomials over finite fields',
		authors: 'José Gustavo Coelho; Fabio Enrique Brochero Martínez',
		venue: 'arXiv'
	},
	{
		type: 'PhD thesis',
		year: '2024',
		title: 'Diophantine equations over finite fields and applications',
		authors: 'José Gustavo Coelho',
		venue: 'Universidade Federal de Minas Gerais (UFMG)',
		note: 'Advisor: Prof. Dr. Fabio Enrique Brochero Martínez'
	}
];

export type Appointment = {
	role: string;
	institution: string;
	period: string;
	details: string[];
};

export const appointments: Appointment[] = [
	{
		role: 'Professor of Higher Education (Substitute)',
		institution: 'Instituto Federal de Minas Gerais (IFMG) — Campus Governador Valadares',
		period: '2025 – Present',
		details: ['Teaching in undergraduate programs with a 40-hour weekly workload.']
	},
	{
		role: 'Professor of Higher Education (Temporary Contract)',
		institution: 'Universidade Estadual de Montes Claros (UNIMONTES)',
		period: '2025',
		details: ['Teaching in higher education with a 40-hour weekly workload.']
	},
	{
		role: 'Researcher & Teaching Assistant',
		institution: 'Universidade Federal de Minas Gerais (UFMG)',
		period: '2018 – 2024',
		details: [
			'Doctoral research on Diophantine equations and applications over finite fields.',
			'Master’s research on elliptic curves over finite fields.',
			'Teaching practicum in the Undergraduate Program in Control and Automation Engineering: Calculus III (Mar–Jun 2023), Calculus II (Aug–Nov 2022), Calculus I and II (2023/1 and 2023/2).'
		]
	}
];

export type Education = {
	degree: string;
	institution: string;
	period: string;
	details: string[];
};

export const education: Education[] = [
	{
		degree: 'PhD in Mathematics',
		institution: 'Universidade Federal de Minas Gerais (UFMG)',
		period: '2020 – 2024',
		details: [
			'Thesis: Diophantine equations over finite fields and applications.',
			'Advisor: Prof. Dr. Fabio Enrique Brochero Martínez.',
			'CAPES scholarship (full-time).'
		]
	},
	{
		degree: 'MSc in Mathematics',
		institution: 'Universidade Federal de Minas Gerais (UFMG)',
		period: '2018 – 2019',
		details: [
			'Dissertation: Elliptic curves over finite fields.',
			'Advisor: Prof. Dr. Israel Vainsencher.',
			'CNPq scholarship (full-time).'
		]
	},
	{
		degree: 'Licentiate for Graduates in Mathematics',
		institution: 'Faculdade de Educação Paulistana (FAEP)',
		period: '2024 – 2025',
		details: []
	},
	{
		degree: 'BSc in Mathematics',
		institution: 'Universidade Federal de Minas Gerais (UFMG)',
		period: '2016 – 2019',
		details: ['Completed in parallel with the first year of the MSc program (2018–2019).']
	},
	{
		degree: 'Summer Course (60 hours)',
		institution: 'Instituto Nacional de Matemática Pura e Aplicada (IMPA)',
		period: '2018',
		details: []
	}
];

export const talks = [
	{
		year: '2024',
		event: 'IV Workshop on Finite Fields and Applications',
		title: 'Low-weight codewords in cyclic codes'
	},
	{
		year: '2024',
		event: 'V Brazilian Congress of Young Researchers in Mathematics',
		title: 'Low-weight cyclic codes'
	},
	{
		year: '2023',
		event: 'Brazilian Mathematics Colloquium',
		title: 'Low-weight cyclic codes'
	},
	{
		year: '2023',
		event: 'II Minas Gerais Mathematics Meeting',
		title: 'Weight distribution of a family of cyclic codes'
	},
	{
		year: '2022',
		event: 'III Workshop on Finite Fields and Applications',
		title: 'Weight distribution in cyclic codes'
	}
];
