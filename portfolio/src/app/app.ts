import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ThemeService } from './services/theme.service';
import { LanguageService } from './services/language.service';
import { SeoService } from './services/seo.service';
import { NgIf, UpperCasePipe } from '@angular/common';
import { TranslationKeys } from './services/translations';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NgIf, UpperCasePipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  themeService = inject(ThemeService);
  langService = inject(LanguageService);
  seoService = inject(SeoService);

  menuOpen = signal(false);

  readonly navLinks: { href: string; key: TranslationKeys; label: string }[] = [
    { href: '#about', key: 'NAV_ABOUT', label: 'About' },
    { href: '#experience', key: 'NAV_EXPERIENCE', label: 'Experience' },
    { href: '#education', key: 'NAV_EDUCATION', label: 'Education' },
    { href: '#projects', key: 'NAV_PROJECTS', label: 'Projects' },
    { href: '#contact', key: 'NAV_CONTACT', label: 'Contact' },
  ];

  toggleMenu() {
    this.menuOpen.update(open => !open);
  }

  closeMenu() {
    this.menuOpen.set(false);
  }

  constructor() {
    this.seoService.updateTags();
  }

  get isDark() {
    return this.themeService.isDarkMode();
  }
}
