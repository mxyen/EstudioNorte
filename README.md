# ESTUDIO NORTE REFORMER

Sitio web frontend interactivo de demostración académica para **ESTUDIO NORTE REFORMER**, un estudio ficticio de Pilates Reformer ubicado en Santa María la Ribera, Ciudad de México.

## Cómo abrirlo localmente

No requiere instalación de dependencias, compilación ni servidor backend.

1. Abre directamente el archivo `index.html` en cualquier navegador moderno (Chrome, Edge, Firefox o Safari).
2. Opcionalmente, puedes servir la carpeta con un servidor estático local, por ejemplo:
   ```bash
   python -m http.server 8080
   ```
   y abrir `http://localhost:8080`.

## Qué incluye

- **Inicio y bienvenida**: banner principal, propuesta del estudio y beneficios del Pilates Reformer de 50 minutos.
- **Tienda y catálogo**: Clase de prueba (`$220 MXN`), Paquete inicial (`$780 MXN`) y Paquete mensual (`$1,500 MXN`).
- **Carrito y checkout simulado**: panel lateral interactivo con cantidades, subtotales y simulación de pago con tarjeta o efectivo en OXXO mediante Pago Nube (sin cargos reales).
- **Recomendador de clases**: cuestionario interactivo de 3 preguntas y perfiles rápidos (`Perfil principiante` y `Perfil experimentado`).
- **Horarios y solicitudes**: 10 bloques semanales con estados (`Disponible`, `Últimos lugares`, `Completo`), lista de espera y solicitudes en memoria con estado `Pendiente de confirmación`.
- **Cómo reservar, Nosotros, Preguntas frecuentes, Políticas y Contacto**: secciones informativas, acordeón interactivo y formulario de contacto de demostración.
