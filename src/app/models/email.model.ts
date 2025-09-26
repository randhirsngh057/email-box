export interface Attachment {
  id: string;
  name: string;
  dataUrl?: string;
  size?: number;
}

export interface Email {
  id: string;
  fromName: string;
  fromEmail: string;
  to: string;
  subject: string;
  body: string;
  date: string;
  folder: 'Inbox' | 'Sent' | 'Drafts' | 'Trash' | 'Spam' | 'Archive';
  unread?: boolean;
  hasAttachment?: boolean;
  priority?: 'low' | 'normal' | 'high';
  avatarColor?: string;
  attachments?: Attachment[];
  fromTitle?: string;
  avatarUrl?: string;
}
