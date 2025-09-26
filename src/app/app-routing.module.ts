import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', redirectTo: 'mailbox/inbox', pathMatch: 'full' },
  { path: 'mailbox', loadChildren: () => import('./features/mailbox/mailbox.module').then(m => m.MailboxModule) },
  { path: '**', redirectTo: 'mailbox/inbox' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
