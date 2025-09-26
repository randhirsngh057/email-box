import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {
  activeKey = 'inbox';

  folders = [
    { key: 'inbox',   label: 'Inbox',   icon: 'envelope', badge: 21 },
    { key: 'flagged', label: 'Flagged', icon: 'star',     badge: 0  },
    { key: 'drafts',  label: 'Draft',   icon: 'file',     badge: 1  },
    { key: 'sent',    label: 'Sent',    icon: 'send',     badge: 0  },
    { key: 'trash',   label: 'Trash',   icon: 'trash',    badge: 0  },
    { key: 'more',    label: 'More',    icon: 'dots',     badge: 0  }
  ];

  @Output() folderChange = new EventEmitter<string>();

  setActive(folderKey: string) {
    this.activeKey = folderKey;
  }

  select(folderKey: string) {
    this.folderChange.emit(folderKey);
  }

  addFolder() {
    console.log('Add folder clicked');
  }
}
