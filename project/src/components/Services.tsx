import { Zap, Battery, Plug, Home, Wrench, Building2, Lightbulb, Shield, Leaf } from 'lucide-react';

export default function Services() {
  const mainServices = [
    {
      icon: Zap,
      title: 'Elektra Installaties',
      description: 'Professionele elektrische installaties voor woningen en bedrijven.',
      features: [
        'Groepkasten & bedrading',
        'Inspecties & keuringen',
        'Renovatie & uitbreiding',
        'Erkende installateurs'
      ],
      color: 'from-yellow-400 to-orange-500'
    },
    {
      icon: Plug,
      title: 'Laadpalen',
      description: 'Slimme laadoplossingen voor uw elektrische auto. Advies, installatie en onderhoud.',
      features: [
        'Zaptec laadpalen',
        'Installatie op maat',
        'Smart charging',
        'Subsidie advies'
      ],
      color: 'from-cyan-400 to-blue-500'
    },
    {
      icon: Battery,
      title: 'Thuisbatterijen',
      description: 'Energieopslag voor maximale onafhankelijkheid. Bespaar op uw energierekening.',
      features: [
        'Sessy batterijsystemen',
        'Zonnepaneel integratie',
        'Kostenbesparing',
        'Toekomstbestendig'
      ],
      color: 'from-green-400 to-emerald-500'
    }
  ];

  const detailedServices = [
    {
      icon: Home,
      title: 'Particuliere Installaties',
      description: 'Complete elektrische oplossingen voor uw woning, van klein tot groot.'
    },
    {
      icon: Building2,
      title: 'Zakelijke Projecten',
      description: 'Professionele installaties voor bedrijven, kantoren en commerciële ruimtes.'
    },
    {
      icon: Wrench,
      title: 'Onderhoud & Reparaties',
      description: 'Snelle en betrouwbare service voor storingen en preventief onderhoud.'
    },
    {
      icon: Building2,
      title: 'Renovatie & Nieuwbouw',
      description: 'Volledige elektrotechnische oplossingen voor nieuwbouw- en renovatieprojecten.'
    },
    {
      icon: Lightbulb,
      title: 'Verlichtingsinstallaties',
      description: 'Moderne verlichtingsoplossingen voor binnen en buiten, inclusief LED.'
    },
    {
      icon: Shield,
      title: 'Veiligheid & Beveiliging',
      description: 'Beveiligingssystemen en veiligheidsoplossingen voor uw woning of bedrijf.'
    }
  ];

  return (
    <section className="py-20 bg-white" id="diensten">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Onze Diensten
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Specialist in elektra, laadpalen en thuisbatterijen voor Barendrecht en omgeving
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {mainServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group hover:-translate-y-2"
              >
                <div className={`h-2 bg-gradient-to-r ${service.color}`}></div>
                <div className="p-8">
                  <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon size={32} className="text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-gray-700">
                        <span className={`w-2 h-2 bg-gradient-to-r ${service.color} rounded-full mr-3`}></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-gradient-to-br from-slate-50 to-gray-100 rounded-2xl p-12">
          <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Alle Elektrotechnische Diensten
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {detailedServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-all duration-300 group"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Icon size={24} className="text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-2">{service.title}</h4>
                      <p className="text-sm text-gray-600 leading-relaxed">{service.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
