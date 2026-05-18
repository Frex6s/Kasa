import './carousel.scss'
import ArrowRight from '../../assets/chevron_carousel_right.png'
import ArrowLeft from '../../assets/chevron_carousel_left.png'
import { useState } from 'react'

export default function Carousel({imageCarousel}) {
    const [currentIndex, setCurrentIndex] = useState(0)

    if (!imageCarousel || imageCarousel.length === 0) {
        return null
    }

    const nextSlide = () => {
        setCurrentIndex(currentIndex === imageCarousel.length - 1 ? 0 : currentIndex + 1)
    }

    const prevSlide = () => {
        setCurrentIndex(currentIndex === 0 ? imageCarousel.length - 1 : currentIndex - 1)
    }

    return (
        <section style={{backgroundImage : `url(${imageCarousel[currentIndex]})`}} className='carousel'>
            {imageCarousel.length > 1 && 
                <>
                    <img 
                        className='carousel_arrow carousel_arrow_right' 
                        src={ArrowRight} 
                        alt="Suivant" 
                        onClick={nextSlide}
                    />
                    <img 
                        className='carousel_arrow carousel_arrow_left' 
                        src={ArrowLeft} 
                        alt="Précédent" 
                        onClick={prevSlide}
                    />
                    <p className='slideCount'>{currentIndex + 1} / {imageCarousel.length}</p>
                </>
            } 
        </section>
    )
}