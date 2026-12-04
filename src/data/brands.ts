export interface Brand {
  name: string;
  src: string;
  width: number;
  height: number;
}

// Each width preserves the artwork's aspect ratio at a nominal height of 100.
const assets = {
  'Bandai': ['coleccion/bandai.svg', 103],
  'Barbie': ['coleccion/barbie.svg', 202],
  'Belkin': ['references/belkin.svg', 353],
  'Black+Decker': ['hogar/black-decker.svg', 194],
  'Bosch': ['references/bosch.svg', 446],
  'Calvin Klein': ['fragancias/calvin-klein.svg', 463],
  'CamelBak': ['references/camelbak.svg', 644],
  'Carolina Herrera': ['fragancias/carolina-herrera.svg', 1170],
  'Chanel': ['fragancias/chanel.svg', 600],
  'Chicco': ['bebe/chicco.svg', 181],
  'Coleman': ['references/coleman.svg', 306],
  'Cuisinart': ['references/cuisinart.svg', 594],
  'DeWalt': ['hogar/dewalt.svg', 279],
  'Dior': ['fragancias/dior.svg', 231],
  'Eaton': ['references/eaton.png', 307],
  'Fisher-Price': ['bebe/fisher-price.svg', 259],
  'Fiskars': ['references/fiskars.png', 762],
  'Funko': ['coleccion/funko.svg', 281],
  'FURminator': ['references/furminator.svg', 434],
  'GARDENA': ['references/gardena.png', 467],
  'Graco': ['bebe/graco.svg', 297],
  'Hasbro': ['juegos/hasbro.svg', 91],
  'Hot Wheels': ['coleccion/hot-wheels.svg', 343],
  'Huggies': ['bebe/huggies.svg', 434],
  'Hugo Boss': ['fragancias/hugo-boss.svg', 810],
  'IRIS USA': ['references/iris-usa.png', 99],
  'Joseph Joseph': ['references/joseph-joseph.svg', 234],
  'KitchenAid': ['hogar/kitchenaid.svg', 1136],
  'Klein Tools': ['references/klein-tools.png', 353],
  'KONG': ['references/kong.svg', 326],
  'Lacoste': ['fragancias/lacoste.svg', 564],
  'LEGO': ['coleccion/lego.svg', 100],
  'Legrand': ['references/legrand.svg', 400],
  'Leviton': ['references/leviton.svg', 297],
  'Logitech': ['references/logitech.svg', 343],
  'Makita': ['references/makita.png', 298],
  'Mattel': ['juegos/mattel.svg', 100],
  'Monopoly': ['juegos/monopoly.svg', 467],
  'MSR': ['references/msr.svg', 178],
  'Nylabone': ['references/nylabone.png', 190],
  'OXO': ['hogar/oxo.svg', 254],
  'Pampers': ['bebe/pampers.svg', 167],
  'Petmate': ['references/petmate.svg', 265],
  'PetSafe': ['references/petsafe.svg', 409],
  'Philips': ['references/philips.png', 555],
  'Philips Avent': ['bebe/philips-avent.svg', 207],
  'Pokémon': ['coleccion/pokemon.svg', 273],
  'Pyrex': ['hogar/pyrex.svg', 332],
  'Ravensburger': ['juegos/ravensburger.svg', 100],
  'Samsung': ['references/samsung.svg', 448],
  'SanDisk': ['references/sandisk.svg', 994],
  'SealLine': ['references/sealline.svg', 374],
  'Sony': ['references/sony.svg', 568],
  'Stanley': ['hogar/stanley.svg', 206],
  'Therm-a-Rest': ['references/therm-a-rest.svg', 698],
  'TP-Link': ['references/tp-link.svg', 263],
  'Tupperware': ['hogar/tupperware.svg', 672],
  'UNO': ['juegos/uno.svg', 143],
  'West Paw': ['references/west-paw.svg', 500],
  'Wilson': ['references/wilson.svg', 404],
} satisfies Record<string, [string, number]>;

export function brandList(...names: (keyof typeof assets)[]): Brand[] {
  return names.map(name => {
    const [asset, width] = assets[name];
    return { name, src: '/marcas/' + asset, width, height: 100 };
  });
}
