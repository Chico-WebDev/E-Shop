import { Link } from 'react-router-dom'
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react'
import Newsletter from './Newsletter'

const Footer = () => {
  const footerLinks = [
    {
      title: "Navigation",
      links: [
        { name: "Accueil", to: "/" },
        { name: "Produits", to: "/products" },
        { name: "Feedback", to: "/feedback" },
        { name: "Contact", to: "/contact" },
      ]
    },
    {
      title: "Légal",
      links: [
        { name: "Mentions légales", to: "/legal" },
        { name: "CGV", to: "/terms" },
        { name: "Politique de confidentialité", to: "/privacy" },
      ]
    },
    {
      title: "Ressources",
      links: [
        { name: "FAQ", to: "/faq" },
        { name: "Blog", to: "/blog" },
        { name: "Support", to: "/support" },
      ]
    }
  ]

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold mb-4">
              <Link to='/' className='text-2xl font-bold text-emerald-400 items-center space-x-2 flex'>
						 <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">E</span>
            </div><span className="text-white">Shop</span>
					</Link>
            </h3>
            <p className="text-light-200 mb-6">
              Nous proposons des produits de qualité supérieure pour répondre à tous vos besoins. 
              Votre satisfaction est notre priorité.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-light-200 hover:text-blue-500 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-light-200 hover:text-blue-500 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-light-200 hover:text-blue-500 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-light-200 hover:text-blue-500 transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {footerLinks.map((section, index) => (
            <div key={index}>
              <h4 className="text-lg font-semibold mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link 
                      to={link.to} 
                      className="text-light-200 hover:text-blue-500 transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin className="flex-shrink-0 mt-1 mr-3" size={18} />
                <span>123 Rue du Commerce, 75000 Abidjan</span>
              </li>
              <li className="flex items-center">
                <Mail className="mr-3" size={18} />
                <span>contact@Eshop.com</span>
              </li>
              <li className="flex items-center">
                <Phone className="mr-3" size={18} />
                <span>+225 05 23 45 67 89</span>
              </li>
            </ul>
          </div>

          <Newsletter/>

        </div>

        <div className="border-t border-dark-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-light-200 mb-4 md:mb-0">
            © {new Date().getFullYear()} ShopName. Tous droits réservés.
          </p>
          <div className="flex space-x-6">
            <Link to="/privacy" className="text-light-200 hover:text-blue-500 transition-colors">
              Confidentialité
            </Link>
            <Link to="/terms" className="text-light-200 hover:text-blue-500 transition-colors">
              Conditions
            </Link>
            <Link to="/cookies" className="text-light-200 hover:text-blue-500 transition-colors">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer