import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { Email } from 'src/app/models/email.model';

@Injectable({
  providedIn: 'root'
})
export class EmailService {
  private storeKey = 'mailbox_ui_emails_v1';
  private emails$ = new BehaviorSubject<Email[]>(this.loadSeeded());

  constructor() { }

  list(folder: string = 'Inbox'): Observable<Email[]> {
    return this.emails$.asObservable().pipe(
      map(list => list.filter(e => e.folder === folder)),
      delay(400)
    );
  }

  getById(id: string) {
    return of(this.getAll().find(e => e.id === id)).pipe(delay(150));
  }

  create(email: Email) {
    const current = this.getAll();
    const newList = [email, ...current];
    this.save(newList);
    this.emails$.next(newList);
  }

  update(id: string, patch: Partial<Email>) {
    const updated = this.getAll().map(e => e.id === id ? { ...e, ...patch } : e);
    this.save(updated);
    this.emails$.next(updated);
  }

  delete(id: string) {
    const filtered = this.getAll().filter(e => e.id !== id);
    this.save(filtered);
    this.emails$.next(filtered);
  }

  getAll(): Email[] {
    const raw = localStorage.getItem(this.storeKey);
    return raw ? JSON.parse(raw) : [];
  }

  private save(list: Email[]) {
    localStorage.setItem(this.storeKey, JSON.stringify(list));
  }

  private loadSeeded(): Email[] {
    const raw = localStorage.getItem(this.storeKey);
    if (raw) return JSON.parse(raw);

    // create 12 mock emails
    const now = new Date();
    const make = (i: number, folder = 'Inbox') => {
      const minuteOffset = i * 15;
      const d = new Date(now.getTime() - minuteOffset * 60 * 1000);
      return {
        id: `email-${i}`,
        fromName: ['Sam Miller', 'Lily Jones', 'Smith', 'Patrick', 'Sarah Wilson', 'Tom', 'Karen'][i % 7],
        fromEmail: `user${i}@example.com`,
        to: 'me@domain.com',
        subject: ['Portfolio', 'Invitations', 'Assignment Submission', 'Interview Scheduled', 'Marketing Campaign Review', 'Welcome', 'Meeting Notes'][i % 7] + (i > 0 ? ` #${i}` : ''),
        body: `This is a sample email body for message ${i}. Lorem ipsum dolor sit amet, consectetur adipiscing elit. ${'More content. '.repeat(i % 4)}`,
        date: d.toISOString(),
        folder: folder as any,
        unread: i < 3,
        hasAttachment: i % 4 === 0,
        priority: (i % 5 === 0) ? 'high' : 'normal',
        avatarColor: ['#ef4444', '#1f6feb', '#0ea5a4', '#f59e0b'][i % 4],
        attachments: []
      } as Email;
    };
    const seed = new Array(12).fill(0).map((_, i) => make(i));
    localStorage.setItem(this.storeKey, JSON.stringify(seed));
    return seed;
  }
}
