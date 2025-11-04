import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, X, MessageSquare } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Goedemorgen! Ik ben de digitale assistent van Bertrums Installaties. Hoe kan ik u vandaag helpen met elektra, laadpalen of thuisbatterijen?',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes('laadpaal') || lowerMessage.includes('laadpunt')) {
      return 'Dat is een goede vraag! Mag ik eerst een paar dingen vragen om advies te geven dat bij u past?\n\n• Welk type auto heeft u (merk / model)?\n• Hoe ver is de meterkast / stroomvoorziening van de locatie waar de laadpaal komt te staan?\n• Heeft u al een voldoende stopcontact of elektrische aansluiting ter plaatse?\n• In welke plaats woont u (Barendrecht of daar omheen)?\n\nWij werken met merken zoals Zaptec voor betrouwbare laadoplossingen.';
    }

    if (lowerMessage.includes('thuisbatterij') || lowerMessage.includes('batterij')) {
      return 'Een thuisbatterij is een slimme investering! Om u goed te adviseren heb ik wat informatie nodig:\n\n• Wat is uw gemiddeld stroomverbruik per jaar?\n• Heeft u zonnepanelen?\n• Wat is het type woning (vrijstaand, rijtjeshuis, etc.)?\n• Waar bevindt zich uw meterkast?\n\nWij werken met Sessy batterijen, bekend om hun betrouwbaarheid en toekomstbestendigheid.';
    }

    if (lowerMessage.includes('groepenkast') || lowerMessage.includes('meterkast') || lowerMessage.includes('elektra')) {
      return 'Voor elektrische installaties kunnen we u helpen met groepkasten, bedrading, aanpassingen en keuringen. Wat kost een groepenkast vernieuwen hangt af van factoren zoals:\n\n• Aantal groepen\n• Afstanden en bedrading\n• Keuring en certificering\n• Eventuele verzwaring\n\nVoor een gemiddelde woning in Barendrecht kunt u denken aan een prijsindicatie tussen €1.500-€3.500. Wilt u dat ik dit voor uw huis uitwerk? Dan mag ik uw adres, huidige situatie en wensen?';
    }

    if (lowerMessage.includes('prijs') || lowerMessage.includes('kost')) {
      return 'De kosten variëren afhankelijk van uw specifieke situatie. Om u een nauwkeurige offerte te geven, heb ik wat meer informatie nodig:\n\n• Wat voor werkzaamheden heeft u in gedachten?\n• Kunt u wat meer vertellen over uw woning?\n• Waar woont u?\n\nDan kan ik een gerichte prijsindicatie geven. Voor een definitieve offerte plannen we graag een bezoek ter plaatse.';
    }

    if (lowerMessage.includes('barendrecht') || lowerMessage.includes('waar') || lowerMessage.includes('regio')) {
      return 'Wij zijn gevestigd in Barendrecht en bedienen Barendrecht en directe omgeving. Onze ervaren elektriciens kennen de regio goed en kunnen snel ter plaatse zijn voor advies, installatie of noodgevallen.';
    }

    if (lowerMessage.includes('offerte') || lowerMessage.includes('afspraak') || lowerMessage.includes('contact')) {
      return 'Graag! Om een afspraak in te plannen of een offerte op te stellen heb ik de volgende gegevens nodig:\n\n• Uw naam\n• Adres\n• E-mailadres\n• Telefoonnummer\n• Gewenste tijdlijn\n• Korte omschrijving van de werkzaamheden\n\nU kunt deze informatie hier delen of direct contact opnemen via onze website.';
    }

    if (lowerMessage.includes('hallo') || lowerMessage.includes('hey') || lowerMessage.includes('hi') || lowerMessage.includes('goedemorgen') || lowerMessage.includes('goedemiddag')) {
      return 'Goedendag! Fijn dat u contact opneemt met Bertrums Installaties. Ik sta klaar om u te helpen met:\n\n• Elektra installaties & onderhoud\n• Laadpalen voor elektrisch rijden\n• Thuisbatterij systemen\n\nWaar kan ik u mee helpen?';
    }

    if (lowerMessage.includes('certificaat') || lowerMessage.includes('vca') || lowerMessage.includes('erkend')) {
      return 'Bertrums Installaties werkt met erkende en gecertificeerde elektriciens. Ons team heeft VCA Vol certificering en werkt volgens alle veiligheidsnormen. Wij gebruiken uitsluitend A-merk materialen voor betrouwbare en toekomstbestendige installaties.';
    }

    return 'Dat is een interessante vraag. Om u goed te kunnen adviseren wil ik graag wat meer details weten over uw situatie. Kunt u wat meer vertellen over:\n\n• Het type werkzaamheden waar u aan denkt?\n• Uw woning (locatie, type)?\n• Eventuele specifieke wensen of eisen?\n\nOf als het een technisch complexe vraag is, kan ik dit doorzetten naar een van onze elektriciens. Mag ik dan uw contactgegevens noteren zodat iemand persoonlijk contact met u opneemt?';
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const response = generateResponse(input);
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 bg-cyan-500 hover:bg-cyan-600 text-white rounded-full p-4 shadow-lg transition-all hover:scale-110 z-50"
        >
          <MessageSquare size={28} />
        </button>
      )}

      {isOpen && (
        <div className="fixed bottom-6 right-6 w-96 h-[600px] bg-white rounded-lg shadow-2xl flex flex-col z-50 border border-gray-200">
          <div className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white p-4 rounded-t-lg flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-full">
                <Bot size={24} />
              </div>
              <div>
                <h3 className="font-semibold">Bertrums Assistent</h3>
                <p className="text-xs text-cyan-100">Altijd bereikbaar</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="hover:bg-white/20 p-1 rounded transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                  message.role === 'user' ? 'bg-blue-500' : 'bg-cyan-500'
                }`}>
                  {message.role === 'user' ? (
                    <User size={18} className="text-white" />
                  ) : (
                    <Bot size={18} className="text-white" />
                  )}
                </div>
                <div
                  className={`flex-1 rounded-lg p-3 ${
                    message.role === 'user'
                      ? 'bg-blue-500 text-white ml-12'
                      : 'bg-white text-gray-800 mr-12 shadow-sm border border-gray-200'
                  }`}
                >
                  <p className="text-sm whitespace-pre-line leading-relaxed">{message.content}</p>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-cyan-500 flex items-center justify-center">
                  <Bot size={18} className="text-white" />
                </div>
                <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-200">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-4 border-t border-gray-200 bg-white rounded-b-lg">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Typ uw vraag..."
                className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim()}
                className="bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg px-4 py-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send size={20} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
