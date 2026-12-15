import type { Metadata } from 'next';
import { ComplaintsBookForm } from '@/components/sections/complaints-book-form';

export const metadata: Metadata = {
    title: 'Libro de Reclamaciones',
    description:
        'Libro de Reclamaciones virtual de FITNOW GYM conforme al Código de Protección y Defensa del Consumidor (Ley N° 29571) en San Juan de Miraflores, Lima, Perú.',
};

export default function LibroDeReclamacionesPage() {
    return <ComplaintsBookForm />;
}