import { Link } from 'react-router-dom'

import hero1 from '../assets/hero1.webp'
import hero2 from '../assets/hero2.webp'
import hero3 from '../assets/hero3.webp'
import hero4 from '../assets/hero4.webp'

const carouselImages = [
  { src: hero1, alt: 'Bright living room with a low sofa and soft daylight' },
  { src: hero2, alt: 'Neutral bedroom with layered bedding' },
  { src: hero3, alt: 'Dining area with a wooden table and chairs' },
  { src: hero4, alt: 'Lounge corner with a chair and warm lighting' },
]

const Hero = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-24 items-center">
      <div>
        <h1 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-6xl">
          Live Beautifully, Sit Comfortably, Sleep Soundly
        </h1>

        <p className="mt-8 max-w-xl text-lg leading-8">
          At DWELLY, we believe that furniture is more than just pieces—it’s the
          heart of your home. From cozy sofas to elegant tables, our collection
          blends comfort, style, and durability, creating spaces where memories
          are made and comfort endures.
        </p>
        <div className="mt-10">
          <Link to="products" className="btn btn-primary font-bold">
            Our Products
          </Link>
        </div>
      </div>
      <div className="h-64 lg:h-[28rem] carousel carousel-center p-4 space-x-4 bg-neutral rounded-box">
        {carouselImages.map((image) => {
          return (
            <div key={image.src} className="carousel-item">
              <img
                src={image.src}
                alt={image.alt}
                className="rounded-box h-full w-64 lg:w-80 object-cover"
              />
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Hero
