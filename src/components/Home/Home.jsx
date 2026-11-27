
import profileImage from '../images/ismail.JPG';

const Home = () => {
    return (
        <div>
            <section className="mt-16">
                <div>
                    <img
                        className="profileImage ml-16"
                        src={profileImage}
                        alt="Profile image"
                    />

                    <div className="name">
                        <h1 className="names">Md. Ismail Hosen</h1>
                        <h1 className="se text-orange-300">
                            Software Engineer
                        </h1>
                        <p className="see text-orange-300">
                            Engineering high-performance applications,
                            scalable systems, and meaningful products.
                        </p>
                    </div>

                    <div className="button">
                        <a
                            href="https://drive.google.com/file/d/1kLU4W3kCDtW2FgMydilYB2XFOsS-M1ET/view?usp=sharing"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="custom-btn inline-block"
                        >
                            Download My CV
                        </a>

                        <button className="custom-btn ml-5">
                            View My Work
                        </button>
                    </div>
                </div>
            </section>

        </div>
    );
};

export default Home;
