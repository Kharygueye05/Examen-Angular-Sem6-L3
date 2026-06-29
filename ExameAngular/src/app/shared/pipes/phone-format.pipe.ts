import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'phoneFormat',
  standalone: true
})
export class PhoneFormatPipe implements PipeTransform {
  transform(value: string): string {
    if (!value) return '';
    // Supprimer tous les caractères non numériques
    const cleaned = value.replace(/\D/g, '');
    // Si le numéro commence par 221, on le garde
    if (cleaned.startsWith('221') && cleaned.length === 12) {
      const prefix = cleaned.substring(0, 3);
      const rest = cleaned.substring(3);
      return `+${prefix} ${rest.substring(0, 2)} ${rest.substring(2, 5)} ${rest.substring(5, 7)} ${rest.substring(7, 9)}`;
    }
    // Sinon, format simple
    if (cleaned.length === 9) {
      return `${cleaned.substring(0, 2)} ${cleaned.substring(2, 5)} ${cleaned.substring(5, 7)} ${cleaned.substring(7, 9)}`;
    }
    return value;
  }
}