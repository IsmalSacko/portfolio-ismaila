import { Component, inject, computed, HostListener } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslatePipe } from '../../pipes/translate.pipe';
import { ThemeService } from '../../services/theme.service';
import { LanguageService } from '../../services/language.service';
import { ContentService } from '../../services/content.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, TranslatePipe],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  themeService = inject(ThemeService);
  contentService = inject(ContentService);
  langService = inject(LanguageService);
  router = inject(Router); // public for template access
  profileName = computed(() => this.contentService.profile()?.name || 'Mon Portfolio');
  mobileOpen = false;

  toggleMobile() { this.mobileOpen = !this.mobileOpen; }
  closeMobile() { this.mobileOpen = false; }

  // plus nécessaire après passage à <a routerLink> et panel non détruit

  // Fermer avec ESC
  @HostListener('document:keydown.escape') onEsc() { this.closeMobile(); }
  
    constructor() {
      // Fermer automatiquement le menu après navigation
      this.router.events.subscribe(e => {
        if (e instanceof NavigationEnd) {
          this.mobileOpen = false;
        }
      });
    }
}
