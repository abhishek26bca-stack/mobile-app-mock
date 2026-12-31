export type Plant = {
  id: string;
  commonName: string;
  scientificName: string;
  region: string;
  habitat: string;
  bloom: string;
  description: string;
  icon: string;
  sunlight: 'Full sun' | 'Partial shade' | 'Full shade';
  soil: 'Loamy' | 'Sandy' | 'Clay' | 'Rocky' | 'Moist';
  water: 'Low' | 'Moderate' | 'High';
  environment: 'Garden' | 'Prairie' | 'Woodland' | 'Wetland' | 'Container' | 'Rocky';
  extraFact: string;
  imageUrl: string;
};

const image = 'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=1200&q=80';

type PlantSeed = [
  commonName: string,
  scientificName: string,
  region: string,
  habitat: string,
  bloom: string,
  description: string,
  sunlight: Plant['sunlight'],
  soil: Plant['soil'],
  water: Plant['water'],
  environment: Plant['environment'],
  extraFact: string,
];

const seeds: PlantSeed[] = [
  ['Purple Coneflower', 'Echinacea purpurea', 'North America', 'Prairie, open woodland', 'Summer', 'A hardy perennial with daisy-like flowers that supports pollinators.', 'Full sun', 'Loamy', 'Moderate', 'Prairie', 'Seed heads provide winter food for birds.'],
  ['Wild Bergamot', 'Monarda fistulosa', 'North America', 'Prairie, meadow', 'Summer', 'Fragrant lavender blooms attract bees, butterflies, and hummingbirds.', 'Full sun', 'Loamy', 'Moderate', 'Prairie', 'Leaves can be used as an aromatic tea.'],
  ['Butterfly Milkweed', 'Asclepias tuberosa', 'North America', 'Dry prairie, roadside', 'Summer', 'Bright orange flowers provide nectar and support monarch caterpillars.', 'Full sun', 'Sandy', 'Low', 'Prairie', 'It is a host plant for monarch butterflies.'],
  ['Black-eyed Susan', 'Rudbeckia hirta', 'North America', 'Meadow, field', 'Summer to autumn', 'Golden-yellow flowers bring long-season color and seed for birds.', 'Full sun', 'Loamy', 'Low', 'Prairie', 'It tolerates poor soils once established.'],
  ['Common Yarrow', 'Achillea millefolium', 'Europe, Asia, North America', 'Dry meadow, roadside', 'Summer', 'Flat-topped flower clusters attract beneficial insects.', 'Full sun', 'Sandy', 'Low', 'Garden', 'It is widely used as a drought-tolerant ground cover.'],
  ['New England Aster', 'Symphyotrichum novae-angliae', 'North America', 'Wet meadow, prairie', 'Late summer to autumn', 'Purple daisy-like blooms provide late-season nectar.', 'Full sun', 'Moist', 'Moderate', 'Prairie', 'It is especially valuable for fall pollinators.'],
  ['Little Bluestem', 'Schizachyrium scoparium', 'North America', 'Prairie, open field', 'Summer', 'A warm-season grass with blue-green stems and copper autumn color.', 'Full sun', 'Sandy', 'Low', 'Prairie', 'It provides nesting cover for birds.'],
  ['Goldenrod', 'Solidago canadensis', 'North America', 'Field, meadow', 'Late summer to autumn', 'Tall sprays of yellow flowers support many native insects.', 'Full sun', 'Loamy', 'Low', 'Prairie', 'Goldenrod pollen is not the main cause of seasonal hay fever.'],
  ['Cardinal Flower', 'Lobelia cardinalis', 'North America', 'Wet woodland edge', 'Summer', 'Brilliant red spikes attract hummingbirds.', 'Partial shade', 'Moist', 'High', 'Wetland', 'It prefers consistently moist soil.'],
  ['Joe-Pye Weed', 'Eutrochium purpureum', 'North America', 'Wet meadow, woodland edge', 'Summer', 'Tall clusters of mauve flowers attract butterflies.', 'Full sun', 'Moist', 'High', 'Wetland', 'It can become a strong architectural focal point.'],
  ['Foamflower', 'Tiarella cordifolia', 'North America', 'Shaded woodland', 'Spring', 'Delicate white flower spikes rise above patterned foliage.', 'Full shade', 'Loamy', 'Moderate', 'Woodland', 'It makes a useful woodland ground cover.'],
  ['Wild Columbine', 'Aquilegia canadensis', 'North America', 'Rocky woodland', 'Spring', 'Red and yellow nodding flowers attract hummingbirds.', 'Partial shade', 'Rocky', 'Moderate', 'Woodland', 'Its unusual flowers have nectar spurs.'],
  ['Eastern Red Columbine', 'Aquilegia canadensis', 'North America', 'Woodland, rocky slope', 'Spring', 'A woodland perennial with distinctive red and yellow flowers.', 'Partial shade', 'Rocky', 'Moderate', 'Woodland', 'Seed can spread readily in suitable gardens.'],
  ['Virginia Bluebell', 'Mertensia virginica', 'North America', 'Moist woodland', 'Spring', 'Blue bell-shaped flowers emerge in rich spring shade.', 'Partial shade', 'Moist', 'Moderate', 'Woodland', 'It becomes dormant after flowering.'],
  ['Bloodroot', 'Sanguinaria canadensis', 'North America', 'Deciduous woodland', 'Early spring', 'A single white flower appears beside deeply lobed leaves.', 'Full shade', 'Loamy', 'Moderate', 'Woodland', 'It is one of the earliest woodland bloomers.'],
  ['Trillium', 'Trillium grandiflorum', 'North America', 'Rich woodland', 'Spring', 'A three-petaled white flower on a woodland perennial.', 'Full shade', 'Loamy', 'Moderate', 'Woodland', 'Plants may take years to establish from seed.'],
  ['Christmas Fern', 'Polystichum acrostichoides', 'North America', 'Woodland', 'Year-round foliage', 'An evergreen fern for shaded and sheltered gardens.', 'Full shade', 'Loamy', 'Moderate', 'Woodland', 'Its fronds remain green through winter.'],
  ['Lady Fern', 'Athyrium filix-femina', 'Northern Hemisphere', 'Moist woodland', 'Foliage', 'A graceful, feathery fern suited to cool shade.', 'Partial shade', 'Moist', 'High', 'Woodland', 'It prefers sheltered, humid locations.'],
  ['Hosta', 'Hosta plantaginea', 'Asia', 'Woodland garden', 'Summer', 'A shade perennial grown for its foliage and scented flowers.', 'Full shade', 'Loamy', 'Moderate', 'Garden', 'Slugs may damage tender leaves.'],
  ['Lenten Rose', 'Helleborus orientalis', 'Europe', 'Woodland garden', 'Late winter', 'Nodding flowers appear in cool-season shade.', 'Partial shade', 'Loamy', 'Moderate', 'Garden', 'All parts are toxic if eaten.'],
  ['Lavender', 'Lavandula angustifolia', 'Mediterranean', 'Dry garden', 'Summer', 'Fragrant purple flower spikes and gray-green foliage.', 'Full sun', 'Sandy', 'Low', 'Garden', 'Excellent drainage is essential.'],
  ['Rosemary', 'Salvia rosmarinus', 'Mediterranean', 'Dry coastal garden', 'Spring', 'Evergreen aromatic herb with blue flowers.', 'Full sun', 'Sandy', 'Low', 'Container', 'It dislikes persistent winter wetness.'],
  ['Thyme', 'Thymus vulgaris', 'Mediterranean', 'Rock garden', 'Summer', 'Low aromatic herb with tiny purple flowers.', 'Full sun', 'Sandy', 'Low', 'Container', 'It tolerates foot traffic in small spaces.'],
  ['Sage', 'Salvia officinalis', 'Mediterranean', 'Dry garden', 'Spring', 'Silvery aromatic foliage and purple flower spikes.', 'Full sun', 'Sandy', 'Low', 'Garden', 'Avoid overwatering established plants.'],
  ['Calendula', 'Calendula officinalis', 'Mediterranean', 'Open garden', 'Spring to autumn', 'Bright orange or yellow daisy flowers.', 'Full sun', 'Loamy', 'Moderate', 'Garden', 'Flowers are commonly used in pollinator gardens.'],
  ['Marigold', 'Tagetes patula', 'Central America', 'Open garden', 'Summer to autumn', 'Compact plants with warm yellow and orange flowers.', 'Full sun', 'Loamy', 'Moderate', 'Container', 'It is often grown as an annual.'],
  ['Cosmos', 'Cosmos bipinnatus', 'Central America', 'Open garden', 'Summer to autumn', 'Airy plants with pink, white, or orange daisies.', 'Full sun', 'Sandy', 'Low', 'Garden', 'Too much fertility can reduce flowering.'],
  ['Zinnia', 'Zinnia elegans', 'Central America', 'Open garden', 'Summer to autumn', 'Bold annual flowers in many colors.', 'Full sun', 'Loamy', 'Moderate', 'Garden', 'Good airflow reduces powdery mildew risk.'],
  ['Sunflower', 'Helianthus annuus', 'North America', 'Open field', 'Summer', 'Large yellow flowers and nutritious seeds.', 'Full sun', 'Loamy', 'Moderate', 'Garden', 'Tall varieties may need support.'],
  ['Coreopsis', 'Coreopsis lanceolata', 'North America', 'Prairie, meadow', 'Summer', 'Long-blooming yellow daisy flowers.', 'Full sun', 'Sandy', 'Low', 'Prairie', 'Deadheading encourages repeat bloom.'],
  ['Blanket Flower', 'Gaillardia aristata', 'North America', 'Dry prairie', 'Summer', 'Red and yellow flowers tolerate heat and poor soils.', 'Full sun', 'Sandy', 'Low', 'Prairie', 'It is a good drought-tolerant border plant.'],
  ['Prairie Dropseed', 'Sporobolus heterolepis', 'North America', 'Dry prairie', 'Late summer', 'Fine-textured grass with fragrant seed heads.', 'Full sun', 'Sandy', 'Low', 'Prairie', 'Seed heads may smell faintly of popcorn.'],
  ['Switchgrass', 'Panicum virgatum', 'North America', 'Prairie, wet meadow', 'Late summer', 'Tall native grass with airy seed heads.', 'Full sun', 'Loamy', 'Moderate', 'Prairie', 'It provides winter structure and wildlife cover.'],
  ['Blue Flag Iris', 'Iris versicolor', 'North America', 'Wetland', 'Late spring', 'Blue-purple iris flowers rise above sword-shaped leaves.', 'Full sun', 'Moist', 'High', 'Wetland', 'It grows well along pond margins.'],
  ['Swamp Milkweed', 'Asclepias incarnata', 'North America', 'Wet meadow', 'Summer', 'Pink flower clusters support butterflies and other pollinators.', 'Full sun', 'Moist', 'High', 'Wetland', 'It is a monarch host plant in moist habitats.'],
  ['Cattail', 'Typha latifolia', 'Worldwide temperate', 'Wetland', 'Summer', 'Tall emergent plant with distinctive brown flower heads.', 'Full sun', 'Moist', 'High', 'Wetland', 'It can spread aggressively in small ponds.'],
  ['Pickerelweed', 'Pontederia cordata', 'North America', 'Freshwater margin', 'Summer', 'Blue-violet flower spikes grow above glossy leaves.', 'Full sun', 'Moist', 'High', 'Wetland', 'It provides cover for aquatic wildlife.'],
  ['Japanese Maple', 'Acer palmatum', 'Japan', 'Woodland', 'Spring foliage', 'A small ornamental tree with finely cut leaves.', 'Partial shade', 'Loamy', 'Moderate', 'Garden', 'Protect delicate foliage from harsh afternoon sun.'],
  ['River Birch', 'Betula nigra', 'North America', 'Stream edge', 'Spring', 'A graceful native tree with peeling bark.', 'Full sun', 'Moist', 'Moderate', 'Garden', 'It tolerates wet soils better than many birches.'],
  ['Redbud', 'Cercis canadensis', 'North America', 'Woodland edge', 'Spring', 'Pink-purple blossoms cover bare branches in spring.', 'Partial shade', 'Loamy', 'Moderate', 'Garden', 'Seed pods and branches provide winter interest.'],
  ['Dogwood', 'Cornus florida', 'North America', 'Woodland', 'Spring', 'White or pink floral bracts and red autumn fruit.', 'Partial shade', 'Loamy', 'Moderate', 'Woodland', 'Birds eat the bright autumn berries.'],
  ['Serviceberry', 'Amelanchier canadensis', 'North America', 'Woodland edge', 'Spring', 'White flowers and edible blue-purple berries.', 'Full sun', 'Loamy', 'Moderate', 'Garden', 'Berries are enjoyed by people and birds.'],
  ['Winterberry', 'Ilex verticillata', 'North America', 'Wet woodland', 'Summer', 'Female plants develop bright red winter berries.', 'Full sun', 'Moist', 'Moderate', 'Wetland', 'A male pollinator is needed for berries.'],
  ['American Holly', 'Ilex opaca', 'North America', 'Woodland', 'Spring', 'Evergreen foliage and red berries on female plants.', 'Partial shade', 'Loamy', 'Moderate', 'Woodland', 'Berry production needs male and female plants.'],
  ['Sedge', 'Carex pensylvanica', 'North America', 'Dry woodland', 'Spring', 'Fine-textured native ground cover for shade.', 'Partial shade', 'Sandy', 'Low', 'Woodland', 'It can form a soft lawn substitute.'],
  ['Oregon Grape', 'Mahonia aquifolium', 'North America', 'Woodland', 'Spring', 'Evergreen leaves and blue berries on a shade-tolerant shrub.', 'Partial shade', 'Loamy', 'Low', 'Woodland', 'Yellow spring flowers are followed by edible berries.'],
  ['Bearberry', 'Arctostaphylos uva-ursi', 'Northern Hemisphere', 'Dry rocky ground', 'Spring', 'Low evergreen ground cover with pink flowers.', 'Full sun', 'Sandy', 'Low', 'Rocky', 'It is useful for stabilizing sandy slopes.'],
  ['Sedum', 'Sedum spectabile', 'Asia', 'Dry garden', 'Late summer', 'Succulent foliage and flat flower heads.', 'Full sun', 'Sandy', 'Low', 'Garden', 'Late blooms provide nectar for butterflies.'],
  ['Stonecrop', 'Sedum acre', 'Europe', 'Rock garden', 'Summer', 'Low mat-forming succulent with yellow flowers.', 'Full sun', 'Rocky', 'Low', 'Rocky', 'It thrives in shallow rocky soil.'],
  ['Fernleaf Lavender', 'Lavandula multifida', 'Mediterranean', 'Dry garden', 'Spring to summer', 'Finely divided foliage and violet flower spikes.', 'Full sun', 'Sandy', 'Low', 'Container', 'It is often grown for its ornamental foliage.'],
];

export const plants: Plant[] = seeds.map(([commonName, scientificName, region, habitat, bloom, description, sunlight, soil, water, environment, extraFact], index) => ({
  id: `${commonName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '')}-${index + 1}`,
  commonName,
  scientificName,
  region,
  habitat,
  bloom,
  description,
  sunlight,
  soil,
  water,
  environment,
  extraFact,
  icon: ['✿', '❀', '✦', '❈'][index % 4] ?? '✿',
  imageUrl: image,
}));
