import { apiFetch } from './config';

export function getStructures() {
  return apiFetch('structures');
}

export function addStructure(data: { nomstructure: string; adressestructure: string }) {
  return apiFetch('structures', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}
