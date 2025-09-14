import Image from 'next/image';

const GalleryPage = () => {
  // Generating a list of 12 placeholder images
  const images = Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    src: `https://picsum.photos/seed/galeria${i + 1}/600/600`,
    alt: `Imagen de la galería ${i + 1}`,
  }));

  return (
    <div>
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-12">
        Galería Multimedia
      </h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {images.map((image) => (
          <div key={image.id} className="relative aspect-square rounded-lg overflow-hidden group">
            <Image
              src={image.src}
              alt={image.alt}
              layout="fill"
              objectFit="cover"
              className="transform group-hover:scale-110 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center">
              <p className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">{image.alt}</p>
            </div>
          </div>
        ))}
      </div>
       <p className="text-center text-gray-500 mt-12">
        Aquí se mostrarán álbumes de fotos y videos de nuestros eventos.
      </p>
    </div>
  );
};

export default GalleryPage;
