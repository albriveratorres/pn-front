import { Injectable, signal } from '@angular/core';

export type ToastType = 'success' | 'error' | 'warning';

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  toast = signal({
    titulo: '',
    mensaje: '',
    visible: false,
    tipo: 'success' as ToastType,
  });

  private timeoutId?: number;

  mostrar(
    titulo: string,
    mensaje: string,
    tipo: ToastType = 'success',
    duracion = 3000
  ) {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }

    this.toast.set({
      titulo,
      mensaje,
      tipo,
      visible: true,
    });

    this.timeoutId = window.setTimeout(() => {
      this.toast.update(t => ({ ...t, visible: false }));
      this.timeoutId = undefined;
    }, duracion);
  }
}
