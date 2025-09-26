import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Email, Attachment } from 'src/app/models/email.model';
import { EmailService } from 'src/app/services/email/email.service';

@Component({
  selector: 'app-email-detail',
  templateUrl: './email-detail.component.html',
  styleUrls: ['./email-detail.component.scss']
})
export class EmailDetailComponent {
  @Input() email?: Email | null;
  @Output() deleted = new EventEmitter<string>();
  @Output() sent = new EventEmitter<Email>();

  showReply = false;
  replyText = '';
  replyAttachments: Attachment[] = [];
  dropHover = false;
  placeholder =
    'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==';

  constructor(private emailService: EmailService) {}
  get friendlyDate(): string {
    if (!this.email) return '';
    const d = new Date(this.email.date);
    const today = new Date();
    const sameDay = d.toDateString() === today.toDateString();
    const hh = ((d.getHours() + 11) % 12) + 1;
    const mm = d.getMinutes().toString().padStart(2, '0');
    const ampm = d.getHours() >= 12 ? 'PM' : 'AM';
    return `${sameDay ? 'Today' : d.toLocaleDateString()} ${hh}:${mm} ${ampm}`;
  }

  get prettyTotalSize(): string {
    const total = (this.email?.attachments || []).reduce((s, a) => s + (a.size || 0), 0);
    return total ? this.humanFileSize(total) + ' total' : '';
  }

  get prettyReplySize(): string {
    const total = this.replyAttachments.reduce((s, a) => s + (a.size || 0), 0);
    return this.humanFileSize(total);
  }

  isImage(a: Attachment): boolean {
    const ext = a.name?.split('.').pop()?.toLowerCase();
    return (a.dataUrl?.startsWith('data:image/') ?? false)
      || ['png', 'jpg', 'jpeg', 'gif', 'webp', 'bmp', 'svg'].includes(ext || '');
  }

  fileExt(name: string): string {
    const ext = name?.split('.').pop() || '';
    return ext.toUpperCase();
  }

  humanFileSize(bytes: number): string {
    if (!bytes || isNaN(bytes)) return '0 B';
    const k = 1024, sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.min(Math.floor(Math.log(bytes) / Math.log(k)), sizes.length - 1);
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  }

  downloadAll() {
    (this.email?.attachments || [])
      .filter(a => !!a.dataUrl)
      .forEach(a => {
        const link = document.createElement('a');
        link.href = a.dataUrl as string;
        link.download = a.name || 'file';
        link.click();
      });
  }

  onDelete() {
    if (!this.email) return;
    this.emailService.delete(this.email.id);
    this.deleted.emit(this.email.id);
  }

  startReply() {
    this.showReply = true;
    setTimeout(() => {
      const ta = document.querySelector('.composer textarea') as HTMLTextAreaElement | null;
      ta?.focus();
    });
  }

  onAttach(ev: Event) {
    const input = ev.target as HTMLInputElement;
    if (!input.files?.length) return;
    this.readFiles(Array.from(input.files));
    input.value = '';
  }

  onDragOver(ev: DragEvent) {
    ev.preventDefault();
    this.dropHover = true;
  }

  onDragLeave(_: DragEvent) {
    this.dropHover = false;
  }

  onDrop(ev: DragEvent) {
    ev.preventDefault();
    this.dropHover = false;
    const files = ev.dataTransfer?.files ? Array.from(ev.dataTransfer.files) : [];
    if (files.length) this.readFiles(files);
  }

  private readFiles(files: File[]) {
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = () => {
        const att: Attachment = {
          id: typeof crypto !== 'undefined' && 'randomUUID' in crypto
            ? crypto.randomUUID()
            : `${Date.now()}-${Math.random().toString(36).slice(2)}`,
          name: file.name,
          dataUrl: String(reader.result),
          size: file.size
        };
        this.replyAttachments.push(att);
      };
      reader.readAsDataURL(file);
    });
  }

  removeReplyAttachment(id: string) {
    this.replyAttachments = this.replyAttachments.filter(a => a.id !== id);
  }

  clearReplyAttachments() {
    this.replyAttachments = [];
  }

  async sendReply() {
    if (!this.email) return;
    const body = this.replyText?.trim();
    if (!body && this.replyAttachments.length === 0) return;

    const reply: Email = {
      id: typeof crypto !== 'undefined' && 'randomUUID' in crypto
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      fromName: 'Mike Manson',
      fromEmail: 'iamkiran@gmail.com',
      to: this.email.fromEmail,
      subject: 'Re: ' + this.email.subject,
      body: body || '(no message)',
      date: new Date().toISOString(),
      folder: 'Sent',
      unread: false,
      hasAttachment: this.replyAttachments.length > 0,
      attachments: this.replyAttachments,
      avatarColor: '#2563eb',
      priority: 'normal'
    };

    try {
      (this.emailService as any).create?.(reply);  
    } catch {
      
    }

    this.sent.emit(reply);
    this.replyText = '';
    this.replyAttachments = [];
    this.showReply = false;
  }
}
