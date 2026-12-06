import { Component } from '@angular/core';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

type Language = 'es' | 'en' | 'fr';

@Component({
  selector: 'app-root',
  imports: [TranslateModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  selectedLanguage: Language = 'es';

  readonly navigation = ['ABOUT', 'PROJECTS', 'TOOLKIT', 'JOURNEY', 'CONTACT'];

  readonly projects = [
    {
      id: 'smartur',
      title: 'SMARTUR',
      categoryKey: 'PROJECTS.SMARTUR_CATEGORY',
      descriptionKey: 'PROJECTS.SMARTUR_DESCRIPTION',
      technologies: ['React', 'TypeScript', 'API', 'Machine learning', 'Docker'],
      href: 'https://github.com/tinnlaroli/SMARTUR',
      number: '01',
    },
  ];

  readonly skillGroups = [
    {
      titleKey: 'TOOLKIT.WEB_TITLE',
      skills: ['TypeScript', 'JavaScript', 'React', 'Angular'],
      icon: '⌘',
    },
    {
      titleKey: 'TOOLKIT.DATA_TITLE',
      skills: ['Python', 'pandas', 'scikit-learn', 'Jupyter'],
      icon: '⟡',
    },
    {
      titleKey: 'TOOLKIT.WORKFLOW_TITLE',
      skills: ['Git', 'GitHub', 'Docker', 'REST APIs'],
      icon: '↗',
    },
  ];

  readonly certificates = [
    { titleKey: 'JOURNEY.SCRUM', mark: 'SFC' },
    { titleKey: 'JOURNEY.CISCO', mark: 'Cisco' },
    { titleKey: 'JOURNEY.ENGLISH', mark: 'C2' },
  ];

  constructor(private readonly translate: TranslateService) {
    this.translate.setDefaultLang('es');
    this.translate.use(this.selectedLanguage);
  }

  setLanguage(language: Language): void {
    this.selectedLanguage = language;
    this.translate.use(language);
    document.documentElement.lang = language;
  }
}
