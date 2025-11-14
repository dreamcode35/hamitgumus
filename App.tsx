import React, { useState, useEffect } from 'react';
import type { Service, Testimonial } from './types';

// SVG Icon Components (defined outside main components to prevent re-creation on render)

const MenuIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
    <line x1="3" y1="12" x2="21" y2="12"></line>
    <line x1="3" y1="6" x2="21" y2="6"></line>
    <line x1="3" y1="18" x2="21" y2="18"></line>
  </svg>
);

const XIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

const TherapyIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 15.24V8.5C9 7.12 10.12 6 11.5 6C12.88 6 14 7.12 14 8.5V10.5C14 11.33 13.33 12 12.5 12H11"/>
        <path d="M12 12H9.5C8.67 12 8 12.67 8 13.5V17.5C8 18.33 8.67 19 9.5 19H12.5C13.33 19 14 18.33 14 17.5V15.74"/>
        <path d="M14 14.5H16.5C17.33 14.5 18 13.83 18 13V10C18 9.17 17.33 8.5 16.5 8.5H14"/>
        <path d="M5.5 10H4C3.17 10 2.5 10.67 2.5 11.5V14.5C2.5 15.33 3.17 16 4 16H5.5"/>
        <circle cx="12" cy="12" r="10"/>
    </svg>
);

const AthleteIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 4V10L19 12L13 14V20"/>
        <path d="M7 12H19"/>
        <circle cx="5" cy="12" r="2"/>
    </svg>
);

const OrthopedicIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4.5 4.5l15 15"/>
        <path d="M12 12l-6 6"/>
        <path d="M21 12l-6 6"/>
        <path d="M12 3l6 6"/>
        <path d="M12 21l-6-6"/>
    </svg>
);

const PilatesIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4.26 10.74C3.48 9.96 3 8.98 3 8c0-2.21 1.79-4 4-4 1.48 0 2.77.8 3.47 2"/>
        <path d="M19.74 13.26c.78.78 1.26 1.76 1.26 2.74 0 2.21-1.79 4-4 4-1.48 0-2.77-.8-3.47-2"/>
        <path d="M6.53 15.47.5 20.5"/>
        <path d="M20.5 3.5 15.47 8.53"/>
        <path d="m8.53 6.53 1.42 1.42"/>
        <path d="M2.05 11.03l-1.42-1.42"/>
        <path d="m14.05 18.02 1.42 1.42"/>
        <path d="m11.03 2.05 1.42-1.42"/>
        <path d="m18.02 14.05 1.42 1.42"/>
        <path d="M3.47 3.47 8.5 8.5"/>
    </svg>
);

const LocationIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
);

const PhoneIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
);

const EmailIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
);

const InstagramIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.584-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.069-1.645-.069-4.85s.011-3.584.069-4.85c.149-3.225 1.664-4.771 4.919-4.919 1.266.058 1.644.07 4.85.07m0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072s3.667-.014 4.947-.072c4.358-.2 6.78-2.618 6.98-6.98.059-1.281.073-1.689.073-4.948s-.014-3.667-.072-4.947c-.2-4.358-2.618-6.78-6.98-6.98C15.667.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z"></path>
    </svg>
);

const QuoteIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 16 16">
        <path d="M12 12a1 1 0 0 0 1-1V8.558a1 1 0 0 0-1-1h-1.388q0-.527.062-1.054.093-.558.31-.992t.558-.67.968-.314q.504 0 .938.156t.734.468l.625-.906q-.5-.469-1.156-.734T12.422 4q-1.562 0-2.672.734t-1.64 2.062q-.527 1.328-.527 2.72v.906h1.438q.656 0 1.078.422t.422 1.078v1a1 1 0 0 0 1 1zm-8 0a1 1 0 0 0 1-1V8.558a1 1 0 0 0-1-1H2.612q0-.527.062-1.054.094-.558.31-.992t.559-.67.968-.314q.504 0 .938.156t.734.468l.625-.906q-.5-.469-1.156-.734T4.422 4Q2.859 4 1.75 4.734T.109 6.8q-.527 1.328-.527 2.72v.906h1.438q.656 0 1.078.422t.422 1.078v1a1 1 0 0 0 1 1z"/>
    </svg>
);


