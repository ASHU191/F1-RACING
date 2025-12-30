// Mock F1 Data

export interface Driver {
  id: number;
  name: string;
  firstName: string;
  lastName: string;
  number: number;
  team: string;
  teamColor: string;
  country: string;
  countryCode: string;
  points: number;
  wins: number;
  podiums: number;
  image: string;
}

export interface Team {
  id: number;
  name: string;
  fullName: string;
  color: string;
  colorSecondary: string;
  country: string;
  championships: number;
  drivers: string[];
  principal: string;
  powerUnit: string;
  image: string;
}

export interface Car {
  id: number;
  team: string;
  model: string;
  engine: string;
  power: string;
  topSpeed: string;
  weight: string;
  teamColor: string;
  image: string;
}

export interface Race {
  id: number;
  name: string;
  country: string;
  circuit: string;
  date: string;
  time: string;
  round: number;
  status: 'upcoming' | 'completed';
  winner?: string;
  image: string;
}

export interface Standing {
  position: number;
  name: string;
  team?: string;
  points: number;
  wins: number;
  change: 'up' | 'down' | 'same';
}

export const drivers: Driver[] = [
  {
    id: 1,
    name: "Max Verstappen",
    firstName: "Max",
    lastName: "Verstappen",
    number: 1,
    team: "Red Bull Racing",
    teamColor: "#3671C6",
    country: "Netherlands",
    countryCode: "NL",
    points: 575,
    wins: 19,
    podiums: 23,
    image: "/placeholder.svg"
  },
  {
    id: 2,
    name: "Sergio Perez",
    firstName: "Sergio",
    lastName: "Perez",
    number: 11,
    team: "Red Bull Racing",
    teamColor: "#3671C6",
    country: "Mexico",
    countryCode: "MX",
    points: 285,
    wins: 2,
    podiums: 8,
    image: "/placeholder.svg"
  },
  {
    id: 3,
    name: "Lewis Hamilton",
    firstName: "Lewis",
    lastName: "Hamilton",
    number: 44,
    team: "Mercedes",
    teamColor: "#27F4D2",
    country: "United Kingdom",
    countryCode: "GB",
    points: 234,
    wins: 0,
    podiums: 5,
    image: "/placeholder.svg"
  },
  {
    id: 4,
    name: "Charles Leclerc",
    firstName: "Charles",
    lastName: "Leclerc",
    number: 16,
    team: "Ferrari",
    teamColor: "#E80020",
    country: "Monaco",
    countryCode: "MC",
    points: 206,
    wins: 0,
    podiums: 4,
    image: "/placeholder.svg"
  },
  {
    id: 5,
    name: "Carlos Sainz",
    firstName: "Carlos",
    lastName: "Sainz",
    number: 55,
    team: "Ferrari",
    teamColor: "#E80020",
    country: "Spain",
    countryCode: "ES",
    points: 200,
    wins: 1,
    podiums: 6,
    image: "/placeholder.svg"
  },
  {
    id: 6,
    name: "Lando Norris",
    firstName: "Lando",
    lastName: "Norris",
    number: 4,
    team: "McLaren",
    teamColor: "#FF8000",
    country: "United Kingdom",
    countryCode: "GB",
    points: 195,
    wins: 0,
    podiums: 7,
    image: "/placeholder.svg"
  },
  {
    id: 7,
    name: "George Russell",
    firstName: "George",
    lastName: "Russell",
    number: 63,
    team: "Mercedes",
    teamColor: "#27F4D2",
    country: "United Kingdom",
    countryCode: "GB",
    points: 175,
    wins: 0,
    podiums: 3,
    image: "/placeholder.svg"
  },
  {
    id: 8,
    name: "Oscar Piastri",
    firstName: "Oscar",
    lastName: "Piastri",
    number: 81,
    team: "McLaren",
    teamColor: "#FF8000",
    country: "Australia",
    countryCode: "AU",
    points: 97,
    wins: 0,
    podiums: 2,
    image: "/placeholder.svg"
  },
];

