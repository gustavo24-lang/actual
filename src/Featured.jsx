import { Link } from "react-router-dom"
import { Leaf, Droplet, Sparkles, Heart } from "lucide-react"

const categories = [
  {
    title: "Hierbas Medicinales",
    description: "Hierbas naturales para infusiones y remedios tradicionales",
    icon: Leaf,
    path: "/categoria/hierbas-medicinales",
  },
  {
    title: "Aceites Esenciales",
    description: "Aceites puros para aromaterapia y cuidado personal",
    icon: Droplet,
    path: "/categoria/aceites-esenciales",
  },
  {
    title: "Suplementos",
    description: "Vitaminas y suplementos naturales para tu salud",
    icon: Sparkles,
    path: "/categoria/suplementos",
  },
  {
    title: "Cosmética Natural",
    description: "Productos de belleza elaborados con ingredientes naturales",
    icon: Heart,
    path: "/categoria/cosmetica-natural",
  },
]

export function FeaturedProducts() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-yellow-800">Nuestras Categorías</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explora nuestra amplia variedad de productos naturales organizados por categorías
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <Link
                key={category.title}
                to={category.path}
                className="block p-6 rounded-lg bg-white hover:shadow-lg hover:scale-105 transition-all duration-100"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <div className="text-xl font-semibold mb-2">{category.title}</div>
                <div className="text-base text-muted-foreground">{category.description}</div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default FeaturedProducts
