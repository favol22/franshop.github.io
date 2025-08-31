import { Home, ShoppingCart, Heart, User, Search, Menu, X } from 'lucide-react';

const App = () => {
  const products = [
    {
      id: 1,
      name: "Zapatillas UrbanFlex",
      price: 89.99,
      image: "https://placehold.co/300x300/f87171/ffffff?text=Zapatillas",
      category: "Calzado",
      description: "Diseño ergonómico con amortiguación avanzada para máxima comodidad diaria"
    },
    {
      id: 2,
      name: "Mochila EcoTravel",
      price: 65.50,
      image: "https://placehold.co/300x300/34d399/ffffff?text=Mochila",
      category: "Accesorios",
      description: "Hecha con materiales reciclados, resistente al agua y con compartimentos inteligentes"
    },
    {
      id: 3,
      name: "Reloj Minimal",
      price: 120.00,
      image: "https://placehold.co/300x300/6366f1/ffffff?text=Reloj",
      category: "Accesorios",
      description: "Diseño nórdico con movimiento japonés de precisión y correa de cuero vegano"
    },
    {
      id: 4,
      name: "Chaqueta WindPro",
      price: 145.99,
      image: "https://placehold.co/300x300/fbbf24/ffffff?text=Chaqueta",
      category: "Ropa",
      description: "Tecnología cortavientos y transpirable, ideal para actividades al aire libre"
    }
  ];

  const testimonials = [
    {
      id: 1,
      name: "María González",
      rating: 5,
      comment: "La calidad de los productos superó mis expectativas. El servicio al cliente fue excepcional.",
      avatar: "https://placehold.co/60x60/ef4444/ffffff?text=MG"
    },
    {
      id: 2,
      name: "Carlos Rodríguez",
      rating: 5,
      comment: "Envío rápido y productos duraderos. He recomendado Franshopstore a todos mis amigos.",
      avatar: "https://placehold.co/60x60/3b82f6/ffffff?text=CR"
    },
    {
      id: 3,
      name: "Ana Martínez",
      rating: 4,
      comment: "Excelente relación calidad-precio. Los diseños son modernos y funcionales.",
      avatar: "https://placehold.co/60x60/10b981/ffffff?text=AM"
    }
  ];

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-red-600">Franshopstore</h1>
            </div>
            
            <nav className="hidden md:flex space-x-8">
              <a href="#inicio" className="text-gray-700 hover:text-red-600 transition-colors">Inicio</a>
              <a href="#productos" className="text-gray-700 hover:text-red-600 transition-colors">Productos</a>
              <a href="#testimonios" className="text-gray-700 hover:text-red-600 transition-colors">Testimonios</a>
              <a href="#contacto" className="text-gray-700 hover:text-red-600 transition-colors">Contacto</a>
            </nav>

            <div className="hidden md:flex items-center space-x-4">
              <button className="text-gray-700 hover:text-red-600 transition-colors">
                <Search className="h-5 w-5" />
              </button>
              <button className="text-gray-700 hover:text-red-600 transition-colors">
                <Heart className="h-5 w-5" />
              </button>
              <button className="text-gray-700 hover:text-red-600 transition-colors">
                <ShoppingCart className="h-5 w-5" />
              </button>
            </div>

            <button 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden bg-white border-t">
              <div className="px-2 pt-2 pb-3 space-y-1">
                <a href="#inicio" className="block px-3 py-2 text-gray-700 hover:text-red-600">Inicio</a>
                <a href="#productos" className="block px-3 py-2 text-gray-700 hover:text-red-600">Productos</a>
                <a href="#testimonios" className="block px-3 py-2 text-gray-700 hover:text-red-600">Testimonios</a>
                <a href="#contacto" className="block px-3 py-2 text-gray-700 hover:text-red-600">Contacto</a>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="inicio" className="bg-gradient-to-r from-red-500 to-red-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Descubre la excelencia en moda urbana
              </h1>
              <p className="text-xl mb-8 text-red-100">
                Nos apasiona la calidad, la innovación y el servicio al cliente, y trabajamos para ofrecerte productos duraderos, asequibles y de diseño moderno.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                  <span>Envío rápido y seguro a todo México</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                  <span>Devoluciones fáciles dentro de 30 días</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                  <span>Atención al cliente disponible 24/7</span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-white text-red-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                  Explora nuestras colecciones
                </button>
                <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-red-600 transition-colors">
                  Suscríbete para ofertas
                </button>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://placehold.co/500x600/f87171/ffffff?text=Franshopstore" 
                alt="Productos Franshopstore" 
                className="rounded-lg shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-lg shadow-lg">
                <div className="text-2xl font-bold text-red-600">+5K</div>
                <div className="text-sm text-gray-600">Clientes satisfechos</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Por qué comprar con nosotros</h2>
            <p className="text-lg text-gray-600">La excelencia en cada detalle</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 bg-red-600 rounded-full"></div>
              </div>
              <h3 className="text-xl font-semibold mb-2">Calidad Premium</h3>
              <p className="text-gray-600">Materiales seleccionados y procesos de fabricación rigurosos para garantizar durabilidad y confort.</p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 bg-red-600 rounded-full"></div>
              </div>
              <h3 className="text-xl font-semibold mb-2">Garantía Extendida</h3>
              <p className="text-gray-600">Todos nuestros productos incluyen garantía de 2 años y soporte técnico especializado.</p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 bg-red-600 rounded-full"></div>
              </div>
              <h3 className="text-xl font-semibold mb-2">Compra Segura</h3>
              <p className="text-gray-600">Experiencia de compra simple y segura con múltiples métodos de pago y protección de datos.</p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 bg-red-600 rounded-full"></div>
              </div>
              <h3 className="text-xl font-semibold mb-2">Envío Rápido</h3>
              <p className="text-gray-600">Entrega en 2-5 días hábiles a todo México con seguimiento en tiempo real.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="productos" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Nuestros Productos Destacados</h2>
            <p className="text-lg text-gray-600">Descubre nuestra selección cuidadosamente curada</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <span className="inline-block px-2 py-1 text-xs font-semibold bg-red-100 text-red-800 rounded-full mb-2">
                    {product.category}
                  </span>
                  <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{product.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-red-600">${product.price}</span>
                    <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors">
                      Añadir
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <button className="bg-red-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors">
              Ver todas las colecciones
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonios" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Lo que dicen nuestros clientes</h2>
            <p className="text-lg text-gray-600">Confianza construida con experiencias reales</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-gray-50 p-6 rounded-lg">
                <div className="flex items-center mb-4">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4"
                  />
                  <div>
                    <h4 className="font-semibold">{testimonial.name}</h4>
                    <div className="flex text-yellow-400">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <div key={i} className="w-4 h-4 bg-yellow-400 rounded-full"></div>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 italic">"{testimonial.comment}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-red-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Únete a nuestra comunidad</h2>
          <p className="text-xl mb-8 text-red-100">
            Suscríbete para recibir ofertas exclusivas, novedades y consejos de estilo
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Tu correo electrónico"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none"
            />
            <button className="bg-white text-red-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Suscribirse
            </button>
          </div>
          <p className="mt-4 text-sm text-red-100">
            Prometemos no enviar spam. Puedes darte de baja en cualquier momento.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer id="contacto" className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Franshopstore</h3>
              <p className="text-gray-400 mb-4">
                Tu tienda en línea para moda urbana de calidad. Productos duraderos, asequibles y de diseño moderno.
              </p>
              <div className="flex space-x-4">
                <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-red-700 transition-colors">
                  <span className="text-sm font-bold">f</span>
                </div>
                <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-red-700 transition-colors">
                  <span className="text-sm font-bold">i</span>
                </div>
                <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-red-700 transition-colors">
                  <span className="text-sm font-bold">t</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Productos</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Calzado</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Ropa</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Accesorios</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Colecciones</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Soporte</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Contacto</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Envíos</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Devoluciones</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Preguntas frecuentes</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Contacto</h4>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                  </svg>
                  info@franshopstore.com
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
                  </svg>
                  (555) 123-4567
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
                  </svg>
                  Ciudad de México, México
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Franshopstore. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;