export const teams: Team[] = [
  {
    id: 1,
    name: "Red Bull Racing",
    fullName: "Oracle Red Bull Racing",
    color: "#3671C6",
    colorSecondary: "#1E3A5F",
    country: "Austria",
    championships: 6,
    drivers: ["Max Verstappen", "Sergio Perez"],
    principal: "Christian Horner",
    powerUnit: "Honda RBPT",
    image: "/placeholder.svg"
  },
  {
    id: 2,
    name: "Ferrari",
    fullName: "Scuderia Ferrari",
    color: "#E80020",
    colorSecondary: "#8B0000",
    country: "Italy",
    championships: 16,
    drivers: ["Charles Leclerc", "Carlos Sainz"],
    principal: "Frédéric Vasseur",
    powerUnit: "Ferrari",
    image: "/placeholder.svg"
  },
  {
    id: 3,
    name: "Mercedes",
    fullName: "Mercedes-AMG Petronas F1 Team",
    color: "#27F4D2",
    colorSecondary: "#00A19C",
    country: "Germany",
    championships: 8,
    drivers: ["Lewis Hamilton", "George Russell"],
    principal: "Toto Wolff",
    powerUnit: "Mercedes",
    image: "/placeholder.svg"
  },
  {
    id: 4,
    name: "McLaren",
    fullName: "McLaren F1 Team",
    color: "#FF8000",
    colorSecondary: "#D76D00",
    country: "United Kingdom",
    championships: 8,
    drivers: ["Lando Norris", "Oscar Piastri"],
    principal: "Andrea Stella",
    powerUnit: "Mercedes",
    image: "/placeholder.svg"
  },
  {
    id: 5,
    name: "Aston Martin",
    fullName: "Aston Martin Aramco F1 Team",
    color: "#229971",
    colorSecondary: "#1A7A5A",
    country: "United Kingdom",
    championships: 0,
    drivers: ["Fernando Alonso", "Lance Stroll"],
    principal: "Mike Krack",
    powerUnit: "Mercedes",
    image: "/placeholder.svg"
  },
  {
    id: 6,
    name: "Alpine",
    fullName: "BWT Alpine F1 Team",
    color: "#FF87BC",
    colorSecondary: "#0090FF",
    country: "France",
    championships: 2,
    drivers: ["Pierre Gasly", "Esteban Ocon"],
    principal: "Bruno Famin",
    powerUnit: "Renault",
    image: "/placeholder.svg"
  },
];

export const cars: Car[] = [
  {
    id: 1,
    team: "Red Bull Racing",
    model: "RB20",
    engine: "Honda RBPT",
    power: "1,000+ HP",
    topSpeed: "370 km/h",
    weight: "798 kg",
    teamColor: "#3671C6",
    image: "/placeholder.svg"
  },
  {
    id: 2,
    team: "Ferrari",
    model: "SF-24",
    engine: "Ferrari 066/12",
    power: "1,000+ HP",
    topSpeed: "365 km/h",
    weight: "798 kg",
    teamColor: "#E80020",
    image: "/placeholder.svg"
  },
  {
    id: 3,
    team: "Mercedes",
    model: "W15",
    engine: "Mercedes M15",
    power: "1,000+ HP",
    topSpeed: "362 km/h",
    weight: "798 kg",
    teamColor: "#27F4D2",
    image: "/placeholder.svg"
  },
  {
    id: 4,
    team: "McLaren",
    model: "MCL38",
    engine: "Mercedes M15",
    power: "1,000+ HP",
    topSpeed: "368 km/h",
    weight: "798 kg",
    teamColor: "#FF8000",
    image: "/placeholder.svg"
  },
  {
    id: 5,
    team: "Aston Martin",
    model: "AMR24",
    engine: "Mercedes M15",
    power: "1,000+ HP",
    topSpeed: "360 km/h",
    weight: "798 kg",
    teamColor: "#229971",
    image: "/placeholder.svg"
  },
  {
    id: 6,
    team: "Alpine",
    model: "A524",
    engine: "Renault E-Tech RE24",
    power: "1,000+ HP",
    topSpeed: "358 km/h",
    weight: "798 kg",
    teamColor: "#FF87BC",
    image: "/placeholder.svg"
  },
];

