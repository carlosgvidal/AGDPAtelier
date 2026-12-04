# A GROSS DOMESTIC PRODUCT. — Memoria de rediseño

**Fecha de corte:** 3 de diciembre de 2026  
**Estado:** lanzamiento de portada aprobado por Dirección el 3 de diciembre de 2026; registros anteriores conservados como historial  
**Página de trabajo:** [agdp-review.html](../../agdp-review.html) · [versión de revisión en el dominio](https://www.agrossdomesticproduct.com/agdp-review.html?v=4)  
**Alcance:** arquitectura, dirección artística, experiencia, posicionamiento y continuidad del proyecto.

Este documento conserva las observaciones y decisiones de la conversación de diseño del 3 de diciembre, así como los avances comprobados en el repositorio. Distingue lo implementado, lo acordado para la siguiente revisión y lo que permanece abierto a exploración. No constituye una orden de ejecutar todos los desarrollos aquí descritos.

## 1. El problema de diseño es también un problema de posición

A GROSS DOMESTIC PRODUCT. no debe presentarse como una tienda de joyería a la que se ha añadido una revista. Se está construyendo una práctica independiente de diseño cuya posición dentro del sector se fundamenta en el conocimiento del propio sector.

La autoridad debería preceder a la transacción. No sustituirla.

Atelier, Intelligence y Singular Works son expresiones de una misma práctica. El primero convierte reglas estructurales en objetos; el segundo estudia las condiciones materiales, técnicas, económicas, históricas y culturales de la joyería; el tercero documenta los resultados materiales. About hace explícitos la autoría, el pensamiento y la responsabilidad que articulan el conjunto.

La oportunidad es construir una autoridad especializada distinta de la prescripción comercial, la exposición de marcas y la lógica del influencer de joyería. El conocimiento publicado debe tener valor incluso para quien nunca adquiera una pieza. El reconocimiento editorial puede abrir relaciones profesionales, colaboraciones y encargos, pero no garantiza ventas ni permite por sí solo diagnosticar la conversión comercial.

El nombre de la práctica contiene ya una hipótesis: una medida agregada de producción y valor —gross domestic product— vuelve a la escala del cuerpo. Peso, contacto, geometría y existencia singular son las consecuencias materiales de ese desplazamiento. El [manifiesto vigente](../../manifesto.html) desarrolla esta relación; el rediseño debe hacerla perceptible sin convertir cada pantalla en una explicación teórica.

## 2. Referentes y decisiones que informan el proyecto

Las capturas compartidas se estudiaron como composiciones, no como modelos que deban reproducirse literalmente. La retícula editorial organiza la atención, establece jerarquías y alterna densidad con vacío.

| Referencia | Principio que se recupera | Qué no trasladar |
| --- | --- | --- |
| Le Monde | Cabecera reconocible y orden de navegación. | Exceso de negro, cintillos, alertas y saturación de categorías. |
| Weekendavisen | Tres columnas de texto, titular serif, bajada, firma y espacio en blanco. | Dependencia de una retícula idéntica para todos los géneros. |
| The New Yorker | Grandes composiciones excepcionales, contraste negro y relación intelectual entre imagen y texto. | Identidad tipográfica ajena o ilustración obligatoria. |
| The Atlantic | Jerarquía asimétrica que expresa decisiones editoriales. | Densidad informativa innecesaria en la portada de la práctica. |
| Financial Times | Organización de las familias de información económica. | El fondo salmón o crema dominante y la apariencia de portal financiero. |
| Politiken | El vacío como recurso expresivo y los módulos de gran escala. | Repetición mecánica de estos módulos. |
| ProPublica | Investigación, datos y recursos como acervo consultable. | Presentar datos o herramientas inexistentes. |

Referencias de prácticas creativas y diseño web:

- [SYLVAIN](https://sylvain.co/): convivencia entre pensamiento propio, investigaciones y proyectos profesionales. Es la referencia estratégica más cercana a la relación Atelier–Intelligence.
- [May Prósperi](https://mayprosperi.com/): referencia aportada por Dirección para pensar la dimensión humana de una práctica de autor. Su página no pudo comprobarse directamente en la última revisión; no se establecen especificaciones visuales a partir de ella.
- [SafeWorld](https://www.safeworld.ai/): comunicación de una capacidad técnica especializada mediante investigación, problemas y mecanismos, sin adoptar necesariamente el lenguaje empresarial convencional.
- [Jetton](https://demo.clapat-templates.com/jetton/): exploración de tipografía, transiciones y escala de proyectos. La valoración anterior se basó en documentación y muestras de sus diseñadores, no en una inspección completa de la demostración.

La identidad de AGDP debe resultar de la combinación de sus propios materiales, textos, reglas y objetos, no de la imitación de estas referencias.

## 3. Evolución de la revisión

### Primera propuesta: arquitectura editorial

Presentaba una cabecera centrada, una fotografía contenida en un módulo de Atelier, tres artículos de Intelligence, un informe principal con cuatro informes secundarios, Singular Works y About. Resolvíamos la convivencia de contenidos, pero la apertura perdía parte de la potencia material y conceptual de la portada oficial.

La comparación con [index.html](../../index.html) permitió reconocer dos virtudes de la versión oficial: la composición inmersiva de la fotografía y la declaración «Jewelry, structurally conceived. Never repeated.». La versión oficial integra además el configurador funcional. Su cabecera horizontal resulta más ligera que las cabeceras experimentales.

### Segunda propuesta: integración de la apertura material

Se recuperaron la fotografía de gran formato y la declaración de diseño; se introdujo un acceso independiente a Atelier y se compactaron las secciones editoriales. Se utilizó la paleta cálida de la identidad original.

- Commit de revisión II: [a2d1777](https://github.com/carlosgvidal/AGDPAtelier/commit/a2d177784593423ce94f784b42689469fa0f681a).
- [Despliegue](https://github.com/carlosgvidal/AGDPAtelier/actions/runs/47205764017): exitoso.

### Tercera propuesta: composición escultórica y editorial

Se abandonó el fondo cálido dominante. Se conservó una portada blanca y se introdujo el informe anual como una interrupción negra de gran escala; Intelligence recuperó el protagonismo del texto; Research & Reports adquirió su propia retícula y Singular Works se mantuvo como archivo fotográfico. Atelier y Commissions quedaron agrupados en la apertura.

Se corrigió expresamente el logotipo: archivo original `AGDPLogo.png`, contenedor cuadrado, proporción 1:1, `object-fit: contain`, sin ampliación interna ni recorte. La cabecera negra de esta revisión fue posteriormente cuestionada por Dirección.

- Commit de revisión III: [ad1b3ca](https://github.com/carlosgvidal/AGDPAtelier/commit/ad1b3ca244a01c19c94cfa2a10b19232fdb1e10b).
- [Despliegue](https://github.com/carlosgvidal/AGDPAtelier/actions/runs/47209914763): exitoso.

### Incorporación del retrato

Se agregó `agdp-founder-portrait.jpeg`, procedente del archivo utilizado en la [página personal del fundador](https://www.gutierrezvidal.com/perfil.html). Los dos enlaces de miniaturas de Google aportados en la conversación no estuvieron disponibles. Se eligió provisionalmente el original del sitio personal (2138 × 1203 píxeles), conservando sus bytes y proporciones. No se generó un retrato sintético.

- Commit: [4a2beca](https://github.com/carlosgvidal/AGDPAtelier/commit/4a2beca554b292449987f3750b80c7a1de2486b5).
- [Despliegue](https://github.com/carlosgvidal/AGDPAtelier/actions/runs/47210511441): exitoso.
- La captura posterior compartida por Dirección confirma la presencia de la fotografía y la composición general. Dirección expresó su conformidad con la retícula y señaló dos carencias: claridad sobre qué es AGDP y una dimensión humana que el retrato por sí solo no resuelve.

## 4. Estado de la composición en la fecha de corte

| Elemento | Situación |
| --- | --- |
| Cabecera | Negra, logotipo centrado y cuadrado; pendiente recuperar la ligereza de la oficial. |
| Apertura | Fotografía original de plata y concreto, enunciado de diseño, accesos a Atelier y Commissions. |
| Franja bajo la apertura | Cuatro especificaciones de fabricación; pendiente sustituir o reorganizar. |
| Intelligence | Tres piezas con titulares serif, bajadas, categorías y fechas, sin fotografías. |
| State of Jewellery | Módulo negro, informe 2025 y dos cifras de variación anual tomadas del informe. |
| Research & Reports | Cuatro informes secundarios en retícula independiente. |
| Singular Works | Cyprus, Link, Junction y (A) Symmetry; fotografías originales con encuadre íntegro. |
| About | Retrato, nombre del fundador, trayectoria, «Jewelry as Material Evidence», acceso al manifiesto y contacto. |
| Footer | Negro; navegación y políticas. |

La revisión conserva `noindex,nofollow,noarchive`. La portada oficial, el generador y las páginas funcionales de Atelier y Commissions no se sustituyeron durante estas revisiones. Agrupar dos accesos en la portada no equivale a integrar todavía ambas experiencias funcionales.

## 5. Dirección artística que debe conservarse

La retícula de la tercera versión constituye la base aprobada para continuar explorando. No se propone otro rediseño integral.

### Color

| Uso | Referencia cromática |
| --- | --- |
| Carbón | `#101010` |
| Blanco | `#FFFFFF` |
| Plata | `#C2C4C5` |
| Mineral | `#EAE8E3` |
| Tierra | `#7B7169` |
| Durazno de AGDP | `#FAD9B6` |

El blanco domina la lectura. El negro introduce cambios de ritmo, especialmente en investigaciones de gran escala y en el pie de página. El mineral acompaña el archivo de objetos; el durazno se reserva como acento identitario. Evitar el fondo salmón generalizado y la apariencia de una plataforma empresarial genérica.

### Tipografía, ritmo y fotografía

- Sans serif estructural para identidad, navegación, Atelier y declaraciones de práctica. Serif editorial para los titulares de Intelligence y Research. Las familias actuales de revisión son Helvetica Neue/Helvetica/Arial y Georgia/Times New Roman; las fuentes alternativas mencionadas durante la conversación siguen siendo exploratorias.
- Los bloques editoriales no necesitan imágenes sistemáticas. La jerarquía, el espacio en blanco y el contraste tipográfico son decisiones de edición.
- Las fotografías originales de Singular Works documentan objetos existentes; no sustituirlas por referencias comerciales, renders ajenos ni imágenes genéricas.
- El logotipo es cuadrado y no se recorta, deforma ni recompone.
- Los informes excepcionales pueden ocupar el ancho de la página; el módulo anual negro es un ejemplo aprobado como tratamiento compositivo, no una obligación para todos los informes.

## 6. Próxima intervención: claridad y dimensión humana

### 6.1 Cabecera

Recuperar la distribución horizontal de la versión oficial: logotipo cuadrado completo a la izquierda, navegación a la derecha, fondo blanco y proporciones discretas. Conservar las cuatro entradas:

**Atelier · Intelligence · Singular Works · About**

La cabecera no debe competir con la imagen de apertura. El negro se reserva para el módulo editorial extraordinario y el footer. Se deberá resolver la navegación móvil sin introducir una segunda lógica de marca.

### 6.2 Definir qué es AGDP y qué puede hacer quien llega

Introducir inmediatamente después de la apertura un bloque breve de identidad y orientación, en sustitución o reorganización de la franja de especificaciones. El visitante no debería tener que llegar al manifiesto para descubrir la relación entre diseño e investigación.

Texto de trabajo, en inglés, sujeto a revisión editorial:

> An independent practice in jewelry, research and material culture.
>
> We design singular objects in sterling silver and investigate the materials, processes, economies and ideas that shape contemporary jewelry.

Accesos propuestos: **Commission a piece**, **Explore our research**, **Discover our work**. Deben conducir a destinos reales. Las especificaciones de plata .925, tipologías, producción por encargo y singularidad siguen siendo necesarias dentro de Atelier; no se eliminan como información de producto.

La declaración «Jewelry, structurally conceived. Never repeated.» permanece como apertura material, no como única definición institucional. Evitar redactar una nueva identidad nominal o reescribir el manifiesto por iniciativa técnica.

### 6.3 El cuerpo

La fotografía dominante del sitio relaciona metal con concreto. Es adecuada para documentar el objeto, pero el cuerpo apenas está presente. Si AGDP concibe la joyería como arquitectura corporal, la imagen debe mostrar también la escala de la pieza respecto a la mano, la muñeca o la piel, su contacto y su peso.

Explorar fotografías propias de piezas en uso, manos y procesos verificables. No se busca una campaña de moda ni una exhibición aspiracional. No utilizar fotografías de obras ajenas como si fueran AGDP; no simular procesos de fabricación que no se han documentado. Las imágenes de referencia vistas en la conversación sólo orientan la dirección fotográfica.

### 6.4 El diálogo

Recuperar la declaración que ya existe en [Commissions](../../commissions.html):

> A singular object begins as a dialogue. Not a selection.

Situar, después de Singular Works y antes de About, un módulo que invite a iniciar un encargo o una conversación. Puede alternar una composición tipográfica amplia con una fotografía propia que haga perceptible el contacto entre objeto y cuerpo. Si todavía no existe una fotografía adecuada, resolver primero el módulo con tipografía; no introducir un marcador de imagen vacío ni sustituirlo con material ajeno.

Texto de trabajo:

> Every commission begins with a conversation about the body, intention and material.

El visitante puede explorar una configuración a través de Atelier o iniciar una conversación directa sobre un encargo. El vínculo debe ser funcional, no una promesa sin destino. La página de Commissions ofrece ya una secuencia de diálogo, configuración y ejecución que puede orientar la integración posterior.

### 6.5 About y escritura de autor

Conservar el carácter cotidiano del retrato y la identificación de la dirección creativa. No convertir la práctica en una marca personal. La dimensión humana también procede de la escritura, la sensibilidad, los procesos, el cuerpo y la interlocución.

Explorar más adelante ensayos o notas firmadas por el fundador dentro de Intelligence: *Notes*, *Essays* o *From the Studio* son nombres de trabajo, no categorías aprobadas. No publicar ni atribuir personalmente textos generados sin revisión y asunción efectiva de su autoría. El manifiesto y la trayectoria pueden consultarse desde About. Evitar «Transparency» como denominación pública de identidad; la independencia y las reglas editoriales pueden quedar documentadas en sus políticas.

## 7. Atelier: capacidad generativa como experiencia futura

Dirección señala expresamente que Atelier posee un «wow factor»: permite obtener un objeto generado con una calidad que puede dar dinamismo al sitio. Esta es una línea de exploración posterior, no una tarea autorizada para la revisión inmediata.

Atelier es una capacidad de diseño efectiva, no una animación ornamental ni un argumento publicitario. Su valor reside en que una geometría singular aparece en el momento de ejecución, conforme a reglas estructurales. El visitante puede observar cómo una configuración se convierte en una forma que antes no existía.

La experiencia podría estudiarse mediante:

- Una demostración breve o interacción controlada en la portada, con un objeto tridimensional generado por el motor real.
- Variaciones visibles de proporción, intervalo, superficie o estructura que permitan comprender el sistema sin desplegar de entrada todos sus controles.
- Una transición de la observación de la geometría a Atelier, y de Atelier a la posibilidad de un encargo.

Son hipótesis de diseño, no requisitos decididos. Se debe comprobar primero qué admite el motor, su calidad geométrica, los tiempos de cálculo, la compatibilidad móvil y la carga de recursos. No alterar el configurador ni su lógica comercial para realizar un experimento de portada. No presentar un render como objeto fabricado ni confundir una vista preliminar con una geometría validada para producción.

Si se explora movimiento, debe comunicar el cambio estructural; respetar preferencias de movimiento reducido, proporcionar una alternativa estática, preservar el acceso a la lectura y evitar que el generador retrase la primera carga. El asombro ha de proceder de la capacidad de producir forma, no del efecto de transición.

La decisión sobre integrar Atelier funcionalmente en una página propia o conservar su experiencia actual se tomará después. El principio acordado es agrupar Atelier y Commissions en la arquitectura del proyecto, manteniendo la posibilidad de generar una pieza y de conversar sobre un encargo.

## 8. Arquitectura propuesta de la siguiente portada

1. Cabecera blanca y horizontal.
2. Apertura material con la fotografía existente y la declaración de diseño.
3. Definición de AGDP y orientación del visitante.
4. Intelligence: conservar la retícula tipográfica.
5. State of Jewellery: conservar el módulo negro.
6. Research & Reports: conservar el acervo visible.
7. Singular Works: conservar el archivo de piezas.
8. Diálogo, cuerpo y encargos.
9. About: retrato, autoría, manifiesto y contacto.
10. Footer.

La exploración dinámica de Atelier podrá modificar esta secuencia en una fase posterior, con aprobación específica. No debe introducirse de forma anticipada ni sustituir el trabajo pendiente de claridad y relación humana.

## 9. Autoridad editorial y continuidad

Intelligence debe distinguir noticias, análisis, investigaciones periódicas y ensayos personales. State of Jewellery, Sector Outlook, Market Review, Intelligence Briefing y Market Monitor pueden constituir un acervo que se consulte y cite más allá de la fecha de publicación.

Conservar la separación entre el juicio editorial y los intereses comerciales de Atelier. Los informes deben remitir a fuentes, métodos y periodos comprobables. No convertir la lectura en recomendación comercial. No añadir testimonios, métricas de audiencia, precios o afirmaciones de impacto sin evidencia.

La apertura a buscadores, metadatos, enlaces permanentes, atribución y medición de descubrimiento y conversión será necesaria en una etapa posterior. No cambiar las directivas de indexación de la edición de revisión ni las de Intelligence durante este trabajo. La decisión de lanzamiento pertenece a Dirección.

## 10. Criterios de continuidad y comprobación

Antes de dar por cerrada una nueva versión:

- Comprobar composición en escritorio y móvil, incluyendo contraste, legibilidad, navegación, foco de teclado y ausencia de desbordamientos.
- Verificar que el logotipo permanece íntegro y que las fotografías de las piezas corresponden al archivo original.
- Confirmar los destinos de Atelier, Commissions, Intelligence, Research, Singular Works, About y contacto.
- Mantener intactos los textos y datos editoriales ya publicados, salvo intervención expresa; no crear ensayos ficticios como si estuvieran disponibles.
- Preservar `index.html`, el configurador, los motores, los archivos compartidos y las automatizaciones de Intelligence mientras se trabaja exclusivamente en la página de revisión.
- Registrar el commit y verificar el despliegue. Distinguir una comprobación del HTML de una inspección visual del navegador.
- Actualizar esta memoria con las decisiones nuevas, marcando qué quedó implementado y qué sigue abierto.

**Pendiente inmediato:** cabecera horizontal blanca, definición de la práctica y módulo de diálogo.  
**Pendiente fotográfico:** material propio que haga visible la relación objeto–cuerpo.  
**Exploración diferida:** dinamismo de Atelier y experiencia generativa en la portada.  
**No autorizado por esta memoria:** lanzamiento definitivo, reescritura del manifiesto, cambios en el motor o apertura de indexación.

La próxima versión debe permitir que quien llegue comprenda qué es AGDP, qué relación puede establecer con la práctica y por qué su capacidad de generar objetos pertenece al mismo proyecto que su producción de conocimiento.

## 11. Registro de implementación — revisión IV

**3 de diciembre de 2026.** Por solicitud de Dirección se implementaron las tres intervenciones inmediatas de la sección 6 en la página de revisión: cabecera blanca horizontal con logotipo cuadrado íntegro; bloque de presentación de la práctica y tres accesos de orientación en sustitución de la franja de fabricación; y módulo tipográfico de diálogo entre Singular Works y About, con enlaces a contacto directo, configurador y página de Commissions. Se mantuvieron sin cambios el contenido y la estructura de Intelligence, el informe destacado, Research & Reports, Singular Works y About. Se conservaron las fotografías originales, el retrato y la directiva de no indexación. La fotografía de la relación objeto–cuerpo continúa pendiente: no se incorporó una imagen de referencia ajena ni un marcador vacío. La experiencia dinámica de Atelier, la integración funcional de encargos y el lanzamiento definitivo permanecen fuera de esta intervención. La validación de código verificó referencias locales, anclas y estructura HTML; la inspección visual del resultado en escritorio y móvil queda pendiente.

### Edición de la apertura — 3 de diciembre de 2026

Por aprobación de Dirección, se elimina la etiqueta «Atelier» situada antes del titular principal. Se mantiene «Jewelry, structurally conceived. Never repeated.» y se incorpora «Explore forms that do not yet exist.» seguido de «Generate a piece through our design system and have it made to order in polished sterling silver.» Los accesos pasan a llamarse «Generate a piece» y «Discuss a commission», conservando sus destinos funcionales. Esta intervención corresponde únicamente a la apertura de la página de revisión; el resto de los textos y la arquitectura permanecen intactos. La comprobación visual de la nueva edición queda pendiente.

### Acceso único a Atelier — 3 de diciembre de 2026

Dirección recuerda que generación y encargos pertenecen a una misma sección. Se sustituyen los dos enlaces de la apertura («Generate a piece» y «Discuss a commission») por un único acceso «Enter Atelier», que conduce al módulo de diálogo de la revisión (ancla #dialogue), donde se conservan las rutas a la generación y al encargo. Esta solución de navegación no implica aún la fusión funcional de las páginas existentes; el motor y el sitio oficial permanecen intactos.

### Edición de la definición de la práctica — 3 de diciembre de 2026

Por aprobación de Dirección, se sustituye el titular del bloque de identidad por «An independent practice devoted to the design and study of jewelry.» El texto establece la relación entre Atelier e Intelligence: «Through Atelier, we give form to ideas in sterling silver. Through Intelligence, we examine the materials, techniques, economies and cultural meanings of jewelry.» La segunda frase articula forma, significado, valor y vida cotidiana: «Our work begins with an interest in how objects acquire form, meaning and value, and how they become part of our lives.» Los tres accesos se denominan «Enter Atelier», «Explore Intelligence» y «Discover Singular Works»; conservan las anclas #dialogue, #intelligence y #singular-works. Se conserva la composición asimétrica y no se intervienen otras secciones ni el sitio oficial. La comprobación visual queda pendiente.

### Edición de Intelligence — 3 de diciembre de 2026

Por aprobación de Dirección, la bajada editorial de Intelligence pasa de «Original reporting & analysis» a «Understanding jewelry beyond the object.» El enlace «The edition» se sustituye por «Read Intelligence», conservando el destino intelligence/. Se mantienen el titular, la retícula y todos los contenidos periodísticos sin modificaciones. La comprobación visual queda pendiente.

### Ampliación de Singular Works — 3 de diciembre de 2026

Por aprobación de Dirección, Singular Works pasa de galería de cuatro miniaturas a exposición retrospectiva en la portada: retícula de dos columnas en escritorio y una en pantallas estrechas, fotografías originales sin recorte, numeración de colecciones, títulos a mayor escala, las cuatro declaraciones originales («Growth became structure», «Connection became architecture», «Intersection became form», «Difference became system») y una síntesis de cada investigación tomada de singular-works.html. El encabezado recupera «An archive rather than a catalogue.» y explica la evolución del lenguaje de diseño. La nota final identifica las colecciones como investigaciones concluidas que ya no se producen. Se conserva un acceso discreto «Full archive» y la página independiente permanece intacta como respaldo documental. No se agregaron objetos, fotografías ni datos nuevos. La composición mineral y las secciones restantes se conservan; la comprobación visual en escritorio y móvil queda pendiente.

### Corrección de Singular Works — 3 de diciembre de 2026

Dirección observa que la redacción archivística y el enlace «Full archive» contradicen la incorporación de las colecciones a la portada, y que el relleno blanco de las imágenes debilita su presentación. Se elimina la bajada «An archive rather than a catalogue.», la reiteración «Archived collection» en cada ficha y el cierre explicativo, cuya información indispensable (colecciones fuera de producción) pasa a la introducción. Los textos de las cuatro obras se hacen más breves y concretos, conservando las declaraciones originales. Se elimina el enlace «Full archive» y el enlace a Singular Works del footer apunta ahora a #singular-works. Se verifican las dimensiones originales de los cuatro JPEG: 2224 × 1251 píxeles (16:9 exacto). La caja pasa de 4:3 con fondo blanco a 16:9 sin fondo ni relleno, sin recortar, alterar ni sustituir los archivos fotográficos. La página singular-works.html se conserva temporalmente para evitar romper enlaces del sitio oficial; su retirada definitiva corresponde a la migración de la portada y navegación. La revisión no enlaza ya a ella. Pendiente comprobación visual.

### Rectificación sobre la vigencia de Singular Works — 3 de diciembre de 2026

Dirección aclara que las cuatro colecciones siguen en producción. Queda rectificada la afirmación contraria de los registros anteriores; éstos se conservan como historial de revisión, no como descripción vigente. Por aprobación de Dirección se corrigió exclusivamente la introducción de Singular Works en agdp-review.html: «Four collections in sterling silver, each conceived around a distinct structural principle. Each collection explores a different system of formal relationships through which individual pieces acquire their own identity.» [Commit de la corrección](https://github.com/carlosgvidal/AGDPAtelier/commit/fc0ac82cb78c0ea5578f2c9bf532c2b3776d743d). Publicación en el dominio e inspección visual aún no verificadas.

### Edición del módulo Atelier — 3 de diciembre de 2026

Por aprobación de Dirección, el módulo de diálogo pasa a denominarse «Atelier», en consonancia con el acceso único acordado. Se conserva «A singular object begins as a dialogue. Not a selection.» El desarrollo se sustituye por «Explore forms generated through our structural design system or work directly with the studio to develop a commissioned piece.» y «Every object is made to order.» Los accesos, en este orden, son «Generate a piece» (index.html#configurator), «Discuss a commission» (correo directo) y «How commissions work» (commissions.html). Se conservan la composición, el ancla #dialogue y las rutas funcionales; no se intervienen el motor, las páginas oficiales ni las demás secciones. [Commit de la edición](https://github.com/carlosgvidal/AGDPAtelier/commit/936855141d5c7e0e48e57cdcebb14745ef580698). Inspección visual pendiente.

### Integración funcional de Atelier — 3 de diciembre de 2026

Dirección reitera que generación y encargos deben residir en una sola página y solicita corregir enlaces internos. Se crea atelier.html como página de revisión no indexable: contiene el configurador real con su punto de montaje, import map y módulo existentes, y las secciones de autoría, proceso y consulta de Commissions. Los tres accesos de la portada conducen a atelier.html#configurator, #inquiry y #process; el correo directo queda dentro de la consulta. Se corrigen los accesos Atelier de cabecera y pie para llevar a #dialogue, el enlace Intelligence del pie para llevar a #intelligence y View all de Research & Reports para llevar a intelligence/research/ (el ancla #research no existía). Se preservan index.html, commissions.html, el motor, los archivos compartidos y las directivas de indexación. Commits: 6b947a02e8a62262cf029c061f78e9ee5d3730a3 y 0b0ca199b26a95ce9cf3102684f37dc510f78049. Comprobación de enlaces locales y anclas en código: 44 enlaces, 0 incidencias. Inspección visual, prueba del configurador en navegador y confirmación de despliegue pendientes.

### Rediseño de About — 3 de diciembre de 2026

Por aprobación de Dirección, About adquiere un encabezado autónomo y dos retículas: una declaración conceptual («Objects are never just objects.») con un texto sobre el nombre de AGDP, la escala del cuerpo y la relación entre diseño e investigación; y una presentación de autoría con el retrato original alineado superiormente, nombre, cargo y biografía revisada. Se eliminan las consignas redundantes y se sustituye «About the practice» por «Read the manifesto», conservando manifiesto y contacto. El fondo blanco, la tipografía y las proporciones originales de la fotografía se mantienen; en pantallas estrechas las retículas pasan a una columna. No se atribuyen declaraciones en primera persona ni se modifica el manifiesto. La intervención se limita a About en agdp-review.html y sus estilos específicos; las demás secciones, el sitio oficial y la no indexación permanecen intactos. [Commit](https://github.com/carlosgvidal/AGDPAtelier/commit/613d848462693fb5820cf375fbf2775c1e2a9a80). Inspección visual y confirmación del despliegue pendientes.

### Apertura fotográfica y materiales — 3 de diciembre de 2026

Por aprobación de Dirección se incorpora AGDPHeroRight.webp (1279 × 592 píxeles), visualización editorial aportada por Dirección, conservando exactamente los bytes del archivo. Hero con fondo carbón, tipografía blanca, transición gradual a la imagen y composición separada en móvil. Se mantiene la cabecera blanca, el titular y el acceso a Atelier. La apertura pasa a «Generate a piece through our design system and have it made to order in your choice of precious metal.» y la definición de la práctica a «Through Atelier, we give form to ideas in precious metals.» Dirección aclara que AGDP no trabajará exclusivamente en plata. La descripción histórica de las colecciones existentes permanece intacta. La imagen no se presenta como documentación de una pieza fabricada; queda pendiente verificar fidelidad al STL. No se altera el sitio oficial, el motor, las demás secciones ni la no indexación. Pendiente comprobar despliegue e inspección visual del sitio publicado.

### Sustitución de la imagen de apertura — 3 de diciembre de 2026

Por instrucción de Dirección, se sustituye únicamente la imagen del hero por el nuevo archivo AGDPHeroLeft(1).webp (1920 × 1080 píxeles), publicado como AGDPHeroLeft-v2.webp. Se conservan sus bytes originales, la composición, los textos y los accesos; se actualiza la relación de aspecto móvil. La portada oficial permanece intacta.

### Fotografía original en Atelier — 3 de diciembre de 2026

Por solicitud de Dirección se recupera AGDPHome.jpeg, fotografía original del brazalete sobre concreto, dentro del módulo Atelier de la portada de revisión (#dialogue), después del bloque tipográfico y sus accesos, a todo el ancho útil de la retícula, sin recorte ni alteración del archivo. Se conserva el hero corporal vigente, la navegación y el resto de la página. Pendiente comprobación visual del despliegue.

### Rectificación de Atelier — 3 de diciembre de 2026

Dirección precisa que AGDPHome.jpeg debe funcionar como fondo de toda la sección Atelier (#dialogue), no como fotografía independiente bajo los textos. Se elimina la figura añadida y se aplica la imagen como fondo a sangre, con ajuste cover y velo mineral translúcido para conservar la legibilidad de los dos bloques de texto y sus enlaces. En móvil se adapta el velo y la posición de la imagen. Se mantienen el hero vigente, textos, enlaces y demás secciones de la portada de revisión. Pendiente comprobación visual en el dominio.

### Corrección de contraste fotográfico en Atelier — 3 de diciembre de 2026

Dirección observa que el velo mineral oculta prácticamente la fotografía. Se elimina el velo claro y se conserva AGDPHome.jpeg como fondo, con contraste oscuro localizado hacia los extremos y zona central sin velo en escritorio, tipografía blanca y mayor altura del módulo. En móvil se adapta el degradado y se separan los bloques para permitir la lectura de la imagen. Se conservan textos, accesos y demás secciones. Pendiente inspección visual del despliegue.


### Lanzamiento de portada — 3 de diciembre de 2026

Dirección aprueba trasladar la revisión vigente a index.html y retirar la nota «Design review · 03 December 2026 · IV». Se conserva la composición y el contenido editorial; se recuperan metadatos, canonical y directivas de indexación de la portada oficial, actualizando su descripción. Atelier queda accesible desde la navegación oficial y sus enlaces de regreso apuntan a index.html; las rutas antiguas #configurator se redirigen al configurador en atelier.html. Se actualizan enlaces de componentes compartidos y sitemap. Se conserva la revisión no indexable y las páginas antiguas como respaldo de enlaces externos. Se cargan las imágenes de la portada sin lazy loading, dado que la captura de Dirección muestra espacios vacíos en Singular Works y el retrato. No se interviene el motor ni se amplían por código sus opciones de fabricación. Pendiente comprobar despliegue e interacción real del configurador.

### Homologación visual del sitio oficial — 3 de diciembre de 2026

Se ajustan directamente index.html, atelier.html y las hojas de estilo comunes: paleta blanca, carbón y mineral, márgenes fluidos, ancho máximo de 1500 px, jerarquías tipográficas y medidas de lectura. Intelligence conserva titulares serif y retícula periodística. Se conservan fotografías, contenido, rutas y motor generativo. No se crea página de prueba. Pendiente inspección visual en el dominio.


### Corrección de arquitectura y composición

Navegación global idéntica: Atelier e Intelligence abren sus páginas funcionales; Singular Works y About son anclas de la portada. Commissions y la antigua página de Singular Works se retiran como destinos independientes y conservan redirecciones de compatibilidad. Cabecera y pie comunes, CSS de identidad versionado para evitar caché antigua, jerarquía del inicio de Atelier, composición editorial de Intelligence y manifiesto alineadas con el home. Motor y contenidos periodísticos conservados. Pendiente verificación del despliegue y renderizado real.

### Hero fotográfico de Atelier

Se incorpora AtelierHero.webp, archivo original entregado por Dirección, sin alteración de sus bytes. La apertura de atelier.html utiliza la zona negra superior derecha para el titular y una banda carbón para el texto y los accesos. En móvil se conserva la imagen completa y se dispone el texto debajo. No se interviene el home, Intelligence ni el configurador.

### Altura del configurador en Atelier

Se sustituye la dependencia de alturas de ventana y el desbordamiento oculto por un contenedor de altura intrínseca. El formulario determina la altura de la retícula cuando requiere más espacio; el visor ocupa la misma fila y el canvas queda fuera del cálculo intrínseco para evitar crecimiento circular. En móvil el visor tiene altura acotada y los controles fluyen con la página. Se conserva el módulo remoto y no se modifica el motor. Pendiente verificación interactiva en navegador.
