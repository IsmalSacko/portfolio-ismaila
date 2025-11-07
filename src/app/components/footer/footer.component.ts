import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TranslatePipe } from '../../pipes/translate.pipe';
import { ContentService } from '../../services/content.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule, TranslatePipe],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent {
  private contentService = inject(ContentService);
  
  socialLinks = computed(() => this.contentService.links() || []);
  profileName = computed(() => this.contentService.profile()?.name || '');
  currentYear = new Date().getFullYear();

  // Decorate links with a detected platform and a small badge (letters + brand-like color)
  socialLinksDecorated = computed(() =>
    (this.socialLinks() || []).map((l) => {
      const platform = this.getPlatform(l);
      return {
        ...l,
        platform,
        badge: this.getBadge(platform),
        brandBg: this.getBrandBg(platform),
        brandText: this.getBrandText(platform),
        isInternal: this.isInternal(l)
      };
    })
  );

  private getPlatform(link: { label?: string; url: string }): string {
    const url = (link.url || '').toLowerCase();
    const label = (link.label || '').toLowerCase();
    // internal routes first
    if (url.startsWith('/')) {
      if (url.startsWith('/projects') || label.includes('projects') || label.includes('projets')) return 'projects';
      if (url.startsWith('/contact') || label.includes('contact')) return 'contact';
      return 'internal';
    }
    if (url.includes('github.com') || label.includes('github')) return 'github';
    if (url.includes('linkedin.com') || label.includes('linkedin')) return 'linkedin';
    if (url.includes('facebook.com') || label.includes('facebook')) return 'facebook';
    if (url.includes('x.com') || url.includes('twitter.com') || label.includes('twitter')) return 'x';
    if (url.includes('instagram.com') || label.includes('instagram')) return 'instagram';
    if (url.includes('youtube.com') || url.includes('youtu.be') || label.includes('youtube')) return 'youtube';
    if (url.startsWith('mailto:') || label.includes('mail')) return 'email';
    if (url.includes('t.me') || url.includes('telegram') || label.includes('telegram')) return 'telegram';
    if (url.includes('wa.me') || url.includes('whatsapp') || label.includes('whatsapp')) return 'whatsapp';
    if (label.includes('portfolio')) return 'portfolio';
    if (label.includes('website') || label.includes('site')) return 'website';
    return 'link';
  }

  private getBadge(platform: string): { text: string; classes: string } {
    switch (platform) {
      case 'github':
        return { text: 'GH', classes: 'bg-gray-800 text-white' };
      case 'linkedin':
        return { text: 'in', classes: 'bg-[#0A66C2] text-white' };
      case 'facebook':
        return { text: 'f', classes: 'bg-[#1877F2] text-white' };
      case 'x':
        return { text: 'x', classes: 'bg-black text-white dark:bg-white dark:text-black' };
      case 'instagram':
        return { text: 'ig', classes: 'bg-pink-600 text-white' };
      case 'youtube':
        return { text: 'yt', classes: 'bg-red-600 text-white' };
      case 'telegram':
        return { text: 'tg', classes: 'bg-sky-600 text-white' };
      case 'whatsapp':
        return { text: 'wa', classes: 'bg-green-600 text-white' };
      case 'email':
        return { text: '@', classes: 'bg-gray-500 text-white' };
      case 'portfolio':
        return { text: 'pf', classes: 'bg-indigo-600 text-white' };
      case 'website':
        return { text: 'www', classes: 'bg-indigo-500 text-white' };
      default:
        return { text: '↗', classes: 'bg-gray-700 text-white' };
    }
  }

  private getBrandBg(platform: string): string {
    switch (platform) {
      case 'projects':
        return 'bg-violet-600';
      case 'contact':
        return 'bg-emerald-600';
      case 'internal':
        return 'bg-indigo-500';
      case 'github':
        return 'bg-gray-900';
      case 'linkedin':
        return 'bg-[#0A66C2]';
      case 'facebook':
        return 'bg-[#1877F2]';
      case 'x':
        return 'bg-black dark:bg-white';
      case 'instagram':
        return 'bg-pink-600';
      case 'youtube':
        return 'bg-red-600';
      case 'telegram':
        return 'bg-sky-500';
      case 'whatsapp':
        return 'bg-green-500';
      case 'email':
        return 'bg-gray-500';
      case 'portfolio':
        return 'bg-indigo-600';
      case 'website':
        return 'bg-indigo-500';
      default:
        return 'bg-gray-700';
    }
  }

  private getBrandText(platform: string): string {
    // Most brands use white icon on colored background; X needs dark-mode inversion
    if (platform === 'x') {
      return 'text-white dark:text-black';
    }
    return 'text-white';
  }

  private isInternal(link: { url: string }): boolean {
    return !!link.url && link.url.startsWith('/');
  }
}