// Page Section Components

const Header: React.FC<{ onLinkClick: () => void }> = ({ onLinkClick }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    const navLinks = [
        { href: '#hakkimda', label: 'Hakkımda' },
        { href: '#hizmetler', label: 'Hizmetler' },
        { href: '#yorumlar', label: 'Yorumlar' },
        { href: '#blog', label: 'Blog' },
        { href: '#iletisim', label: 'İletişim' },
    ];
    
    useEffect(() => {
      const handleScroll = () => {
        setIsScrolled(window.scrollY > 10);
      };
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleMenuToggle = () => setIsOpen(!isOpen);
    const handleLinkClick = () => {
        setIsOpen(false);
        onLinkClick();
    };

    return (
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 shadow-md backdrop-blur-sm' : 'bg-transparent'}`}>
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <a href="#" className="text-2xl font-bold text-brand-dark hover:text-brand-primary transition-colors">
                    Fzt. Hamit Gümüş
                </a>
                <nav className="hidden md:flex items-center space-x-8">
                    {navLinks.map(link => (
                        <a key={link.href} href={link.href} className="text-gray-600 hover:text-brand-primary font-medium transition-colors duration-300">
                            {link.label}
                        </a>
                    ))}
                </nav>
                <a href="#iletisim" className="hidden md:inline-block bg-brand-primary text-white py-2 px-6 rounded-full hover:bg-brand-dark transition-all duration-300 shadow-sm">
                    Randevu Al
                </a>
                <button onClick={handleMenuToggle} className="md:hidden text-brand-dark">
                    {isOpen ? <XIcon className="w-8 h-8"/> : <MenuIcon className="w-8 h-8"/>}
                </button>
            </div>
            {/* Mobile Menu */}
            <div className={`md:hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden bg-white`}>
                <nav className="flex flex-col items-center py-4 space-y-4">
                     {navLinks.map(link => (
                        <a key={link.href} href={link.href} onClick={handleLinkClick} className="text-gray-600 hover:text-brand-primary font-medium transition-colors">
                            {link.label}
                        </a>
                    ))}
                    <a href="#iletisim" onClick={handleLinkClick} className="bg-brand-primary text-white py-2 px-6 rounded-full hover:bg-brand-dark transition-all duration-300 shadow-sm">
                        Randevu Al
                    </a>
                </nav>
            </div>
        </header>
    );
};

const Hero: React.FC = () => (
    <section id="home" className="relative h-screen flex items-center justify-center text-center bg-cover bg-center" style={{backgroundImage: "url('https://picsum.photos/1920/1080?grayscale&blur=1')"}}>
        <div className="absolute inset-0 bg-brand-secondary/70"></div>
        <div className="relative z-10 px-4">
            <h1 className="text-4xl md:text-6xl font-extrabold text-brand-dark mb-4 drop-shadow-md">Fizyoterapist Hamit Gümüş</h1>
            <p className="text-lg md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto">Mersin'de Sağlığınıza Değer Katıyoruz: Uzman Dokunuşlarla Ağrılarınıza Son Verin</p>
            <a href="#hizmetler" className="bg-brand-primary text-white py-3 px-8 rounded-full text-lg font-semibold hover:bg-brand-dark transition-all duration-300 shadow-lg transform hover:scale-105">
                Hizmetlerimizi Keşfedin
            </a>
        </div>
    </section>
);


const About: React.FC = () => (
    <section id="hakkimda" className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
             <div className="flex justify-center md:order-2">
                <img src="https://images.unsplash.com/photo-1622253692010-333f2da60710?q=80&w=800&h=900&fit=crop" alt="Fizyoterapist Hamit Gümüş" className="rounded-lg shadow-2xl w-full max-w-sm h-[500px] object-cover object-top" />
            </div>
            <div className="text-center md:text-left md:order-1">
                <h2 className="text-sm font-bold uppercase text-brand-primary tracking-wider mb-2">Hakkımda</h2>
                <h3 className="text-3xl md:text-4xl font-bold text-brand-dark mb-6">Fzt. Hamit Gümüş</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                   Başkent Üniversitesi Fizyoterapi ve Rehabilitasyon bölümünden 2020 yılında mezun oldum. Eğitim hayatım ve sonrasında, insan vücuduna ve hareket sistemine olan ilgimle manuel terapi, kuru iğneleme, kinezyolojik bantlama gibi birçok alanda kendimi geliştirdim.
                </p>
                <p className="text-gray-600 leading-relaxed">
                   Amacım, her hastama kanıta dayalı ve kişiye özel tedavi yaklaşımları sunarak onların ağrısız bir yaşama kavuşmalarını sağlamak ve yaşam kalitelerini en üst seviyeye çıkarmaktır. Mersin'de sizlere hizmet vermekten mutluluk duyuyorum.
                </p>
            </div>
        </div>
    </section>
);

const ServiceCard: React.FC<{ service: Service }> = ({ service }) => (
    <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 text-center">
        <div className="mx-auto bg-brand-light text-brand-primary w-20 h-20 rounded-full flex items-center justify-center mb-6">
            {service.icon}
        </div>
        <h4 className="text-xl font-bold text-brand-dark mb-3">{service.title}</h4>
        <p className="text-gray-600 leading-relaxed">{service.description}</p>
    </div>
);


const Services: React.FC = () => {
    const servicesData: Service[] = [
        {
            icon: <TherapyIcon className="w-10 h-10" />,
            title: 'Manuel Terapi',
            description: 'Eklem ve kas problemlerini elle uygulanan özel tekniklerle tedavi ederek ağrıyı azaltır ve hareket kabiliyetini artırır.'
        },
        {
            icon: <AthleteIcon className="w-10 h-10" />,
            title: 'Sporcu Rehabilitasyonu',
            description: 'Spor yaralanmalarının tedavisi, önlenmesi ve sporcuların en kısa sürede sahalara dönmesi için kişiye özel programlar.'
        },
        {
            icon: <OrthopedicIcon className="w-10 h-10" />,
            title: 'Ortopedik Rehabilitasyon',
            description: 'Kırık, çıkık, bağ yaralanmaları ve ameliyat sonrası dönemde fonksiyonel iyileşmeyi hızlandıran tedavi yaklaşımları.'
        },
        {
            icon: <PilatesIcon className="w-10 h-10" />,
            title: 'Klinik Pilates',
            description: 'Vücut duruşunu düzeltmek, esnekliği artırmak ve merkez (core) bölgesini güçlendirmek için kişiye özel egzersizler.'
        }
    ];

    return (
        <section id="hizmetler" className="py-20 md:py-32 bg-brand-secondary">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-sm font-bold uppercase text-brand-primary tracking-wider mb-2">Hizmetlerimiz</h2>
                    <h3 className="text-3xl md:text-4xl font-bold text-brand-dark">Size Özel Tedavi Yöntemleri</h3>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {servicesData.map((service, index) => (
                        <ServiceCard key={index} service={service} />
                    ))}
                </div>
            </div>
        </section>
    );
};

const TestimonialCard: React.FC<{ testimonial: Testimonial }> = ({ testimonial }) => (
    <div className="bg-white p-8 rounded-xl shadow-lg text-center flex flex-col">
        <QuoteIcon className="w-10 h-10 text-brand-light mx-auto mb-4" />
        <p className="text-gray-600 italic mb-6 flex-grow">"{testimonial.quote}"</p>
        <div>
            <h4 className="font-bold text-brand-dark">{testimonial.author}</h4>
            <p className="text-sm text-gray-500">{testimonial.role}</p>
        </div>
    </div>
);

const Testimonials: React.FC = () => {
    const testimonialsData: Testimonial[] = [
        {
            quote: 'Yıllardır çektiğim bel ağrılarım Hamit Bey sayesinde son buldu. Manuel terapi seansları ve verdiği egzersizlerle hayat kalitem inanılmaz arttı. Kendisine minnettarım.',
            author: 'Ayşe Yılmaz',
            role: 'Kronik Bel Ağrısı Hastası'
        },
        {
            quote: 'Futbol oynarken yaşadığım diz sakatlığı sonrası rehabilitasyon sürecimi Hamit Bey ile yürüttük. Profesyonelliği ve motive edici yaklaşımıyla sahalara eskisinden daha güçlü döndüm.',
            author: 'Mehmet Kaya',
            role: 'Amatör Sporcu'
        },
        {
            quote: 'Masa başı işimden kaynaklanan duruş bozukluğum ve boyun ağrılarım için başvurdum. Klinik pilates seansları hem ağrılarımı geçirdi hem de daha enerjik hissetmemi sağladı.',
            author: 'Elif Öztürk',
            role: 'Yazılım Geliştirici'
        }
    ];
    
    return (
        <section id="yorumlar" className="py-20 md:py-32 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-sm font-bold uppercase text-brand-primary tracking-wider mb-2">Hasta Yorumları</h2>
                    <h3 className="text-3xl md:text-4xl font-bold text-brand-dark">Hastalarımız Ne Diyor?</h3>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonialsData.map((testimonial, index) => (
                        <TestimonialCard key={index} testimonial={testimonial} />
                    ))}
                </div>
            </div>
        </section>
    );
};

const Blog: React.FC = () => (
    <section id="blog" className="py-20 md:py-32 bg-brand-secondary">
        <div className="container mx-auto px-6">
            <div className="text-center mb-16">
                <h2 className="text-sm font-bold uppercase text-brand-primary tracking-wider mb-2">Blog & Makaleler</h2>
                <h3 className="text-3xl md:text-4xl font-bold text-brand-dark">Sağlıklı Yaşam İçin İpuçları</h3>
            </div>
            <div className="bg-white rounded-xl shadow-lg overflow-hidden p-8 md:p-12">
                <div className="grid md:grid-cols-3 gap-8 items-center">
                    <div className="md:col-span-1">
                         <img src="https://images.unsplash.com/photo-1552196563-55cd4e45efb3?q=80&w=800&auto=format&fit=crop" alt="Egzersiz yapan kadın" className="rounded-lg shadow-md w-full h-full object-cover"/>
                    </div>
                    <div className="md:col-span-2">
                        <h4 className="text-2xl font-bold text-brand-dark mb-4">Bel Ağrısı İçin Evde Yapılabilecek Egzersizler</h4>
                        <p className="text-gray-600 mb-6">
                            Bel ağrısı, günümüzde birçok insanın karşılaştığı yaygın bir sorundur. İşte evde kolayca uygulayabileceğiniz, belinizi rahatlatacak ve güçlendirecek birkaç basit egzersiz:
                        </p>
                        <ul className="space-y-4 text-gray-700">
                            <li><strong>1. Kedi-Deve Egzersizi:</strong> Emekleme pozisyonunda, sırtınızı önce yukarı doğru yuvarlayın (kedi), ardından aşağı doğru çukurlaştırın (deve). Bu hareket omurganızı esnetir.</li>
                            <li><strong>2. Köprü Kurma:</strong> Sırt üstü yatarken dizlerinizi bükün. Kalçanızı yavaşça yerden kaldırıp indirin. Bu, bel ve kalça kaslarınızı güçlendirir.</li>
                            <li><strong>3. Dizleri Göğüse Çekme:</strong> Sırt üstü yatarken bir veya iki dizinizi birden göğsünüze doğru çekerek belinizdeki gerginliği azaltın.</li>
                        </ul>
                        <p className="text-sm text-gray-500 mt-6">
                            *Not: Herhangi bir egzersize başlamadan önce bir uzmana danışmanız önemlidir. Ağrı hissederseniz egzersizi durdurun.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </section>
);


const Contact: React.FC = () => (
    <section id="iletisim" className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-6">
            <div className="text-center mb-16">
                <h2 className="text-sm font-bold uppercase text-brand-primary tracking-wider mb-2">İletişim</h2>
                <h3 className="text-3xl md:text-4xl font-bold text-brand-dark">Bize Ulaşın</h3>
                <p className="text-gray-600 mt-4 max-w-2xl mx-auto">Randevu almak veya sorularınız için aşağıdaki bilgilerden bize ulaşabilirsiniz.</p>
            </div>
            <div className="grid lg:grid-cols-3 gap-12">
                <div className="lg:col-span-1 space-y-8">
                    <div className="flex items-start space-x-4">
                        <div className="bg-brand-light text-brand-primary p-4 rounded-full">
                            <LocationIcon className="w-6 h-6" />
                        </div>
                        <div>
                            <h4 className="text-lg font-semibold text-brand-dark">Adres</h4>
                            <p className="text-gray-600">Gazi Mahallesi, 1312. Sk. No:12, <br/>Yenişehir/Mersin, Türkiye</p>
                        </div>
                    </div>
                    <div className="flex items-start space-x-4">
                        <div className="bg-brand-light text-brand-primary p-4 rounded-full">
                             <PhoneIcon className="w-6 h-6" />
                        </div>
                        <div>
                            <h4 className="text-lg font-semibold text-brand-dark">Telefon</h4>
                            <a href="tel:+905379709645" className="text-gray-600 hover:text-brand-primary transition-colors">+90 537 970 96 45</a>
                        </div>
                    </div>
                     <div className="flex items-start space-x-4">
                        <div className="bg-brand-light text-brand-primary p-4 rounded-full">
                             <EmailIcon className="w-6 h-6" />
                        </div>
                        <div>
                            <h4 className="text-lg font-semibold text-brand-dark">E-posta</h4>
                             <a href="mailto:info@hamitgumus.com" className="text-gray-600 hover:text-brand-primary transition-colors">info@hamitgumus.com</a>
                        </div>
                    </div>
                </div>
                <div className="lg:col-span-2">
                    <div className="w-full h-80 md:h-full rounded-lg shadow-lg overflow-hidden">
                        <iframe 
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d102148.2612745771!2d34.52832847526733!3d36.80430641215444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1527f4a4c039239d%3A0x133286829f06434d!2sMersin%2C%20Akdeniz%2FMersin!5e0!3m2!1str!2str!4v1684321098765!5m2!1str!2str" 
                            width="100%" 
                            height="100%" 
                            style={{border:0}} 
                            allowFullScreen={true}
                            loading="lazy" 
                            referrerPolicy="no-referrer-when-downgrade">
                        </iframe>
                    </div>
                </div>
            </div>
        </div>
    </section>
);


const Footer: React.FC = () => (
    <footer className="bg-brand-dark text-white">
        <div className="container mx-auto px-6 py-8 text-center">
            <div className="flex justify-center items-center mb-4">
                <a href="https://www.instagram.com/fizyoterapisthamitgumus/" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors">
                    <InstagramIcon className="w-6 h-6" />
                    <span>@fizyoterapisthamitgumus</span>
                </a>
            </div>
            <p>&copy; {new Date().getFullYear()} Fizyoterapist Hamit Gümüş. Tüm Hakları Saklıdır.</p>
            <p className="text-sm text-gray-400 mt-2">Mersin, Türkiye</p>
        </div>
    </footer>
);


export default function App() {
  const handleLinkClick = () => {
    // This function can be used for any logic needed when a nav link is clicked.
    // For now, it's just to satisfy the prop requirement.
  };

  return (
    <>
      <Header onLinkClick={handleLinkClick} />
      <main>
        <Hero />
        <About />
        <Services />
        <Testimonials />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
