import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslatePipe } from '../../pipes/translate.pipe';
import { ContentService } from '../../services/content.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, TranslatePipe],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  private contentService = inject(ContentService);
  profile = this.contentService.profile;
  skills = this.contentService.skills;

  // Build a translation key for a skill category, e.g. 'Frontend' -> 'skills.category.frontend'
  categoryKey(cat: string) {
    if (!cat) return '';
    const k = cat.toString().toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
    return `skills.category.${k}`;
  }

  // Build a translation key for a skill item, e.g. 'GitHub Actions' -> 'skills.item.github_actions'
  skillKey(name: string) {
    if (!name) return '';
    const k = name.toString().toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
    return `skills.item.${k}`;
  }
}
