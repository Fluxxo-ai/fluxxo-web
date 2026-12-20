---
title: "ChatGPT Ads Manager: cómo crear la cuenta y lanzar tu primera campaña paso a paso"
seoTitle: "ChatGPT Ads Manager: crear cuenta y primera campaña"
seoDescription: "Guía de ChatGPT Ads Manager: cómo crear la cuenta en España, verificar la empresa, configurar campaña, grupos de anuncios, puja y anuncios paso a paso."
excerpt: "Para anunciarte en ChatGPT necesitas una cuenta en Ads Manager (ads.openai.com), una tarjeta para la facturación y la verificación de tu empresa. Te explicamos cada paso, de la cuenta a la primera campaña, con los ajustes que conviene revisar antes de invertir."
category: "ChatGPT Ads"
image: "/blog/chatgpt-ads-manager.jpg"
imageAlt: "Portada del artículo sobre cómo usar ChatGPT Ads Manager paso a paso"
readTime: "8 min de lectura"
pubDate: 2026-12-06
featured: false
draft: false
---

**Para anunciarte en ChatGPT hay que crear una cuenta en Ads Manager (ads.openai.com) con tu usuario de OpenAI, añadir una tarjeta de empresa para la facturación y completar la verificación del negocio.** Después se crea la campaña en tres niveles (campaña, grupo de anuncios y anuncio), se envía a revisión y, cuando se aprueba, empieza a publicarse con un presupuesto mínimo de 15 € al día en euros.

