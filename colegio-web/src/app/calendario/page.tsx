const CalendarPage = () => {
  const events = {
    'Septiembre 2024': [
      { date: '2 de Septiembre', title: 'Inicio de Clases', description: 'Primer día del año escolar 2024-2025.' },
      { date: '20 de Septiembre', title: 'Juramento a la Bandera', description: 'Acto cívico en honor a nuestro símbolo patrio.' },
    ],
    'Octubre 2024': [
      { date: '9 de Octubre', title: 'Feriado - Independencia de Guayaquil', description: 'No habrá clases.' },
      { date: '25 de Octubre', title: 'Casa Abierta', description: 'Exposición de proyectos estudiantiles.' },
    ],
    'Noviembre 2024': [
      { date: '2 de Noviembre', title: 'Feriado - Día de los Difuntos', description: 'No habrá clases.' },
      { date: '3 de Noviembre', title: 'Feriado - Independencia de Cuenca', description: 'No habrá clases.' },
      { date: '15 de Noviembre', title: 'Entrega de Reportes', description: 'Reunión de padres y maestros para la entrega de calificaciones del primer parcial.' },
    ],
     'Diciembre 2024': [
      { date: '6 de Diciembre', title: 'Feriado - Fundación de Quito', description: 'No habrá clases (solo aplica para Quito).' },
      { date: '20 de Diciembre', title: 'Programa Navideño', description: 'Celebración de la Navidad con toda la comunidad.' },
      { date: '23 de Diciembre - 3 de Enero', title: 'Vacaciones de Fin de Año', description: 'Receso por Navidad y Año Nuevo.' },
    ],
  };

  return (
    <div>
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-12">
        Calendario Escolar
      </h1>
      <div className="max-w-4xl mx-auto">
        {Object.entries(events).map(([month, monthEvents]) => (
          <div key={month} className="mb-12">
            <h2 className="text-2xl font-bold text-blue-800 mb-6 border-b-2 border-blue-200 pb-2">
              {month}
            </h2>
            <div className="space-y-6">
              {monthEvents.map((event) => (
                <div key={event.title} className="flex items-start bg-white p-4 rounded-lg shadow-sm">
                  <div className="text-center w-24 mr-4 flex-shrink-0">
                    <p className="text-xl font-bold text-blue-600">{event.date.split(' ')[0]}</p>
                    <p className="text-sm text-gray-500">{event.date.split(' ').slice(1).join(' ')}</p>
                  </div>
                  <div className="flex-grow">
                    <h3 className="font-semibold text-lg text-gray-800">{event.title}</h3>
                    <p className="text-gray-600">{event.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CalendarPage;
