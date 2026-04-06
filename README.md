# 🌤️ App de Clima

Una aplicación web moderna y responsiva para consultar el clima en tiempo real de diversas ciudades, con pronósticos horarios y diarios. Desarrollada con JavaScript puro, utilizando la API de Open-Meteo para datos meteorológicos precisos.

## ✨ Características

- **Selección de Ciudad**: Dropdown con ciudades predefinidas para una experiencia rápida y sin errores.
- **Datos en Tiempo Real**: Temperatura actual, velocidad y dirección del viento, descripción del clima con iconos dinámicos (día/noche).
- **Información Adicional**: Sensación térmica, humedad, temperaturas máxima y mínima, probabilidad de lluvia, hora de amanecer y atardecer.
- **Pronóstico de 3 Días**: Tarjetas con pronóstico diario, incluyendo temperaturas y condiciones.
- **Selector de Hora**: Slider interactivo para ver el clima de cualquier hora del día (00:00 a 23:00), con datos actualizados en tiempo real.
- **Marcas de Referencia**: Indicadores visuales en el slider para horas clave (00:00, 06:00, 12:00, 18:00, 23:00).
- **Tema Oscuro/Claro**: Toggle para cambiar entre modos, con persistencia en localStorage.
- **Diseño Responsivo**: Adaptable a diferentes tamaños de pantalla, con interfaz intuitiva y accesible.
- **Zonas Horarias**: Manejo automático de zonas horarias para mostrar horas locales precisas.

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica y accesible.
- **CSS3**: Estilos modernos con variables CSS para temas, flexbox/grid para layouts responsivos.
- **JavaScript ES6+**: Lógica de aplicación, manipulación del DOM, fetch API para llamadas asíncronas.
- **Open-Meteo API**: Fuente de datos meteorológicos gratuita y confiable.

## 🚀 Instalación y Uso

### Prerrequisitos
- Un navegador web moderno (Chrome, Firefox, Edge, Safari).
- Conexión a internet para acceder a la API.

### Pasos para Ejecutar
1. **Clona o descarga** el repositorio en tu máquina local.
2. **Abre el archivo** `index.html` directamente en tu navegador web.
3. **Selecciona una ciudad** del dropdown.
4. **Haz clic en "Buscar"** para obtener los datos del clima.
5. **Ajusta la hora** con el slider para ver el clima en diferentes momentos del día.
6. **Cambia el tema** usando el botón de luna/sol en la esquina superior derecha.

### Estructura del Proyecto
```
weather-app/
├── index.html          # Página principal
├── src/
│   └── main.js         # Lógica principal de la aplicación
├── styles/
│   └── style.css       # Estilos CSS
├── config/
│   └── api-config.js   # Configuración de APIs
└── README.md           # Este archivo
```

## 🌐 API Utilizada

La aplicación consume datos de [Open-Meteo](https://open-meteo.com/), una API gratuita y de código abierto que proporciona:
- Datos actuales del clima.
- Pronósticos horarios (temperatura, humedad, viento, etc.).
- Pronósticos diarios (máx/mín, amanecer/atardecer, etc.).

No se requiere clave de API; es completamente gratuita y sin límites de uso razonable.

## 🤝 Contribución

¡Las contribuciones son bienvenidas! Si deseas mejorar la aplicación:
1. Haz un fork del repositorio.
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`).
3. Realiza tus cambios y prueba exhaustivamente.
4. Envía un pull request con una descripción clara de los cambios.

### Buenas Prácticas
- Sigue los principios TRACI: **T**ransparente (código claro), **R**eliable (pruebas incluidas), **A**ccesible (cumple estándares web), **C**onsistente (formato uniforme), **I**nclusivo (idioma español, diseño universal).
- Asegura compatibilidad con navegadores modernos.
- Mantén la documentación actualizada.

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Consulta el archivo `LICENSE` para más detalles (si existe).

## 📞 Contacto

Si tienes preguntas o sugerencias, puedes abrir un issue en el repositorio o contactar al desarrollador.

---

¡Disfruta consultando el clima de manera fácil y visual! ☀️🌧️
