import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { toSignal } from '@angular/core/rxjs-interop';
import { Observable, of } from 'rxjs';
import { catchError, shareReplay } from 'rxjs/operators';
import { Portfolio } from '../interfaces/portfolio.interfaces';

@Injectable({
  providedIn: 'root'
})
export class ContentService {
  private http = inject(HttpClient);

  private portfolio$: Observable<Portfolio | null> = this.http.get<Portfolio>('assets/portfolio.json').pipe(
    catchError(error => {
      console.error('Failed to load portfolio data', error);
      return of(null); // Return a null portfolio on error
    }),
    shareReplay(1) // Cache the result
  );

  private portfolioSignal = toSignal(this.portfolio$, { initialValue: null });

  public readonly profile = computed(() => this.portfolioSignal()?.profile);
  public readonly links = computed(() => this.portfolioSignal()?.links);
  public readonly skills = computed(() => this.portfolioSignal()?.skills);
  public readonly projects = computed(() => this.portfolioSignal()?.projects);
  public readonly experience = computed(() => this.portfolioSignal()?.experience);
  public readonly testimonials = computed(() => this.portfolioSignal()?.testimonials);

  constructor() {
    console.log('ContentService initialized');
  }

  public getProjectBySlug(slug: string) {
    return computed(() => this.projects()?.find(p => p.slug === slug));
  }
}
