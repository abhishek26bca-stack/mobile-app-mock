export type Plant = {
  id: string;
  commonName: string;
  scientificName: string;
  region: string;
  habitat: string;
  bloom: string;
  description: string;
  icon: string;
};

export const plants: Plant[] = [
  {
    id: 'purple-coneflower',
    commonName: 'Purple Coneflower',
    scientificName: 'Echinacea purpurea',
    region: 'Eastern and central North America',
    habitat: 'Prairie, open woodland',
    bloom: 'Summer',
    description: 'A hardy perennial with daisy-like flowers that supports pollinators.',
    icon: '✿',
  },
  {
    id: 'wild-bergamot',
    commonName: 'Wild Bergamot',
    scientificName: 'Monarda fistulosa',
    region: 'Much of North America',
    habitat: 'Prairie, meadow',
    bloom: 'Summer',
    description: 'Fragrant lavender blooms attract bees, butterflies, and hummingbirds.',
    icon: '❀',
  },
  {
    id: 'butterfly-milkweed',
    commonName: 'Butterfly Milkweed',
    scientificName: 'Asclepias tuberosa',
    region: 'Eastern and central North America',
    habitat: 'Dry prairie, roadside',
    bloom: 'Summer',
    description: 'Bright orange flowers provide nectar and support monarch caterpillars.',
    icon: '✦',
  },
  {
    id: 'black-eyed-susan',
    commonName: 'Black-eyed Susan',
    scientificName: 'Rudbeckia hirta',
    region: 'Most of North America',
    habitat: 'Meadow, field',
    bloom: 'Summer to autumn',
    description: 'Golden-yellow flowers bring long-season color and seed for birds.',
    icon: '✿',
  },
];
