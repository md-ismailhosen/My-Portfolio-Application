import Navbar from '../components/Navbar/Navbar';
import { Outlet } from 'react-router';
import Footer from '../components/Footer/Footer';

const Root = () => {
    return (
        <div className='mt-16 '>
            <div className='bg-[#0A192F] min-h-screen'>
                <Navbar></Navbar>
                <div className='mt-16 h-full'>
                    <Outlet></Outlet>
                </div>

            </div>
            <Footer />
        </div>
        

    );
};

export default Root;