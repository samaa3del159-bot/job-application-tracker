import { Component } from '@angular/core';
import { I18nService } from '../../services/i18n.service';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.css']
})
export class SettingsComponent {
  theme = localStorage.getItem('jt_theme') || 'white';
  pageSize = Number(localStorage.getItem('jt_page_size')) || 5;
  emailAlerts = localStorage.getItem('jt_email_alerts') !== 'false';
  interviewReminders = localStorage.getItem('jt_interview_reminders') !== 'false';
  saved = false;

  constructor(public i18n: I18nService) {}

  setLang(lang: 'en' | 'ar'): void {
    this.i18n.setLang(lang);
    this.flash();
  }

  setTheme(theme: 'white' | 'slate'): void {
    this.theme = theme;
    localStorage.setItem('jt_theme', theme);
    document.body.style.background = theme === 'slate' ? '#e8edf4' : '#f6f8fb';
    this.flash();
  }

  savePrefs(): void {
    localStorage.setItem('jt_page_size', String(this.pageSize));
    localStorage.setItem('jt_email_alerts', String(this.emailAlerts));
    localStorage.setItem('jt_interview_reminders', String(this.interviewReminders));
    this.flash();
  }

  exportJson(): void {
    const data = {
      lang: this.i18n.lang,
      theme: this.theme,
      pageSize: this.pageSize,
      emailAlerts: this.emailAlerts,
      interviewReminders: this.interviewReminders
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'job-tracker-settings.json';
    a.click();
    URL.revokeObjectURL(url);
  }

  resetPrefs(): void {
    this.setLang('en');
    this.setTheme('white');
    this.pageSize = 5;
    this.emailAlerts = true;
    this.interviewReminders = true;
    this.savePrefs();
  }

  private flash(): void {
    this.saved = true;
    setTimeout(() => (this.saved = false), 2000);
  }
}