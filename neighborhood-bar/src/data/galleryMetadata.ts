/**
 * Gallery Photo Titles & Descriptions Configuration
 * 
 * To manually customize the Title, Description (caption), or Badge
 * for any photo in the gallery, add or edit an entry below using the photo's filename
 * (without the file extension, e.g., 'trivia-tuesday').
 * 
 * If a photo isn't listed here, its title and description are generated automatically
 * from its filename and category.
 */

export interface GalleryPhotoMeta {
  title?: string;
  caption?: string;
  badge?: string;
}

export const GALLERY_METADATA: Record<string, GalleryPhotoMeta> = {
  // --- Events: Tuesday Trivia ---
  'trivia-tuesday': {
    title: 'Tuesday Pub Trivia',
    caption: 'Teams battling it out for Your Company Name bar tabs every Tuesday from 7:00 – 9:00 PM.',
    badge: '🧠 Tuesday Trivia',
  },
  'trivia-crowd': {
    title: 'Tuesday Trivia Night Crowd',
    caption: 'Packed bar room with Alex Morgan hosting and Jordan Lee slinging cold drinks all night.',
    badge: '🧠 Tuesday Trivia',
  },

  // --- Events: Halloween 2026 ---
  'halloween-2026': {
    title: 'Halloween Party & Bonfire',
    caption: 'Costume contest, tarot card readings from 6-10 PM, patio bonfire, and scary movies.',
    badge: '🎃 Halloween 2026',
  },

  // --- Korean Fusion Kitchen Favorites ---
  'korean-fried-wings': {
    title: 'OGX Korean Fried Wings',
    caption: 'Double-fried Korean wings with sticky sweet-spicy gochujang glaze & pickled daikon.',
  },
  'crispy-fried-korean-chicken-sandwich': {
    title: 'Korean Fried Chicken Sandwich',
    caption: 'Crispy fried chicken breast on toasted brioche with kimchi slaw and house sauce.',
  },
  'korean-bulgogi': {
    title: 'Bulgogi Quesadilla',
    caption: 'Marinated beef bulgogi with melted mozzarella, scallions, and chipotle aioli.',
  },
  'crab-rangoon-mozzarella-sticks': {
    title: 'Crab Rangoon Sticks',
    caption: 'Golden fried mozzarella and savory crab rangoon blend served with sweet chili dip.',
  },

  // --- The Bar & Atmosphere ---
  'dive-bar-interior': {
    title: 'The Your Company Name Bar',
    caption: 'Classic wooden bar counter, vintage neon signs, and friendly neighborhood atmosphere.',
  },
  'cocktail-drink': {
    title: 'House Cocktail Creations',
    caption: 'Crafted drinks and honest pours by neighborhood bartenders.',
  },
  'bloody-mary-cocktail': {
    title: 'Kimchi Bloody Mary',
    caption: 'Signature house kimchi bloody mix served with savory garnishes and cold beer chasers.',
  },

  // --- Patio & Game Room ---
  'pool-table-game-room': {
    title: 'Billiards & Game Room',
    caption: 'Green-felt bar pool table under classic stained glass lighting. Free pool every Tuesday!',
  },
  'patio-outdoor': {
    title: 'Open-Air Back Patio',
    caption: 'String-lit brick patio beer garden, picnic tables, and fresh neighborhood air.',
  },
  'patio-back': {
    title: 'Patio Chill Sessions',
    caption: 'Relaxed outdoor seating with cold cans, picnic benches, and good neighborhood company.',
  },
};
