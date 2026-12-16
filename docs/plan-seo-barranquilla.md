# Plan SEO para Barranquilla (16 de diciembre de 2026)

Este plan está escrito para alguien que empieza en SEO. Cada paso dice qué hacer, por qué y cómo saber si funcionó.

## 1. Dónde estás hoy (datos reales de Search Console, últimos 3 meses)

| Dato | Valor | Qué significa |
|---|---|---|
| Clics desde Google | 17 | Casi nadie llega todavía por Google. |
| Impresiones | 1.640 | Veces que apareciste en resultados, aunque nadie hiciera clic. |
| Posición media | 18,2 | Segunda página. Casi nadie pasa de la primera. |
| Páginas indexadas | 24 | Google ya conoce tus páginas importantes. **El problema no es técnico.** |

Lo que eso dice:

- **Casi todas las impresiones son de búsquedas que no te sirven.** «curp», «civil registration», «dmv near me» salen por `clerk.rips.zentral.com.co`, la página de inicio de sesión de RIPS. No hacen daño, pero no traen clientes.
- **Para lo que vendes, estás lejos.** «automatización de procesos» en la posición 44, «agentes de IA» en la 53, «software rips» en la 64.
- **La gente que te busca por nombre sí te encuentra:** «zentral» está en la posición 6.

## 2. Qué busca de verdad la gente en Barranquilla

Lo saqué de las sugerencias de Google y de quién sale hoy en los resultados.

| Búsqueda | ¿Hay demanda? | Quién gana hoy | Prioridad |
|---|---|---|---|
| **desarrollo de software Barranquilla** / **empresas de desarrollo de software Barranquilla** | Sí, es la más buscada del grupo | Geekcorp, Koombea, Pixelia y directorios (Kolau, Computrabajo). Además sale **el mapa de Google** | ⭐ 1 |
| **software a la medida Barranquilla** | Poca, pero quien la busca quiere comprar | Páginas dedicadas: Thinktic, Julsmind, Pixelia | ⭐ 1 (la misma página) |
| **chatbot WhatsApp Barranquilla** | Media; «chatbot para WhatsApp» es enorme en todo el país | Vexel, Omnifox, Botscolombia, Tecca | ⭐ 2 |
| **automatización de procesos Barranquilla** | Poca. «automatización Barranquilla» se refiere sobre todo a la industrial | Qualiver, Aitech, Nandark | 3 |
| **agentes de IA Barranquilla** | Casi ninguna: Google ni la sugiere | — | 4. Conserva la página, pero no esperes tráfico de ahí |
| páginas web Barranquilla | Alta | Agencias web | No: no es lo que vendes |

**Conclusión:** tu página más valiosa es `/desarrollo-a-la-medida`, y hasta hoy estaba escrita para «Colombia». Ya la cambié a Barranquilla (ver punto 4).

Fíjate en el patrón: quienes ganan tienen **una página por servicio con «Barranquilla» en la dirección, el título y el encabezado**, y casi todos tienen **perfil en Google Maps**. Tus páginas de agentes, automatización y chatbot ya siguen ese patrón. Te falta la parte de fuera del sitio.

## 3. Cómo venderte (posicionamiento)

Tus competidores dicen todos lo mismo: «soluciones innovadoras», «transformación digital». Tú tienes tres cosas que ellos no pueden decir:

1. **Productos propios funcionando.** Zentral RIPS lo usan instituciones de salud. Es prueba de que sabes construir software que se usa todos los días. Úsalo siempre como evidencia, no como el producto principal.
2. **Cotización cerrada y código tuyo.** Al dueño de una empresa le da miedo que el proyecto se alargue y le cobren más, o quedar atado al proveedor. Dilo pronto y claro.
3. **En persona, en Barranquilla.** Koombea y Geekcorp son empresas grandes que venden a Estados Unidos. Tú te sientas en la oficina del cliente. Para una pyme de Barranquilla eso pesa mucho.

Frase base: **«Empresa de desarrollo de software en Barranquilla. Construimos la aplicación que tu operación necesita, con cotización cerrada, y el código es tuyo.»**

## 4. Lo que ya cambié en el sitio (hoy)

| Cambio | Dónde | Por qué |
|---|---|---|
| Título: «Desarrollo de software a la medida en Barranquilla \| Zentral» | `config/content.ts` → `customDevPage` | El título es la señal que más pesa para la búsqueda principal. |
| H1: «Desarrollo de software a la medida en Barranquilla» | la misma página | Iguala la búsqueda exacta. |
| Descripción: empieza con «Empresa de desarrollo de software a la medida en Barranquilla» | la misma página | Es el texto que la gente lee en Google antes de hacer clic. |
| Bloque «En Barranquilla, en persona.» | `app/desarrollo-a-la-medida/page.tsx` | Ya estaba en las páginas de servicio, pero faltaba en la principal. |
| «Zentral Solutions es una empresa de desarrollo de software de Barranquilla» | `config/services.ts` → `localCopy` | Repite la frase exacta que se busca, de forma natural, en cuatro páginas. |
| Subtítulo de la home: «Desde Barranquilla diseñamos y construimos…» | `config/content.ts` → `hero` | Hasta hoy la home no mencionaba la ciudad en el texto visible. |
| Fechas `lastModified` del sitemap | sitemap, servicios y contenido | Le avisan a Google que hay contenido nuevo. |

