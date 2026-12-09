tailwind.config = {
      theme: {
        extend: {
          colors: {
            brand: {
              green: '#1A4D2E',
              'green-dark': '#123821',
              cream: '#FAF7F2',
              'cream-dark': '#F0EAE0',
              terracotta: '#D96B27',
              'terracotta-hover': '#BF5819',
              sun: '#E89611',
              teal: '#16697A',
            }
          },
          fontFamily: {
            display: ['"Plus Jakarta Sans"', 'sans-serif'],
            sans: ['"Inter"', 'sans-serif'],
          },
          boxShadow: {
            'soft': '0 10px 40px -10px rgba(26, 77, 46, 0.08)',
            'card': '0 20px 45px -15px rgba(26, 77, 46, 0.14)',
          }
        }
      }
    }

// 1. Dados dos Destinos & Roteiros
    const destinationsData = [
      {
        id: 'imersao-selva-amazonica',
        title: 'Imersão na Selva Amazônica',
        category: 'natureza',
        categoryLabel: 'Natureza & Ecoturismo',
        duration: '4 Dias / 3 Noites',
        price: 'R$ 1.890 / pessoa',
        location: 'Amazonas • Manaus, Brasil',
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Amazon_rainforest_manaus_APA_Margem_Esquerda_do_Rio_Negro_-_panoramio.jpg/1280px-Amazon_rainforest_manaus_APA_Margem_Esquerda_do_Rio_Negro_-_panoramio.jpg',
        fallback: 'https://placehold.co/800x600/16697A/FAF7F2?text=Selva+Amazonica',
        imageCredit: 'James Martins',
        imageSource: 'https://commons.wikimedia.org/wiki/File:Amazon_rainforest_manaus_APA_Margem_Esquerda_do_Rio_Negro_-_panoramio.jpg',
        imageLicense: 'CC BY 3.0',
        imageLicenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
        summary: 'Uma experiência de conexão com a Amazônia: navegação por rios e igarapés, caminhadas guiadas, contato com a biodiversidade e hospedagem em um lodge integrado à paisagem da floresta.',
        itinerary: [
          'Recepção em Manaus e traslado terrestre e/ou fluvial até o lodge. Check-in, acomodação, apresentação da estrutura e atividade de reconhecimento dos arredores, conforme o horário de chegada.',
          'Café da manhã, caminhada guiada pela floresta com interpretação da vegetação e dos ecossistemas, almoço no lodge e passeio de barco por rios e igarapés para observação da paisagem e da fauna.',
          'Café da manhã e atividade de pesca demonstrativa ou esportiva, quando oferecida pelo operador. Vivência cultural com moradores ou anfitriões locais, almoço regional e passeio de contemplação ao entardecer, sujeita à disponibilidade.',
          'Café da manhã e última atividade de contemplação, conforme o horário de saída. Check-out e traslado de retorno a Manaus.'
        ],
        highlights: [
          'Navegação por rios e igarapés da região amazônica',
          'Trilhas guiadas com interpretação da floresta e da biodiversidade',
          'Observação de aves e outros animais em seu habitat natural',
          'Vivência cultural regional e hospedagem em lodge amazônico, conforme disponibilidade'
        ],
        plans: [
          {
            id: 'basic',
            label: 'Plano Básico',
            priceNote: 'valor inicial • sujeito à confirmação'
          },
          {
            id: 'premium',
            label: 'Plano Premium',
            title: 'Imersão Amazônica Premium',
            duration: '7 Dias / 6 Noites',
            price: 'R$ 5.490 / pessoa',
            priceNote: 'valor proposto • sujeito à cotação',
            cardSummary: 'Sete dias em lodge de categoria superior, com passeios ampliados, gastronomia regional e momentos de bem-estar.',
            summary: 'Uma jornada para explorar a floresta com mais tempo, conforto e exclusividade. Inclui proposta de hospedagem em lodge de categoria superior, navegação por rios e igarapés, trilhas guiadas, experiências culturais, gastronomia regional e momentos de descanso.',
            itinerary: [
              'Recepção em Manaus e traslado organizado até o lodge. Navegação de chegada, quando aplicável, welcome drink regional, check-in e jantar especial de boas-vindas, conforme contratação.',
              'Café da manhã, trilha guiada com interpretação da floresta, almoço regional, passeio de barco por rios e igarapés e contemplação do pôr do sol.',
              'Passeio de barco para observação da fauna, navegação privativa se contratada, atividade de pesca conforme regras locais, descanso no lodge e atividade noturna guiada quando disponível e permitida.',
              'Visita organizada a comunidade ou anfitriões locais, mediante disponibilidade e consentimento, com contato respeitoso com tradições, modos de vida e gastronomia regional.',
              'Café da manhã especial, manhã livre para aproveitar o lodge, possibilidade de massagem ou atividade de bem-estar, almoço especial conforme contratação e passeio ao entardecer.',
              'Expedição de barco conforme condições locais, contemplação e fotografia, almoço regional, tempo livre e jantar especial de despedida, conforme contratação.',
              'Café da manhã, últimos momentos de contemplação, check-out e traslado organizado de retorno a Manaus.'
            ],
            highlights: [
              'Seis noites em lodge de categoria superior, conforme disponibilidade e acomodação contratada',
              'Passeios privativos ou em grupos reduzidos, quando confirmados na contratação',
              'Trilhas guiadas, observação da fauna e contemplação dos rios',
              'Experiências culturais conduzidas por pessoas da região, quando disponíveis',
              'Gastronomia regional conforme o plano contratado',
              'Possibilidade de massagem ou atividade de bem-estar, mediante disponibilidade'
            ]
          }
        ]
      },
      {
        id: 'chapada-diamantina',
        title: 'Chapada Diamantina & Lençóis',
        category: 'cultura',
        categoryLabel: 'Cultura & Raízes',
        duration: '6 Dias / 5 Noites',
        price: 'R$ 5.290 / pessoa',
        location: 'Lençóis & Vale do Pati • Bahia, Brasil',
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Morr%C3%A3o%2C_no_Parque_Nacional_da_Chapada_Diamantina_-_Bahia_crop_2.jpg/1280px-Morr%C3%A3o%2C_no_Parque_Nacional_da_Chapada_Diamantina_-_Bahia_crop_2.jpg',
        fallback: 'https://placehold.co/800x600/D96B27/FAF7F2?text=Chapada+Diamantina',
        imageCredit: 'Jeilsonandrade; edição: Julian Herzog',
        imageSource: 'https://commons.wikimedia.org/wiki/File:Morr%C3%A3o,_no_Parque_Nacional_da_Chapada_Diamantina_-_Bahia_crop_2.jpg',
        imageLicense: 'CC BY-SA 3.0',
        imageLicenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
        summary: 'Explore a Chapada Diamantina entre trilhas, cachoeiras, grutas e a charmosa cidade histórica de Lençóis, com acompanhamento de guias locais.',
        itinerary: [
          'Chegada a Lençóis e passeio pelo centro histórico.',
          'Visita ao Morro do Pai Inácio e mirantes da região.',
          'Passeio por grutas e poços de águas cristalinas.',
          'Trilha e banho de cachoeira, conforme as condições locais.',
          'Dia para explorar mais atrativos naturais ou descansar em Lençóis.',
          'Retorno e encerramento do roteiro.'
        ],
        highlights: [
          'Trilhas por paisagens do Vale do Pati com guia especializado',
          'Banho em cachoeiras e visita ao Poço Azul ou Poço Encantado',
          'Passeio pelo centro histórico e gastronômico de Lençóis',
          'Hospedagem selecionada e transporte terrestre entre os atrativos'
        ]
      },
      {
        id: 'pantanal-bonito',
        title: 'Pantanal & Bonito',
        category: 'expedicoes',
        categoryLabel: 'Expedições & Aventura',
        duration: '8 Dias / 7 Noites',
        price: 'R$ 8.490 / pessoa',
        location: 'Mato Grosso do Sul • Brasil',
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Munic%C3%ADpio_de_Bonito_-_Pantanal_Sul_Matogrossense_-_panoramio.jpg/1280px-Munic%C3%ADpio_de_Bonito_-_Pantanal_Sul_Matogrossense_-_panoramio.jpg',
        fallback: 'https://placehold.co/800x600/16697A/FAF7F2?text=Pantanal+e+Bonito',
        imageCredit: 'Vanderlei Bissiato',
        imageSource: 'https://commons.wikimedia.org/wiki/File:Munic%C3%ADpio_de_Bonito_-_Pantanal_Sul_Matogrossense_-_panoramio.jpg',
        imageLicense: 'CC BY-SA 3.0',
        imageLicenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
        summary: 'Combine a vida selvagem do Pantanal com as águas cristalinas e a natureza preservada de Bonito, em uma viagem pelo Centro-Oeste brasileiro.',
        itinerary: [
          'Chegada a Campo Grande e deslocamento para Bonito.',
          'Flutuação em rio de águas cristalinas.',
          'Visita a gruta ou atrativo natural de Bonito.',
          'Passeio por cachoeiras e trilhas da região.',
          'Deslocamento para a hospedagem no Pantanal.',
          'Safári fotográfico para observação da fauna.',
          'Navegação ou passeio guiado no Pantanal.',
          'Retorno a Campo Grande e encerramento do roteiro.'
        ],
        highlights: [
          'Flutuação em rios de águas cristalinas com acompanhamento local',
          'Passeios de observação da fauna pantaneira em áreas autorizadas',
          'Visita a grutas, cachoeiras e atrativos naturais de Bonito',
          'Hospedagem e deslocamentos organizados entre os destinos'
        ]
      },
      {
        id: 'fernando-de-noronha',
        title: 'Fernando de Noronha',
        category: 'natureza',
        categoryLabel: 'Natureza, aventura e descanso',
        duration: '7 Dias / 6 Noites',
        price: 'A partir de R$ 5.690 / pessoa',
        priceNote: 'em acomodação dupla • sujeito à confirmação',
        location: 'Fernando de Noronha – PE',
        image: 'fernando-de-noronha-card.jpg',
        fallback: 'https://placehold.co/800x600/087E8B/FAF7F2?text=Fernando+de+Noronha',
        imageCredit: 'Foto extraída do PDF enviado pela TEKO YBY TURISMO',
        imageSource: 'fernando-de-noronha-card.jpg',
        summary: 'Descubra um dos destinos mais fascinantes do Brasil. Uma experiência que combina praias paradisíacas, águas cristalinas, vida marinha exuberante e momentos de contemplação em meio à natureza.',
        experience: 'Uma viagem pensada para conhecer Noronha por diferentes perspectivas: praias icônicas, mirantes, passeio pelo mar e atividades de contato com a vida marinha. A programação final é organizada pela equipe conforme datas, condições do mar, marés, regras de visitação e disponibilidade dos operadores.',
        itinerary: [],
        highlights: [
          'Passeio de barco — navegação pela costa da ilha, com paradas para banho quando as condições permitirem',
          'Baía do Sancho — visita respeitando as regras de acesso e visitação',
          'Mirantes e praias — paisagens como Cacimba do Padre e Baía dos Porcos, conforme acesso',
          'Mergulho e vida marinha — mergulho de batismo ou modalidade contratada, conforme condições do mar',
          'Canoa havaiana — atividade guiada, sujeita à disponibilidade e às condições meteorológicas',
          'Natureza e gastronomia — trilhas permitidas, contemplação e experiências regionais por conta do viajante'
        ],
        included: [
          '6 noites de hospedagem em pousada selecionada, em acomodação dupla',
          'Café da manhã',
          'Traslado de chegada e saída, conforme condição contratada com a hospedagem ou operador',
          'Passeio guiado pela ilha (Ilha Tour)',
          'Passeio de barco',
          'Experiência de mergulho de batismo, conforme modalidade e operador contratados',
          'Atividade de canoa havaiana ou atividade náutica equivalente, conforme disponibilidade',
          'Suporte da equipe TEKO YBY TURISMO durante a organização da viagem'
        ],
        notIncluded: [
          'Passagens aéreas',
          'Taxa de Preservação Ambiental (TPA)',
          'Ingresso do Parque Nacional Marinho, quando aplicável',
          'Alimentação não especificada no pacote',
          'Despesas pessoais, bebidas, gorjetas e passeios opcionais'
        ],
        conditions: 'Preço por pessoa, considerando duas pessoas na mesma acomodação. Valor de referência para planejamento comercial, não é cotação nem reserva confirmada. Como estimativa preliminar para 2026, a TPA de 7 dias é R$ 672,85 e o ingresso do Parque Nacional Marinho para brasileiros é R$ 196,50, totalizando R$ 869,35 por pessoa em taxas pagas à parte; reconfirme os valores nos canais oficiais. Passeios e atividades podem mudar conforme clima, maré, regras ambientais, segurança e disponibilidade. Confira as inclusões na proposta individual e no voucher final.'
      },
      {
        id: 'estrada-real-minas',
        title: 'Estrada Real: Ouro Preto & Tiradentes',
        category: 'cultura',
        categoryLabel: 'Cultura & Raízes',
        duration: '5 Dias / 4 Noites',
        price: 'R$ 4.390 / pessoa',
        location: 'Minas Gerais • Brasil',
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Ouro_Preto_November_2009-11a.jpg/1280px-Ouro_Preto_November_2009-11a.jpg',
        fallback: 'https://placehold.co/800x600/1A4D2E/FAF7F2?text=Ouro+Preto+e+Tiradentes',
        imageCredit: 'Alvesgaspar',
        imageSource: 'https://commons.wikimedia.org/wiki/File:Ouro_Preto_November_2009-11a.jpg',
        imageLicense: 'CC BY-SA 3.0',
        imageLicenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
        summary: 'Descubra cidades históricas mineiras, arte barroca, trilhas da Estrada Real e a culinária local em um roteiro cultural pelo Sudeste do Brasil.',
        itinerary: [
          'Chegada a Ouro Preto e passeio de reconhecimento pelo centro.',
          'Visita guiada a igrejas, museus e ruas históricas de Ouro Preto.',
          'Passeio por Mariana e experiência gastronômica mineira.',
          'Deslocamento para Tiradentes e visita ao centro histórico.',
          'Manhã livre e retorno, encerrando o roteiro.'
        ],
        highlights: [
          'Passeios guiados pelo centro histórico de Ouro Preto',
          'Visita a Tiradentes e a outros marcos da Estrada Real',
          'Experiências gastronômicas com sabores tradicionais de Minas',
          'Hospedagem em pousadas selecionadas e transporte terrestre'
        ]
      },
    ];

    const destinationsGrid = document.getElementById('destinations-grid');
    const selectedDestinationPlans = Object.create(null);

    function getDestinationPlan(destination, planId) {
      const plan = destination.plans && destination.plans.find(item => item.id === planId);
      return plan ? { ...destination, ...plan } : destination;
    }

    function selectDestinationPlan(destinationId, planId) {
      const destination = destinationsData.find(item => item.id === destinationId);
      if (!destination || !destination.plans || !destination.plans.some(plan => plan.id === planId)) return;

      selectedDestinationPlans[destinationId] = planId;
      const card = destinationsGrid.querySelector(`[data-destination-id="${destinationId}"]`);
      const selectedPlan = getDestinationPlan(destination, planId);
      if (card) {
        card.dataset.selectedPlan = planId;
        card.querySelector('[data-plan-duration]').textContent = selectedPlan.duration;
        card.querySelector('[data-plan-price]').textContent = selectedPlan.price;
        card.querySelector('[data-plan-price-note]').textContent = selectedPlan.priceNote || '';
        card.querySelector('[data-plan-summary]').textContent = selectedPlan.cardSummary || selectedPlan.summary;

        card.querySelectorAll('[data-plan-selector]').forEach(button => {
          const isSelected = button.dataset.planSelector === planId;
          button.setAttribute('aria-pressed', String(isSelected));
          button.classList.toggle('plan-option-active', isSelected);
          button.classList.toggle('plan-option-inactive', !isSelected);
        });
      }

      if (!modal.classList.contains('hidden') && modal.dataset.destinationId === destinationId) {
        openDestinationModal(destinationId, planId);
      }
    }

    const imageCreditsList = document.getElementById('image-credits-list');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const carouselPreviousButton = document.getElementById('destinations-carousel-prev');
    const carouselNextButton = document.getElementById('destinations-carousel-next');
    const carouselStatus = document.getElementById('destinations-carousel-status');

    function updateDestinationsCarousel() {
      const cards = [...destinationsGrid.querySelectorAll('.dest-card')];
      const isMobile = window.matchMedia('(max-width: 767px)').matches;
      const maxScroll = destinationsGrid.scrollWidth - destinationsGrid.clientWidth;

      carouselPreviousButton.disabled = !isMobile || destinationsGrid.scrollLeft <= 1;
      carouselNextButton.disabled = !isMobile || destinationsGrid.scrollLeft >= maxScroll - 1;

      if (!isMobile || cards.length === 0) {
        carouselStatus.textContent = '';
        return;
      }

      const trackLeft = destinationsGrid.getBoundingClientRect().left;
      const currentIndex = cards.reduce((nearestIndex, card, index) => {
        const nearestCard = cards[nearestIndex];
        const cardDistance = Math.abs(card.getBoundingClientRect().left - trackLeft);
        const nearestDistance = Math.abs(nearestCard.getBoundingClientRect().left - trackLeft);
        return cardDistance < nearestDistance ? index : nearestIndex;
      }, 0);

      carouselStatus.textContent = `${currentIndex + 1} de ${cards.length} roteiros`;
    }

    function scrollDestinationsCarousel(direction) {
      const firstCard = destinationsGrid.querySelector('.dest-card');
      if (!firstCard) return;

      const gap = parseFloat(getComputedStyle(destinationsGrid).gap) || 0;
      destinationsGrid.scrollBy({
        left: direction * (firstCard.getBoundingClientRect().width + gap),
        behavior: 'smooth'
      });
    }

    function renderDestinations(category = 'all') {
      const visibleDestinations = category === 'all'
        ? destinationsData
        : destinationsData.filter(destination => destination.category === category);

      destinationsGrid.innerHTML = visibleDestinations.map(destination => {
        const selectedPlanId = selectedDestinationPlans[destination.id] || (destination.plans && destination.plans[0].id);
        const selectedPlan = getDestinationPlan(destination, selectedPlanId);
        const planSelector = destination.plans && destination.plans.length > 1 ? `
          <div class="plan-switcher" role="group" aria-label="Escolha um plano para ${destination.title}">
            ${destination.plans.map(plan => `
              <button type="button" data-plan-selector="${plan.id}" aria-pressed="${plan.id === selectedPlanId}"
                onclick="event.stopPropagation();selectDestinationPlan('${destination.id}','${plan.id}')"
                class="plan-option ${plan.id === selectedPlanId ? 'plan-option-active' : 'plan-option-inactive'}">
                ${plan.label}
              </button>
            `).join('')}
          </div>
        ` : '';

        return `
        <article class="dest-card group relative cursor-pointer bg-white rounded-3xl overflow-hidden border border-brand-green/10 shadow-soft transition-shadow hover:shadow-card focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-terracotta focus-visible:ring-offset-2"
          role="group" aria-label="Roteiro ${destination.title}" data-destination-id="${destination.id}" data-selected-plan="${selectedPlanId || ''}"
          onclick="if(!event.target.closest('button'))openDestinationModal('${destination.id}',this.dataset.selectedPlan)"
        >
          <div class="relative h-56 overflow-hidden bg-brand-cream">
            <img class="dest-img h-full w-full object-cover transition-transform duration-500"
              src="${destination.image}"
              alt="Paisagem de ${destination.title}"
              onerror="this.onerror=null;this.src='${destination.fallback}'" />
            <span class="absolute left-4 top-4 rounded-full bg-brand-green px-3 py-1.5 text-xs font-display font-bold text-white">
              ${destination.categoryLabel}
            </span>
          </div>
          <div class="flex flex-col gap-4 p-6">
            <div>
              <p class="text-xs font-display font-bold uppercase tracking-wider text-brand-teal">${destination.location}</p>
              <h3 class="mt-2 font-display font-extrabold text-xl text-brand-green">${destination.title}</h3>
              ${planSelector}
              <p data-plan-summary class="mt-3 text-sm leading-relaxed text-brand-green/75">${selectedPlan.cardSummary || selectedPlan.summary}</p>
            </div>
            <div class="flex items-center justify-between gap-3 border-t border-brand-green/10 pt-4">
              <span data-plan-duration class="text-xs font-display font-bold text-brand-green/70">${selectedPlan.duration}</span>
              <span class="text-right">
                <span data-plan-price class="block font-display font-extrabold text-brand-green">${selectedPlan.price}</span>
                <span data-plan-price-note class="mt-1 block text-[10px] leading-tight text-brand-green/60">${selectedPlan.priceNote || ''}</span>
              </span>
            </div>
            <button type="button" onclick="event.stopPropagation();openDestinationModal('${destination.id}',this.closest('[data-destination-id]').dataset.selectedPlan)"
              class="w-full rounded-xl bg-brand-cream px-4 py-3 text-center text-sm font-display font-bold text-brand-green transition-colors group-hover:bg-brand-green group-hover:text-white">
              Conheça o roteiro
            </button>
          </div>
        </article>
      `;
      }).join('');
      destinationsGrid.scrollLeft = 0;
      updateDestinationsCarousel();
    }

    carouselPreviousButton.addEventListener('click', () => scrollDestinationsCarousel(-1));
    carouselNextButton.addEventListener('click', () => scrollDestinationsCarousel(1));
    destinationsGrid.addEventListener('scroll', updateDestinationsCarousel, { passive: true });
    window.addEventListener('resize', updateDestinationsCarousel);

    filterButtons.forEach(button => {
      button.addEventListener('click', () => {
        const category = button.dataset.filter;
        renderDestinations(category);
        filterButtons.forEach(filterButton => {
          const isActive = filterButton === button;
          filterButton.classList.toggle('bg-brand-green', isActive);
          filterButton.classList.toggle('text-white', isActive);
          filterButton.classList.toggle('shadow-sm', isActive);
          filterButton.classList.toggle('bg-white', !isActive);
          filterButton.classList.toggle('text-brand-green', !isActive);
          filterButton.classList.toggle('border', !isActive);
          filterButton.classList.toggle('border-brand-green/15', !isActive);
        });
      });
    });

    renderDestinations();
    imageCreditsList.innerHTML = destinationsData.map(destination => `
      <li>
        ${destination.imageSource
          ? `<a href="${destination.imageSource}" target="_blank" rel="noopener noreferrer" class="underline hover:text-brand-sun">${destination.title} — ${destination.imageCredit}</a>`
          : `<span>${destination.title} — ${destination.imageCredit}</span>`}
        ${destination.imageLicenseUrl && destination.imageLicense
          ? `<span> · </span><a href="${destination.imageLicenseUrl}" target="_blank" rel="noopener noreferrer" class="underline hover:text-brand-sun">${destination.imageLicense}</a>`
          : ''}
      </li>
    `).join('');

    // 3. Modal de Detalhes do Destino & Compatibilidade WhatsApp Mobile/WebView
    const WHATSAPP_NUMBER = '5511987351206';
    const modal = document.getElementById('destination-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const modalCtaBtn = document.getElementById('modal-cta-btn');
    const modalWaFallback = document.getElementById('modal-wa-fallback');
    const modalFallbackDirectLink = document.getElementById('modal-fallback-direct-link');
    const waFallbackToast = document.getElementById('wa-fallback-toast');
    const toastDirectLink = document.getElementById('toast-direct-link');
    let pageOverflowBeforeDestinationModal = null;

    function buildWhatsAppUrl(message) {
      return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    }

    function extractMessageFromWhatsAppUrl(url) {
      try {
        const parsed = new URL(url);
        return parsed.searchParams.get('text') || 'Olá, Teko Yby Turismo! Gostaria de atendimento.';
      } catch (e) {
        return 'Olá, Teko Yby Turismo! Gostaria de atendimento.';
      }
    }

    function copyTextWithFeedback(btnEl, textToCopy) {
      const text = textToCopy || 'Olá, Teko Yby Turismo! Gostaria de atendimento.';
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
      } catch (err) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).catch(() => {});
        }
      }
      document.body.removeChild(textarea);

      if (btnEl) {
        const originalHtml = btnEl.innerHTML;
        btnEl.innerHTML = '<span>✓ Copiado!</span>';
        btnEl.classList.add('bg-brand-green', 'text-white');
        setTimeout(() => {
          btnEl.innerHTML = originalHtml;
          btnEl.classList.remove('bg-brand-green', 'text-white');
        }, 2200);
      }
    }

    // Não bloqueia a navegação padrão da tag <a>; apenas tenta abrir e exibe fallback visual caso o sandbox/webview bloqueie
    function handleWhatsAppLinkClick(event, url, isInsideModal = false) {
      const msg = extractMessageFromWhatsAppUrl(url);
      window.__lastToastWhatsAppMsg = msg;
      toastDirectLink.href = url;

      if (isInsideModal) {
        window.__currentModalWhatsAppMsg = msg;
        modalFallbackDirectLink.href = url;
        modalWaFallback.classList.remove('hidden');
      } else {
        waFallbackToast.classList.remove('hidden');
      }

      try {
        const popup = window.open(url, '_blank', 'noopener,noreferrer');
        if (popup) {
          event.preventDefault();
        }
      } catch (err) {
        // Deixa a tag <a> executar o comportamento nativo do navegador
      }
    }

    function renderModalList(sectionId, listId, items) {
      const section = document.getElementById(sectionId);
      const list = document.getElementById(listId);
      const hasItems = Array.isArray(items) && items.length > 0;
      section.classList.toggle('hidden', !hasItems);
      list.innerHTML = hasItems ? items.map(item => `
        <li class="flex items-start gap-2.5">
          <span class="text-brand-terracotta font-bold mt-0.5" aria-hidden="true">•</span>
          <span>${item}</span>
        </li>
      `).join('') : '';
    }

    function openDestinationModal(id, planId) {
      const dest = destinationsData.find(d => d.id === id);
      if (!dest) return;
      const selectedPlanId = planId || selectedDestinationPlans[id] || (dest.plans && dest.plans[0].id);
      const selectedPlan = getDestinationPlan(dest, selectedPlanId);
      const planSwitcher = document.getElementById('modal-plan-switcher');
      modal.dataset.destinationId = id;
      if (dest.plans && dest.plans.length > 1) {
        selectedDestinationPlans[id] = selectedPlanId;
        planSwitcher.classList.remove('hidden');
        planSwitcher.innerHTML = dest.plans.map(plan => `
          <button type="button" data-plan-selector="${plan.id}" aria-pressed="${plan.id === selectedPlanId}"
            onclick="selectDestinationPlan('${id}','${plan.id}')"
            class="plan-option ${plan.id === selectedPlanId ? 'plan-option-active' : 'plan-option-inactive'}">
            ${plan.label}
          </button>
        `).join('');
      } else {
        planSwitcher.classList.add('hidden');
        planSwitcher.innerHTML = '';
      }

      document.getElementById('modal-img').src = selectedPlan.image;
      document.getElementById('modal-img').onerror = function() {
        this.onerror = null;
        this.src = selectedPlan.fallback;
      };
      document.getElementById('modal-img').alt = selectedPlan.title;
      document.getElementById('modal-badge').textContent = selectedPlan.categoryLabel;
      document.getElementById('modal-title').textContent = selectedPlan.title;
      document.getElementById('modal-duration').textContent = selectedPlan.duration;
      document.getElementById('modal-description').textContent = selectedPlan.summary;
      const modalExperience = document.getElementById('modal-experience');
      modalExperience.textContent = selectedPlan.experience || '';
      modalExperience.classList.toggle('hidden', !selectedPlan.experience);
      document.getElementById('modal-price').textContent = selectedPlan.price;
      document.getElementById('modal-price-note').textContent = selectedPlan.priceNote || 'Valor sujeito à confirmação na cotação.';
      const itinerary = selectedPlan.itinerary || [];
      const itinerarySection = document.getElementById('modal-itinerary-section');
      itinerarySection.classList.toggle('hidden', itinerary.length === 0);
      document.getElementById('modal-itinerary').innerHTML = itinerary.map((item, index) => `
        <li class="flex items-start gap-3">
          <span class="shrink-0 rounded-lg bg-brand-teal/10 px-2 py-1 text-xs font-display font-bold text-brand-teal">Dia ${index + 1}</span>
          <span class="text-sm text-brand-green/85">${item}</span>
        </li>
      `).join('');
      renderModalList('modal-included-section', 'modal-included', selectedPlan.included);
      renderModalList('modal-not-included-section', 'modal-not-included', selectedPlan.notIncluded);
      const conditionsSection = document.getElementById('modal-conditions-section');
      const conditions = document.getElementById('modal-conditions');
      conditions.textContent = selectedPlan.conditions || '';
      conditionsSection.classList.toggle('hidden', !selectedPlan.conditions);

      // Atualiza o link <a> real do botão do modal com mensagem personalizada contendo o nome exato do destino
      const modalMessage = `Olá, Teko Yby Turismo! Tenho interesse no roteiro ${selectedPlan.title} (${selectedPlan.duration}) e gostaria de mais informações e valores.`;
      const modalUrl = buildWhatsAppUrl(modalMessage);
      window.__currentModalWhatsAppMsg = modalMessage;
      modalCtaBtn.href = modalUrl;
      modalFallbackDirectLink.href = modalUrl;
      modalWaFallback.classList.add('hidden');

      document.getElementById('modal-highlights').innerHTML = selectedPlan.highlights.map(item => `
        <li class="flex items-start gap-2.5">
          <span class="text-brand-terracotta font-bold mt-0.5">✓</span>
          <span>${item}</span>
        </li>
      `).join('');

      modal.classList.remove('hidden');
      modal.classList.add('flex');
      if (pageOverflowBeforeDestinationModal === null) {
        pageOverflowBeforeDestinationModal = {
          html: document.documentElement.style.overflow,
          body: document.body.style.overflow
        };
      }
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    }

    function closeDestinationModal() {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      if (pageOverflowBeforeDestinationModal !== null) {
        document.documentElement.style.overflow = pageOverflowBeforeDestinationModal.html;
        document.body.style.overflow = pageOverflowBeforeDestinationModal.body;
        pageOverflowBeforeDestinationModal = null;
      }
    }

    closeModalBtn.addEventListener('click', closeDestinationModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeDestinationModal(); });

    // 4. Acordeão Interativo de Dúvidas (Destinos & Orçamento)
    document.querySelectorAll('.faq-toggle').forEach(btn => {
      btn.addEventListener('click', () => {
        const content = btn.nextElementSibling;
        const icon = btn.querySelector('.faq-icon');
        const isOpen = !content.classList.contains('hidden');

        content.classList.toggle('hidden');
        btn.setAttribute('aria-expanded', String(!isOpen));
        icon.textContent = isOpen ? '+' : '−';
      });
    });

    // 5. Abrir WhatsApp com Mensagem Personalizada para Dúvidas sobre Destinos ou Orçamento
    function openWhatsAppQuickQuestion(category, inputId) {
      const inputEl = document.getElementById(inputId);
      const customText = inputEl.value.trim();

      let baseMessage = '';
      if (category === 'destinos') {
        baseMessage = 'Olá, Teko Yby Turismo! Tenho uma dúvida sobre destinos e melhores épocas para viajar.';
      } else {
        baseMessage = 'Olá, Teko Yby Turismo! Gostaria de tirar dúvidas sobre orçamento, formas de pagamento e o que está incluso nos pacotes.';
      }

      const finalMessage = customText
        ? `${baseMessage}\n\nMinha dúvida: ${customText}`
        : baseMessage;

      window.open(buildWhatsAppUrl(finalMessage), '_blank', 'noopener,noreferrer');
    }

    // 7. Modais Legais: Política de Privacidade e Termos de Uso
    const legalModal = document.getElementById('legal-modal');
    const legalModalTitle = document.getElementById('legal-modal-title');
    const legalModalBody = document.getElementById('legal-modal-body');

    // 5. Sincronizar Links Reais <a> das Dúvidas Rápidas sobre Destinos e Orçamento
    function syncQuickQuestionHref(category, inputId, linkId) {
      const inputEl = document.getElementById(inputId);
      const linkEl = document.getElementById(linkId);
      const customText = inputEl.value.trim();

      let baseMessage = '';
      if (category === 'destinos') {
        baseMessage = 'Olá, Teko Yby Turismo! Tenho uma dúvida sobre destinos e melhores épocas para viajar.';
      } else {
        baseMessage = 'Olá, Teko Yby Turismo! Gostaria de tirar dúvidas sobre orçamento, formas de pagamento e o que está incluso nos pacotes.';
      }

      const finalMessage = customText
        ? `${baseMessage}\n\nMinha dúvida: ${customText}`
        : baseMessage;

      linkEl.href = buildWhatsAppUrl(finalMessage);
    }

    // 6. Formulário de Cadastro Rápido com Confirmação Instantânea e Link <a> Direto para WhatsApp
    const quoteForm = document.getElementById('quote-form');
    const formConfirmation = document.getElementById('form-confirmation');
    const confirmationSummary = document.getElementById('confirmation-summary');
    const sendToWhatsappBtn = document.getElementById('send-to-whatsapp-btn');
    const resetFormBtn = document.getElementById('reset-form-btn');

    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const topic = document.querySelector('input[name="contact-topic"]:checked').value;
      const name = document.getElementById('client-name').value.trim();
      const contact = document.getElementById('client-phone').value.trim();
      const destination = document.getElementById('destination-interest').value;
      const notes = document.getElementById('travel-notes').value.trim();

      confirmationSummary.innerHTML = `
        Olá, <strong class="text-brand-green">${name}</strong>! Preparamos sua mensagem de <strong class="text-brand-terracotta">${topic}</strong> (${destination}) para atendimento imediato pelo WhatsApp <strong>(11) 98735-1206</strong>. Toque no botão abaixo para abrir ou copie a mensagem pronta:
      `;

      const whatsappMsg =
        `Olá, Teko Yby Turismo! Vim pelo cadastro rápido do site.\n` +
        `• Assunto: ${topic}\n` +
        `• Nome: ${name}\n` +
        `• Contato: ${contact}\n` +
        `• Destino de interesse: ${destination}\n` +
        `• Mensagem: ${notes}`;

      window.__lastFormWhatsAppMsg = whatsappMsg;
      const finalWhatsAppUrl = buildWhatsAppUrl(whatsappMsg);
      sendToWhatsappBtn.href = finalWhatsAppUrl;

      quoteForm.classList.add('hidden');
      formConfirmation.classList.remove('hidden');

      try {
        window.open(finalWhatsAppUrl, '_blank', 'noopener,noreferrer');
      } catch (err) {
        // O link <a> na tela de confirmação permanece disponível para toque direto
      }
    });

    // 8. Menu Mobile
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const iconOpen = document.getElementById('icon-open');
    const iconClose = document.getElementById('icon-close');

    mobileMenuBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.contains('hidden');
      mobileMenu.classList.toggle('hidden');
      iconOpen.classList.toggle('hidden', !isHidden);
      iconClose.classList.toggle('hidden', isHidden);
      mobileMenuBtn.setAttribute('aria-expanded', String(isHidden));
    });

    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        iconOpen.classList.remove('hidden');
        iconClose.classList.add('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
