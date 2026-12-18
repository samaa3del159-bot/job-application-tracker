import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class I18nService {
  lang: 'en' | 'ar' = (localStorage.getItem('jt_lang') as 'en' | 'ar') || 'en';

  private dict: { [key: string]: { en: string; ar: string } } = {
    brand: { en: 'Job Application Tracker', ar: 'متتبع طلبات الوظائف' },
    nav_apps: { en: 'Applications', ar: 'الطلبات' },
    nav_browse: { en: 'Browse Jobs', ar: 'تصفح الوظائف' },
    nav_companies: { en: 'Companies', ar: 'الشركات' },
    nav_add: { en: 'Add Application', ar: 'إضافة طلب' },
    nav_profile: { en: 'My Profile', ar: 'ملفي الشخصي' },
    nav_settings: { en: 'Settings', ar: 'الإعدادات' },
    nav_logout: { en: 'Logout', ar: 'تسجيل الخروج' },
    companies_title: { en: 'Companies Directory', ar: 'دليل الشركات' },
    companies_sub: { en: 'Explore companies, details, and open positions.', ar: 'استكشف الشركات وتفاصيلها والوظائف المتاحة.' },
    search_company: { en: 'Search company or industry...', ar: 'ابحث باسم الشركة أو المجال...' },
    open_jobs: { en: 'Open Jobs', ar: 'وظائف متاحة' },
    view_details: { en: 'View Details', ar: 'عرض التفاصيل' },
    apply_now: { en: 'Apply Now', ar: 'تقديم الآن' },
    back: { en: 'Back', ar: 'رجوع' },
    settings_title: { en: 'Settings', ar: 'الإعدادات' },
    settings_sub: { en: 'Manage language, appearance, notifications, and data.', ar: 'تحكم في اللغة والمظهر والتنبيهات والبيانات.' },
    lang_label: { en: 'Language', ar: 'اللغة' },
    lang_desc: { en: 'Switch the interface between English and Arabic (RTL).', ar: 'التبديل بين الإنجليزية والعربية (من اليمين لليسار).' },
    theme_label: { en: 'Background Theme', ar: 'لون الخلفية' },
    theme_desc: { en: 'Choose your preferred workspace background.', ar: 'اختر لون خلفية مساحة العمل.' },
    theme_white: { en: 'Clean White', ar: 'أبيض نقي' },
    theme_slate: { en: 'Soft Slate', ar: 'رمادي هادئ' },
    rows_label: { en: 'Default Rows Per Page', ar: 'عدد الصفوف في الصفحة' },
    rows_desc: { en: 'Number of applications displayed per table page.', ar: 'عدد الطلبات المعروضة في كل صفحة.' },
    notif_email: { en: 'Email Application Updates', ar: 'تنبيهات الإيميل للطلبات' },
    notif_interview: { en: 'Interview Reminders', ar: 'تذكيرات المقابلات' },
    data_label: { en: 'Data & Preferences', ar: 'البيانات والإعدادات' },
    export_json: { en: 'Export Preferences (JSON)', ar: 'تصدير الإعدادات (JSON)' },
    reset_btn: { en: 'Reset Preferences', ar: 'إعادة تعيين الإعدادات' },
    saved: { en: 'Saved', ar: 'تم الحفظ' }
  };

  constructor() {
    this.apply();
  }

  t(key: string): string {
    return this.dict[key]?.[this.lang] || key;
  }

  setLang(lang: 'en' | 'ar'): void {
    this.lang = lang;
    localStorage.setItem('jt_lang', lang);
    this.apply();
  }

  private apply(): void {
    document.documentElement.lang = this.lang;
    document.documentElement.dir = this.lang === 'ar' ? 'rtl' : 'ltr';
  }
}