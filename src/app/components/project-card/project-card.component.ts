import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Project } from '../../interfaces/portfolio.interfaces';
import { TranslatePipe } from '../../pipes/translate.pipe';

@Component({
  selector: 'app-project-card',
  standalone: true,
  imports: [CommonModule, RouterLink, TranslatePipe],
  templateUrl: './project-card.component.html',
  styleUrls: ['./project-card.component.css']
})
export class ProjectCardComponent {
  @Input({ required: true }) project!: Project;

  onImgError(ev: Event) {
    const target = ev.target as HTMLImageElement;
    if (!target) return;
    // Stopper la boucle d'erreurs et basculer sur un placeholder local
    (target as any).onerror = null;
    target.src = 'assets/projects/cover_image.svg';
  }
}
