import Image from 'next/image';
import Link from 'next/link';

const BlogPage = () => {
  const posts = [
    {
      id: 1,
      title: 'La Importancia de la Lectura en la Era Digital',
      author: 'Dra. Ana María Pérez, Rectora',
      date: '1 de Septiembre, 2024',
      excerpt: 'Exploramos cómo fomentar el hábito de la lectura en nuestros estudiantes en un mundo dominado por las pantallas y la tecnología...',
      imgSrc: 'https://picsum.photos/seed/blog1/600/400',
      slug: 'importancia-lectura-digital',
    },
    {
      id: 2,
      title: 'Desarrollando Habilidades Blandas para el Futuro',
      author: 'Lic. Juan Carlos López, Vicerrector',
      date: '15 de Agosto, 2024',
      excerpt: 'Más allá del conocimiento académico, nuestro enfoque se centra en cultivar la inteligencia emocional, el trabajo en equipo y la resiliencia...',
      imgSrc: 'https://picsum.photos/seed/blog2/600/400',
      slug: 'desarrollando-habilidades-blandas',
    },
    {
      id: 3,
      title: 'El Papel del Deporte en la Formación Integral',
      author: 'Prof. David Cueva, Entrenador',
      date: '28 de Julio, 2024',
      excerpt: 'El deporte no solo es salud física; es una herramienta poderosa para enseñar disciplina, perseverancia y liderazgo...',
      imgSrc: 'https://picsum.photos/seed/blog3/600/400',
      slug: 'papel-del-deporte',
    },
    {
      id: 4,
      title: 'Innovación en el Aula: Proyectos STEAM',
      author: 'MSc. Laura Torres, Coordinadora',
      date: '12 de Julio, 2024',
      excerpt: 'Conoce cómo nuestros proyectos STEAM (Ciencia, Tecnología, Ingeniería, Arte y Matemáticas) están preparando a los estudiantes para resolver problemas del mundo real...',
      imgSrc: 'https://picsum.photos/seed/blog4/600/400',
      slug: 'innovacion-steam',
    },
  ];

  return (
    <div>
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-12">
        Blog Institucional
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post) => (
          <div key={post.id} className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col transform hover:scale-105 transition-transform duration-300">
            <div className="relative h-56 w-full">
              <Image
                src={post.imgSrc}
                alt={`Imagen para ${post.title}`}
                layout="fill"
                objectFit="cover"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <p className="text-sm text-gray-500 mb-1">{post.date} / por {post.author}</p>
              <h2 className="text-xl font-bold text-blue-800 mb-2">{post.title}</h2>
              <p className="text-gray-700 mb-4 flex-grow">{post.excerpt}</p>
              <Link href={`/blog/${post.slug}`} className="text-blue-600 hover:underline self-start font-semibold">
                Leer artículo completo →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogPage;
