import Carousel from "@/components/Carousel";

export default function Home() {
  return (
    <div>
      <Carousel />
      <section className="py-12 px-4 text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Bienvenidos a Nuestro Colegio
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Somos una institución comprometida con la excelencia académica y el desarrollo integral de nuestros estudiantes.
          Nuestra misión es formar ciudadanos responsables, críticos y creativos, capaces de enfrentar los desafíos del futuro.
        </p>
      </section>

      {/* Other sections for the homepage can be added here later */}
    </div>
  );
}
