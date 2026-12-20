---
title: "Pujas en ChatGPT Ads: Target CPA, Target CPC y puja inteligente (guía 2026)"
seoTitle: "Pujas en ChatGPT Ads: Target CPA y Target CPC (2026)"
seoDescription: "Cómo pujar en ChatGPT Ads: puja inteligente, Target CPA y Target CPC, cómo fijar el objetivo y qué hacer antes de que Max Bid y Max CPC se retiren."
excerpt: "En ChatGPT Ads hay tres formas de pujar en las campañas nuevas: puja inteligente, Target CPA y Target CPC. Las pujas máximas antiguas se retiran la semana del 4 de enero de 2027. Te explicamos cómo funciona cada estrategia, cómo fijar el objetivo y qué revisar antes de esa fecha."
category: "ChatGPT Ads"
image: "/blog/pujas-chatgpt-ads.jpg"
imageAlt: "Portada del artículo sobre las estrategias de puja de ChatGPT Ads"
readTime: "8 min de lectura"
pubDate: 2026-12-20
featured: false
draft: false
---

**En ChatGPT Ads, las campañas nuevas de clics y de conversiones pujan con una de tres estrategias: puja inteligente, Target CPC (coste medio por clic) o Target CPA (coste medio por conversión).** Las antiguas pujas máximas, Max Bid y Max CPC, se retiran la semana del 4 de enero de 2027, así que si tienes campañas con ellas conviene cambiarlas ya.

En esta guía te explicamos qué hace cada estrategia, cómo elegir y fijar el objetivo, cómo se cobra y qué revisar en tu cuenta antes de enero. Si estás empezando, lee antes nuestra [guía de ChatGPT Ads](/blog/chatgpt-ads/) y el paso a paso de [ChatGPT Ads Manager](/blog/chatgpt-ads-manager/).

## ¿Qué tipos de puja hay en ChatGPT Ads?

