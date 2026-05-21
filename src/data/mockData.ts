import { Team, Driver } from '../types/formula1';

export const teams: Team[] = [
  { id: 1, name: 'Red Bull Racing', base: 'Milton Keynes, UK' },
  { id: 2, name: 'Ferrari', base: 'Maranello, Italy' },
  { id: 3, name: 'Mercedes', base: 'Brackley, UK' },
];

export const drivers: Driver[] = [
  { id: 1, name: 'Max Verstappen', teamId: 1 },
  { id: 2, name: 'Sergio Perez', teamId: 1 },
  { id: 3, name: 'Charles Leclerc', teamId: 2 },
  { id: 4, name: 'Lewis Hamilton', teamId: 3 },
];
