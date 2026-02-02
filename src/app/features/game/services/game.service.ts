import { Injectable } from '@angular/core';
import { BehaviorSubject, timer, Subscription } from 'rxjs';
import { Cell } from '../models/cell.model';

@Injectable({ providedIn: 'root' })
export class GameService {
  readonly totalCells = 100;

  cells$ = new BehaviorSubject<Cell[]>([]);
  playerScore$ = new BehaviorSubject(0);
  computerScore$ = new BehaviorSubject(0);
  winner$ = new BehaviorSubject<string>('');

  private activeCellId: number | null = null;
  private timerSub?: Subscription;

  initField() {
    const cells = Array.from({ length: this.totalCells }, (_, i) => ({
      id: i,
      state: 'blue' as const
    }));
    this.cells$.next(cells);
  }

  startRound(timeMs: number) {
    if (this.activeCellId !== null) return;

    const cells = this.cells$.value;
    const freeCells = cells.filter(c => c.state === 'blue');
    if (!freeCells.length) return;

    const cell = freeCells[Math.floor(Math.random() * freeCells.length)];
    cell.state = 'yellow';
    this.activeCellId = cell.id;
    this.cells$.next([...cells]);

    this.timerSub = timer(timeMs).subscribe(
    () => { 
      this.clearTimer();
      this.failClick();
      this.startRound(timeMs);
    }) 
  }

  clickCell(cell: Cell) {
    if (cell.id !== this.activeCellId) return;

    this.clearTimer();
    cell.state = 'green';
    this.playerScore$.next(this.playerScore$.value + 1);
    this.activeCellId = null;
    this.cells$.next([...this.cells$.value]);
    this.checkWinner();
  }

  private failClick() {
    if (this.activeCellId === null) return;
    const cells = this.cells$.value;
    const cell = cells.find(c => c.id === this.activeCellId);
    if (!cell) return;

    cell.state = 'red';
    this.computerScore$.next(this.computerScore$.value + 1);
    this.activeCellId = null;
    this.cells$.next([...cells]);
    this.checkWinner();
  }

  resetGame() {
    this.clearTimer();
    this.activeCellId = null;
    this.playerScore$.next(0);
    this.computerScore$.next(0);
    this.initField();
  }

  checkWinner() {
    if (this.playerScore$.value === 10) {
      this.endGame('Player wins!');
    }
    if (this.computerScore$.value === 10) {
      this.endGame('Computer wins!');
    }
  }

  private endGame(message: string) {
    this.winner$.next(message);
    this.resetGame();
  }

  private clearTimer() {
    this.timerSub?.unsubscribe();
    this.timerSub = undefined;
  }
}