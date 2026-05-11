import './accomodation.scss'
import Header from '../../components/header/Header'
import Footer from '../../components/footer/Footer'
import Carousel from '../../components/carousel/Carousel'
import Collapse from '../../components/collapse/Collapse'
import Rating from '../../components/rating/Rating'
import Tag from '../../components/tag/Tag'
import { useParams, Navigate } from 'react-router-dom'
import datas from '../../data/data'

export default function Accomodation() {
  const { id } = useParams()
  const logement = datas.find(data => data.id === id)

  if (!logement) {
    return <Navigate to="*" />
  }

  return (
    <>
      <Header />
      <Carousel imageSlider={logement.pictures} />
      <main className='accomodation_info'>
        <div className='accomodation_info_top'>
          {/* Bloc Gauche : Titre, Lieu et Tags */}
          <div className='accomodation_title_part'>
            <h2>{logement.title}</h2>
            <p>{logement.location}</p>
            <div className='accomodation_tags'>
              {logement.tags.map((tag, index) => (
                <Tag key={index} tag={tag} />
              ))}
            </div>
          </div>

          {/* Bloc Droite : Hôte (en haut) et Note (en bas) */}
          <div className='accomodation_host_rating'>
            <div className='host_identity'>
              <p>{logement.host.name}</p>
              <img src={logement.host.picture} alt={logement.host.name} />
            </div>
            <div className='rating_wrapper'>
                <Rating rating={logement.rating} />
            </div>
          </div>
        </div>

        {/* Bloc Bas : Collapses côte à côte */}
        <div className='accomodation_collapse'>
          <Collapse title="Description" content={logement.description} />
          <Collapse title="Équipements" content={logement.equipments} />
        </div>
      </main>
      <Footer />
    </>
  )
}