Ads Manager es la herramienta de autoservicio de OpenAI para comprar publicidad en ChatGPT. En España los anuncios se muestran desde el [24 de agosto de 2026](https://www.xataka.com/robotica-e-ia/oficial-chatgpt-anuncios-llegara-a-espana-proximo-lunes-24-agosto) y el autoservicio de Ads Manager está abierto [desde el 31 de agosto](https://soycarlosgonzalez.com/actualidad/chatgpt-ads-autoservicio-europa/). La herramienta cambia a menudo, así que en esta guía te explicamos cómo está hoy, qué datos te va a pedir y qué ajustes conviene revisar antes de gastar el primer euro. Si aún no tienes claro qué es este canal, empieza por nuestra [guía de ChatGPT Ads](/blog/chatgpt-ads/).

## ¿Qué es ChatGPT Ads Manager?

Es el panel desde el que los anunciantes crean, pagan y miden sus campañas en ChatGPT, igual que Google Ads o el Administrador de anuncios de Meta. Se entra desde ads.openai.com con una cuenta de OpenAI y permite:

- Crear campañas paso a paso o subirlas en bloque con una plantilla.
- Elegir objetivo, presupuesto, fechas, países y dispositivos.
- Escribir los anuncios (título, texto, imagen y página de destino).
- Conectar el píxel y la API de conversiones para medir resultados.
- Ver impresiones, clics, gasto, CTR, CPC medio, CPM medio y conversiones, y descargarlos en CSV.

Los anuncios se muestran a los usuarios del plan gratuito y de ChatGPT Go, debajo de la respuesta y marcados como publicidad. Los planes de pago superiores no ven anuncios.

## ¿Qué necesitas antes de empezar?

Tenlo preparado antes de abrir la cuenta. Te ahorrará idas y vueltas con las revisiones:

| Qué | Para qué |
| --- | --- |
| Una cuenta de OpenAI, mejor con el email de la empresa | Para entrar en Ads Manager |
| Razón social, dirección y email para facturas | Perfil de facturación y verificación de la empresa |
| Tarjeta de empresa del mismo país que la sociedad | Método de pago; con una tarjeta de otro país puede fallar |
| Logo cuadrado y nombre de marca | Es lo que verá el usuario junto al anuncio |
| Página de destino concreta (servicio o producto) | El anuncio lleva a una URL, mejor que no sea la portada |
| Web accesible para los robots de OpenAI | La URL no puede bloquear a OAI-AdsBot ni a OAI-SearchBot ([ayuda de OpenAI](https://help.openai.com/es-419/articles/20001212)) |
| Píxel de OpenAI, si vas a optimizar por conversiones | Sin él, la campaña solo puede aprender de clics |

El último punto se olvida a menudo: si tu `robots.txt` o tu cortafuegos bloquean los robots de OpenAI, el anuncio se puede rechazar aunque esté bien escrito.

## Paso 1: crear la cuenta de anunciante

1. **Entra en ads.openai.com** e inicia sesión con tu cuenta de OpenAI (la misma de ChatGPT) o crea una nueva.
2. **Elige cómo empezar.** Puedes poner la URL de tu web para que Ads Manager te proponga un primer anuncio y una primera campaña, o saltar ese paso e ir directamente al panel.
3. **Revisa país, moneda y zona horaria.** Es el ajuste más importante del alta: según [la ayuda de OpenAI](https://help.openai.com/en/articles/20001213-ads-manager-account-setup), **no se pueden cambiar después de crear la cuenta**. Para un negocio en España: España, euro y la hora peninsular (o la de Canarias si operas desde allí).
4. **Rellena los nombres.** Ads Manager distingue tres:
   - *Nombre de la cuenta*: solo lo ves tú dentro del panel.
   - *Nombre de marca*: es el que aparece con tus anuncios en ChatGPT.
   - *Razón social*: la de tu empresa, para la facturación y la verificación.

Al principio los tres se rellenan con el mismo texto. Ajústalos antes de lanzar nada: cambiar el nombre de marca más adelante abre una nueva revisión y **pausa los anuncios** hasta que se aprueba, y cambiar la razón social reinicia la revisión de la empresa.

Si eres una agencia o gestionas varias marcas, crea una cuenta por anunciante. Con el mismo usuario de OpenAI puedes pasar de una a otra.

## Paso 2: facturación y verificación de la empresa

Ninguna campaña se publica sin estos dos pasos:

- **Facturación.** En *Billing* añades la tarjeta y el perfil de facturación (razón social, dirección y email para las facturas). El cobro se hace a posteriori, cuando el gasto llega a un umbral que empieza bajo y sube a medida que los pagos se completan. Al añadir la tarjeta puede aparecer una retención temporal en el banco que tarda unos días en desaparecer.
- **Verificación de la empresa.** OpenAI comprueba que el negocio existe, que el sector puede anunciarse y que el dominio es correcto. Según [guías de terceros](https://www.gptadsai.com/guides/ads-manager-account-setup) (OpenAI no publica un plazo en su ayuda), puede tardar hasta 7 días hábiles, así que conviene hacerla antes de tener la campaña lista, no después.

En *Settings > Users* puedes invitar al equipo con tres roles: administrador (acceso completo), miembro (crea y gestiona campañas) y lector (solo consulta). Si trabajas con una agencia, lo normal es darle rol de miembro o de administrador en tu cuenta en lugar de compartir contraseñas.

## Paso 3: configurar la campaña

La campaña es el primer nivel y fija el objetivo, el presupuesto, las fechas y la segmentación.

| Ajuste | Opciones | Qué tener en cuenta |
| --- | --- | --- |
| Objetivo | Alcance (CPM), Clics (CPC) o Conversiones | El objetivo no se puede cambiar después; hay que crear otra campaña |
| Cobro en campañas de conversiones | Por clic (oCPC) o por impresiones (oCPM) | No se paga por conversión, sino por clic o por mil impresiones |
| Presupuesto | Diario o total de campaña | [Mínimo de 15 € al día](https://help.openai.com/en/articles/20001210) en euros. El diario se reparte como media semanal: un día puede gastar hasta el doble |
| Fechas | Inicio y fin | Para que se publique, las fechas tienen que incluir el día de hoy |
| Ubicación | Países y, según el país, regiones, ciudades o códigos postales | Algunas cuentas nuevas solo pueden anunciarse en su propio país |
| Dispositivos | App y web de Android e iOS, y web de escritorio | Por defecto están todos |
| Audiencias propias | Incluir o excluir listas | Para incluir hacen falta [25.000 usuarios](https://help.openai.com/en/articles/20001210). OpenAI desaconseja usarlas en campañas dirigidas al Espacio Económico Europeo y Suiza |

Dos detalles prácticos:

- **La semana del presupuesto va de domingo a sábado**, en la zona horaria de la cuenta. Si una campaña con presupuesto diario gasta mucho al principio de la semana, puede frenar los últimos días.
- **Elige bien el objetivo desde el principio.** Si tienes el píxel instalado y algo de volumen de leads o ventas, empieza por Conversiones. Si no, empieza por Clics y crea una campaña de conversiones cuando haya datos. Te lo explicamos en detalle en [cómo medir conversiones en ChatGPT Ads](/blog/medir-conversiones-chatgpt-ads/).

## Paso 4: grupos de anuncios, sugerencias de contexto y puja

En ChatGPT no hay palabras clave. Lo que decide en qué conversaciones puede salir tu anuncio es, sobre todo, cómo organizas los grupos de anuncios y qué **sugerencias de contexto** (*context hints*) escribes en cada uno.

- **Un grupo por tema o necesidad.** [OpenAI pone el ejemplo](https://help.openai.com/es-419/articles/20001211) de un fontanero con un grupo para urgencias y otro para mantenimiento: el mismo negocio, dos necesidades distintas. Si dos servicios necesitan otro mensaje u otra página de destino, van en grupos separados.
- **Sugerencias de contexto concretas.** Son frases en lenguaje natural que describen qué ofreces, a quién y cuándo es útil. "Gestoría para autónomos que facturan menos de 60.000 € y quieren delegar los trimestres" da mucha más información que "gestoría". No son palabras clave de coincidencia exacta ni garantizan que el anuncio salga en esas conversaciones, pero ayudan al sistema a entender tu oferta.

En el grupo de anuncios también se elige la **estrategia de puja**. Desde el 9 de noviembre de 2026 hay tres opciones para campañas nuevas, según la [ayuda de OpenAI sobre pujas](https://help.openai.com/en/articles/20001634):

| Estrategia | Cuándo usarla |
| --- | --- |
| Puja inteligente (antes "Maximizar resultados") | Para empezar sin un objetivo de coste: el sistema ajusta las pujas para conseguir el máximo de resultados con el presupuesto |
| CPC objetivo (Target CPC) | Campañas de clics en las que quieres mantener un coste medio por clic |
| CPA objetivo (Target CPA) | Campañas de conversiones con un coste por lead o por venta de referencia |

Las antiguas pujas máximas (Max Bid y Max CPC) se retiran en las campañas existentes la semana del 4 de enero de 2027 (lo detallamos en [pujas en ChatGPT Ads](/blog/pujas-chatgpt-ads/)). Ten en cuenta que los objetivos de coste son **medias, no topes**: en una subasta concreta el sistema puede pujar por encima o por debajo. Si los fijas demasiado bajos, la campaña puede gastar muy poco. Para tener una idea de precios reales, en nuestro artículo sobre [cuánto cuesta anunciarse en ChatGPT](/blog/cuanto-cuesta-anunciarse-en-chatgpt/) compartimos los datos de una campaña en España.

## Paso 5: crear los anuncios

Cada anuncio tiene un título, un texto, una o varias imágenes y una URL de destino. Hay dos formatos en las campañas estándar:

- **Una sola imagen.**
- **Varias imágenes**, de 4 a 6 cuadradas (1:1) que llevan a la misma URL. Está en [beta abierta desde el 26 de octubre de 2026](https://help.openai.com/es-419/articles/20001212) y su única llamada a la acción por ahora es "Más información".

OpenAI no publica límites de caracteres cerrados y habla de longitudes recomendadas. Como referencia, guías como la de Acumbamail sitúan el título en torno a 50 caracteres y el texto en torno a 100, con cortes antes en algunos móviles. Por eso conviene poner lo importante al principio.

Recomendaciones para escribirlos:

1. **Título con el beneficio, no con la marca.** El nombre de marca ya aparece junto al anuncio.
2. **Un texto que añada algo**: precio de partida, plazo, garantía o para quién es. No repitas el título con otras palabras.
3. **Imagen sencilla** y coherente con el mensaje. Las imágenes abstractas o recargadas se entienden peor en un formato tan pequeño.
4. **De dos a tres variantes por grupo** con enfoques distintos, para que el sistema compare.
5. **Parámetros UTM** en la URL de destino (`utm_source=chatgpt&utm_medium=cpc`), para separar en Google Analytics el tráfico de pago del que llega desde las respuestas orgánicas de ChatGPT.

Ads Manager puede proponerte un borrador con la imagen, el título y la descripción que ya tiene tu web en sus metadatos. Es un punto de partida útil, pero revísalo: suele salir genérico.

## Paso 6: revisión, lanzamiento y primeras semanas

Cuando envías la campaña, pasa por revisión. Un anuncio solo se publica si se cumplen cuatro condiciones: cuenta verificada, facturación completa, campaña y anuncios activos y anuncios aprobados. Si un anuncio aparece como "No publicado", al pasar el ratón por el estado verás el motivo. Muchos se arreglan editando y volviendo a enviar.

Algunos sectores tienen restricciones o no pueden anunciarse, así que revisa las políticas publicitarias de OpenAI antes de preparar las creatividades si trabajas en salud, finanzas, política u otros temas sensibles.

Ya en marcha:

- **Comprueba a los 2 o 3 días** que hay impresiones. Si no las hay, el problema suele ser la revisión, la facturación o unas sugerencias de contexto demasiado estrechas.
- **No toques la puja cada día.** Deja al menos una semana completa antes de sacar conclusiones, sobre todo con puja inteligente.
- **Compara Ads Manager con tu CRM.** Las conversiones de la plataforma y los leads reales no siempre coinciden, y lo que importa es lo segundo.
- **Para cambios grandes, usa la edición en bloque** en lugar de tocar anuncio por anuncio.

## Errores habituales al configurar Ads Manager

- **Elegir mal país, moneda o zona horaria** en el alta. No se puede corregir: hay que crear otra cuenta.
- **Cambiar el nombre de marca con la campaña en marcha**, lo que pausa los anuncios hasta la nueva revisión.
- **Dejar la verificación para el final** y perder una semana con todo listo.
- **Bloquear los robots de OpenAI** en la web de destino.
- **Escribir sugerencias de contexto de una palabra**, como si fueran palabras clave.
- **Optimizar por conversiones sin el píxel** o con un evento que no es un lead ni una venta.
- **Poner un CPA objetivo irreal** y que la campaña apenas gaste.

## Preguntas frecuentes

**¿Se puede usar ChatGPT Ads Manager desde España?** Sí. Los anuncios se ven en España desde el 24 de agosto de 2026 y el autoservicio de Ads Manager está abierto desde el 31 de agosto. La cuenta se puede abrir con una empresa española y pagar en euros.

**¿Cuál es el presupuesto mínimo?** 15 € al día en campañas con facturación en euros, según la [ayuda de OpenAI](https://help.openai.com/en/articles/20001210). En Latinoamérica el mínimo depende de la moneda: por ejemplo, 150 pesos mexicanos o 10.000 pesos colombianos al día.

**¿Cuánto tarda en aprobarse una cuenta?** Según guías de terceros, la verificación de la empresa puede llevar hasta 7 días hábiles; OpenAI no publica un plazo. Si un anuncio lleva más de 7 días pendiente de revisión, lo recomendable es contactar con el soporte de OpenAI.

**¿Puedo elegir palabras clave como en Google Ads?** No. La relevancia se basa en el contexto de la conversación, y lo que tú aportas son los grupos de anuncios, las sugerencias de contexto, los anuncios y la página de destino.

**¿Una agencia puede gestionar mi cuenta?** Sí. Lo recomendable es que la cuenta esté a nombre de tu empresa y que invites a la agencia con el rol de miembro o de administrador. Así los datos y el historial siguen siendo tuyos.

**¿Hace falta instalar el píxel?** No para lanzar una campaña de clics o de alcance, pero sí para optimizar por conversiones y para saber qué resultados da el canal.

---

¿Prefieres no montarlo desde cero? En [Fluxxo](/) configuramos campañas de [ChatGPT Ads](/chatgpt-ads/) para empresas y agencias de España y Latinoamérica: alta de la cuenta, verificación, estructura de grupos y sugerencias de contexto, píxel y seguimiento semanal. Trabajamos en Ads Manager desde septiembre de 2026, así que te ahorramos la curva de aprendizaje.

**Fuentes:** [Xataka: anuncios en ChatGPT en España desde el 24 de agosto](https://www.xataka.com/robotica-e-ia/oficial-chatgpt-anuncios-llegara-a-espana-proximo-lunes-24-agosto) · [Carlos González: autoservicio de ChatGPT Ads en Europa](https://soycarlosgonzalez.com/actualidad/chatgpt-ads-autoservicio-europa/) · [Ayuda de OpenAI: configuración de la cuenta de Ads Manager](https://help.openai.com/en/articles/20001213-ads-manager-account-setup) · [Ayuda de OpenAI: inicio rápido, lanza tu primera campaña](https://help.openai.com/es-419/articles/20001224) · [Ayuda de OpenAI: crear campañas](https://help.openai.com/en/articles/20001210) · [Ayuda de OpenAI: grupos de anuncios y sugerencias de contexto](https://help.openai.com/es-419/articles/20001211) · [Ayuda de OpenAI: crear anuncios](https://help.openai.com/es-419/articles/20001212) · [Ayuda de OpenAI: estrategias de puja](https://help.openai.com/en/articles/20001634) · [Acumbamail: guía de ChatGPT Ads Manager](https://acumbamail.com/blog/chatgpt-ads-manager/) · [GPT Ads AI: configuración de la cuenta de Ads Manager](https://www.gptadsai.com/guides/ads-manager-account-setup)
