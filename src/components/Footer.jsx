import { Link } from 'react-router-dom'

const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-neutral text-neutral-content mt-auto">
      <div className="align-element py-10 flex flex-col gap-6 items-center text-center">
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 font-bold">
          <Link to="/" className="link link-hover">
            Home
          </Link>
          <Link to="/products" className="link link-hover">
            Products
          </Link>
          <Link to="/about" className="link link-hover">
            About
          </Link>
          <Link to="/contact" className="link link-hover">
            Contact
          </Link>
        </div>
        <p className="text-sm">Copyright © DWELLY {year}. All Rights Reserved</p>
      </div>
    </footer>
  )
}

export default Footer
