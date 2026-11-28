/* Original translation controller, extended for per-page routes. */
const WEBSITE_TRANSLATIONS = {
  "en": {
    "general.skipContent": "Skip to main content",
    "general.scheduleTour": "Ask About Care",
    "general.call": "Call",
    "general.location": "Clinton, Massachusetts",
    "visit.schedule": "Ask About Care",
    "visit.advance": "Tell us what schedule and care your family needs.",
    "visit.attention": "Start a conversation with Luciene about care for your child.",
    "contact.text": "Text Luciene",
    "contact.call": "Call Us",
    "contact.scheduleOnline": "Ask About Care",
    "header.companyName": "Espaço dos Anjos",
    "header.navigationLabel": "Main navigation",
    "header.businessType": "Child Care",
    "header.home": "Home",
    "header.about": "About",
    "header.program": "Our Program",
    "header.space": "Our Space",
    "header.call": "Call (774) 232-8156",
    "header.city": "Clinton, Massachusetts",
    "header.cta": "Ask About Care",
    "header.languageSelector": "Select website language",
    "header.languageEnglish": "English",
    "header.languagePortuguese": "Portuguese",
    "header.languageSpanish": "Spanish",
    "header.openMenu": "Open navigation menu",
    "header.closeMenu": "Close navigation menu",
    "hero.eyebrow": "Licensed Family Child Care in Clinton, MA",
    "hero.title": "A caring place for your child to learn, play and grow.",
    "hero.description": "Personal attention, playful learning and familiar routines for children ages 6 months to 5 years. A welcoming home right here in Clinton.",
    "hero.primaryButton": "Ask About Availability",
    "hero.secondaryButton": "Explore Our Program",
    "hero.license": "Small-Group Attention",
    "hero.ages": "Meals Included",
    "hero.hours": "Early Learning Activities",
    "hero.slideOne": "A safe and welcoming space created for little discoveries.",
    "hero.slideTwo": "Learning through play, creativity, and daily experiences.",
    "hero.slideThree": "Meals and routines prepared with care and attention.",
    "hero.slideFour": "A loving educator dedicated to every child's development.",
    "trust.ariaLabel": "Child care information",
    "trust.eyebrow": "Trusted family child care",
    "trust.title": "Licensed care families can feel confident about.",
    "trust.licenseTitle": "EEC Licensed",
    "trust.licenseText": "Licensed family child care",
    "trust.agesTitle": "Ages 6 Months to 5 Years",
    "trust.agesText": "Care for infants and young children",
    "trust.voucherTitle": "We Accept Child Care Vouchers",
    "trust.voucherText": "Massachusetts child care assistance accepted",
    "trust.bookingTitle": "Simple First Step",
    "trust.bookingText": "Tell us what your family needs",
    "bulletin.badge": "Getting Started",
    "bulletin.eyebrow": "Child care in Clinton",
    "bulletin.item1.title": "Tell us what your child needs",
    "bulletin.item1.text": "Share your child's age, preferred start date and the schedule you need.",
    "bulletin.item2.title": "Talk with Luciene",
    "bulletin.item2.text": "We'll review availability and answer your questions about daily care.",
    "bulletin.item3.title": "Get to know our space",
    "bulletin.item3.text": "If the care fits your family's needs, we can arrange a visit together.",
    "bulletin.button": "Ask About Availability",
    "bulletin.note": "Contact us to learn more about availability and child care vouchers.",
    "visualStory.eyebrow": "Designed with care",
    "visualStory.title": "A space created for little minds and big discoveries.",
    "visualStory.description": "Every detail is designed to support learning, comfort, creativity and meaningful childhood experiences.",
    "visualStory.featureOne": "Learning through play",
    "visualStory.featureTwo": "Meals prepared with care",
    "visualStory.featureThree": "Individual attention",
    "visualStory.featureFour": "Familiar daily routines",
    "programs.eyebrow": "OUR PROGRAMS",
    "programs.title": "Learning through play, creativity and discovery.",
    "programs.description": "Every activity is thoughtfully designed to encourage confidence, curiosity and meaningful childhood development.",
    "programs.cardOneTitle": "Early Learning",
    "programs.cardOneText": "Letters, numbers and language introduced through fun, age-appropriate activities.",
    "programs.cardTwoTitle": "Arts & Crafts",
    "programs.cardTwoText": "Daily creative projects that inspire imagination, expression and confidence.",
    "programs.cardThreeTitle": "Problem Solving",
    "programs.cardThreeText": "Games and activities that strengthen memory, reasoning and critical thinking.",
    "programs.cardFourTitle": "Outdoor Play",
    "programs.cardFourText": "Safe outdoor experiences that encourage movement, exploration and healthy development.",
    "programs.cardFiveTitle": "Social Skills",
    "programs.cardFiveText": "Children learn kindness, sharing, teamwork and respect every day.",
    "programs.cardSixTitle": "Music & Movement",
    "programs.cardSixText": "Songs, dancing and movement activities that make learning joyful.",
    "routine.eyebrow": "DAILY ROUTINE",
    "routine.title": "A balanced day filled with learning, play and care.",
    "routine.description": "Every day follows a consistent routine that helps children feel safe, confident and excited to learn through hands-on experiences.",
    "routine.item1.title": "Welcome & Arrival",
    "routine.item1.text": "Children arrive, settle in and enjoy a calm start to the day.",
    "routine.item2.title": "Free Play",
    "routine.item2.text": "Children explore, socialize and choose age-appropriate activities.",
    "routine.item3.title": "Morning Snack",
    "routine.item3.text": "Hand washing followed by a healthy morning snack.",
    "routine.item4.title": "Circle Time",
    "routine.item4.text": "Songs, stories, calendar, language and group learning activities.",
    "routine.item5.title": "Learning Activities",
    "routine.item5.text": "Hands-on educational activities including arts, crafts, letters and numbers.",
    "routine.item6.title": "Outdoor Play",
    "routine.item6.text": "Outdoor activities that encourage movement, exploration and teamwork.",
    "routine.item7.title": "Lunch Time",
    "routine.item7.text": "Hand washing followed by a nutritious homemade lunch.",
    "routine.item8.title": "Brush Teeth",
    "routine.item8.text": "Children practice healthy hygiene habits after lunch.",
    "routine.item9.title": "Nap & Quiet Time",
    "routine.item9.text": "Rest time helps children recharge for the afternoon.",
    "routine.item10.title": "Afternoon Snack",
    "routine.item10.text": "Healthy snacks shared together before afternoon activities.",
    "routine.item11.title": "Music & Movement",
    "routine.item11.text": "Music, dancing and movement activities that encourage confidence and coordination.",
    "routine.item12.title": "Goodbye & Pick-up",
    "routine.item12.text": "Children prepare to go home after a fun and enriching day.",
    "learning.eyebrow": "HOW CHILDREN LEARN",
    "learning.title": "Real Learning. Real Play. Real Childhood.",
    "learning.description": "We believe children learn best through hands-on activities, creativity, movement and meaningful interactions in a safe and nurturing environment.",
    "learning.item1.title": "Hands-on Learning",
    "learning.item1.text": "Art, crafts, sensory activities and educational games that inspire curiosity and creativity.",
    "learning.item2.title": "Stories & Language",
    "learning.item2.text": "Books, songs and conversations that build communication, vocabulary and early literacy skills.",
    "learning.item3.title": "Outdoor Play",
    "learning.item3.text": "Daily outdoor activities that encourage movement, exploration and teamwork.",
    "learning.item4.title": "Screen-Free Learning",
    "learning.item4.text": "Children spend their day learning through play, creativity and meaningful interactions instead of screen time.",
    "meals.imageAlt": "Healthy meals prepared for children",
    "meals.eyebrow": "Healthy Nutrition",
    "meals.title": "Fresh meals prepared with care every day.",
    "meals.description": "Homemade meals, fresh fruit and healthy snacks are part of our daily care. Discover how mealtimes fit into your child’s day.",
    "meals.item1.title": "Fresh Fruits Daily",
    "meals.item1.text": "Seasonal fruits served every day.",
    "meals.item2.title": "Homemade Meals",
    "meals.item2.text": "Balanced lunches prepared with care.",
    "meals.item3.title": "Healthy Snacks",
    "meals.item3.text": "Nutritious options between activities.",
    "meals.item4.title": "Hydration Throughout the Day",
    "meals.item4.text": "Water is always available for children.",
    "meals.quote": "Healthy eating supports healthy minds, active bodies and happy childhoods.",
    "space.eyebrow": "OUR SPACE",
    "space.title": "A place designed for curiosity, creativity and happy childhoods.",
    "space.description": "Every room has been thoughtfully prepared to provide a safe, organized and inspiring environment where children feel comfortable learning and growing every day.",
    "space.card1.alt": "Reading Corner",
    "space.card1.title": "Reading Corner",
    "space.card1.text": "Cozy spaces that encourage imagination, language and early literacy.",
    "space.card2.alt": "Arts and Crafts",
    "space.card2.title": "Arts & Crafts",
    "space.card2.text": "Daily creative activities that inspire confidence and self-expression.",
    "space.card3.alt": "Learning Room",
    "space.card3.title": "Learning Room",
    "space.card3.text": "Bright, organized classrooms created for discovery and daily learning.",
    "space.card4.alt": "Outdoor Playground",
    "space.card4.title": "Outdoor Playground",
    "space.card4.text": "Safe outdoor areas where children explore, play and build friendships.",
    "space.card5.alt": "Meal Area",
    "space.card5.title": "Meal Area",
    "space.card5.text": "Clean dining spaces where healthy meals are shared together every day.",
    "space.card6.alt": "Rest Area",
    "space.card6.title": "Rest Area",
    "space.card6.text": "Peaceful environments designed for rest and quiet moments.",
    "space.footer.text": "Want to see more of our daily activities?",
    "space.footer.button": "📷 See More on Instagram",
    "educator.imageAlt": "Luciene Ribeiro",
    "educator.eyebrow": "Meet Your Child's Teacher",
    "educator.title": "Caring for every child like family.",
    "educator.description": "Hi! I'm Luciene, owner of Espaço dos Anjos Child Care. My mission is to create a safe, loving and educational environment where every child feels respected, supported and encouraged to learn through play.",
    "educator.feature1": "Licensed Family Child Care",
    "educator.feature2": "Pedagogy Degree",
    "educator.feature3": "Personal Attention",
    "educator.feature4": "Small Group Learning",
    "educator.quote": "Every child deserves a place where they feel safe, loved and excited to learn.",
    "googleProfile.eyebrow": "Our Google Profile",
    "googleProfile.title": "Find Espaço dos Anjos on Google.",
    "googleProfile.description": "View our location, contact details and business information directly on Google.",
    "googleProfile.location": "Clinton, Massachusetts",
    "googleProfile.button": "View Our Google Profile →",
    "localArea.eyebrow": "Near Clinton",
    "localArea.title": "A convenient child care option for nearby families.",
    "localArea.description": "Located in Clinton, Espaço dos Anjos welcomes families from surrounding communities within approximately 10 miles.",
    "localArea.listTitle": "Nearby communities",
    "tour.eyebrow": "Your Next Step",
    "tour.title": "Looking for child care in Clinton?",
    "tour.description": "Tell us your child's age, preferred start date and the schedule you need. Luciene will follow up to discuss availability and answer your questions.",
    "tour.item1": "Share a few details about your child",
    "tour.item2": "Talk with Luciene about your needs",
    "tour.item3": "Arrange a visit together",
    "tour.card.badge": "A Personal First Step",
    "tour.card.title": "Let's find the right care for your family.",
    "tour.card.subtitle": "Start with a short request, or text Luciene if you have a question first.",
    "tour.phone": "Phone",
    "tour.email": "Email",
    "tour.location": "Location",
    "tour.locationValue": "Clinton, Massachusetts",
    "tour.hours": "Hours",
    "tour.days": "Monday – Friday",
    "tour.booking.label": "Available 24/7",
    "tour.booking.title": "Start Your Family Request",
    "tour.booking.text": "Answer a few quick questions about your family's care needs.",
    "tour.booking.button": "Ask About Availability",
    "tour.footer": "Availability and visits are confirmed directly with Luciene.",
    "footer.description": "Providing a safe, loving and inspiring environment where children learn, play and grow every day.",
    "footer.instagram": "Instagram",
    "footer.navigation": "Navigation",
    "footer.home": "Home",
    "footer.about": "About",
    "footer.programs": "Programs",
    "footer.reviews": "Google Profile",
    "footer.contact": "Contact",
    "footer.contactTitle": "Contact",
    "footer.phone": "Phone",
    "footer.email": "Email",
    "footer.address": "Address",
    "footer.hours": "Hours",
    "footer.days": "Monday –Friday",
    "footer.legal": "Legal",
    "footer.privacy": "Privacy Policy",
    "footer.terms": "Terms of Service",
    "footer.copyright": "© 2026 Espaço dos Anjos Child Care. All Rights Reserved.",
    "footer.designed": "Designed by",
    "header.request": "Family Request",
    "footer.space": "Our Space",
    "footer.meals": "Meals Included",
    "footer.request": "Family Request",
    "bulletin.title": "Let's talk about your child's care."
  },
  "pt": {
    "general.skipContent": "Ir para o conteúdo principal",
    "general.scheduleTour": "Consultar Atendimento",
    "general.call": "Ligar",
    "general.location": "Clinton, Massachusetts",
    "visit.schedule": "Consultar Atendimento",
    "visit.advance": "Conte qual horário e tipo de cuidado sua família precisa.",
    "visit.attention": "Comece uma conversa com Luciene sobre o cuidado do seu filho.",
    "contact.text": "Mensagem para Luciene",
    "contact.call": "Ligar",
    "contact.scheduleOnline": "Consultar Atendimento",
    "header.companyName": "Espaço dos Anjos",
    "header.navigationLabel": "Navegação principal",
    "header.businessType": "Creche",
    "header.home": "Início",
    "header.about": "Sobre",
    "header.program": "Nosso Programa",
    "header.space": "Nosso Espaço",
    "header.call": "Ligar (774) 232-8156",
    "header.city": "Clinton, Massachusetts",
    "header.cta": "Consultar Atendimento",
    "header.languageSelector": "Selecionar idioma do site",
    "header.languageEnglish": "Inglês",
    "header.languagePortuguese": "Português",
    "header.languageSpanish": "Espanhol",
    "header.openMenu": "Abrir menu de navegação",
    "header.closeMenu": "Fechar menu de navegação",
    "hero.eyebrow": "Creche Familiar Licenciada em Clinton, MA",
    "hero.title": "Um lugar acolhedor para seu filho aprender, brincar e crescer.",
    "hero.description": "Atenção de perto, aprendizado com brincadeiras e uma rotina acolhedora para crianças de 6 meses a 5 anos. Um ambiente familiar aqui em Clinton.",
    "hero.primaryButton": "Consultar Disponibilidade",
    "hero.secondaryButton": "Conheça Nosso Programa",
    "hero.license": "Atenção em Pequenos Grupos",
    "hero.ages": "Refeições Inclusas",
    "hero.hours": "Atividades de Aprendizagem Infantil",
    "hero.slideOne": "Um ambiente seguro e acolhedor criado para as primeiras descobertas.",
    "hero.slideTwo": "Aprendizado por meio de brincadeiras, criatividade e experiências diárias.",
    "hero.slideThree": "Refeições e rotinas preparadas com carinho e atenção.",
    "hero.slideFour": "Uma educadora dedicada ao desenvolvimento de cada criança.",
    "trust.ariaLabel": "Informações sobre a creche",
    "trust.eyebrow": "Creche familiar de confiança",
    "trust.title": "Um cuidado licenciado em que as famílias podem confiar.",
    "trust.licenseTitle": "Licenciada pelo EEC",
    "trust.licenseText": "Creche familiar licenciada",
    "trust.agesTitle": "Crianças de 6 meses a 5 anos",
    "trust.agesText": "Cuidado para bebês e crianças pequenas",
    "trust.voucherTitle": "Aceitamos Voucher",
    "trust.voucherText": "Programa de assistência infantil de Massachusetts",
    "trust.bookingTitle": "Primeiro Passo Simples",
    "trust.bookingText": "Conte para nós o que sua família precisa",
    "bulletin.badge": "Primeiros Passos",
    "bulletin.eyebrow": "Cuidado infantil em Clinton",
    "bulletin.item1.title": "Conte o que seu filho precisa",
    "bulletin.item1.text": "Informe a idade, quando deseja começar e os dias e horários de que precisa.",
    "bulletin.item2.title": "Converse com Luciene",
    "bulletin.item2.text": "Vamos conferir a disponibilidade e responder às suas dúvidas sobre o dia a dia.",
    "bulletin.item3.title": "Conheça nosso espaço",
    "bulletin.item3.text": "Se o atendimento combinar com as necessidades da sua família, podemos organizar uma visita.",
    "bulletin.button": "Consultar Disponibilidade",
    "bulletin.note": "Entre em contato para saber mais sobre as vagas e os Child Care Vouchers.",
    "visualStory.eyebrow": "Criado com carinho",
    "visualStory.title": "Um espaço criado para pequenas mentes e grandes descobertas.",
    "visualStory.description": "Cada detalhe foi pensado para apoiar o aprendizado, o conforto, a criatividade e experiências importantes na infância.",
    "visualStory.featureOne": "Aprendizado por meio de brincadeiras",
    "visualStory.featureTwo": "Refeições preparadas com carinho",
    "visualStory.featureThree": "Atenção individual",
    "visualStory.featureFour": "Uma rotina acolhedora",
    "programs.eyebrow": "NOSSOS PROGRAMAS",
    "programs.title": "Aprendizado por meio de brincadeiras, criatividade e descobertas.",
    "programs.description": "Cada atividade é planejada com cuidado para incentivar a confiança, a curiosidade e um desenvolvimento infantil significativo.",
    "programs.cardOneTitle": "Aprendizado Inicial",
    "programs.cardOneText": "Letras, números e linguagem apresentados de forma divertida e adequada para cada idade.",
    "programs.cardTwoTitle": "Artes e Trabalhos Manuais",
    "programs.cardTwoText": "Projetos criativos diários que estimulam a imaginação, a expressão e a confiança.",
    "programs.cardThreeTitle": "Resolução de Problemas",
    "programs.cardThreeText": "Jogos e atividades que fortalecem a memória, o raciocínio e o pensamento crítico.",
    "programs.cardFourTitle": "Brincadeiras ao Ar Livre",
    "programs.cardFourText": "Experiências seguras ao ar livre que incentivam o movimento, a exploração e o desenvolvimento saudável.",
    "programs.cardFiveTitle": "Habilidades Sociais",
    "programs.cardFiveText": "As crianças aprendem gentileza, compartilhamento, trabalho em equipe e respeito todos os dias.",
    "programs.cardSixTitle": "Música e Movimento",
    "programs.cardSixText": "Músicas, danças e atividades de movimento que tornam o aprendizado mais alegre.",
    "routine.eyebrow": "ROTINA DIÁRIA",
    "routine.title": "Um dia equilibrado, repleto de aprendizado, brincadeiras e cuidado.",
    "routine.description": "Todos os dias seguem uma rotina consistente que ajuda as crianças a se sentirem seguras, confiantes e animadas para aprender por meio de experiências práticas.",
    "routine.item1.title": "Boas-vindas e Chegada",
    "routine.item1.text": "As crianças chegam, se acomodam e começam o dia de forma tranquila.",
    "routine.item2.title": "Brincadeira Livre",
    "routine.item2.text": "As crianças exploram, socializam e escolhem atividades adequadas para sua idade.",
    "routine.item3.title": "Lanche da Manhã",
    "routine.item3.text": "Lavagem das mãos seguida de um lanche saudável.",
    "routine.item4.title": "Hora da Roda",
    "routine.item4.text": "Músicas, histórias, calendário, linguagem e atividades em grupo.",
    "routine.item5.title": "Atividades de Aprendizagem",
    "routine.item5.text": "Atividades educativas práticas com artes, trabalhos manuais, letras e números.",
    "routine.item6.title": "Brincadeiras ao Ar Livre",
    "routine.item6.text": "Atividades ao ar livre que incentivam movimento, exploração e trabalho em equipe.",
    "routine.item7.title": "Hora do Almoço",
    "routine.item7.text": "Lavagem das mãos seguida de um almoço caseiro e nutritivo.",
    "routine.item8.title": "Escovar os Dentes",
    "routine.item8.text": "As crianças praticam hábitos saudáveis de higiene após o almoço.",
    "routine.item9.title": "Soneca e Momento de Descanso",
    "routine.item9.text": "O descanso ajuda as crianças a recuperarem as energias para a tarde.",
    "routine.item10.title": "Lanche da Tarde",
    "routine.item10.text": "Um lanche saudável compartilhado antes das atividades da tarde.",
    "routine.item11.title": "Música e Movimento",
    "routine.item11.text": "Música, dança e atividades de movimento que estimulam confiança e coordenação.",
    "routine.item12.title": "Despedida e Saída",
    "routine.item12.text": "As crianças se preparam para ir para casa após um dia divertido e enriquecedor.",
    "learning.eyebrow": "COMO AS CRIANÇAS APRENDEM",
    "learning.title": "Aprendizado de Verdade. Brincadeiras de Verdade. Infância de Verdade.",
    "learning.description": "Acreditamos que as crianças aprendem melhor por meio de atividades práticas, criatividade, movimento e interações significativas em um ambiente seguro e acolhedor.",
    "learning.item1.title": "Aprendizado Prático",
    "learning.item1.text": "Artes, trabalhos manuais, atividades sensoriais e jogos educativos que despertam a curiosidade e a criatividade.",
    "learning.item2.title": "Histórias e Linguagem",
    "learning.item2.text": "Livros, músicas e conversas que desenvolvem a comunicação, o vocabulário e os primeiros passos da alfabetização.",
    "learning.item3.title": "Brincadeiras ao Ar Livre",
    "learning.item3.text": "Atividades diárias ao ar livre que incentivam o movimento, a exploração e o trabalho em equipe.",
    "learning.item4.title": "Aprendizado Sem Telas",
    "learning.item4.text": "As crianças passam o dia aprendendo por meio de brincadeiras, criatividade e interação humana, em vez de tempo de tela.",
    "meals.imageAlt": "Refeições saudáveis preparadas para as crianças",
    "meals.eyebrow": "Alimentação Saudável",
    "meals.title": "Refeições frescas preparadas com carinho todos os dias.",
    "meals.description": "Refeições caseiras, frutas frescas e lanches saudáveis fazem parte do nosso cuidado diário. Conheça a alimentação ao longo do dia.",
    "meals.item1.title": "Frutas Frescas Todos os Dias",
    "meals.item1.text": "Frutas da estação servidas diariamente.",
    "meals.item2.title": "Refeições Caseiras",
    "meals.item2.text": "Almoços equilibrados preparados com carinho.",
    "meals.item3.title": "Lanches Saudáveis",
    "meals.item3.text": "Opções nutritivas entre as atividades.",
    "meals.item4.title": "Hidratação Durante Todo o Dia",
    "meals.item4.text": "Água sempre disponível para as crianças.",
    "meals.quote": "Uma alimentação saudável contribui para mentes saudáveis, corpos ativos e uma infância feliz.",
    "space.eyebrow": "NOSSO ESPAÇO",
    "space.title": "Um espaço pensado para despertar a curiosidade, a criatividade e uma infância feliz.",
    "space.description": "Cada ambiente foi cuidadosamente preparado para oferecer um espaço seguro, organizado e inspirador, onde as crianças se sentem à vontade para aprender e crescer todos os dias.",
    "space.card1.alt": "Cantinho da Leitura",
    "space.card1.title": "Cantinho da Leitura",
    "space.card1.text": "Espaços aconchegantes que estimulam a imaginação, a linguagem e a alfabetização.",
    "space.card2.alt": "Artes e Trabalhos Manuais",
    "space.card2.title": "Artes e Trabalhos Manuais",
    "space.card2.text": "Atividades criativas diárias que desenvolvem a confiança e a expressão pessoal.",
    "space.card3.alt": "Sala de Aprendizagem",
    "space.card3.title": "Sala de Aprendizagem",
    "space.card3.text": "Salas organizadas e iluminadas para estimular descobertas e o aprendizado diário.",
    "space.card4.alt": "Parquinho Externo",
    "space.card4.title": "Parquinho Externo",
    "space.card4.text": "Áreas externas seguras onde as crianças exploram, brincam e constroem amizades.",
    "space.card5.alt": "Espaço das Refeições",
    "space.card5.title": "Espaço das Refeições",
    "space.card5.text": "Ambiente limpo e acolhedor onde refeições saudáveis são compartilhadas diariamente.",
    "space.card6.alt": "Espaço de Descanso",
    "space.card6.title": "Espaço de Descanso",
    "space.card6.text": "Ambientes tranquilos preparados para momentos de descanso e relaxamento.",
    "space.footer.text": "Quer conhecer mais da nossa rotina diária?",
    "space.footer.button": "📷 Veja mais no Instagram",
    "educator.imageAlt": "Luciene Ribeiro",
    "educator.eyebrow": "Conheça a Professora do Seu Filho",
    "educator.title": "Cuidando de cada criança como se fosse da família.",
    "educator.description": "Olá! Sou Luciene, proprietária do Espaço dos Anjos Child Care. Minha missão é oferecer um ambiente seguro, acolhedor e educativo, onde cada criança se sinta respeitada, apoiada e incentivada a aprender por meio das brincadeiras.",
    "educator.feature1": "Family Child Care Licenciado",
    "educator.feature2": "Formada em Pedagogia",
    "educator.feature3": "Atenção Individual",
    "educator.feature4": "Aprendizagem em Pequenos Grupos",
    "educator.quote": "Toda criança merece um lugar onde se sinta segura, amada e feliz para aprender.",
    "googleProfile.eyebrow": "Nosso Perfil no Google",
    "googleProfile.title": "Encontre o Espaço dos Anjos no Google.",
    "googleProfile.description": "Veja nossa localização, formas de contato e informações da empresa diretamente no Google.",
    "googleProfile.location": "Clinton, Massachusetts",
    "googleProfile.button": "Ver Nosso Perfil no Google →",
    "localArea.eyebrow": "Perto de Clinton",
    "localArea.title": "Uma opção de creche conveniente para famílias da região.",
    "localArea.description": "Localizado em Clinton, o Espaço dos Anjos recebe famílias de comunidades próximas em um raio aproximado de 10 milhas.",
    "localArea.listTitle": "Comunidades próximas",
    "tour.eyebrow": "Seu Próximo Passo",
    "tour.title": "Procurando cuidado infantil em Clinton?",
    "tour.description": "Conte a idade do seu filho, quando deseja começar e os dias e horários de que precisa. Luciene entrará em contato para conversar sobre disponibilidade e responder às suas dúvidas.",
    "tour.item1": "Conte um pouco sobre seu filho",
    "tour.item2": "Converse com Luciene sobre suas necessidades",
    "tour.item3": "Combinem uma visita",
    "tour.card.badge": "Um Primeiro Contato",
    "tour.card.title": "Vamos entender o que sua família precisa.",
    "tour.card.subtitle": "Comece com uma solicitação simples ou mande uma mensagem para Luciene se tiver alguma dúvida.",
    "tour.phone": "Telefone",
    "tour.email": "E-mail",
    "tour.location": "Localização",
    "tour.locationValue": "Clinton, Massachusetts",
    "tour.hours": "Horário",
    "tour.days": "Segunda a sexta-feira",
    "tour.booking.label": "Disponível 24 horas",
    "tour.booking.title": "Comece seu pedido",
    "tour.booking.text": "Responda algumas perguntas rápidas sobre o cuidado que sua família precisa.",
    "tour.booking.button": "Consultar Disponibilidade",
    "tour.footer": "A disponibilidade e as visitas são confirmadas diretamente com Luciene.",
    "footer.description": "Oferecendo um ambiente seguro, acolhedor e inspirador onde as crianças aprendem, brincam e crescem todos os dias.",
    "footer.instagram": "Instagram",
    "footer.navigation": "Navegação",
    "footer.home": "Início",
    "footer.about": "Sobre",
    "footer.programs": "Programas",
    "footer.reviews": "Perfil no Google",
    "footer.contact": "Contato",
    "footer.contactTitle": "Contato",
    "footer.phone": "Telefone",
    "footer.email": "E-mail",
    "footer.address": "Endereço",
    "footer.hours": "Horário",
    "footer.days": "Segunda a Sexta-feira",
    "footer.legal": "Legal",
    "footer.privacy": "Política de Privacidade",
    "footer.terms": "Termos de Serviço",
    "footer.copyright": "© 2026 Espaço dos Anjos Child Care. Todos os direitos reservados.",
    "footer.designed": "Desenvolvido por",
    "header.request": "Sua Família",
    "footer.space": "Nosso Espaço",
    "footer.meals": "Refeições Inclusas",
    "footer.request": "Solicitação da Família",
    "bulletin.title": "Vamos conversar sobre o cuidado do seu filho."
  },
  "es": {
    "general.skipContent": "Ir al contenido principal",
    "general.scheduleTour": "Consultar Cuidado",
    "general.call": "Llamar",
    "general.location": "Clinton, Massachusetts",
    "visit.schedule": "Consultar Cuidado",
    "visit.advance": "Cuéntanos qué horario y cuidado necesita tu familia.",
    "visit.attention": "Comience una conversación con Luciene sobre el cuidado de su hijo.",
    "contact.text": "Mensaje a Luciene",
    "contact.call": "Llamar",
    "contact.scheduleOnline": "Consultar Cuidado",
    "header.companyName": "Espaço dos Anjos",
    "header.navigationLabel": "Navegación principal",
    "header.businessType": "Guardería",
    "header.home": "Inicio",
    "header.about": "Nosotros",
    "header.program": "Nuestro Programa",
    "header.space": "Nuestro Espacio",
    "header.call": "Llamar (774) 232-8156",
    "header.city": "Clinton, Massachusetts",
    "header.cta": "Consultar Cuidado",
    "header.languageSelector": "Seleccionar idioma del sitio",
    "header.languageEnglish": "Inglés",
    "header.languagePortuguese": "Portugués",
    "header.languageSpanish": "Español",
    "header.openMenu": "Abrir menú de navegación",
    "header.closeMenu": "Cerrar menú de navegación",
    "hero.eyebrow": "Guardería Familiar Autorizada en Clinton, MA",
    "hero.title": "Un lugar acogedor para que su hijo aprenda, juegue y crezca.",
    "hero.description": "Atención cercana, aprendizaje mediante el juego y rutinas acogedoras para niños de 6 meses a 5 años. Un ambiente familiar aquí en Clinton.",
    "hero.primaryButton": "Consultar Disponibilidad",
    "hero.secondaryButton": "Conozca Nuestro Programa",
    "hero.license": "Atención en Grupos Pequeños",
    "hero.ages": "Comidas Incluidas",
    "hero.hours": "Actividades de Aprendizaje Temprano",
    "hero.slideOne": "Un espacio seguro y acogedor creado para los primeros descubrimientos.",
    "hero.slideTwo": "Aprendizaje a través del juego, la creatividad y las experiencias diarias.",
    "hero.slideThree": "Comidas y rutinas preparadas con cariño y dedicación.",
    "hero.slideFour": "Una educadora dedicada al desarrollo de cada niño.",
    "trust.ariaLabel": "Información sobre el cuidado infantil",
    "trust.eyebrow": "Cuidado infantil familiar de confianza",
    "trust.title": "Cuidado autorizado en el que las familias pueden confiar.",
    "trust.licenseTitle": "Licencia del EEC",
    "trust.licenseText": "Cuidado infantil familiar autorizado",
    "trust.agesTitle": "Niños de 6 meses a 5 años",
    "trust.agesText": "Cuidado para bebés y niños pequeños",
    "trust.voucherTitle": "Aceptamos Vouchers",
    "trust.voucherText": "Programa de asistencia infantil de Massachusetts",
    "trust.bookingTitle": "Un Primer Paso Sencillo",
    "trust.bookingText": "Cuéntanos qué necesita tu familia",
    "bulletin.badge": "Primeros Pasos",
    "bulletin.eyebrow": "Cuidado infantil en Clinton",
    "bulletin.item1.title": "Cuéntenos qué necesita su hijo",
    "bulletin.item1.text": "Comparta su edad, la fecha de inicio que busca y los días y horarios que necesita.",
    "bulletin.item2.title": "Hable con Luciene",
    "bulletin.item2.text": "Revisaremos la disponibilidad y responderemos sus preguntas sobre el cuidado diario.",
    "bulletin.item3.title": "Conozca nuestro espacio",
    "bulletin.item3.text": "Si el cuidado se ajusta a las necesidades de su familia, podemos organizar una visita.",
    "bulletin.button": "Consultar Disponibilidad",
    "bulletin.note": "Contáctanos para obtener más información sobre los cupos y los Child Care Vouchers.",
    "visualStory.eyebrow": "Creado con cariño",
    "visualStory.title": "Un espacio creado para pequeñas mentes y grandes descubrimientos.",
    "visualStory.description": "Cada detalle fue pensado para apoyar el aprendizaje, la comodidad, la creatividad y experiencias importantes durante la infancia.",
    "visualStory.featureOne": "Aprendizaje mediante el juego",
    "visualStory.featureTwo": "Comidas preparadas con cariño",
    "visualStory.featureThree": "Atención individual",
    "visualStory.featureFour": "Rutinas acogedoras",
    "programs.eyebrow": "NUESTROS PROGRAMAS",
    "programs.title": "Aprendizaje mediante el juego, la creatividad y el descubrimiento.",
    "programs.description": "Cada actividad está cuidadosamente diseñada para fomentar la confianza, la curiosidad y un desarrollo infantil significativo.",
    "programs.cardOneTitle": "Aprendizaje Inicial",
    "programs.cardOneText": "Letras, números y lenguaje presentados de forma divertida y apropiada para cada edad.",
    "programs.cardTwoTitle": "Arte y Manualidades",
    "programs.cardTwoText": "Proyectos creativos diarios que inspiran la imaginación, la expresión y la confianza.",
    "programs.cardThreeTitle": "Resolución de Problemas",
    "programs.cardThreeText": "Juegos y actividades que fortalecen la memoria, el razonamiento y el pensamiento crítico.",
    "programs.cardFourTitle": "Juego al Aire Libre",
    "programs.cardFourText": "Experiencias seguras al aire libre que fomentan el movimiento, la exploración y el desarrollo saludable.",
    "programs.cardFiveTitle": "Habilidades Sociales",
    "programs.cardFiveText": "Los niños aprenden amabilidad, a compartir, trabajo en equipo y respeto todos los días.",
    "programs.cardSixTitle": "Música y Movimiento",
    "programs.cardSixText": "Canciones, baile y actividades de movimiento que hacen que aprender sea divertido.",
    "routine.eyebrow": "RUTINA DIARIA",
    "routine.title": "Un día equilibrado lleno de aprendizaje, juegos y cuidado.",
    "routine.description": "Cada día sigue una rutina constante que ayuda a los niños a sentirse seguros, confiados y motivados para aprender mediante experiencias prácticas.",
    "routine.item1.title": "Bienvenida y Llegada",
    "routine.item1.text": "Los niños llegan, se acomodan y comienzan el día de forma tranquila.",
    "routine.item2.title": "Juego Libre",
    "routine.item2.text": "Los niños exploran, socializan y eligen actividades apropiadas para su edad.",
    "routine.item3.title": "Merienda de la Mañana",
    "routine.item3.text": "Lavado de manos seguido de una merienda saludable.",
    "routine.item4.title": "Hora del Círculo",
    "routine.item4.text": "Canciones, cuentos, calendario, lenguaje y actividades grupales.",
    "routine.item5.title": "Actividades de Aprendizaje",
    "routine.item5.text": "Actividades educativas prácticas con arte, manualidades, letras y números.",
    "routine.item6.title": "Juegos al Aire Libre",
    "routine.item6.text": "Actividades al aire libre que fomentan el movimiento, la exploración y el trabajo en equipo.",
    "routine.item7.title": "Hora del Almuerzo",
    "routine.item7.text": "Lavado de manos seguido de un almuerzo casero y nutritivo.",
    "routine.item8.title": "Cepillado de Dientes",
    "routine.item8.text": "Los niños practican hábitos saludables de higiene después del almuerzo.",
    "routine.item9.title": "Siesta y Tiempo de Descanso",
    "routine.item9.text": "El descanso ayuda a los niños a recuperar energías para la tarde.",
    "routine.item10.title": "Merienda de la Tarde",
    "routine.item10.text": "Una merienda saludable compartida antes de las actividades de la tarde.",
    "routine.item11.title": "Música y Movimiento",
    "routine.item11.text": "Música, baile y actividades de movimiento que fortalecen la confianza y la coordinación.",
    "routine.item12.title": "Despedida y Recogida",
    "routine.item12.text": "Los niños se preparan para regresar a casa después de un día divertido y enriquecedor.",
    "learning.eyebrow": "CÓMO APRENDEN LOS NIÑOS",
    "learning.title": "Aprendizaje Real. Juego Real. Infancia Real.",
    "learning.description": "Creemos que los niños aprenden mejor mediante actividades prácticas, creatividad, movimiento e interacciones significativas en un entorno seguro y acogedor.",
    "learning.item1.title": "Aprendizaje Práctico",
    "learning.item1.text": "Arte, manualidades, actividades sensoriales y juegos educativos que despiertan la curiosidad y la creatividad.",
    "learning.item2.title": "Historias y Lenguaje",
    "learning.item2.text": "Libros, canciones y conversaciones que desarrollan la comunicación, el vocabulario y las primeras habilidades de lectura.",
    "learning.item3.title": "Juego al Aire Libre",
    "learning.item3.text": "Actividades diarias al aire libre que fomentan el movimiento, la exploración y el trabajo en equipo.",
    "learning.item4.title": "Aprendizaje Sin Pantallas",
    "learning.item4.text": "Los niños pasan el día aprendiendo mediante el juego, la creatividad y la interacción humana en lugar del tiempo frente a las pantallas.",
    "meals.imageAlt": "Comidas saludables preparadas para los niños",
    "meals.eyebrow": "Alimentación Saludable",
    "meals.title": "Comidas frescas preparadas con cariño todos los días.",
    "meals.description": "Las comidas caseras, las frutas frescas y las meriendas saludables forman parte del cuidado diario. Conozca cómo organizamos las comidas.",
    "meals.item1.title": "Frutas Frescas Todos los Días",
    "meals.item1.text": "Frutas de temporada servidas diariamente.",
    "meals.item2.title": "Comidas Caseras",
    "meals.item2.text": "Almuerzos equilibrados preparados con cariño.",
    "meals.item3.title": "Refrigerios Saludables",
    "meals.item3.text": "Opciones nutritivas entre las actividades.",
    "meals.item4.title": "Hidratación Durante Todo el Día",
    "meals.item4.text": "Siempre hay agua disponible para los niños.",
    "meals.quote": "Una alimentación saludable favorece mentes sanas, cuerpos activos e infancias felices.",
    "space.eyebrow": "NUESTRO ESPACIO",
    "space.title": "Un lugar diseñado para despertar la curiosidad, la creatividad y una infancia feliz.",
    "space.description": "Cada espacio ha sido preparado cuidadosamente para ofrecer un ambiente seguro, organizado e inspirador donde los niños puedan aprender y crecer cada día.",
    "space.card1.alt": "Rincón de Lectura",
    "space.card1.title": "Rincón de Lectura",
    "space.card1.text": "Espacios acogedores que fomentan la imaginación, el lenguaje y la lectura temprana.",
    "space.card2.alt": "Arte y Manualidades",
    "space.card2.title": "Arte y Manualidades",
    "space.card2.text": "Actividades creativas diarias que fortalecen la confianza y la expresión personal.",
    "space.card3.alt": "Sala de Aprendizaje",
    "space.card3.title": "Sala de Aprendizaje",
    "space.card3.text": "Aulas organizadas y luminosas diseñadas para descubrir y aprender cada día.",
    "space.card4.alt": "Área de Juegos al Aire Libre",
    "space.card4.title": "Área de Juegos al Aire Libre",
    "space.card4.text": "Espacios exteriores seguros donde los niños exploran, juegan y hacen amistades.",
    "space.card5.alt": "Área de Comidas",
    "space.card5.title": "Área de Comidas",
    "space.card5.text": "Espacios limpios donde se comparten comidas saludables todos los días.",
    "space.card6.alt": "Área de Descanso",
    "space.card6.title": "Área de Descanso",
    "space.card6.text": "Ambientes tranquilos diseñados para el descanso y los momentos de calma.",
    "space.footer.text": "¿Quieres ver más de nuestras actividades diarias?",
    "space.footer.button": "📷 Ver más en Instagram",
    "educator.imageAlt": "Luciene Ribeiro",
    "educator.eyebrow": "Conozca a la Maestra de su Hijo",
    "educator.title": "Cuidando de cada niño como si fuera de la familia.",
    "educator.description": "¡Hola! Soy Luciene, propietaria de Espaço dos Anjos Child Care. Mi misión es ofrecer un ambiente seguro, cariñoso y educativo donde cada niño se sienta respetado, apoyado y motivado para aprender a través del juego.",
    "educator.feature1": "Guardería Familiar con Licencia",
    "educator.feature2": "Licenciada en Pedagogía",
    "educator.feature3": "Atención Individual",
    "educator.feature4": "Aprendizaje en Grupos Pequeños",
    "educator.quote": "Cada niño merece un lugar donde se sienta seguro, amado y feliz de aprender.",
    "googleProfile.eyebrow": "Nuestro Perfil de Google",
    "googleProfile.title": "Encuentra Espaço dos Anjos en Google.",
    "googleProfile.description": "Consulta nuestra ubicación, datos de contacto e información del negocio directamente en Google.",
    "googleProfile.location": "Clinton, Massachusetts",
    "googleProfile.button": "Ver Nuestro Perfil de Google →",
    "localArea.eyebrow": "Cerca de Clinton",
    "localArea.title": "Una opción de cuidado infantil conveniente para familias cercanas.",
    "localArea.description": "Ubicado en Clinton, Espaço dos Anjos recibe a familias de comunidades cercanas en un radio aproximado de 10 millas.",
    "localArea.listTitle": "Comunidades cercanas",
    "tour.eyebrow": "Su Próximo Paso",
    "tour.title": "¿Busca cuidado infantil en Clinton?",
    "tour.description": "Comparta la edad de su hijo, la fecha de inicio que busca y el horario que necesita. Luciene se comunicará con usted para hablar sobre disponibilidad y responder sus preguntas.",
    "tour.item1": "Comparta algunos detalles sobre su hijo",
    "tour.item2": "Hable con Luciene sobre sus necesidades",
    "tour.item3": "Acuerden una visita",
    "tour.card.badge": "Un Primer Contacto",
    "tour.card.title": "Conozcamos lo que su familia necesita.",
    "tour.card.subtitle": "Comience con una solicitud breve o envíe un mensaje a Luciene si tiene una pregunta.",
    "tour.phone": "Teléfono",
    "tour.email": "Correo electrónico",
    "tour.location": "Ubicación",
    "tour.locationValue": "Clinton, Massachusetts",
    "tour.hours": "Horario",
    "tour.days": "Lunes a viernes",
    "tour.booking.label": "Disponible las 24 horas",
    "tour.booking.title": "Comience su solicitud",
    "tour.booking.text": "Responda algunas preguntas breves sobre las necesidades de cuidado de su familia.",
    "tour.booking.button": "Consultar Disponibilidad",
    "tour.footer": "La disponibilidad y las visitas se confirman directamente con Luciene.",
    "footer.description": "Ofrecemos un ambiente seguro, cariñoso e inspirador donde los niños aprenden, juegan y crecen cada día.",
    "footer.instagram": "Instagram",
    "footer.navigation": "Navegación",
    "footer.home": "Inicio",
    "footer.about": "Nosotros",
    "footer.programs": "Programas",
    "footer.reviews": "Perfil de Google",
    "footer.contact": "Contacto",
    "footer.contactTitle": "Contacto",
    "footer.phone": "Teléfono",
    "footer.email": "Correo Electrónico",
    "footer.address": "Dirección",
    "footer.hours": "Horario",
    "footer.days": "Lunes a Viernes",
    "footer.legal": "Legal",
    "footer.privacy": "Política de Privacidad",
    "footer.terms": "Términos del Servicio",
    "footer.copyright": "© 2026 Espaço dos Anjos Child Care. Todos los derechos reservados.",
    "footer.designed": "Desarrollado por",
    "header.request": "Su Familia",
    "footer.space": "Nuestro Espacio",
    "footer.meals": "Comidas Incluidas",
    "footer.request": "Solicitud Familiar",
    "bulletin.title": "Hablemos sobre el cuidado de su hijo."
  }
};

