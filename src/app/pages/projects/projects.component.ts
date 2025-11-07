import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslatePipe } from '../../pipes/translate.pipe';
import { ContentService } from '../../services/content.service';
import { ProjectCardComponent } from '../../components/project-card/project-card.component';
import { Project } from '../../interfaces/portfolio.interfaces';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, ProjectCardComponent, TranslatePipe],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent {
  private contentService = inject(ContentService);
  
  searchTerm = signal('');
  
  private allProjects = computed(() => this.contentService.projects() || []);

  filteredProjects = computed(() => {
    const term = this.searchTerm().toLowerCase();
    if (!term) {
      return this.allProjects();
    }
    return this.allProjects().filter(p => 
      p.name.toLowerCase().includes(term) || 
      p.description.toLowerCase().includes(term) ||
      p.tech.some(t => t.toLowerCase().includes(term))
    );
  });
}
