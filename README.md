# CycloneUnlock

Servicios profesionales de desbloqueo de dispositivos. Bypass iCloud, quitar cuenta Google y remover MDM de manera segura y eficiente.

## 🚀 Características

- **Desbloqueo Profesional**: Servicios especializados para iPhone, Android y MDM
- **Interfaz Moderna**: Diseño responsive con modo oscuro
- **Internacionalización**: Soporte para español e inglés
- **PWA Completa**: Funciona offline con service worker
- **Validación Robusta**: Formularios con validación en tiempo real
- **Analytics Avanzado**: Seguimiento de conversiones y eventos
- **Testing Completo**: Jest para unit tests, Cypress para E2E

## 🛠️ Tecnologías

- **Frontend**: HTML5, CSS3, JavaScript ES6+
- **Build Tool**: Vite
- **Testing**: Jest + Cypress
- **PWA**: Service Worker + Web App Manifest
- **CI/CD**: GitHub Actions
- **Analytics**: Google Analytics 4

## 📦 Instalación

```bash
# Clonar repositorio
git clone https://github.com/tu-usuario/cycloneunlock.git
cd cycloneunlock

# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Construir para producción
npm run build

# Ejecutar tests
npm test
npm run test:e2e
```

## 🏗️ Arquitectura

```
cycloneunlock/
├── src/                    # Código fuente (futuro)
├── public/                 # Assets estáticos
│   ├── manifest.json      # PWA manifest
│   └── sw.js             # Service Worker
├── tests/                 # Tests unitarios
├── cypress/               # Tests E2E
├── dist/                  # Build output
├── package.json
├── vite.config.js
└── jest.config.js
```

## 🧪 Testing

### Unit Tests
```bash
npm test
```
- Validación de formularios
- Sistema de internacionalización
- Funciones utilitarias

### E2E Tests
```bash
npm run test:e2e
```
- Flujos de usuario completos
- Validación de formularios
- Navegación y responsividad

## 🚀 Deployment

### GitHub Pages (Automático)
Los cambios en la rama `main` se despliegan automáticamente via GitHub Actions.

### Manual
```bash
npm run build
# Subir el contenido de /dist a tu hosting
```

## 📱 PWA Features

- **Offline Support**: Funciona sin conexión
- **Installable**: Se puede instalar como app nativa
- **Fast Loading**: Cache inteligente de recursos
- **Background Sync**: Sincronización de formularios

## 🔧 Configuración

### Variables de Entorno
```bash
# Google Analytics
GA_MEASUREMENT_ID=tu_id_de_analytics

# WhatsApp
WHATSAPP_NUMBER=18092285566

# Telegram
TELEGRAM_USERNAME=tu_usuario_telegram
```

### Service Worker
El service worker implementa:
- Cache First para assets estáticos
- Network First para contenido dinámico
- Background sync para formularios
- Push notifications (preparado)

## 📊 Analytics

### Eventos Rastreados
- Selección de servicios
- Clics en botones de contacto
- Envío de formularios
- Cambios de tema/idioma
- Errores de JavaScript

## 🎨 Personalización

### Tema
- Modo oscuro automático
- Variables CSS customizables
- Tema consistente en toda la app

### Idiomas
- Español (default)
- Inglés
- Fácil de extender a más idiomas

## 🔒 Seguridad

- Validación de inputs del lado cliente
- Sanitización de datos
- No storage de información sensible
- HTTPS obligatorio para PWA

## 📈 Performance

- **Lighthouse Score**: 95+ en todas las métricas
- **Bundle Size**: Optimizado con code splitting
- **Loading**: Lazy loading de componentes
- **Caching**: Estrategia inteligente de cache

## 🤝 Contribución

1. Fork el proyecto
2. Crea tu rama (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -am 'Agrega nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## 📝 Licencia

MIT License - ver [LICENSE](LICENSE) para más detalles.

## 📞 Contacto

- **WhatsApp**: +1 (809) 228-5566
- **Email**: info@cycloneunlock.com
- **Website**: https://cycloneunlock.com

## 🗺️ Roadmap

- [ ] Integración con backend API
- [ ] Dashboard de administración
- [ ] Sistema de pagos integrado
- [ ] Notificaciones push
- [ ] App móvil nativa
- [ ] Soporte multi-idioma avanzado

---

**CycloneUnlock** - Tu solución confiable para desbloqueo de dispositivos.