const LANGUAGE_SETTINGS = {

    supportedLanguages: [
        "en",
        "pt",
        "es"
    ],

    defaultLanguage: "en",

    storageKey: "espacoDosAnjosLanguage"

};


/* ==========================================================
   GET INITIAL LANGUAGE
========================================================== */

function getInitialLanguage() {
    // The URL's declared language wins over a saved preference, preventing mixed-language pages.
    const declared = document.documentElement.lang.toLowerCase().split('-')[0];
    return LANGUAGE_SETTINGS.supportedLanguages.includes(declared) ? declared : 'en';
}


function translateWebsite(language) {

    const translations =
        WEBSITE_TRANSLATIONS[language];

    if (!translations) {

        console.warn(
            `Translation not found for language: ${language}`
        );

        return;

    }


    /* NORMAL TEXT */

    document
        .querySelectorAll("[data-i18n]")
        .forEach((element) => {

            const translationKey =
                element.dataset.i18n;

            const translatedText =
                translations[translationKey];

            if (translatedText !== undefined) {

                element.textContent =
                    translatedText;

            }

        });


    /* ARIA LABELS */

    document
        .querySelectorAll(
            "[data-i18n-aria-label]"
        )
        .forEach((element) => {

            const translationKey =
                element.dataset.i18nAriaLabel;

            const translatedText =
                translations[translationKey];

            if (translatedText !== undefined) {

                element.setAttribute(
                    "aria-label",
                    translatedText
                );

            }

        });

    const translatedMobileMenuButton =
        document.getElementById("mobile-menu-button");

    if (
        translatedMobileMenuButton?.getAttribute("aria-expanded") === "true" &&
        translations["header.closeMenu"]
    ) {
        translatedMobileMenuButton.setAttribute(
            "aria-label",
            translations["header.closeMenu"]
        );
    }


    /* PLACEHOLDERS */

    document
        .querySelectorAll(
            "[data-i18n-placeholder]"
        )
        .forEach((element) => {

            const translationKey =
                element.dataset.i18nPlaceholder;

            const translatedText =
                translations[translationKey];

            if (translatedText !== undefined) {

                element.setAttribute(
                    "placeholder",
                    translatedText
                );

            }

        });


    /* IMAGE ALTERNATIVE TEXT */

    document
        .querySelectorAll(
            "[data-i18n-alt]"
        )
        .forEach((element) => {

            const translationKey =
                element.dataset.i18nAlt;

            const translatedText =
                translations[translationKey];

            if (translatedText !== undefined) {

                element.setAttribute(
                    "alt",
                    translatedText
                );

            }

        });


    /* UPDATE HTML LANGUAGE */

    const htmlLanguage = {
        en: "en",
        pt: "pt-BR",
        es: "es"
    }[language] || language;

    document.documentElement.lang =
        htmlLanguage;


    /* SAVE LANGUAGE */

    try { localStorage.setItem(LANGUAGE_SETTINGS.storageKey, language); } catch (_) {}


    /* UPDATE LANGUAGE BUTTON */

    const currentLanguage =
        document.querySelector(
            ".language-selector__current"
        );

    if (currentLanguage) {

        currentLanguage.textContent =
            language.toUpperCase();

    }


    /* UPDATE ACTIVE OPTION */

    document
        .querySelectorAll(
            ".language-selector__option"
        )
        .forEach((option) => {

            option.classList.toggle(
                "is-active",
                option.dataset.language === language
            );

        });


    /* NOTIFY OTHER FILES */

    document.dispatchEvent(
        new CustomEvent(
            "websiteLanguageChanged",
            {
                detail: {
                    language
                }
            }
        )
    );

}


