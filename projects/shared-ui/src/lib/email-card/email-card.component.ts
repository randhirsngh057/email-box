import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Email } from 'src/app/models/email.model';

@Component({
  selector: 'lib-email-card',
  templateUrl: './email-card.component.html',
  styleUrls: ['./email-card.component.scss']
})
export class EmailCardComponent {
  @Input() email!: Email;
  @Input() selected = false;
  @Output() open = new EventEmitter<Email>();
  @Output() delete = new EventEmitter<string>();

  onOpen() { this.open.emit(this.email); }
  onDelete(ev: MouseEvent) { ev.stopPropagation(); this.delete.emit(this.email.id); }

  get displayTime(): string {
    try {
      const d = new Date(this.email.date);
      const h = d.getHours();
      const m = d.getMinutes().toString().padStart(2, '0');
      const ampm = h >= 12 ? 'PM' : 'AM';
      const hr = ((h + 11) % 12) + 1;
      return `${hr}:${m} ${ampm}`;
    } catch { return String(this.email.date); }
  }
}
