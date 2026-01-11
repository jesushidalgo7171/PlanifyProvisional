// signin.validator.ts
import { AbstractControl, ValidationErrors } from '@angular/forms';

// Validador genérico de ejemplo
export function validadorPersonalizado(control: AbstractControl): ValidationErrors | null {

  const valor = control.value;

  // Cambiar por la lógica real
  const esValido = true;

  return esValido ? null : { errorPersonalizado: true };
}

// Valida que la contraseña tenga al menos una mayúscula y un número
export function validadorPasswordFuerte(control: AbstractControl): ValidationErrors | null {

  const valor = control.value;

  // El required se valida por separado
  if (!valor) {
    return null;
  }

  const tieneMayuscula = /[A-Z]+/.test(valor);
  const tieneNumero = /[0-9]+/.test(valor);

  return tieneMayuscula && tieneNumero ? null : { passwordDebil: true };
}

// Valida que password y confirmPassword coincidan
export function validadorCoincidenciaPassword(control: AbstractControl): ValidationErrors | null {

  const valorConfirmacion = control.value;
  const formulario = control.parent;

  if (!formulario) {
    return null;
  }

  const valorPassword = formulario.get('password')?.value;

  if (!valorPassword || !valorConfirmacion) {
    return null;
  }

  return valorPassword === valorConfirmacion ? null : { passwordsNoCoinciden: true };
}
