import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgxPaginationModule } from "ngx-pagination";

@Component({
  selector: 'app-pagination',
  imports: [NgxPaginationModule],
  templateUrl: './pagination.component.html',
  styleUrl: './pagination.component.scss',
})
export class PaginationComponent {
  @Input() currentPage = 1;
  @Input() totalItems = 0;
  @Input() pageSize = 10;

  @Output() pageChanged = new EventEmitter<number>();
}
