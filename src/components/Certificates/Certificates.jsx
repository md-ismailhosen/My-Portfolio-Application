import { useState } from 'react';

const certificates = [
    {
        title: 'Cybersecurity',
        issuer: 'Sajida Foundation',
        date: '25 May 2026',
        image: 'https://drive.google.com/thumbnail?id=1lhu9uAtF-ws-Bkjr1QIHo350ppdgVqox&sz=w1000',
        featured: false,
        description: 'Certificate of completion in Cybersecurity.',
        link: 'https://drive.google.com/file/d/1lhu9uAtF-ws-Bkjr1QIHo350ppdgVqox/view?usp=sharing',
    },
    {
        title: 'Introduction to Data and Data Science',
        issuer: 'Data Science',
        date: '20 Nov 2026',
        image: 'https://drive.google.com/thumbnail?id=1Z4gfc4Begsh4laWHgLBbP-3KwTLyhKTV&sz=w1000',
        featured: false,
        description:
            'Introduction to data concepts, data science methodologies, and data-driven problem solving.',
        link: 'https://drive.google.com/file/d/1Z4gfc4Begsh4laWHgLBbP-3KwTLyhKTV/view?usp=sharing',
    },
    {
        title: 'Software Engineering Job Simulation',
        issuer: 'HP',
        date: '22 Nov 2026',
        image: 'https://lh3.googleusercontent.com/d/1UcdPaYtcLwrqT_w6QOD4kK-gAeAvF7Wu=w1000',
        featured: false,
        description:
            'Completed a software engineering job simulation focused on practical software development tasks.',
        link: 'https://drive.google.com/file/d/1UcdPaYtcLwrqT_w6QOD4kK-gAeAvF7Wu/view?usp=sharing',
    },
    {
        title: 'Data Analytics Job Simulation',
        issuer: 'Deloitte',
        date: '21 Nov 2026',
        image: 'https://drive.google.com/thumbnail?id=14xxtUPa34LPF1dI-r19u7rwcJp9cM6u9&sz=w1000',
        featured: false,
        description:
            'Job simulation experience in data analytics and professional analytical problem solving.',
        link: 'https://drive.google.com/file/d/14xxtUPa34LPF1dI-r19u7rwcJp9cM6u9/view?usp=sharing',
    },
    {
        title: 'Data Science Job Simulation',
        issuer: 'British Airways',
        date: '21 Nov 2026',
        image: 'https://drive.google.com/thumbnail?id=14xxtUPa34LPF1dI-r19u7rwcJp9cM6u9&sz=w1000',
        featured: false,
        description:
            'Job simulation experience in data science and analytical problem solving.',
        link: 'https://drive.google.com/file/d/14xxtUPa34LPF1dI-r19u7rwcJp9cM6u9/view?usp=sharing',
    },
    {
        title: 'Python for Beginners',
        issuer: 'FreeAcademy.ai',
        date: '25 Nov 2026',
        image: 'https://drive.google.com/thumbnail?id=1DbsASOQnovTjFSgSsb9v1kvEYkkU_4SO&sz=w1000',
        featured: false,
        description:
            'Certificate of completion in Python programming fundamentals.',
        link: 'https://drive.google.com/file/d/1DbsASOQnovTjFSgSsb9v1kvEYkkU_4SO/view?usp=sharing',
    },
    {
        title: 'AI-Integrated Leadership Program',
        issuer: 'Aspire Institute',
        date: '2026',
        image: 'https://drive.google.com/thumbnail?id=11OwIjH8VaqBnzEv9mo-0R6DUJ4uN8Dqm&sz=w1000',
        featured: false,
        description:
            'Completed an AI-integrated leadership development program.',
        link: 'https://drive.google.com/file/d/11OwIjH8VaqBnzEv9mo-0R6DUJ4uN8Dqm/view?usp=sharing',
    },
];

