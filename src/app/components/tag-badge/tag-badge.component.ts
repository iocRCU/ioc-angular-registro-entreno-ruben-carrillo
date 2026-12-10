import { Component, Input, ChangeDetectionStrategy  } from '@angular/core';

@Component({
  selector: 'app-tag-badge',
  standalone: true,
  templateUrl: './tag-badge.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './tag-badge.component.scss'
})
export class TagBadge {
  @Input({ required: true }) categoria!: string;
}