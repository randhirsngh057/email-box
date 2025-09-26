import { NgModule } from '@angular/core';
import { EmailCardComponent } from './email-card/email-card.component';
import { CommonModule } from '@angular/common';

@NgModule({
  declarations: [EmailCardComponent],
  imports: [CommonModule],
  exports: [EmailCardComponent]
})
export class SharedUiModule {}
