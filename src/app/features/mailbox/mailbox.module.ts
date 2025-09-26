import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmailListComponent } from './email-list/email-list.component';
import { EmailDetailComponent } from './email-detail/email-detail.component';
import { MailboxRoutingModule } from './mailbox-routing.module';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { SharedUiModule } from "projects/shared-ui/src/public-api";

@NgModule({
  declarations: [
    EmailListComponent,
    EmailDetailComponent
  ],
  imports: [
    CommonModule,
    MailboxRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    SharedUiModule
]
})
export class MailboxModule { }
