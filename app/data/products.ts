export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductImage {
  src: string;
  alt: string;
  color: string;
}

export interface Product3DModel {
  id: "branco" | "preto" | string;
  name: string;
  colorName: string;
  modelUrl: string;
  colorHex: string;
  colorGradient: string;
  badge: string;
  tagline: string;
  description: string;
  scale?: number;
}

export interface ProductValueProp {
  title: string;
  description: string;
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string;
  price: number;
  priceCustom: number;
  currency: string;
  customizable: boolean;
  images: ProductImage[];
  specs: ProductSpec[];
  badge?: string;
  models3D?: Product3DModel[];
  modelScale?: number;
  valueProps?: ProductValueProp[];
}

export const products: Product[] = [
  {
    id: "disup",
    name: "Disup",
    tagline: "O seu suporte de lata",
    description:
      "Suporte de lata impresso em 3D com design exclusivo. Disponível com personalização de iniciais para tornar único.",
    longDescription:
      "O DISUP é um suporte de lata com design orgânico e elegante, inspirado em formas naturais. Cada peça é produzida individualmente com filamento de alta qualidade. A opção personalizada traz as iniciais do cliente em relevo no escudo frontal da peça — ideal para presente ou coleção pessoal.",
    price: 84.90,
    priceCustom: 99.90,
    currency: "BRL",
    customizable: true,
    badge: "Personalizável",
    models3D: [
      {
        id: "branco",
        name: "DISUP Branco Ártico",
        colorName: "Branco Ártico",
        modelUrl: "/products/disup/Disup-branco.glb",
        colorHex: "#f8fafc",
        colorGradient: "linear-gradient(135deg, #ffffff 0%, #cbd5e1 100%)",
        badge: "Mais Procurado",
        tagline: "Acabamento puro e sedoso",
        description: "Acabamento sedoso em PLA premium com alta fidelidade de detalhes e estética pura.",
      },
      {
        id: "preto",
        name: "DISUP Preto Ônix",
        colorName: "Preto Ônix",
        modelUrl: "/products/disup/Disup-preto.glb",
        colorHex: "#121217",
        colorGradient: "linear-gradient(135deg, #373747 0%, #0d0d12 100%)",
        badge: "Edição Especial",
        tagline: "Minimalista e imponente",
        description: "Tonalidade profunda fosca com absorção de luz e visual contemporâneo arrojado.",
      },
    ],
    images: [
      {
        src: "/products/disup/disup-branco.svg",
        alt: "DISUP na cor branca",
        color: "Branco",
      },
      {
        src: "/products/disup/disup-creme.svg",
        alt: "DISUP na cor creme",
        color: "Creme",
      },
      {
        src: "/products/disup/disup-amarelo.svg",
        alt: "DISUP na cor amarela",
        color: "Amarelo",
      },
    ],
    specs: [
      { label: "Material", value: "PLA de alta resistência" },
      { label: "Dimensões", value: "≈ 12 × 8 × 10 cm" },
      { label: "Compatível com", value: "Latas 350ml e 473ml" },
      { label: "Cores disponíveis", value: "Branco Ártico e Preto Ônix" },
      { label: "Personalização", value: "Iniciais em relevo (2 letras)" },
      { label: "Prazo de produção", value: "3–5 dias úteis" },
    ],
    valueProps: [
      {
        title: "Impressão 3D de Alta Resolução",
        description: "Geometria lapidada com precisão dimensional e estética orgânica sofisticada.",
      },
      {
        title: "Empunhadura Ergonômica",
        description: "Encaixe perfeito para latas de 350ml e 473ml, mantendo o conforto térmico da pegada.",
      },
      {
        title: "Gravação Exclusiva",
        description: "Opção de iniciais em relevo no escudo frontal para tornar sua peça verdadeiramente única.",
      },
    ],
  },

  {
    id: "wallepus",
    name: "Wallepus",
    tagline: "O seu suporte de headset e controle",
    description:
      "Suporte de parede impresso em 3D para headset e controles de videogame. Design exclusivo, geométrico e de alta resistência.",
    longDescription:
      "O Wallepus é um suporte de parede meticulosamente projetado para acomodar headset e controles com total estabilidade e estilo. Produzido com filamento de alta qualidade e precisão de impressão 3D, organiza o seu setup gamer com a identidade refinada da Diamond Lepus.",
    price: 64.90,
    priceCustom: 79.90,
    currency: "BRL",
    customizable: true,
    badge: "Personalizável",
    models3D: [
      {
        id: "branco",
        name: "Wallepus Branco Ártico",
        colorName: "Branco Ártico",
        modelUrl: "/products/KitParede/KITPAREDE-BRANCO.glb",
        colorHex: "#f8fafc",
        colorGradient: "linear-gradient(135deg, #ffffff 0%, #cbd5e1 100%)",
        badge: "Mais Procurado",
        tagline: "Acabamento puro e sedoso",
        description: "Acabamento sedoso em PLA premium com alta fidelidade de detalhes e estética pura.",
      },
      {
        id: "preto",
        name: "Wallepus Preto Ônix",
        colorName: "Preto Ônix",
        modelUrl: "/products/KitParede/KITPAREDE-PRETO.glb",
        colorHex: "#121217",
        colorGradient: "linear-gradient(135deg, #373747 0%, #0d0d12 100%)",
        badge: "Edição Especial",
        tagline: "Minimalista e imponente",
        description: "Tonalidade profunda fosca com absorção de luz e visual contemporâneo arrojado.",
      },
    ],
    images: [
      {
        src: "/products/disup/disup-branco.svg",
        alt: "Wallepus na cor branca",
        color: "Branco",
      },
      {
        src: "/products/disup/disup-creme.svg",
        alt: "Wallepus na cor creme",
        color: "Creme",
      },
      {
        src: "/products/disup/disup-amarelo.svg",
        alt: "Wallepus na cor preta",
        color: "Preto",
      },
    ],
    specs: [
      { label: "Material", value: "PLA de alta resistência mecânica" },
      { label: "Dimensões", value: "≈ 16 × 7 × 4 cm" },
      { label: "Compatível com", value: "Headsets e controles (Xbox, PlayStation e afins)" },
      { label: "Cores disponíveis", value: "Branco Ártico e Preto Ônix" },
      { label: "Fixação", value: "Fita dupla-face extraforte ou parafusos" },
      { label: "Prazo de produção", value: "3–5 dias úteis" },
    ],
    valueProps: [
      {
        title: "Impressão 3D de Alta Resolução",
        description: "Estrutura reforçada com precisão milimétrica e acabamento estético sofisticado.",
      },
      {
        title: "Suporte Integrado Gamer",
        description: "Acomoda confortavelmente seu headset e controles, mantendo os cabos e acessórios alinhados.",
      },
      {
        title: "Instalação Versátil",
        description: "Fixação limpa e segura na parede, transformando periféricos em parte da decoração do setup.",
      },
    ],
  },
];

export const brandInfo = {
  name: "Diamond Lepus",
  tagline: "Impressão 3D com identidade",
  about: `A Diamond Lepus nasceu da paixão pela fabricação digital e pelo design funcional. Cada peça produzida carrega a precisão da tecnologia de impressão 3D aliada à personalidade única de quem a encomenda.\n\nNossa marca acredita que objetos do cotidiano podem — e devem — ter identidade. Por isso criamos produtos que unem estética, funcionalidade e personalização, tornando cada peça verdadeiramente sua.`,
  contact: {
    instagram: "@diamondlepus", // ← atualize aqui
    whatsapp: "+55 (XX) XXXXX-XXXX", // ← atualize aqui
    email: "contato@diamondlepus.com", // ← atualize aqui
  },
};
