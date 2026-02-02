import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-modal',
  template: `
    <div class="overlay">
      <div class="modal">
        <ng-content></ng-content>
        <button (click)="close.emit()">Close</button>
      </div>
    </div>
  `,
  styleUrls: ['./modal.component.scss']
})
export class ModalComponent {
  @Output() close = new EventEmitter<void>();
}