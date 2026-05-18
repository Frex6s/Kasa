import './errorPage.scss'
import Header from '../../components/header/Header'
import Footer from '../../components/footer/Footer'
import { Link } from 'react-router-dom'
console.log('ErrorPage rendered') // Log pour vérifier le rendu de la page d'erreur
export default function ErrorPage() {
    return (
        <>
            <Header />
            <main className="error_page">
                <h1 className="error_title">404</h1>
                <p className="error_text">Oups! La page que vous demandez n'existe pas.</p>
                <Link to="/" className="error_link">
                    Retourner sur la page d'accueil
                </Link>
            </main>
            <Footer />
        </>
    )
}