/* ==========================================================
   INITIALIZE
========================================================== */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        const initialLanguage =
            getInitialLanguage();

        translateWebsite(
            initialLanguage
        );


        document
            .querySelectorAll(
                ".language-selector__option"
            )
            .forEach((option) => {

                option.addEventListener(
                    "click",
                    () => {

                        const selectedLanguage =
                            option.dataset.language;

                        if (
                            LANGUAGE_SETTINGS
                                .supportedLanguages
                                .includes(
                                    selectedLanguage
                                )
                        ) {

                            try { localStorage.setItem(LANGUAGE_SETTINGS.storageKey, selectedLanguage); } catch (_) {}
                            const alternate = document.querySelector(`link[rel="alternate"][hreflang="${selectedLanguage}"]`);
                            const fallback = selectedLanguage === 'en' ? '/' : `/${selectedLanguage}/`;
                            const target = alternate ? new URL(alternate.href, document.baseURI).pathname : fallback;
                            // Path-only navigation keeps previews local and preserves the production origin.
                            window.location.assign(
                                typeof window.preserveCampaignForNavigation === 'function'
                                    ? window.preserveCampaignForNavigation(target)
                                    : target
                            );
                            return;

                        }

                    }
                );

            });

    }
);


/* ==========================================================
   GLOBAL ACCESS
========================================================== */

window.WEBSITE_TRANSLATIONS =
    WEBSITE_TRANSLATIONS;

window.changeWebsiteLanguage =
    translateWebsite;
