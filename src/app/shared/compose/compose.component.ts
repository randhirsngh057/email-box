import { Component } from '@angular/core';

@Component({
  selector: 'app-compose',
  templateUrl: './compose.component.html',
  styleUrls: ['./compose.component.scss']
})
export class ComposeComponent {
  to = '';
  subject = '';
  body = '';
  files: File[] = [];

  onFiles(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files) {
      this.files = Array.from(input.files);
    }
  }

  send() {
    console.log('Sending email:', {
      to: this.to,
      subject: this.subject,
      body: this.body,
      files: this.files
    });
    alert('Email sent! (mock)');
    this.clearForm();
  }

  close() {
    console.log('Closing compose modal');
    alert('Compose closed');
    this.clearForm();
  }

  private clearForm() {
    this.to = '';
    this.subject = '';
    this.body = '';
    this.files = [];
  }
}
