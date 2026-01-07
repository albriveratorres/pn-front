import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-button',
  imports: [CommonModule],
  templateUrl: './button.html',
  styleUrl: './button.css',
})
export class Button implements OnInit {
  @Input() text: string = 'Botón'; // Texto del botón
  @Input() color: 'blue' | 'green' | 'red' | 'gray' = 'blue'; // Color predeterminado
  @Input() size: 'small' | 'medium' | 'large' = 'medium'; // Tamaño predeterminado
  @Input() disabled: boolean = false; // Estado deshabilitado


  buttonClasses: string = '';
  constructor() {}

  ngOnInit(): void {
    this.buttonClasses = this.getButtonClasses()
  }
  private getButtonClasses(): string {
    // Clases base para el botón
    let classes =
      'w-full text-white font-bold rounded-md py-3 transition-colors';

    // Clases de color
    switch (this.color) {
      case 'blue':
        classes += ' bg-indigo-600 hover:bg-indigo-700';
        break;
      case 'green':
        classes += ' bg-green-500 hover:bg-green-700';
        break;
      case 'red':
        classes += ' bg-red-500 hover:bg-red-700';
        break;
      case 'gray':
        classes += ' bg-gray-500 hover:bg-gray-700 ';
        break;
    }

    // Clases de tamaño
    switch (this.size) {
      case 'small':
        classes += ' py-1 px-3 text-sm';
        break;
      case 'medium':
        classes += ' py-2 px-4 text-base';
        break;
      case 'large':
        classes += ' py-3 px-6 text-lg';
        break;
    }

    // Clases para el estado deshabilitado
    if (this.disabled) {
      classes += ' opacity-50 cursor-not-allowed';
    }

    return classes;
  }
}
