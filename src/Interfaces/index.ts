export interface CityInterface {
  cityName: string;
  country: string;
  emoji: string;
  date: string;
  notes: string;
  position: PositionInterface;
  id: number;
}

export interface PositionInterface {
  lat: number;
  lng: number;
}

export interface CountryInterface {
  country: string;
  emoji: string;
}

export interface UserInterface {
  name: string;
  email: string;
  password: string;
  avatar: string;
}