const CertificateImage = ({ certificate }) => {
    const [imageFailed, setImageFailed] = useState(false);

    return (
        <div className="relative flex h-64 items-center justify-center overflow-hidden bg-[#0A192F]">
            {imageFailed ? (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#0A192F] p-6 text-center text-gray-200">
                    <i className="fa-solid fa-award text-4xl text-orange-500" aria-hidden="true" />
                    <span className="font-semibold">{certificate.issuer}</span>
                    <span className="text-sm">{certificate.title}</span>
                </div>
            ) : (
                <img
                    src={certificate.image}
                    alt={`${certificate.title} certificate`}
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    onError={() => setImageFailed(true)}
                />
            )}

            {certificate.featured && (
                <div className="absolute right-3 top-3 flex items-center gap-2 rounded-full border border-orange-500/40 bg-[#0A192F] px-3 py-1 text-xs font-bold text-orange-300 shadow-lg">
                    <i className="fa-solid fa-star" aria-hidden="true" />
                    Featured
                </div>
            )}
        </div>
    );
};

const Certificates = () => (
    <section
        id="certificates"
        className="relative overflow-hidden bg-[#0A192F] px-5 py-20 text-white md:px-10 lg:px-20"
    >
        <div className="relative mx-auto max-w-7xl">
            <header className="mb-14 text-center">
                <span className="mb-3 inline-block rounded-full border border-orange-500/30 bg-[#0A192F] px-4 py-2 text-sm font-medium text-orange-400">
                    Achievements &amp; Learning
                </span>
                <h2 className="text-3xl font-bold text-white md:text-5xl">
                    My <span className="text-orange-500">Certifications</span>
                </h2>
                <p className="mx-auto mt-5 max-w-2xl text-gray-400">
                    Professional certifications and learning achievements in
                    software engineering, cloud computing, data science, and
                    technology.
                </p>
                <div className="mx-auto mt-6 h-1 w-24 rounded-full bg-orange-500" />
            </header>

            <div className="grid grid-cols-1 gap-7 md:grid-cols-2 xl:grid-cols-3">
                {certificates.map((certificate) => (
                    <article
                        key={certificate.title}
                        className="group overflow-hidden rounded-2xl border border-orange-500/30 bg-[#0A192F] shadow-lg transition-all duration-300 hover:-translate-y-2 hover:border-orange-500 hover:shadow-orange-500/10"
                    >
                        <CertificateImage certificate={certificate} />

                        <div className="p-6">
                            <h3 className="mb-4 min-h-[3.5rem] text-xl font-bold leading-snug text-white">
                                {certificate.title}
                            </h3>
                            <div className="mb-3 flex items-center gap-2 text-orange-400">
                                <i className="fa-solid fa-award" aria-hidden="true" />
                                <span className="font-semibold">{certificate.issuer}</span>
                            </div>
                            <p className="mb-4 text-sm text-gray-400">
                                {certificate.date}
                            </p>
                            <p className="mb-4 min-h-[4.5rem] text-sm leading-6 text-gray-300">
                                {certificate.description}
                            </p>

                            {certificate.credentialId && (
                                <div className="mb-4 rounded-xl bg-[#0A192F] p-4">
                                    <p className="mb-1 text-xs uppercase tracking-wide text-gray-400">
                                        Credential ID
                                    </p>
                                    <p className="break-all text-sm font-medium text-gray-200">
                                        {certificate.credentialId}
                                    </p>
                                </div>
                            )}

                            {certificate.link ? (
                                <a
                                    href={certificate.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex w-full items-center justify-center gap-3 rounded-xl border border-indigo-400/50 bg-[#3730A3] px-5 py-4 font-semibold text-white transition-all duration-300 hover:border-indigo-300 hover:bg-[#312e81]"
                                >
                                    View Certificate
                                    <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                                </a>
                            ) : (
                                <p className="rounded-xl border border-white/10 px-5 py-4 text-center text-sm text-gray-400">
                                    Verification link not provided
                                </p>
                            )}
                        </div>
                    </article>
                ))}
            </div>
        </div>
    </section>
);

export default Certificates;
