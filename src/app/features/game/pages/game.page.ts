import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GameService } from '../services/game.service';
import { GameFieldComponent } from '../components/game-field/game-field.component';
import { ModalComponent } from '../../../shared/ui/modal/modal.component';

@Component({
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    GameFieldComponent,
    ModalComponent
  ],
  templateUrl: './game.page.html',
  styleUrls: ['./game.page.scss']
})
export class GamePage implements OnInit {
  public gameService = inject(GameService);
  cells$ = this.gameService.cells$;
  computerScore$ = this.gameService.computerScore$;
  playerScore$ = this.gameService.playerScore$;
  timeMs = 1000;
  showModal = signal(false);
  winner$ = this.gameService.winner$;
  winner = signal('');
  
  constructor() {}

  ngOnInit() {
    this.gameService.initField();
    this.winner$.subscribe(message => {
      if (message) {
        this.endGame(message);
      }
    })
  }

  start() {
    this.gameService.startRound(this.timeMs);
  }

  click(cell: any) {
    this.gameService.clickCell(cell);
    this.start();
  }

  reset() {
    this.showModal.set(false);
    this.gameService.resetGame();
  }

  private endGame(message: string) {
    this.winner.set(message);
    this.showModal.set(true);

    setTimeout(() => {
      this.reset();
    }, 2000);
  }

  closeModal() {
    this.reset();
  }
}