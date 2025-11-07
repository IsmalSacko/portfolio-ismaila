import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ContentService } from '../../services/content.service';
import { Project } from '../../interfaces/portfolio.interfaces';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs/operators';
import { TranslatePipe } from '../../pipes/translate.pipe';

@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, TranslatePipe],
  templateUrl: './project-detail.component.html',
  styleUrls: ['./project-detail.component.css']
})
export class ProjectDetailComponent {
[x: string]: any;
  private route = inject(ActivatedRoute);
  private contentService = inject(ContentService);

  private slug$ = this.route.paramMap.pipe(map(params => params.get('slug')!));
  private slugSignal = toSignal(this.slug$, { initialValue: '' });

  project = computed(() => this.contentService.getProjectBySlug(this.slugSignal())());

  onImgError(ev: Event) {
    const target = ev.target as HTMLImageElement;
    if (!target) return;
    // Stopper la boucle d'erreurs et basculer sur un placeholder local
    (target as any).onerror = null;
    target.src = 'assets/projects/cover_image.svg';
  }
}
