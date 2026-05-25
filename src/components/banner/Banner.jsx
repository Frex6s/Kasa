import './banner.scss';
import { useLocation } from 'react-router-dom';

export default function Banner() {
    const { pathname } = useLocation();
    const isAboutPage = pathname === '/about';

    return (
        <section className={isAboutPage ? 'banner_about' : 'banner'}>
            {!isAboutPage && (
                <h2>
                    <span>Chez vous,</span>
                    <span> partout et ailleurs</span>
                </h2>
            )}
        </section>
    );
}