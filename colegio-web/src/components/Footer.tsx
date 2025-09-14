const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8 mt-8">
      <div className="container mx-auto px-4 text-center">
        <p>&copy; {new Date().getFullYear()} Colegio Fiscal [Nombre del Colegio]. Todos los derechos reservados.</p>
        <p className="text-sm text-gray-400 mt-2">
          Diseñado y desarrollado por Jules
        </p>
      </div>
    </footer>
  );
};

export default Footer;