**Después de publicar** (paso 5.1), Google tarda entre una y cuatro semanas en reflejarlo.

## 5. Lo que tienes que hacer tú, en orden

### Esta semana

1. ~~Publica los cambios~~ **Hecho el 2026-12-16.**
2. ~~Pide la reindexación en Search Console~~ **Hecho el 2026-12-16** para la home y `/desarrollo-a-la-medida`:
   - «Inspección de URLs» → pega `https://zentral.com.co/desarrollo-a-la-medida` → «Solicitar indexación».
   - Haz lo mismo con la home.
3. ~~Vuelve a enviar el sitemap de RIPS~~ **Reenviado el 2026-12-16.** En Sitemaps, `https://rips.zentral.com.co/sitemap.xml` sale «No se ha podido obtener» desde el 16 de noviembre. Hoy responde bien, así que basta con reenviarlo.
4. **Verifica el Perfil de Empresa en Google (Google Maps).** **Es lo que más va a mover la aguja:** para «empresas de desarrollo de software Barranquilla» Google muestra el mapa *antes* que los resultados normales. El perfil ya existe y está completo (descripción, categorías, servicios, zonas e Instagram), pero **no es visible hasta que lo verifiques**. Google solo ofrece verificación por video: desde el celular, en business.google.com → Verificar, graba un video corto y continuo que muestre la calle o el edificio, tu espacio de trabajo y una prueba de que administras la empresa (por ejemplo, el certificado de Cámara de Comercio o el sitio abierto en el computador). Google responde en unos días.
5. ~~Cambia la redirección de `www` en Vercel~~ **Hecho el 2026-12-16:** ahora es 308.

### Este mes

6. **Directorios**, en 30 minutos cada uno. Usa siempre el mismo nombre, teléfono y dirección web:
   - Kolau (`kolau.es`, sale en la primera página de tu búsqueda principal);
   - Clutch y GoodFirms;
   - Computrabajo: perfil de empresa, que también sale en la búsqueda;
   - el directorio de la Cámara de Comercio de Barranquilla.
7. **Tus primeras 3 a 5 reseñas en Google**, de quien haya trabajado contigo o use Zentral RIPS. Nada de reseñas compradas ni inventadas.
8. **LinkedIn e Instagram:** cada publicación que hable de un servicio enlaza a su página (`/desarrollo-a-la-medida/chatbot-de-whatsapp`, etc.), no solo a la home.

### Los próximos 3 meses: contenido

Escribe una guía nueva al mes en `/guias`, cada una enlazando a su página de servicio. En orden:

| Guía | Búsqueda que ataca | Enlaza a |
|---|---|---|
| ¿Cuánto cuesta un software a la medida en Colombia? (de qué depende, sin publicar precios) | «cuánto cuesta un software a la medida» (Google la sugiere) | `/desarrollo-a-la-medida` |
| Cómo elegir una empresa de desarrollo de software en Barranquilla: 7 preguntas antes de firmar | «empresas de desarrollo de software Barranquilla» | `/desarrollo-a-la-medida` |
| Chatbot de WhatsApp Business con IA: qué puede hacer y qué no | «chatbot para whatsapp business con ia» (muy buscada) | `/desarrollo-a-la-medida/chatbot-de-whatsapp` |

Si quieres, las escribo yo con el mismo formato de las tres guías que ya existen.

## 6. Cómo saber si está funcionando

Revisa cada lunes, en cinco minutos:

| Dónde | Qué mirar | Meta a 90 días (mediados de marzo de 2027) |
|---|---|---|
| Search Console → Rendimiento → filtro de consulta «barranquilla» | Impresiones y posición | Pasar de ~0 a 100+ impresiones al mes, con posición menor a 20 |
| Search Console → Páginas → `/desarrollo-a-la-medida` | Posición media | De 6,4 en pocas búsquedas a aparecer en muchas más |
| Perfil de Empresa → Rendimiento | Búsquedas, llamadas, clics al sitio | Que exista y reciba vistas |
| Vercel Analytics → eventos `cta_click` | Clics en «Agenda una conversación» | La métrica que de verdad importa: conversaciones por WhatsApp |

**Cómo saber si falló:** si a mediados de febrero de 2027 `/desarrollo-a-la-medida` sigue sin impresiones para consultas con «barranquilla», el problema es de autoridad, es decir, de enlaces y menciones. En ese caso hay que insistir en el Perfil de Empresa, los directorios y las menciones locales (ProBarranquilla, Uninorte, prensa) antes de escribir más contenido.

## Lo que no conviene hacer

- Crear páginas por barrio o municipio («software en Soledad», «software en Malambo») sin atención real allí: Google las castiga.
- Comprar enlaces o reseñas.
- Poner «Barranquilla» en el nombre del Perfil de Empresa.
- Volver a apostar todo a «agentes de IA Barranquilla»: casi nadie lo busca todavía.
