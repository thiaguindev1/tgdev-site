export const categories = ['Panetones e chocotones', 'Rabanadas', 'Sobremesas especiais', 'Sobremesas finas', 'Tortas natalinas'];

const [panetones, rabanadas, especiais, finas, tortas] = categories;

const menu = [
  { id:'trufado-g', name:'Chocotone trufado G', category:panetones, photo:373, price:8990, desc:'Aproximadamente 700 g. A partir de 1 unidade.', option:'Sabor', options:['Brigadeiro','Ninho com Nutella','Nutella','Kinder Bueno White','Suflair','Ouro Branco'] },
  { id:'trufado-p', name:'Chocotone trufado P', category:panetones, photo:383, price:1499, desc:'Aproximadamente 180 g. Pedido mínimo de 20 unidades.', groupMinimum:20, option:'Sabor', options:['Doce de leite','Brigadeiro','Nutella'] },
  { id:'chocotone-g', name:'Chocotone G', category:panetones, photo:378, price:2390, desc:'Massa aveludada, úmida, artesanal e com gotas de chocolate. Aproximadamente 450 g. A partir de 1 unidade.' },
  { id:'chocotone-p', name:'Chocotone P', category:panetones, photo:389, price:790, wholesale:590, desc:'Massa aveludada, úmida, artesanal e com gotas de chocolate. A partir de 20 unidades, R$ 5,90 cada.' },
  { id:'panetone-g', name:'Panetone tradicional G', category:panetones, photo:394, price:2500, desc:'Panetone artesanal de frutas cristalizadas, macio, perfumado e irresistível. Aproximadamente 450 g. A partir de 1 unidade.' },
  { id:'rabanada', name:'Rabanada tradicional', category:rabanadas, photo:423, price:5990, kg:true, minimum:1, desc:'Fatias de pão douradas por fora, macias por dentro, envolvidas em açúcar e canela. Cerca de 12 a 15 pedaços por kg.' },
  { id:'rabanada-cobertura', name:'Rabanada com cobertura', category:rabanadas, photo:436, price:7990, kg:true, minimum:1, desc:'Cerca de 8 a 10 pedaços por kg.', option:'Cobertura', options:['Doce de leite','Brigadeiro','Ninho','Baba de moça'] },
  { id:'rabanada-assada', name:'Rabanada assada', category:rabanadas, photo:431, price:6990, kg:true, minimum:1, desc:'Leve, dourada e irresistível, com o sabor tradicional em uma versão assada e crocante. Cerca de 14 a 16 pedaços por kg.' },
  { id:'pudim', name:'Pudim', category:especiais, photo:441, desc:'A partir de 1 unidade. Disponível nas versões tradicional e diet.', option:'Tamanho e versão', options:[['Tradicional pequeno',4990],['Tradicional médio',6590],['Tradicional grande',9990],['Diet médio',8990],['Diet grande',12090]] },
  { id:'guirlanda', name:'Guirlanda de brownie', category:especiais, photo:446, price:18990, desc:'Massa de brownie artesanal com duas camadas de recheio.', option:'Recheio', options:['Ninho','Brigadeiro'] },
  { id:'manjar', name:'Manjar', category:especiais, photo:467, desc:'A partir de 1 unidade. Disponível nos tamanhos pequeno, médio e grande.', option:'Tamanho', options:[['Pequeno',5990],['Médio',7990],['Grande',15000]] },
  { id:'travessas', name:'Travessas natalinas', category:especiais, photo:95, contain:true, price:8990, option:'Sabor', options:['Limão','Maracujá','Uva'] },
  { id:'paves', name:'Pavês natalinos', category:especiais, photo:94, contain:true, option:'Sabor', options:[['Ouro Branco',17990],['Sonho de Valsa',17990],['Suflair',17990],['Banoffe',17990],['Folhata com morango',18990]] },
  { id:'tacas', name:'Taças finas', category:especiais, photo:93, contain:true, price:14590, option:'Sabor', options:['Morango com Ninho','Folhata de morango','Uva com 4 leites','Banoffe caramelizada','Abacaxi com coco'] },
  { id:'torteletes', name:'Torteletes', category:especiais, photo:92, contain:true, option:'Sabor', options:[['Limão',5990],['Morango',6990]] },
  { id:'banoffe', name:'Banoffe', category:finas, photo:527, price:18000 },
  { id:'cheesecake-morango', name:'Cheesecake de morango', category:finas, photo:533, price:9990, kg:true, minimum:1.5, desc:'A partir de 1,5 kg. Serve cerca de 10 a 12 pessoas.' },
  { id:'cheesecake-frutas', name:'Cheesecake de frutas vermelhas', category:finas, photo:518, price:9990, kg:true, minimum:1.5, desc:'A partir de 1,5 kg. Serve cerca de 10 a 12 pessoas.' },
  { id:'torta-alema', name:'Torta alemã', category:finas, photo:530, price:9990, kg:true, minimum:1.5, desc:'A partir de 1,5 kg. Serve cerca de 10 a 12 pessoas.' },
  { id:'tortas', name:'Tortas natalinas', category:tortas, photo:549, option:'Sabor', options:[['Nozes',11000],['Frutas vermelhas',11000],['Abacaxi com Ninho',8990],['Sufler',9990]], extra:2500, desc:'Tema e topo do bolo opcionais por R$ 25,00. Confirme o tamanho pelo WhatsApp.' }
];

export const products = menu.map(product => ({
  ...product,
  variants:(product.options ?? ['']).map(value => Array.isArray(value) ? value : [value, product.price])
}));
