import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContentService } from '../../services/content.service';
import { TranslatePipe } from '../../pipes/translate.pipe';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, TranslatePipe],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css'],
  styles: []
})
export class AboutComponent {
  private contentService = inject(ContentService);
  profile = this.contentService.profile;
  experience = this.contentService.experience;

  // expose indexed experience so templates can build translation keys per item
  experienceIndexed = computed(() => (this.experience() || []).map((it, idx) => ({ ...it, _index: idx })));
}
