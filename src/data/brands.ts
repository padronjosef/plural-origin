export interface Brand {
  name: string;
  src: string;
  width: number;
  height: number;
}

// Each width preserves the artwork's aspect ratio at a nominal height of 100.
const assets = {
  'Bandai': ['collectibles/bandai.svg', 103],
  'Barbie': ['collectibles/barbie.svg', 202],
  'Belkin': ['references/belkin.svg', 353],
  'Black+Decker': ['home/black-decker.svg', 194],
  'Bosch': ['references/bosch.svg', 446],
  'Calvin Klein': ['fragrances/calvin-klein.svg', 463],
  'CamelBak': ['references/camelbak.svg', 644],
  'Carolina Herrera': ['fragrances/carolina-herrera.svg', 1170],
  'Chanel': ['fragrances/chanel.svg', 600],
  'Chicco': ['baby/chicco.svg', 181],
  'Coleman': ['references/coleman.svg', 306],
  'Cuisinart': ['references/cuisinart.svg', 594],
  'DeWalt': ['home/dewalt.svg', 279],
  'Dior': ['fragrances/dior.svg', 231],
  'Eaton': ['references/eaton.png', 307],
  'Fisher-Price': ['baby/fisher-price.svg', 259],
  'Fiskars': ['references/fiskars.png', 762],
  'Funko': ['collectibles/funko.svg', 281],
  'FURminator': ['references/furminator.svg', 434],
  'GARDENA': ['references/gardena.png', 467],
  'Graco': ['baby/graco.svg', 297],
  'Hasbro': ['games/hasbro.svg', 91],
  'Hot Wheels': ['collectibles/hot-wheels.svg', 343],
  'Huggies': ['baby/huggies.svg', 434],
  'Hugo Boss': ['fragrances/hugo-boss.svg', 810],
  'IRIS USA': ['references/iris-usa.png', 99],
  'Joseph Joseph': ['references/joseph-joseph.svg', 234],
  'KitchenAid': ['home/kitchenaid.svg', 1136],
  'Klein Tools': ['references/klein-tools.png', 353],
  'KONG': ['references/kong.svg', 326],
  'Lacoste': ['fragrances/lacoste.svg', 564],
  'LEGO': ['collectibles/lego.svg', 100],
  'Legrand': ['references/legrand.svg', 400],
  'Leviton': ['references/leviton.svg', 297],
  'Logitech': ['references/logitech.svg', 343],
  'Makita': ['references/makita.png', 298],
  'Mattel': ['games/mattel.svg', 100],
  'Monopoly': ['games/monopoly.svg', 467],
  'MSR': ['references/msr.svg', 178],
  'Nylabone': ['references/nylabone.png', 190],
  'OXO': ['home/oxo.svg', 254],
  'Pampers': ['baby/pampers.svg', 167],
  'Petmate': ['references/petmate.svg', 265],
  'PetSafe': ['references/petsafe.svg', 409],
  'Philips': ['references/philips.png', 555],
  'Philips Avent': ['baby/philips-avent.svg', 207],
  'Pokémon': ['collectibles/pokemon.svg', 273],
  'Pyrex': ['home/pyrex.svg', 332],
  'Ravensburger': ['games/ravensburger.svg', 100],
  'Samsung': ['references/samsung.svg', 448],
  'SanDisk': ['references/sandisk.svg', 994],
  'SealLine': ['references/sealline.svg', 374],
  'Sony': ['references/sony.svg', 568],
  'Stanley': ['home/stanley.svg', 206],
  'Therm-a-Rest': ['references/therm-a-rest.svg', 698],
  'TP-Link': ['references/tp-link.svg', 263],
  'Tupperware': ['home/tupperware.svg', 672],
  'UNO': ['games/uno.svg', 143],
  'West Paw': ['references/west-paw.svg', 500],
  'Wilson': ['references/wilson.svg', 404],
} satisfies Record<string, [string, number]>;

export function brandList(...names: (keyof typeof assets)[]): Brand[] {
  return names.map(name => {
    const [asset, width] = assets[name];
    return { name, src: '/brands/' + asset, width, height: 100 };
  });
}
