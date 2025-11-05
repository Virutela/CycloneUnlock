const translations = {
  es: {
    'site-title': 'CycloneUnlock',
    'hero-title': 'Servicios de Desbloqueo Profesional',
    'hero-subtitle': 'Desbloquea tu dispositivo de manera segura y eficiente.',
    'services-heading': 'Nuestros Servicios',
    'service-bypass-icloud': 'Bypass iCloud',
    'service-bypass-icloud-desc': 'Elimina la activación de iCloud en tu dispositivo iOS.',
    'service-google-account': 'Quitar Cuenta Google',
    'service-google-account-desc': 'Remueve la cuenta de Google de tu dispositivo Android.',
    'service-mdm': 'Remover MDM',
    'service-mdm-desc': 'Elimina configuraciones de gestión de dispositivos móviles.',
    'service-iremovall-pro': 'Registro iRemoval Pro',
    'service-iremovall-pro-desc': 'Registro de número de serie para bypass iPhone con iRemoval Pro.',
    'service-frp-tools': 'Renta de Herramientas FRP',
    'service-frp-tools-desc': 'Renta de herramientas profesionales para bypass FRP en dispositivos Android.',
    'service-broque-ramdisk-pro': 'Broque Ramdisk Pro ECID Registration',
    'service-broque-ramdisk-pro-desc': 'Registro de ECID para bypass iPhone con Broque Ramdisk Pro.',
    'service-link-compatible': 'Ver modelos compatibles →',
    'contact-heading': 'Contáctanos',
    'payment-heading': 'Aceptamos Pagos',
    'contact-options': '¿Cómo prefieres contactarnos?',
    'search-placeholder': 'Buscar servicios...',
    'theme-toggle': 'Cambiar tema',
    'lang-toggle': 'Cambiar idioma'
  },
  en: {
    'site-title': 'CycloneUnlock',
    'hero-title': 'Professional Unlocking Services',
    'hero-subtitle': 'Unlock your device safely and efficiently.',
    'services-heading': 'Our Services',
    'service-bypass-icloud': 'Bypass iCloud',
    'service-bypass-icloud-desc': 'Remove iCloud activation from your iOS device.',
    'service-google-account': 'Remove Google Account',
    'service-google-account-desc': 'Remove Google account from your Android device.',
    'service-mdm': 'Remove MDM',
    'service-mdm-desc': 'Remove mobile device management configurations.',
    'service-iremovall-pro': 'iRemoval Pro Registration',
    'service-iremovall-pro-desc': 'Serial number registration for iPhone bypass with iRemoval Pro.',
    'service-frp-tools': 'FRP Tools Rental',
    'service-frp-tools-desc': 'Rent professional tools for FRP bypass on Android devices.',
    'service-broque-ramdisk-pro': 'Broque Ramdisk Pro ECID Registration',
    'service-broque-ramdisk-pro-desc': 'ECID registration for iPhone bypass with Broque Ramdisk Pro.',
    'service-link-compatible': 'View compatible models →',
    'contact-heading': 'Contact Us',
    'payment-heading': 'We Accept Payments',
    'contact-options': 'How would you like to contact us?',
    'search-placeholder': 'Search services...',
    'theme-toggle': 'Toggle theme',
    'lang-toggle': 'Change language'
  }
};

describe('Internationalization', () => {
  test('should have all required translation keys', () => {
    const requiredKeys = [
      'site-title', 'hero-title', 'hero-subtitle', 'services-heading',
      'service-bypass-icloud', 'service-bypass-icloud-desc',
      'service-google-account', 'service-google-account-desc',
      'service-mdm', 'service-mdm-desc', 'contact-heading',
      'payment-heading', 'contact-options'
    ];

    requiredKeys.forEach(key => {
      expect(translations.es[key]).toBeDefined();
      expect(translations.en[key]).toBeDefined();
    });
  });

  test('should have consistent translation structure', () => {
    const esKeys = Object.keys(translations.es);
    const enKeys = Object.keys(translations.en);

    expect(esKeys.length).toBe(enKeys.length);
    expect(esKeys.sort()).toEqual(enKeys.sort());
  });

  test('should not have empty translations', () => {
    Object.values(translations).forEach(langTranslations => {
      Object.values(langTranslations).forEach(translation => {
        expect(translation).toBeTruthy();
        expect(typeof translation).toBe('string');
        expect(translation.trim().length).toBeGreaterThan(0);
      });
    });
  });
});