La estrategia de puja depende del objetivo de la campaña, que se elige al crearla y [no se puede cambiar después](https://help.openai.com/en/articles/20001210): para otro objetivo hay que crear otra campaña. Este es el mapa actual según la [ayuda de OpenAI sobre pujas](https://help.openai.com/en/articles/20001634) y su [documentación para desarrolladores](https://developers.openai.com/ads/bidding-and-budgets):

| Objetivo de campaña | Estrategias para campañas nuevas | Qué le dices al sistema |
| --- | --- | --- |
| Alcance (Reach) | Puja máxima por mil impresiones (CPM) | Cuánto pagas como máximo por mil impresiones |
| Clics | Puja inteligente o Target CPC | Consigue el máximo de clics con el presupuesto, o trabaja hacia un coste medio por clic |
| Conversiones | Puja inteligente o Target CPA | Consigue el máximo de conversiones con el presupuesto, o trabaja hacia un coste medio por conversión |

La **puja inteligente** es la antigua "Maximizar resultados" (Autobid), que OpenAI renombró en noviembre. No le das ningún objetivo de coste: el sistema ajusta las pujas y la entrega para conseguir el máximo de resultados dentro del presupuesto.

**Target CPC** y **Target CPA** sí llevan un objetivo de coste, pero es una **media, no un tope**. OpenAI lo deja claro en su página de pujas: el sistema puede pujar por encima o por debajo en cada subasta, y algunos clics o conversiones costarán más que el objetivo y otros menos.

## ¿Qué cambia en enero de 2027 con Max Bid y Max CPC?

Hasta noviembre, las campañas de conversiones usaban **Max Bid** (un techo para cada puja) y las de clics, **Max CPC** (una puja máxima por clic). Así ha sido la transición:

| Fecha | Qué pasa | Fuente |
| --- | --- | --- |
| 5 de noviembre de 2026 | OpenAI avisa por correo a los anunciantes del cambio | [Search Engine Roundtable](https://www.seroundtable.com/openai-chatgpt-ads-bidding-options-42470.html) |
| 9 de noviembre de 2026 | Target CPA y Target CPC sustituyen a Max Bid y Max CPC en las campañas nuevas de Ads Manager | [Ayuda de OpenAI](https://help.openai.com/en/articles/20001634) |
| 18 de noviembre de 2026 | La API de anuncios empieza a admitir los nuevos campos de objetivo | [Ayuda de OpenAI](https://help.openai.com/en/articles/20001634) |
| 1 de enero de 2027 | Los campos Max Bid y Max CPC de la API quedan obsoletos | [Documentación de OpenAI](https://developers.openai.com/ads/bidding-and-budgets) |
| Semana del 4 de enero de 2027 | Max Bid y Max CPC se retiran en las campañas existentes | [Ayuda de OpenAI](https://help.openai.com/en/articles/20001634) |

Un matiz importante: el aviso del 5 de noviembre hablaba de retirarlas el 1 de enero, pero la página de ayuda actual de OpenAI y su correo de diciembre a los anunciantes (recogido por [Search Engine Roundtable](https://www.seroundtable.com/chatgpt-ads-updates-42742.html)) dan como fecha **la semana del 4 de enero de 2027**. OpenAI pide cambiar la estrategia en Ads Manager **antes** de esa fecha.

Nuestra recomendación es no esperar a que el cambio llegue solo. Si migras tú la campaña, eliges el objetivo con tus datos reales en lugar de dejar que el valor de una puja máxima pensada como techo pase a funcionar como media.

## ¿Cuándo usar la puja inteligente?

La puja inteligente encaja cuando:

- **Empiezas una cuenta o una campaña nueva** y todavía no sabes cuál es tu coste por clic o por conversión real en ChatGPT.
- **Tu prioridad es el volumen** dentro de un presupuesto cerrado, más que un coste concreto por resultado.
- **Lanzas en un país nuevo**, por ejemplo al abrir México o Colombia después de España, y no tienes histórico allí.

Lo que no hace es controlar el coste unitario: gastará el presupuesto buscando el máximo de resultados, aunque cada uno salga más caro de lo que te interesa. Por eso, en cuanto tengas unas semanas de datos, conviene revisar si pasarte a Target CPA o Target CPC.

## ¿Cómo fijar un Target CPA realista?

El Target CPA es el coste medio por conversión (un lead, una compra, una reserva) hacia el que quieres que trabaje el sistema. Solo funciona si la campaña recibe conversiones fiables: necesitas el píxel de OpenAI, la API de conversiones o ambos, como explicamos en [cómo medir conversiones en ChatGPT Ads](/blog/medir-conversiones-chatgpt-ads/).

Para fijarlo, OpenAI recomienda partir de tu **CPA real reciente** en un periodo estable, teniendo en cuenta que las conversiones pueden tardar en registrarse. Su ejemplo: si gastaste 400 dólares y conseguiste 10 compras, tu CPA es de 40 dólares. Poner un objetivo de 20 no reduce el coste a la mitad; lo más probable es que la campaña [gaste menos y entregue menos](https://help.openai.com/en/articles/20001634).

En la práctica, nosotros seguimos tres reglas:

1. **Empieza en tu CPA real, no en el que te gustaría tener.** Si en Google Ads o Meta Ads un lead te cuesta 60 €, no arranques ChatGPT Ads con un objetivo de 20 €.
2. **Baja el objetivo poco a poco**, y solo cuando la campaña gaste el presupuesto con normalidad.
3. **No cambies el objetivo cada día.** Deja pasar al menos una semana completa entre cambios para ver el efecto, porque las conversiones llegan con retraso.

Como referencia (no como promesa), en una campaña nuestra del sector inmobiliario en España el coste fue de unos 71 € por conversión. Lo contamos con detalle en [cuánto cuesta anunciarse en ChatGPT](/blog/cuanto-cuesta-anunciarse-en-chatgpt/). Cada sector y cada oferta tendrá su propio número.

## ¿Cuándo tiene sentido Target CPC?

Target CPC es para campañas de **clics**: cuando lo que quieres es tráfico cualificado a una página y aún no mides conversiones, o cuando la conversión ocurre fuera de la web (una llamada, una visita a tienda) y no la puedes enviar a OpenAI.

La lógica es la misma que con el CPA: parte del CPC medio que ya estás pagando en ChatGPT Ads. Antes de los objetivos, OpenAI recomendaba empezar con una puja máxima de 3 a 5 dólares por clic en Estados Unidos, según su [guía básica para anunciantes](https://help.openai.com/en/articles/20001207-ads-in-chatgpt-the-basics). En España los clics han salido bastante más baratos en nuestra experiencia: en la campaña inmobiliaria que citábamos, entre 0,80 y 1 €.

Si puedes medir conversiones, normalmente es mejor una campaña de conversiones con Target CPA: el sistema optimiza hacia lo que te importa y no solo hacia el clic.

## ¿Pagas por conversión si usas Target CPA?

No. El **objetivo de puja** y el **evento de cobro** son ajustes distintos. Una campaña optimizada para conversiones se cobra por clic o por impresiones, nunca por conversión, según la [ayuda de OpenAI](https://help.openai.com/en/articles/20001634). Target CPA solo le dice al sistema cuánto quieres pagar de media por cada conversión.

Tampoco pagas siempre tu puja: el sistema de subastas decide qué anuncio se muestra y la subasta fija el precio. El objetivo orienta las pujas, pero no es una tarifa.

## ¿Cómo influye el presupuesto en la puja?

El presupuesto se fija en la campaña y lo comparten sus grupos de anuncios. Según la [ayuda de OpenAI sobre campañas](https://help.openai.com/en/articles/20001210):

| Ajuste | Cómo funciona |
| --- | --- |
| Presupuesto mínimo | 15 € al día en cuentas que facturan en euros; 25 $ en dólares; 150 pesos mexicanos o 10.000 pesos colombianos |
| Presupuesto diario | Es una media semanal: un día puede gastar hasta el doble, pero la semana no supera siete veces el diario |
| Semana de presupuesto | De domingo a sábado, en la zona horaria de la cuenta |
| Presupuesto total de campaña | El control más estricto del gasto total |

Esto importa para la puja: si el objetivo de coste es demasiado bajo, la campaña no gasta. Si el presupuesto es muy ajustado para tu objetivo, el sistema tiene pocas oportunidades para aprender. Un objetivo de CPA de 70 € con un presupuesto de 15 € al día da, como mucho, una conversión cada cinco días: demasiado poco para optimizar.

## Errores habituales con las pujas en ChatGPT Ads

- **Tratar el objetivo como un tope.** Algunos clics y conversiones costarán más que tu Target CPC o Target CPA; lo que cuenta es la media.
- **Poner un objetivo muy por debajo del coste real.** La campaña deja de gastar y parece que "no funciona", cuando el problema es el objetivo.
- **Usar Target CPA sin conversiones fiables.** Si el píxel no envía eventos o la calidad del evento es baja, el sistema no tiene con qué optimizar. Revisa el diagnóstico de eventos en Ads Manager.
- **Esperar a enero para migrar.** Las campañas con Max Bid o Max CPC tienen que pasar a la nueva puja antes de la semana del 4 de enero de 2027.
- **Copiar las pujas de Google Ads.** En ChatGPT no se puja por palabras clave, sino por contexto de conversación, y los costes no son comparables uno a uno. Lo explicamos en [ChatGPT Ads vs Google Ads](/blog/chatgpt-ads-vs-google-ads/).

## Checklist antes del 4 de enero

1. Revisa en Ads Manager qué campañas siguen con Max Bid o Max CPC.
2. Calcula el CPA o CPC medio de cada una en las últimas semanas.
3. Cambia las de conversiones a Target CPA (o a puja inteligente si no tienen suficientes conversiones) y las de clics a Target CPC.
4. Comprueba que el píxel o la API de conversiones envían eventos reales.
5. Si gestionas campañas por API o con una herramienta externa, confirma que ya usa los nuevos campos de objetivo.

## Preguntas frecuentes

**¿Puedo seguir usando Max CPC en una campaña nueva?** No en Ads Manager. Desde el 9 de noviembre de 2026, las campañas nuevas de clics usan puja inteligente o Target CPC, y las de conversiones, puja inteligente o Target CPA.

**¿Qué pasa si no cambio mis campañas antes de enero?** OpenAI retira Max Bid y Max CPC la semana del 4 de enero de 2027 y pide cambiar la estrategia antes. Es mejor hacerlo tú y elegir el objetivo con tus datos.

**¿Target CPA garantiza ese coste por conversión?** No. Es una media hacia la que trabaja el sistema; el coste real puede quedar por encima o por debajo.

**¿Puedo cambiar el objetivo de una campaña de clics a conversiones?** No. El objetivo no se puede modificar después de crear la campaña; hay que crear una nueva.

**¿Necesito el píxel de OpenAI para pujar?** Para la puja inteligente en campañas de clics o para Target CPC, no. Para campañas de conversiones, sí: necesitas el píxel, la API de conversiones o ambos.

---

¿Tienes campañas de ChatGPT Ads con las pujas antiguas o quieres empezar con la estrategia correcta? En [Fluxxo](/) configuramos campañas de [ChatGPT Ads](/chatgpt-ads/) para empresas y agencias de España y Latinoamérica: elegimos el objetivo y la puja, dejamos la medición lista y ajustamos los objetivos de coste con datos reales.

**Fuentes:** [Ayuda de OpenAI: estrategias de puja y precios en ChatGPT Ads](https://help.openai.com/en/articles/20001634) · [OpenAI para desarrolladores: pujas y presupuestos](https://developers.openai.com/ads/bidding-and-budgets) · [Ayuda de OpenAI: crear campañas](https://help.openai.com/en/articles/20001210) · [Ayuda de OpenAI: aspectos básicos de ChatGPT Ads](https://help.openai.com/en/articles/20001207-ads-in-chatgpt-the-basics) · [OpenAI: nuevas formas de comprar anuncios en ChatGPT (5 de mayo de 2026)](https://openai.com/index/new-ways-to-buy-chatgpt-ads) · [Search Engine Roundtable: cambios en las pujas (5 de noviembre de 2026)](https://www.seroundtable.com/openai-chatgpt-ads-bidding-options-42470.html) · [Search Engine Roundtable: novedades de diciembre y retirada de Max Bid y Max CPC](https://www.seroundtable.com/chatgpt-ads-updates-42742.html) · [Search Engine Journal: Target CPA y Target CPC sustituyen a las pujas máximas](https://www.searchenginejournal.com/chatgpt-ads-is-replacing-max-bid-max-cpc-with-cost-targets/596491/)
