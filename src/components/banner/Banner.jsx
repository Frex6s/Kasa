import './banner.scss';
import { useLocation } from 'react-router-dom';

export default function Banner() {
    const { pathname } = useLocation();
    const isAboutPage = pathname === '/about';

    return (
        <section className={isAboutPage ? 'banner_about' : 'banner'}>
            {!isAboutPage && <h2>Chez vous, partout et ailleurs</h2>}
        </section>
    );
}