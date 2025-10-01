import { Link } from "react-router-dom" 
export function Hero() {
  return (
    <section className="relative bg-gradient-to-b from-card to-background py-20 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-yellow-800 mb-6">
            Productos Naturales para tu Bienestar
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground text-pretty mb-8">
            Descubre nuestra selección de productos naturales, orgánicos y saludables para cuidar de ti y tu familia
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <div size="lg" className="text-base bg-yellow-800 text-amber-50  hover:scale-105 transition-transform duration-75 rounded-2xl ">
              <Link className="p-2" to="/catalogo">Ver Catálogo</Link>
            </div>
            <div variant="outline" size="lg" className="text-base hover:scale-105 hover:bg-yellow-800  hover:text-amber-50 transition-transform duration-75 rounded-2xl">
              <Link className="p-2" to="/contacto">Contáctanos</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
export default Hero;