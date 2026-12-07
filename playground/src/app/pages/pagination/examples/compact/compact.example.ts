import { ChangeDetectionStrategy, Component, signal, type WritableSignal } from '@angular/core';
import { Card, Pagination, type PaginationState } from '@sushi-kit/angular';

@Component({
  selector: 'pg-pagination-compact-example',
  imports: [Card, Pagination],
  templateUrl: './compact.example.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaginationCompactExample {
  protected readonly page: WritableSignal<number> = signal<number>(8);
  protected readonly reportMessage: (state: PaginationState) => string = (state: PaginationState): string =>
    `Events ${state.firstItem}–${state.lastItem} of ${state.totalItems}`;
}
