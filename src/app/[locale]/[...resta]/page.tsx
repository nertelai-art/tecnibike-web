import { notFound } from 'next/navigation';

// Qualsevol adreça que no existeix, dins d'un idioma: la pàgina 404 de la web (../not-found.tsx).
export default function NoExisteix() {
  notFound();
}
