import Certificates from '../Certificates/Certificates';

const Skill = () => {
    const skillCategories = [
        {
            title: 'Programming Languages',
            description: 'Core programming and software development.',
            icon: 'fa-solid fa-code',
            skills: ['TypeScript', 'JavaScript', 'Python', 'Java', 'C++', 'C'],
        },
        {
            title: 'Libraries & Frameworks',
            description: 'Modern frameworks for web application development.',
            icon: 'fa-solid fa-layer-group',
            skills: ['React.js', 'Next.js', 'Express.js'],
        },
        {
            title: 'Frontend Development',
            description: 'Building responsive and interactive user interfaces.',
            icon: 'fa-solid fa-display',
            skills: ['HTML5', 'CSS3', 'Tailwind CSS', 'React.js'],
        },
        {
            title: 'Backend Development',
            description: 'Server-side logic, APIs, and authentication systems.',
            icon: 'fa-solid fa-server',
            skills: [
                'Node.js',
                'REST APIs',
                'JWT',
                'Prisma ORM',
                'Mongoose ODM',
                'Redis',
            ],
        },
        {
            title: 'Databases',
            description: 'Database design and application data management.',
            icon: 'fa-solid fa-database',
            skills: ['MongoDB', 'MySQL'],
        },
        {
            title: 'AI & Deep Learning',
            description: 'Deep learning models and brain MRI image classification.',
            icon: 'fa-solid fa-brain',
            skills: [
                'TensorFlow',
                'Keras',
                'CNN',
                'Transfer Learning',
                'Grad-CAM',
                'TensorFlow.js',
            ],
        },
        {
            title: 'Tools & Platforms',
            description: 'Tools for development, testing, and collaboration.',
            icon: 'fa-solid fa-screwdriver-wrench',
            skills: [
                'Git',
                'GitHub',
                'Docker',
                'Postman',
                'VS Code',
                'Cloudinary',
                'MongoDB Compass',
                'MySQL Workbench',
            ],
        },
        {
            title: 'Computer Science',
            description: 'Foundational knowledge for solving technical problems.',
            icon: 'fa-solid fa-lightbulb',
            skills: [
                'Data Structures',
                'Algorithms',
                'OOP',
                'Machine Learning',
                'Database Systems',
                'Problem Solving',
            ],
        },
    ];

    return (
        <>
        <section
            id="skills"
            className="relative overflow-hidden bg-[#0A192F] px-5 py-20 text-white md:px-10 lg:px-20"
        >
            <div className="relative mx-auto max-w-7xl">
                {/* Section Heading */}
                <div className="mb-14 text-center">
                    <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-[#0A192F] px-4 py-2 text-sm text-orange-400">
                        <i className="fa-solid fa-code" />
                        Technical Expertise
                    </span>

                    <h2 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
                        My Technical{' '}
                        <span className="text-orange-500">
                            Skills
                        </span>
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
                        Explore my technical skills in full-stack development,
                        backend engineering, database management, and artificial
                        intelligence.
                    </p>

                    <div className="mx-auto mt-6 h-1 w-24 rounded-full bg-orange-500" />
                </div>

                {/* Skills Grid */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {skillCategories.map((category) => (
                            <article
                                key={category.title}
                                className="group rounded-2xl border border-orange-500/30 bg-[#0A192F] p-6 shadow-lg transition duration-300 hover:-translate-y-1 hover:border-orange-500 hover:shadow-orange-500/10 sm:p-7"
                            >
                                {/* Icon and Count */}
                                <div className="flex items-start justify-between gap-4">
                                    <div
                                        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-orange-500/30 bg-[#0A192F] text-xl text-orange-400"
                                    >
                                        <i className={category.icon} />
                                    </div>

                                    <span
                                        className="rounded-full border border-orange-500/30 bg-[#0A192F] px-3 py-1.5 text-xs font-semibold text-orange-300"
                                    >
                                        {category.skills.length} Skills
                                    </span>
                                </div>

                                {/* Category Title */}
                                <h3 className="mt-6 text-xl font-bold transition group-hover:text-orange-300">
                                    {category.title}
                                </h3>

                                <p className="mt-3 min-h-[48px] text-sm leading-6 text-slate-400">
                                    {category.description}
                                </p>

                                {/* Skill Badges */}
                                <div className="mt-5 flex flex-wrap gap-2">
                                    {category.skills.map((skill) => (
                                        <span
                                            key={skill}
                                            className="rounded-lg border border-orange-500/20 bg-[#0A192F] px-3 py-2 text-xs text-gray-300 transition hover:border-orange-500/50 hover:bg-[#0A192F] hover:text-orange-300"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>

                                {/* Card Footer */}
                                <div className="mt-6 flex items-center gap-2 border-t border-orange-500/20 pt-4">
                                    <span className="h-2 w-2 rounded-full bg-orange-400" />
                                    <span className="text-xs text-gray-400">
                                        Technical Skill Set
                                    </span>
                                </div>
                            </article>
                    ))}
                </div>

                
                
            </div>
        </section>
        <Certificates />
        </>
    );
};

export default Skill;
