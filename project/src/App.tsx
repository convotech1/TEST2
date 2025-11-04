import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Linkedin } from 'lucide-react';
import ChatBot from './components/ChatBot';
import Services from './components/Services';
import RotatingLogo from './components/RotatingLogo';
import ContactForm from './components/ContactForm';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <header className="bg-gradient-to-r from-slate-900 to-slate-800 text-white shadow-xl sticky top-0 z-40">
        <div className="container mx-auto px-6 py-4">
          <nav className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <img src="/image.png" alt="Bertrums Installaties" className="h-12 w-auto" />
            </div>
            <div className="hidden md:flex gap-8 items-center">
              <a href="#diensten" className="hover:text-cyan-400 transition-colors font-medium">Diensten</a>
              <a href="#contact" className="hover:text-cyan-400 transition-colors font-medium">Contact</a>
              <a href="#over-ons" className="hover:text-cyan-400 transition-colors font-medium">Over Ons</a>
            </div>
          </nav>
        </div>
      </header>

      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-cyan-900 text-white py-20">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                Uw Partner in <span className="text-cyan-400">Elektra & Energie</span>
              </h1>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Bertrums Installaties verzorgt professionele elektra-installaties, laadpalen en thuisbatterijen in Barendrecht en omgeving. Betrouwbaar, gecertificeerd en toekomstbestendig.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="#contact"
                  className="bg-cyan-500 hover:bg-cyan-600 text-white px-8 py-4 rounded-lg font-semibold transition-all hover:scale-105 shadow-lg"
                >
                  Vraag Offerte Aan
                </a>
                <a
                  href="#diensten"
                  className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-semibold transition-all border border-white/20"
                >
                  Onze Diensten
                </a>
              </div>
            </div>
            <div className="flex justify-center">
              <RotatingLogo />
            </div>
          </div>
        </div>
      </section>

      <Services />

      <section className="bg-gradient-to-br from-cyan-50 to-blue-50 py-20" id="over-ons">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Over Bertrums Installaties
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Bertrums Installaties is gespecialiseerd in elektrotechniek en installaties voor zowel particulieren als zakelijke klanten.
                Wij bieden betrouwbare, veilige en op maat gemaakte elektrische oplossingen, waarbij kwaliteit en persoonlijke service voorop staan.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 md:p-12 shadow-xl mb-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                Onze Missie
              </h3>
              <p className="text-lg text-gray-700 text-center max-w-3xl mx-auto leading-relaxed">
                Het leveren van hoogwaardige elektrotechnische installaties die veiligheid, betrouwbaarheid en
                efficiëntie garanderen voor elke klant. Wij staan voor vakmanschap, innovatie en duurzame oplossingen.
              </p>
            </div>

            <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Waarom Kiezen voor Ons?
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-xl p-8 shadow-lg">
                <div className="w-12 h-12 bg-cyan-500 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-white text-2xl font-bold">✓</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">VCA Gecertificeerd</h3>
                <p className="text-gray-600 leading-relaxed">
                  Ons team beschikt over VCA Vol certificering en werkt volgens de hoogste veiligheidsnormen.
                </p>
              </div>
              <div className="bg-white rounded-xl p-8 shadow-lg">
                <div className="w-12 h-12 bg-cyan-500 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-white text-2xl font-bold">A</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">A-Merk Materialen</h3>
                <p className="text-gray-600 leading-relaxed">
                  Wij gebruiken uitsluitend hoogwaardige A-merk materialen voor duurzame installaties.
                </p>
              </div>
              <div className="bg-white rounded-xl p-8 shadow-lg">
                <div className="w-12 h-12 bg-cyan-500 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-white text-2xl font-bold">⚡</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Toekomstbestendig</h3>
                <p className="text-gray-600 leading-relaxed">
                  Installaties die meegroeien met uw toekomstige energiebehoeften en technologie.
                </p>
              </div>
              <div className="bg-white rounded-xl p-8 shadow-lg">
                <div className="w-12 h-12 bg-cyan-500 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-white text-2xl font-bold">🤝</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Persoonlijke Service</h3>
                <p className="text-gray-600 leading-relaxed">
                  Lokaal bedrijf met korte lijnen en persoonlijk contact gedurende het hele traject.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-900 text-white py-20" id="contact">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold mb-4 text-center">
              Neem Contact Op
            </h2>
            <p className="text-xl text-gray-300 text-center mb-12 max-w-2xl mx-auto">
              Heeft u vragen of wilt u een vrijblijvende offerte? Neem contact met ons op!
            </p>
            <div className="grid lg:grid-cols-2 gap-8 mb-12">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20">
                <h3 className="text-2xl font-bold mb-6">Contactgegevens</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <MapPin className="text-cyan-400 flex-shrink-0" size={24} />
                    <div>
                      <p className="font-semibold mb-1">Locatie</p>
                      <p className="text-gray-300">Barendrecht en omgeving</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Phone className="text-cyan-400 flex-shrink-0" size={24} />
                    <div>
                      <p className="font-semibold mb-1">Telefoon</p>
                      <p className="text-gray-300">Bel voor een afspraak</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Mail className="text-cyan-400 flex-shrink-0" size={24} />
                    <div>
                      <p className="font-semibold mb-1">Email</p>
                      <p className="text-gray-300">info@bertrumsinstallaties.nl</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Clock className="text-cyan-400 flex-shrink-0" size={24} />
                    <div>
                      <p className="font-semibold mb-1">Openingstijden</p>
                      <p className="text-gray-300">Ma-Vr: 08:00 - 17:00</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl p-8 shadow-xl">
                <h3 className="text-2xl font-bold mb-4">Chat met ons!</h3>
                <p className="text-cyan-50 mb-6 leading-relaxed">
                  Heeft u vragen over elektra, laadpalen of thuisbatterijen? Start een chat met onze digitale assistent voor direct advies.
                </p>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 border border-white/30">
                  <p className="text-sm text-cyan-50 mb-2">✓ Direct antwoord op uw vragen</p>
                  <p className="text-sm text-cyan-50 mb-2">✓ Prijsindicaties en advies</p>
                  <p className="text-sm text-cyan-50 mb-2">✓ Afspraak maken voor offerte</p>
                  <p className="text-sm text-cyan-50">✓ Beschikbaar 24/7</p>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <h3 className="text-3xl font-bold mb-8 text-center">Stuur ons een bericht</h3>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-slate-950 text-gray-400 py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <img src="/image.png" alt="Bertrums Installaties" className="h-16 w-auto mb-4" />
              <p className="text-sm leading-relaxed mb-4">
                Uw betrouwbare partner voor elektrotechnische installaties in Barendrecht en omgeving.
              </p>
              <div className="flex gap-4">
                <a href="#" className="hover:text-cyan-400 transition-colors" aria-label="Facebook">
                  <Facebook size={20} />
                </a>
                <a href="#" className="hover:text-cyan-400 transition-colors" aria-label="Instagram">
                  <Instagram size={20} />
                </a>
                <a href="#" className="hover:text-cyan-400 transition-colors" aria-label="LinkedIn">
                  <Linkedin size={20} />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Diensten</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#diensten" className="hover:text-cyan-400 transition-colors">Elektra Installaties</a></li>
                <li><a href="#diensten" className="hover:text-cyan-400 transition-colors">Laadpalen</a></li>
                <li><a href="#diensten" className="hover:text-cyan-400 transition-colors">Thuisbatterijen</a></li>
                <li><a href="#diensten" className="hover:text-cyan-400 transition-colors">Onderhoud & Reparatie</a></li>
                <li><a href="#diensten" className="hover:text-cyan-400 transition-colors">Renovatie & Nieuwbouw</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm">
                <li>Barendrecht en omgeving</li>
                <li>info@bertrumsinstallaties.nl</li>
                <li>Ma-Vr: 08:00 - 17:00</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-sm">&copy; 2025 Bertrums Installaties. Alle rechten voorbehouden.</p>
            <p className="mt-2 text-sm">Erkend installateur | VCA Gecertificeerd | A-Merk Materialen</p>
          </div>
        </div>
      </footer>

      <ChatBot />
    </div>
  );
}

export default App;
