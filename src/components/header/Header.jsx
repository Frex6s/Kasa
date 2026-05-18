import './header.scss'
import Logo from '../../assets/logo.png'
import Navbar from '../navbar/Navbar'
import { Link } from 'react-router-dom'

export default function Header() {
	return (
		<header className='header'>
    		<Link to="/">
        		<img src={Logo} alt="Logo Kasa" />
    		</Link>
    		<Navbar />
		</header>
	)
}
