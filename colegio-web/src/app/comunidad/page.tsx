import Image from 'next/image';
import Link from 'next/link';

const CommunityPage = () => {
  const staff = [
    {
      name: 'Dra. Ana María Pérez',
      title: 'Rectora',
      bio: 'Líder visionaria con más de 20 años de experiencia en gestión educativa, comprometida con la excelencia y la innovación.',
      imgSrc: 'https://picsum.photos/seed/rectora/400/400',
    },
    {
      name: 'Lic. Juan Carlos López',
      title: 'Vicerrector Académico',
      bio: 'Apasionado por el desarrollo curricular y la implementación de nuevas metodologías de enseñanza para el éxito estudiantil.',
      imgSrc: 'https://picsum.photos/seed/vicerrector/400/400',
    },
    {
      name: 'MSc. Laura Torres',
      title: 'Coordinadora General',
      bio: 'Experta en la coordinación de actividades y el bienestar estudiantil, asegurando un ambiente de aprendizaje positivo y seguro.',
      imgSrc: 'https://picsum.photos/seed/coordinadora/400/400',
    },
  ];

  return (
    <div>
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-12">
        Comunidad Educativa
      </h1>

      {/* Staff Section */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold text-blue-800 mb-8 text-center">Nuestro Personal</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {staff.map((member) => (
            <div key={member.name} className="bg-white rounded-lg shadow-md p-6 text-center transform hover:-translate-y-2 transition-transform duration-300">
              <div className="relative h-40 w-40 mx-auto rounded-full overflow-hidden mb-4">
                <Image
                  src={member.imgSrc}
                  alt={`Foto de ${member.name}`}
                  layout="fill"
                  objectFit="cover"
                />
              </div>
              <h3 className="text-xl font-bold">{member.name}</h3>
              <p className="text-blue-600 font-semibold mb-2">{member.title}</p>
              <p className="text-gray-600 text-sm">{member.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Parents Section */}
      <section className="mb-16 bg-blue-50 p-8 rounded-lg">
        <h2 className="text-3xl font-bold text-blue-800 mb-4 text-center">Padres de Familia</h2>
        <p className="text-center text-gray-700 max-w-3xl mx-auto mb-6">
          Creemos en una fuerte alianza entre el colegio y el hogar. La participación activa de los padres es fundamental para el éxito de nuestros estudiantes.
        </p>
        <div className="text-center">
            <Link href="/portal-padres" className="bg-blue-600 text-white py-2 px-6 rounded-full hover:bg-blue-700 transition-colors">
                Acceso al Portal de Padres
            </Link>
        </div>
      </section>

      {/* Students Section */}
      <section>
        <h2 className="text-3xl font-bold text-blue-800 mb-8 text-center">Nuestros Estudiantes</h2>
        <div className="relative h-80 w-full rounded-lg overflow-hidden">
            <Image
                src="https://picsum.photos/seed/estudiantes/1200/800"
                alt="Grupo de estudiantes"
                layout="fill"
                objectFit="cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                <p className="text-white text-3xl font-bold text-center max-w-4xl p-4">
                    "El corazón de nuestra institución son nuestros estudiantes: curiosos, creativos y listos para cambiar el mundo."
                </p>
            </div>
        </div>
      </section>

    </div>
  );
};

export default CommunityPage;
