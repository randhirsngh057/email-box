import { Component, ElementRef, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { map, Observable } from 'rxjs';
import { Email } from 'src/app/models/email.model';
import { EmailService } from 'src/app/services/email/email.service';

@Component({
  selector: 'app-email-list',
  templateUrl: './email-list.component.html',
  styleUrls: ['./email-list.component.scss']
})
export class EmailListComponent {
  @ViewChild('cardsRef') cardsRef?: ElementRef<HTMLDivElement>;

  emails$!: Observable<Email[]>;
  allEmails: Email[] = [];
  selectedEmail?: Email | null;
  folder = 'Inbox';
  query = '';
  private lastScrollTop = 0;

  constructor(
    private emailService: EmailService,
    private route: ActivatedRoute
  ) { }

  ngOnInit() {
    this.route.url.subscribe(segments => {
      const first = segments[0]?.path || 'inbox';
      this.folder = (first.charAt(0).toUpperCase() + first.slice(1)) as any;
      this.loadList();
    });
  }

  private filter(list: Email[]) {
    if (!this.query) return list;
    const q = this.query.toLowerCase();
    return list.filter(e =>
      (e.fromName + ' ' + e.subject + ' ' + e.body).toLowerCase().includes(q)
    );
  }

  loadList() {
    this.saveScroll();

    this.emails$ = this.emailService.list(this.folder).pipe(
      map(list => {
        this.allEmails = list;
        const filtered = this.filter(list);
        if (filtered.length) {
          const still = filtered.find(e => e.id === this.selectedEmail?.id);
          if (!still) this.selectedEmail = filtered[0];
        } else {
          this.selectedEmail = undefined;
        }
        setTimeout(() => this.restoreScroll(), 0);
        return filtered;
      })
    );
  }

  open(email: Email) {
    this.selectedEmail = email;
    if (email.unread) this.emailService.update(email.id, { unread: false });
  }

  onDelete(id: string) {
    this.emailService.delete(id);
    if (this.selectedEmail?.id === id) this.selectedEmail = undefined;
    this.loadList();
  }

  onDeletedFromDetail(id: string) {
    this.onDelete(id);
  }

  onSentFromDetail(newEmail: Email) {
    try {
      (this.emailService as any).create?.(newEmail);
    } catch {

    }

    if (this.folder.toLowerCase() === 'sent') {
      this.selectedEmail = newEmail;
    }
    this.loadList();
  }

  onKey(ev: KeyboardEvent) {
    const list = this.filter(this.allEmails);
    if (!list.length) return;
    const idx = Math.max(0, list.findIndex(e => e.id === this.selectedEmail?.id));
    if (ev.key === 'ArrowDown') {
      this.selectedEmail = list[Math.min(idx + 1, list.length - 1)];
      ev.preventDefault();
    } else if (ev.key === 'ArrowUp') {
      this.selectedEmail = list[Math.max(idx - 1, 0)];
      ev.preventDefault();
    } else if (ev.key === 'Enter' && this.selectedEmail) {
      this.open(this.selectedEmail);
      ev.preventDefault();
    }
  }

  private saveScroll() {
    const el = this.cardsRef?.nativeElement;
    if (el) this.lastScrollTop = el.scrollTop;
  }

  private restoreScroll() {
    const el = this.cardsRef?.nativeElement;
    if (el) el.scrollTop = this.lastScrollTop;
  }
}
