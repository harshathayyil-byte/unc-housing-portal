export interface Dorm {
  id: string;
  name: string;
  lat: number;
  lng: number;
  capacity: number;
  campusArea: 'North' | 'Mid' | 'South' | 'Apartments';
  description?: string;
}

export const STUDENT_UNION_COORDS: [number, number] = [35.9106, -79.0478];

export const DORMS: Dorm[] = [
  // North Campus
  { id: 'alderman', name: 'Alderman', lat: 35.914505, lng: -79.048332, capacity: 100, campusArea: 'North' },
  { id: 'alexander', name: 'Alexander', lat: 35.911526, lng: -79.046326, capacity: 170, campusArea: 'North' },
  { id: 'cobb', name: 'Cobb', lat: 35.912075, lng: -79.044151, capacity: 400, campusArea: 'North' },
  { id: 'connor', name: 'Connor', lat: 35.910870, lng: -79.046071, capacity: 200, campusArea: 'North' },
  { id: 'everett', name: 'Everett', lat: 35.912785, lng: -79.046699, capacity: 100, campusArea: 'North' },
  { id: 'graham', name: 'Graham', lat: 35.913024, lng: -79.046645, capacity: 100, campusArea: 'North' },
  { id: 'grimes', name: 'Grimes', lat: 35.912418, lng: -79.048460, capacity: 100, campusArea: 'North' },
  { id: 'joyner', name: 'Joyner', lat: 35.911032, lng: -79.046147, capacity: 170, campusArea: 'North' },
  { id: 'kenan', name: 'Kenan', lat: 35.914557, lng: -79.047544, capacity: 120, campusArea: 'North' },
  { id: 'lewis', name: 'Lewis', lat: 35.912419, lng: -79.046947, capacity: 90, campusArea: 'North' },
  { id: 'mangum', name: 'Mangum', lat: 35.912025, lng: -79.047500, capacity: 90, campusArea: 'North' },
  { id: 'manly', name: 'Manly', lat: 35.912644, lng: -79.047917, capacity: 100, campusArea: 'North' },
  { id: 'mcclinton', name: 'McClinton (Aycock)', lat: 35.913024, lng: -79.046645, capacity: 400, campusArea: 'North' },
  { id: 'mciver', name: 'McIver', lat: 35.914557, lng: -79.047544, capacity: 100, campusArea: 'North' },
  { id: 'old-east', name: 'Old East', lat: 35.912244, lng: -79.050776, capacity: 70, campusArea: 'North' },
  { id: 'old-west', name: 'Old West', lat: 35.911979, lng: -79.051781, capacity: 70, campusArea: 'North' },
  { id: 'ruffin', name: 'Ruffin', lat: 35.911770, lng: -79.048068, capacity: 100, campusArea: 'North' },
  { id: 'spencer', name: 'Spencer', lat: 35.914829, lng: -79.049065, capacity: 150, campusArea: 'North' },
  { id: 'stacy', name: 'Stacy', lat: 35.912640, lng: -79.046371, capacity: 100, campusArea: 'North' },
  { id: 'winston', name: 'Winston', lat: 35.910335, lng: -79.046087, capacity: 200, campusArea: 'North' },
  
  // Mid Campus
  { id: 'carmichael', name: 'Carmichael', lat: 35.908275, lng: -79.045968, capacity: 485, campusArea: 'Mid' },
  { id: 'parker', name: 'Parker', lat: 35.906951, lng: -79.044435, capacity: 150, campusArea: 'Mid' },
  { id: 'teague', name: 'Teague', lat: 35.907645, lng: -79.044998, capacity: 200, campusArea: 'Mid' },
  { id: 'avery', name: 'Avery', lat: 35.906418, lng: -79.044472, capacity: 250, campusArea: 'Mid' },
  
  // South Campus
  { id: 'craige', name: 'Craige', lat: 35.902637, lng: -79.045715, capacity: 600, campusArea: 'South' },
  { id: 'craige-north', name: 'Craige North', lat: 35.903225, lng: -79.045753, capacity: 100, campusArea: 'South' },
  { id: 'ehringhaus', name: 'Ehringhaus', lat: 35.904274, lng: -79.043320, capacity: 600, campusArea: 'South' },
  { id: 'hardin', name: 'Hardin', lat: 35.903984, lng: -79.046139, capacity: 200, campusArea: 'South' },
  { id: 'hinton-james', name: 'Hinton James', lat: 35.902069, lng: -79.042793, capacity: 1000, campusArea: 'South' },
  { id: 'horton', name: 'Horton', lat: 35.903225, lng: -79.045753, capacity: 300, campusArea: 'South' },
  { id: 'koury', name: 'Koury', lat: 35.903568, lng: -79.043474, capacity: 250, campusArea: 'South' },
  { id: 'morrison', name: 'Morrison', lat: 35.904493, lng: -79.046159, capacity: 800, campusArea: 'South' },
  
  // Apartments
  { id: 'ram-village-1', name: 'Ram Village 1', lat: 35.902500, lng: -79.044800, capacity: 200, campusArea: 'Apartments' },
  { id: 'ram-village-2', name: 'Ram Village 2', lat: 35.902300, lng: -79.044700, capacity: 200, campusArea: 'Apartments' },
  { id: 'ram-village-3', name: 'Ram Village 3', lat: 35.902100, lng: -79.044600, capacity: 200, campusArea: 'Apartments' },
  { id: 'taylor', name: 'Taylor (Ram Village 4)', lat: 35.902125, lng: -79.044592, capacity: 150, campusArea: 'Apartments' },
  { id: 'ram-village-5', name: 'Ram Village 5', lat: 35.901900, lng: -79.044500, capacity: 169, campusArea: 'Apartments' },
  { id: 'baity-hill-1900', name: 'Baity Hill (1900)', lat: 35.898818, lng: -79.041610, capacity: 250, campusArea: 'Apartments' },
  { id: 'baity-hill-1401', name: 'Baity Hill (1401)', lat: 35.898172, lng: -79.045290, capacity: 250, campusArea: 'Apartments' },
];
