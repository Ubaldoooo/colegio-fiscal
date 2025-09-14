import Image from 'next/image';
import Link from 'next/link';

const NewsAndEventsPage = () => {
  const articles = [
    {
      id: 1,
      title: 'Celebración del Día de la Independencia',
      excerpt: 'Nuestra comunidad se unió para conmemorar la independencia con actos cívicos, presentaciones artísticas y un desfile estudiantil...',
      date: '10 de Agosto, 2024',
      imgSrc: 'https://picsum.photos/seed/noticia1/600/400',
      slug: 'celebracion-independencia',
    },
    {
      id: 2,
      title: 'Feria de Ciencias y Tecnología 2024',
      excerpt: 'Los estudiantes presentaron proyectos innovadores en nuestra feria anual, demostrando su creatividad y conocimiento científico...',
      date: '25 de Julio, 2024',
      imgSrc: 'https://picsum.photos/seed/noticia2/600/400',
      slug: 'feria-de-ciencias-2024',
    },
    {
      id: 3,
      title: 'Inscripciones Abiertas para el Nuevo Año Escolar',
      excerpt: 'El proceso de admisión para el período 2024-2025 ya está abierto. Conozca los requisitos y fechas importantes...',
      date: '15 de Julio, 2024',
      imgSrc: 'https://picsum.photos/seed/noticia3/600/400',
      slug: 'inscripciones-abiertas',
    },
     {
      id: 4,
      title: 'Equipo de Baloncesto Gana Campeonato Intercolegial',
      excerpt: 'Felicitamos a nuestro equipo de baloncesto por su increíble desempeño y victoria en el torneo intercolegial de este año...',
      date: '5 de Julio, 2024',
      imgSrc: 'https://picsum.photos/seed/noticia4/600/400',
      slug: 'equipo-baloncesto-campeon',
    },
  ];

  return (
    <div>
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-12">
        Noticias y Eventos
      </h1>
      <div className="space-y-8">
        {articles.map((article) => (
          <div key={article.id} className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col md:flex-row">
            <div className="relative h-56 w-full md:w-1/3">
              <Image
                src={article.imgSrc}
                alt={`Imagen para ${article.title}`}
                layout="fill"
                objectFit="cover"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">{article.date}</p>
                <h2 className="text-2xl font-bold text-blue-800 mb-2">{article.title}</h2>
                <p className="text-gray-700 mb-4">{article.excerpt}</p>
              </div>
              <Link href={`/noticias/${article.slug}`} className="text-blue-600 hover:underline self-start">
                Leer más →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsAndEventsPage;
