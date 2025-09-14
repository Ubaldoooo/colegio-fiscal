import Image from 'next/image';

const EducationalLevelsPage = () => {
  const levels = [
    {
      name: 'Educación Inicial',
      description: 'Una base sólida para el futuro de su hijo, fomentando la curiosidad y el aprendizaje a través del juego en un ambiente seguro y estimulante.',
      imgSrc: 'https://picsum.photos/seed/inicial/600/400',
    },
    {
      name: 'Educación Básica',
      description: 'Desarrollamos habilidades académicas y sociales fundamentales, preparando a los estudiantes para los desafíos de la educación secundaria con un currículo integral.',
      imgSrc: 'https://picsum.photos/seed/basica/600/400',
    },
    {
      name: 'Bachillerato',
      description: 'Ofrecemos una educación preuniversitaria de alta calidad, con especializaciones que preparan a los jóvenes para el éxito en la universidad y en su futura carrera profesional.',
      imgSrc: 'https://picsum.photos/seed/bachillerato/600/400',
    },
  ];

  return (
    <div>
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-12">
        Niveles Educativos
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {levels.map((level) => (
          <div key={level.name} className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300">
            <div className="relative h-56 w-full">
              <Image
                src={level.imgSrc}
                alt={`Imagen de ${level.name}`}
                layout="fill"
                objectFit="cover"
              />
            </div>
            <div className="p-6">
              <h2 className="text-2xl font-bold text-blue-800 mb-2">{level.name}</h2>
              <p className="text-gray-700">{level.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EducationalLevelsPage;