export const races: Race[] = [
  {
    id: 1,
    name: "Bahrain Grand Prix",
    country: "Bahrain",
    circuit: "Bahrain International Circuit",
    date: "2024-03-02",
    time: "18:00",
    round: 1,
    status: "completed",
    winner: "Max Verstappen",
    image: "/placeholder.svg"
  },
  {
    id: 2,
    name: "Saudi Arabian Grand Prix",
    country: "Saudi Arabia",
    circuit: "Jeddah Corniche Circuit",
    date: "2024-03-09",
    time: "20:00",
    round: 2,
    status: "completed",
    winner: "Max Verstappen",
    image: "/placeholder.svg"
  },
  {
    id: 3,
    name: "Australian Grand Prix",
    country: "Australia",
    circuit: "Albert Park Circuit",
    date: "2024-03-24",
    time: "06:00",
    round: 3,
    status: "completed",
    winner: "Carlos Sainz",
    image: "/placeholder.svg"
  },
  {
    id: 4,
    name: "Japanese Grand Prix",
    country: "Japan",
    circuit: "Suzuka International Racing Course",
    date: "2024-04-07",
    time: "07:00",
    round: 4,
    status: "completed",
    winner: "Max Verstappen",
    image: "/placeholder.svg"
  },
  {
    id: 5,
    name: "Monaco Grand Prix",
    country: "Monaco",
    circuit: "Circuit de Monaco",
    date: "2024-05-26",
    time: "15:00",
    round: 8,
    status: "upcoming",
    image: "/placeholder.svg"
  },
  {
    id: 6,
    name: "Canadian Grand Prix",
    country: "Canada",
    circuit: "Circuit Gilles Villeneuve",
    date: "2024-06-09",
    time: "20:00",
    round: 9,
    status: "upcoming",
    image: "/placeholder.svg"
  },
  {
    id: 7,
    name: "British Grand Prix",
    country: "United Kingdom",
    circuit: "Silverstone Circuit",
    date: "2024-07-07",
    time: "16:00",
    round: 12,
    status: "upcoming",
    image: "/placeholder.svg"
  },
  {
    id: 8,
    name: "Italian Grand Prix",
    country: "Italy",
    circuit: "Autodromo Nazionale Monza",
    date: "2024-09-01",
    time: "15:00",
    round: 16,
    status: "upcoming",
    image: "/placeholder.svg"
  },
];

export const driverStandings: Standing[] = [
  { position: 1, name: "Max Verstappen", team: "Red Bull Racing", points: 575, wins: 19, change: "same" },
  { position: 2, name: "Sergio Perez", team: "Red Bull Racing", points: 285, wins: 2, change: "same" },
  { position: 3, name: "Lewis Hamilton", team: "Mercedes", points: 234, wins: 0, change: "up" },
  { position: 4, name: "Charles Leclerc", team: "Ferrari", points: 206, wins: 0, change: "down" },
  { position: 5, name: "Carlos Sainz", team: "Ferrari", points: 200, wins: 1, change: "same" },
  { position: 6, name: "Lando Norris", team: "McLaren", points: 195, wins: 0, change: "up" },
  { position: 7, name: "George Russell", team: "Mercedes", points: 175, wins: 0, change: "down" },
  { position: 8, name: "Oscar Piastri", team: "McLaren", points: 97, wins: 0, change: "up" },
];

export const teamStandings: Standing[] = [
  { position: 1, name: "Red Bull Racing", points: 860, wins: 21, change: "same" },
  { position: 2, name: "Mercedes", points: 409, wins: 0, change: "same" },
  { position: 3, name: "Ferrari", points: 406, wins: 1, change: "same" },
  { position: 4, name: "McLaren", points: 302, wins: 0, change: "up" },
  { position: 5, name: "Aston Martin", points: 280, wins: 0, change: "down" },
  { position: 6, name: "Alpine", points: 120, wins: 0, change: "same" },
];
