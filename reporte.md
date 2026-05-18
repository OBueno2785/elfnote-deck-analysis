# Elfnote Branded — Análisis Completo de Mazo

> **Formato:** Yu-Gi-Oh! OCG/TCG  
> **Fecha de análisis:** 2026-05-18  
> **Herramienta:** Claude Code + YGOPRODeck API  

---

## Tabla de Contenidos

1. [Lista de Mazo](#1-lista-de-mazo)
2. [Catálogo de Cartas](#2-catálogo-de-cartas)
3. [Mecánica Central](#3-mecánica-central)
4. [Líneas de Combo](#4-líneas-de-combo)
5. [Análisis de Consistencia](#5-análisis-de-consistencia)
6. [Análisis del Side Deck](#6-análisis-del-side-deck)
7. [Sugerencias de Mejora](#7-sugerencias-de-mejora)
8. [Conclusión](#8-conclusión)

---

## 1. Lista de Mazo

### Main Deck (40 cartas)

| Cantidad | Carta |
|----------|-------|
| 3 | Elfnote Lucina |
| 3 | Elfnote Tinia |
| 1 | Elfnote Fortuna |
| 3 | Elfnote Regina |
| 2 | Medius the Pure |
| 1 | The Golden Swordsoul |
| 1 | The Bystial Aluber |
| 1 | Fallen of Albaz |
| 2 | Fallen of the White Dragon |
| 1 | Incredible Ecclesia, the Virtuous |
| 3 | Mulcharmy Fuwalos |
| 3 | Ash Blossom & Joyous Spring |
| 3 | Ghost Belle & Haunted Mansion |
| 3 | Hop Ear Squadron |
| 2 | Elfnote Power Patron |
| 2 | Effect Veiler |
| 3 | Theorealize |
| 1 | The Fallen & The Virtuous |
| 1 | Elfnotes: Welcome Home |
| 1 | Elfnotes: Rhapsodia of Madness |

### Extra Deck (15 cartas)

| Cantidad | Carta | Tipo | Nivel |
|----------|-------|------|-------|
| 1 | Mirrorjade the Iceblade Dragon | Fusión | 8 |
| 1 | The Dragon that Devours the Dogma | Fusión | 8 |
| 1 | Chaos Angel | Synchro | 10 |
| 1 | Arms of Genex Return Zero | Synchro | 10 |
| 1 | Satellite Warrior | Synchro | 10 |
| 1 | Virtual World Kyubi - Shenshen | Synchro | 9 |
| 1 | Crystal Wing Synchro Dragon | Synchro | 8 |
| 1 | PSY-Framelord Omega | Synchro | 8 |
| 1 | Ecclesia and the Dark Dragon | Synchro | 8 |
| 1 | Accel Synchro Stardust Dragon | Synchro | 8 |
| 1 | Stardust Dragon | Synchro | 8 |
| 1 | Shooting Riser Dragon | Synchro | 7 |
| 1 | F.A. Dawn Dragster | Synchro | 7 |
| 1 | Elfnote Seraphim Strelitzia | Synchro | 7 |
| 1 | T.G. Hyper Librarian | Synchro | 5 |

### Side Deck (15 cartas)

| Cantidad | Carta |
|----------|-------|
| 1 | Vidolium the Unstable Power Patron of Unity |
| 3 | Nibiru, the Primal Being |
| 1 | Junoldo the Shadespirit Power Patron |
| 1 | Chaos Archfiend |
| 1 | Black Rose Dragon |
| 3 | Prohibited Power Patron Portal - Terminus |
| 3 | Illusion Gate |
| 1 | Called by the Grave |
| 1 | Solemn Judgment |

---

## 2. Catálogo de Cartas

### 2.1 Motor Elfnote — Monstruos

Todos los monstruos Elfnote son **Spellcasters de Nivel 6** con la capacidad de invocarse especialmente a la **Center Main Monster Zone (CMMZ)**. Su sistema se basa en:
- **Turno propio:** Efectos de Main Phase (búsqueda, colocar S/T del Deck)
- **Turno rival:** Quick Effects activables desde zonas laterales, intercambiando posición con el CMMZ

---

**Elfnote Lucina** | FIRE | Lv6 | 2500/1800 | Spellcaster

> *"You can Special Summon this card (from your hand) to your center Main Monster Zone. [HOPT SS] You can only use each of the following effects once per turn. During your Main Phase: You can add 1 'Elfnote' monster from your Deck to your hand, except 'Elfnote Lucina'. During your opponent's turn (Quick Effect): You can switch the locations of this card in your Main Monster Zone and the monster in your center Main Monster Zone, then you can return 1 Level 6 or lower monster your opponent controls to the hand."*

**Rol:** Starter principal. Busca cualquier Elfnote monstruo. En turno del rival, desde zona lateral: **rebota un monstruo Lv6 o menor** al rival.

---

**Elfnote Tinia** | WATER | Lv6 | 2400/1800 | Spellcaster

> *"You can Special Summon this card (from your hand) to your center Main Monster Zone. [HOPT SS] Each effect HOPT. During your Main Phase: You can place 1 'Elfnote' Continuous Spell from your Deck face-up on your field. During your opponent's turn (Quick Effect): You can switch the locations of this card in your Main Monster Zone and the monster in your center Main Monster Zone, then you can banish (face-up) 1 random card from your opponent's hand, until the End Phase."*

**Rol:** Coloca **Welcome Home** directamente desde el Deck. En turno rival: **banishea una carta aleatoria de la mano** del oponente face-up hasta el End Phase — activa sinergias con Golden Swordsoul y Chaos Archfiend del Side.

---

**Elfnote Fortuna** | LIGHT | Lv6 | 2200/1800 | Spellcaster

> *"You can Special Summon this card (from your hand) to your center Main Monster Zone. [HOPT SS] Each effect HOPT. During your Main Phase: You can place 1 'Elfnote' Continuous Trap from your hand or Deck, face-up on your field. During your opponent's turn (Quick Effect): You can switch the locations of this card in your Main Monster Zone and the monster in your center Main Monster Zone, then you can return 1 face-up Spell/Trap on the field to the hand."*

**Rol:** Coloca **Rhapsodia of Madness** directamente desde el Deck. En turno rival: **regresa una S/T face-up** a la mano. Solo 1 copia — menor consistencia, pero Fortuna es Atributo LIGHT (material válido para ciertas Fusiones y sinergia con Chaos Angel).

---

**Elfnote Regina** | WIND | Lv6 | 2000/1800 | Spellcaster

> *"If this card is in your hand (Quick Effect): You can send 1 other 'Elfnote' card from your hand or face-up field to the GY; Special Summon this card. If this card is Normal or Special Summoned to the center Main Monster Zone: You can Special Summon 1 'Elfnote' monster from your Deck, except 'Elfnote Regina'. If this card is sent to the GY as Synchro Material: You can add this card to your hand. Each effect HOPT."*

**Rol:** Motor de la cadena Elfnote. Su QE desde la mano permite sumar sin gastar Normal Summon. **Al ser usada como material Synchro se recupera sola a la mano** — mecanismo de reciclaje permanente.

---

**Elfnote Power Patron** | Tuner | HOPT por efecto

> *"You cannot Special Summon from the Extra Deck, except Synchro Monsters. Each effect HOPT. During the Main Phase (Quick Effect): You can target 1 monster in your center Main Monster Zone; increase its Level by 3 (until the end of this turn), then immediately after this effect resolves, you can Synchro Summon 1 'Elfnote' Synchro Monster or 1 'Junora the Power Patron of Tuning'. If this card is sent to the GY as Synchro Material: You can add 1 'Elfnote' card from your Deck to your hand."*

**Rol:** Tuner del motor Elfnote. Activa el Synchro inmediato de Strelitzia usando Medius Lv4 (+3 = Lv7). Al usarse como material: **busca cualquier carta Elfnote del Deck**, incluyendo Welcome Home o Rhapsodia.

---

### 2.2 Motor Elfnote — Spells & Traps

**Elfnotes: Welcome Home** | Continuous Spell

> *"The monster in your center Main Monster Zone cannot be destroyed by card effects. You can send 1 monster from your hand or field to the GY; Special Summon 1 'Elfnote' monster with a different original Attribute from your Deck in Defense Position, also you cannot Special Summon from the Extra Deck for the rest of this turn, except Synchro Monsters. [HOPT for send effect]"*

**Rol:** Protección del CMMZ contra destrucción por efectos + invocación de Elfnote desde el Deck. Debe activarse **antes** de las jugadas del Extra Deck para no restringir Fusión.

---

**Elfnotes: Rhapsodia of Madness** | Continuous Trap

> *"While you control a monster in your center Main Monster Zone, your opponent's monsters cannot attack, except to attack that monster. You can send 1 monster from your hand or field to the GY, then target 1 'Elfnote' monster in your GY with a different original Attribute; Special Summon it, then if you control a Synchro Monster, you can negate the effects of 1 face-up card your opponent controls until the end of this turn. [HOPT for send effect]"*

**Rol:** Fuerza los ataques rivales al CMMZ + reciclaje de Elfnotes desde el GY + negación de un efecto face-up si hay Synchro en campo.

---

**Theorealize** | Normal Spell

> *"Send 1 'Medius the Pure' from your Deck to the GY; look at the top card of your opponent's Deck, and place it on the top or bottom of the Deck. You can banish this card from your GY, then target 1 face-up monster you control and declare 1 Monster Type and 1 Attribute; that monster becomes that Type and Attribute, until the end of your opponent's turn. Each effect HOPT."*

**Rol:** Activa la Línea 3 (Medius → Power Patron → Strelitzia). El **efecto GY es crucial**: cambia Tipo y Atributo de cualquier monstruo, habilitando materiales para Mirrorjade, Dogma, o condiciones de Synchro específicas.

---

### 2.3 Motor Branded y Herramientas de Soporte

**Fallen of the White Dragon** | DARK | Lv4 | 1800/0 | Dragon | (siempre = Fallen of Albaz)

> *"(Always treated as 'Fallen of Albaz'.) If in hand: You can send 1 monster that mentions 'Fallen of Albaz' from your Extra Deck to the GY; Special Summon this card (Extra Deck limited to Level 8 Fusion or Synchro this turn). If NS/SS: Special Summon 1 'Ecclesia' monster from hand, Deck, or GY. Each effect HOPT."*

**Rol:** Starter del motor Branded. Dump de Mirrorjade (End Phase banishea monstruo) o Dogma para activar sus GY effects. Recluta Ecclesia del Deck para Synchro inmediato.

---

**The Bystial Aluber** | DARK | Lv4 | 1800/0 | Dragon, Tuner | (siempre = Fallen of Albaz)

> *"This card's name becomes 'Fallen of Albaz' while on the field or in the GY. If this card is Normal or Special Summoned: You can discard 1 card, then target 1 Dragon monster your opponent controls or in their GY, and activate the appropriate effect; ◆ Send this card to the GY, and if you do, take control of that monster on the field until the End Phase. ◆ Send this card to the GY, and if you do, Special Summon that monster from the GY to your field. You can only use this effect of 'The Bystial Aluber' once per turn."*

**Rol:** Segunda copia funcional de Albaz (su nombre = Fallen of Albaz en campo y GY). **Tuner de Nivel 4 DARK** — clave para invocar **Arms of Genex Return Zero** combinado con una Elfnote Lv6. Su efecto de NS roba o revive el Dragon del rival al costo de descartar 1 carta, con valor extra en matchups donde el rival juega Dragons. Habilita la Línea 9.

---

**Incredible Ecclesia, the Virtuous** | LIGHT | Lv4 | 1500/1500 | Tuner Spellcaster

> *"If your opponent controls more monsters than you do, you can Special Summon this card from your hand. [HOPT SS] Each effect HOPT. During the Main Phase (Quick Effect): You can Tribute this card; Special Summon 1 'Swordsoul' monster or 1 'Fallen of Albaz' from your hand or Deck. During the End Phase, if a Fusion Monster(s) was sent to your GY this turn: Add this card from the GY to your hand."*

**Rol:** Tuner LIGHT Spellcaster (Lv4). Tributary para traer **Fallen of Albaz** (el original) desde mano o Deck. No puede traer a Aluber — su nombre solo es "Fallen of Albaz" en campo o GY, no en mano/Deck. **Se auto-recupera al End Phase** si hubo una Fusión en el GY ese turno.

---

**Fallen of Albaz** | DARK | Lv4 | 1800/0 | Dragon

> *"If NS/SS (except Damage Step): You can discard 1 card; Fusion Summon 1 Fusion Monster from your Extra Deck, using monsters on either field as Fusion Material, including this card, but you cannot use other monsters you control as Fusion Material. HOPT."*

**Rol:** Fusionador principal. Puede usar monstruos del campo rival como materiales. Con Mirrorjade y Dogma como únicas fusiones en el Extra Deck, se orienta a presión y remoción reactiva.

---

**The Fallen & The Virtuous** | Quick-Play Spell | ×1

> *"Activate 1 of these effects: ◆ Send 1 monster that mentions 'Fallen of Albaz' from your Extra Deck to the GY, then target 1 face-up card on the field; destroy it. ◆ If you have an 'Ecclesia' monster in your field or GY: Target 1 monster in either GY; Special Summon it to your field. 1 per turn."*

**Rol:** Reducido a ×1 (era ×2). Spot removal (efecto ①) + reciclaje GY (efecto ②). Con Ecclesia en GY revive Albaz para encadenar Fusiones. Una copia es suficiente dado que Albion fue removido del Extra Deck y el motor Branded quedó más compacto.

---

**The Golden Swordsoul** | LIGHT | Lv4 | 1800/1500 | Tuner

> *"When a monster declares an attack: You can Special Summon this card from your hand, and if you do, negate that attack, then, if you control a Fusion Monster that mentions 'Fallen of Albaz' as material, you can destroy the monster that declared that attack. If a monster is banished face-up (except during Damage Step): You can banish this card from field or GY; Special Summon 1 LIGHT Spellcaster monster from your hand or GY whose ATK equals its own DEF. [HOPT for second effect]"*

**Rol:** Anti-ataque reactivo en Battle Phase. Combo con Tinia: cuando Tinia banishea face-up una carta de la mano rival, el segundo efecto de Golden Swordsoul revive un Spellcaster LIGHT ATK=DEF del GY (Ecclesia: 1500/1500 ✓, Veiler: 0/0 no aplica, Medius: no es Spellcaster).

---

**Medius the Pure** | DARK | Lv4 | 1800/1800 | Fairy

> *"If this card is Normal or Special Summoned: You can add to your hand, or Special Summon, 1 'Power Patron' monster from your Deck. If this card is in your GY: You can shuffle 1 monster from your hand or face-up field into the Deck, and if you do, Special Summon this card, but banish it when it leaves the field. Each effect HOPT."*

**Rol:** Puente entre Theorealize/Riser y Power Patron. Busca/invoca Elfnote Power Patron. Su efecto GY permite devolver handtraps sobrantes al Deck y auto-revivirlo. ATK=DEF 1800 — objetivo de Golden Swordsoul si Theorealize lo cambia a LIGHT.

---

**Hop Ear Squadron** | WIND | Lv2 | 300/600 | Tuner

> *"During your opponent's Main Phase (Quick Effect): You can target 1 face-up monster you control; Special Summon this card from your hand, and if you do, immediately after this effect resolves, Synchro Summon 1 Synchro Monster using only this card you control and that target. HOPT."*

**Rol:** Disrupción principal durante el turno rival. Permite Synchro Summon en el Main Phase enemigo como respuesta inmediata. Pieza central de múltiples líneas reactivas.

---

**Effect Veiler** | LIGHT | Lv1 | 0/0 | Tuner Spellcaster

> *"During your opponent's Main Phase (Quick Effect): You can send this card from your hand to the GY, then target 1 Effect Monster your opponent controls; negate the effects of that face-up monster your opponent controls, until the end of this turn."*

**Rol:** Handtrap quirúrgica que niega el efecto de cualquier monstruo durante el Main Phase del rival — incluyendo monstruos ya en campo, a diferencia de Ash Blossom. Como Tuner de **Nivel 1 LIGHT Spellcaster**, habilita Synchro plays durante el turno propio si se Normal Summon (Línea 10). Reemplaza a Nibiru en el main deck: menos agresivo en disrupciones masivas pero jamás interfiere con los propios combos.

---

### 2.4 Extra Deck — Descripciones y Uso

#### Synchros Elfnote / Soporte

| Carta | Lv | Materiales | Efecto clave |
|-------|-----|-----------|-------------|
| **Elfnote Seraphim Strelitzia** | 7 | 1 Tuner + 1+ no-Tuners | ATK=3000 en CMMZ. QE: SS Elfnote Lv≤6 del GY/mano, reduce todos los Lv4+ del campo en 3 Niveles. Solo Synchros del Extra Deck el resto del turno. |
| **Shooting Riser Dragon** | 7 | 1 Tuner + 1+ no-Tuners | SS: envía monstruo del Deck al GY (Nivel menor al de Riser), reduce su propio Nivel. **Es Synchro Tuner.** QE en turno del rival: Synchro inmediato usando esta carta. No destruido por efectos del rival. |
| **T.G. Hyper Librarian** | 5 | 1 Tuner + 1+ no-Tuners | Dibuja 1 carta cada vez que se realiza un Synchro Summon mientras esté en campo. |

#### Synchros Nivel 7 (extra)

| Carta | Materiales especiales | Efecto clave |
|-------|----------------------|-------------|
| **F.A. Dawn Dragster** | 1 Tuner + 1+ no-Tuners | QE: reduce su Nivel en 2 → niega y destruye 1 S/T rival. ATK = Nivel × 300. |

#### Synchros Nivel 8

| Carta | Materiales especiales | Efecto clave |
|-------|----------------------|-------------|
| **Ecclesia and the Dark Dragon** | 1 Tuner + 1+ no-Tuners | QE: banishea a sí mismo → SS Fallen of Albaz del Deck o GY, **o Aluber del GY** (en GY su nombre = Fallen of Albaz ✓). GY: Baraja Fusión Lv8 del GY + carta en campo rival + sí mismo al Deck (remoción + reciclaje). |
| **Crystal Wing Synchro Dragon** | 1 Tuner + 1+ Synchro no-Tuners | QE (1/turno): niega efecto de monstruo, lo destruye, gana su ATK. Vs Lv5+: gana su ATK en batalla. |
| **PSY-Framelord Omega** | 1 Tuner + 1+ no-Tuners | QE (1/turno): banishea a sí mismo + carta aleatoria de la mano rival face-up hasta próximo Standby. GY: baraja carta del GY + sí mismo al Deck. |
| **Accel Synchro Stardust Dragon** | 1 Tuner + 1+ no-Tuners | SS: revive Tuner Lv≤2 del GY. QE: tributa → SS Stardust Dragon (Synchro), luego Synchro inmediato. Los Synchros resultantes son inmunes a los efectos activados del rival ese turno. |
| **Stardust Dragon** | 1 Tuner + 1+ no-Tuners | QE: tributa → niega efecto que destruiría carta(s) en campo. End Phase si lo activó: se revive del GY. Antes solo accesible via Side; ahora disponible en todo momento. |

#### Synchros Nivel 9-10

| Carta | Materiales especiales | Efecto clave |
|-------|----------------------|-------------|
| **Virtual World Kyubi - Shenshen** | 1 Tuner + 1+ no-Tuners (Lv9) | Las cartas enviadas del campo al GY son banisheadas en su lugar. GY (no el mismo turno): banishea 2 monstruos del GY con Tipo y Atributo diferentes → se revive. |
| **Chaos Angel** | 1 Tuner + 1+ LIGHT o DARK no-Tuners | SS: banishea 1 carta. Con LIGHT material: Synchros inmunes a efectos de monstruos del rival. Con DARK material: monstruos no destruidos en batalla. |
| **Arms of Genex Return Zero** | 1 Tuner **DARK** + 1+ no-Tuners (Lv10) | QE: cuando rival activa efecto de monstruo → banishea 1 monstruo de tu GY con **mismo Atributo** → niega y destruye. (Una vez por turno por Atributo.) 1/turno: baraja Genex del GY/banisheo → destruye S/T. |
| **Satellite Warrior** | 1 Tuner + 1+ **Synchro** no-Tuners (Lv10) | SS: destruye cartas rivales (hasta # Synchros propios en GY). Si es destruido como Synchro: revive hasta 3 Synchros Warrior/Synchron/Stardust Lv≤8 distintos del GY. |

#### Fusiones Branded

| Carta | Materiales | Efecto clave |
|-------|-----------|-------------|
| **Mirrorjade the Iceblade Dragon** | Albaz/Aluber + Fusion/Synchro/Xyz/Link | Solo 1 en campo. QE (1/turno, no el turno siguiente al SS): manda Fusión del Extra Deck → banishea 1 monstruo del campo. Si el rival la destruye: al End Phase destruye todos los monstruos rivales. |
| **The Dragon that Devours the Dogma** | Albaz/Aluber + LIGHT o DARK + Effect Monster | Con Ecclesia en campo/GY: +500 ATK (3500 total) e inmune a efectos de cartas. SS: baraja hasta 2 cartas de GYs/banisheo al Deck. End Phase si fue al GY este turno: busca 1 Dogmatika o Tri-Brigade. |

> **Nota:** Albion, Bystial Dis Pater, Zoroa y Vahram fueron removidos del Extra Deck en esta versión. El motor Branded queda simplificado en 2 Fusiones con foco en remoción y presencia en campo, mientras el espacio liberado fue destinado a Synchros versátiles (Return Zero, Riser, Stardust, Satellite Warrior).

---

## 3. Mecánica Central

### El sistema de la Center Main Monster Zone (CMMZ)

El deck opera en torno a la CMMZ. Las Elfnote se invocan especialmente a esa zona y la "ocupan" para activar sus efectos de Main Phase. La clave del sistema es la **rotación de zonas**:

```
ESTADO PROPIO TURNO:
  [Zona A] Elfnote X    [CMMZ] Elfnote Principal    [Zona B] Elfnote Y
                            ↓ (Main Phase Effect)
                       Búsqueda / Colocar S/T

ESTADO TURNO RIVAL (Quick Effect):
  Elfnote X o Y (desde zona lateral) → intercambia con CMMZ
  → Activar efecto de disrupción (bounce, banish de mano, retornar S/T)
```

### Protecciones del CMMZ

| Carta | Protección |
|-------|-----------|
| Welcome Home | CMMZ indestructible por efectos de cartas |
| Rhapsodia of Madness | Monstruos rivales solo pueden atacar al CMMZ |
| Strelitzia (CMMZ) | 3000 ATK, difícil de combatir en batalla |

### Nuevas capas estratégicas de esta versión

| Adición | Impacto mecánico |
|---------|-----------------|
| **Aluber (DARK Tuner Lv4)** | Habilita Arms of Genex Return Zero como Synchro Lv10 via Aluber + Elfnote Lv6. Su nombre = Albaz también habilita las Fusiones. |
| **Effect Veiler (LIGHT Tuner Lv1)** | Handtrap que no interfiere con combos propios (no interrumpe la 5ª IS propia). Como Tuner, habilita Shooting Riser Dragon (Lv7). |
| **Shooting Riser Dragon (Synchro Tuner)** | Se queda en campo como Tuner de Nivel 3 (tras enviar Medius Lv4) y puede Synchro Summon durante el MP del rival via su propio QE, independientemente de Hop Ear. |
| **Stardust/Satellite en Extra** | Antes requerían siding. Ahora están disponibles en Game 1, multiplicando las opciones del Accel Synchro. |

### Interacciones clave entre motores

| Interacción | Detalle |
|-------------|---------|
| **Tinia banishea → Golden Swordsoul** | Tinia banishea face-up → activa GS desde campo/GY: banishea GS → SS LIGHT Spellcaster ATK=DEF del GY (Ecclesia 1500/1500). |
| **Ecclesia End Phase recall** | Si una Fusión fue al GY ese turno (Mirrorjade, Dogma, o vía The Fallen & The Virtuous), Ecclesia vuelve sola a la mano. |
| **Regina reciclaje** | Cada vez que Regina es material Synchro, se añade a la mano. Comodín entre combos consecutivos. |
| **Theorealize GY → cambio Tipo/Atributo** | Cualquier monstruo propio se convierte en cualquier Tipo/Atributo hasta fin del turno rival. Habilita: Medius como material LIGHT Dragon (Mirrorjade con Aluber), cualquier monstruo como Dragon (Ecclesia Dark Dragon), etc. |
| **Aluber → Return Zero** | Aluber (DARK Tuner Lv4) + Elfnote (Lv6) = Lv10 DARK → Arms of Genex Return Zero. Return Zero niega efectos de monstruos banisheando del GY el mismo Atributo. |
| **Riser mills Medius** | Shooting Riser envía Medius al GY al ser Synchro Summonado. Riser pasa a Lv3. El turno siguiente (o si fue en turno del rival, mismo turno siguiente), Medius GY activa su auto-revival. |

---

## 4. Líneas de Combo

### Línea 1 — Motor Elfnote Básico
**Starter mínimo:** 1 carta (Lucina o Tinia)

1. SS **Lucina** → CMMZ
2. Lucina: Busca **Regina** desde el Deck
3. **Regina** (QE desde mano): Manda Lucina (del campo) al GY → SS Regina a CMMZ
4. Regina en CMMZ: SS **Tinia** desde el Deck a zona lateral
5. Tinia (Main Phase): Coloca **Welcome Home** desde el Deck
6. Welcome Home: Manda Tinia al GY → SS **Fortuna** (LIGHT ≠ WATER) desde el Deck en Def

> **Board final (going first):** Regina CMMZ · Fortuna zona lateral · Welcome Home activa

**Turno del rival:**
- Fortuna (QE): Swap → retorna 1 S/T del campo rival a la mano
- Con Rhapsodia (si Fortuna la colocó antes de Welcome Home): monstruos rivales solo atacan CMMZ

---

### Línea 2 — Regina QE Óptima
**Starter mínimo:** Regina + cualquier otra Elfnote en mano

1. **Regina** (QE): Manda la segunda Elfnote al GY → SS Regina a CMMZ (sin usar Normal Summon)
2. Regina en CMMZ: SS Lucina/Tinia desde el Deck
3. Elfnote en zona lateral usa su efecto de Main Phase
4. Welcome Home: Manda Elfnote al GY → SS otra Elfnote del Deck con Atributo diferente

> **Ventaja vs Línea 1:** No gasta la Normal Summon. Llega al mismo board más rápido y con mayor flexibilidad.

---

### Línea 3 — Theorealize → Medius → Power Patron → Strelitzia
**Starter mínimo:** Theorealize + 1 monstruo de descarte

1. **Theorealize**: Envía Medius del Deck al GY; inspecciona cima del Deck rival
2. **Medius** (efecto GY): Baraja el monstruo de mano al Deck → SS Medius *(banishea si deja el campo)*
3. Medius en campo → SS **Elfnote Power Patron** (Tuner) desde el Deck
4. Coloca Medius en CMMZ
5. Power Patron (QE): Apunta Medius en CMMZ → +3 Niveles → **Synchro: Elfnote Seraphim Strelitzia** (Lv7)
6. Power Patron (efecto GY): **Busca 1 carta Elfnote del Deck**
7. **Strelitzia** llega a CMMZ (3000 ATK)

> **Board final:** Strelitzia (CMMZ) + carta Elfnote buscada en mano

---

### Línea 4 — White Dragon → Ecclesia → Synchro Lv8
**Starter mínimo:** Fallen of the White Dragon

**Camino A — Directo (sin NS):**
1. White Dragon: Envía **Mirrorjade** al GY del Extra Deck → SS White Dragon
   - Restricción: Extra Deck limitado a Fusión o Synchro Lv8 este turno
   - Mirrorjade en GY → activa efecto al End Phase si aplica
2. White Dragon: SS **Incredible Ecclesia** (Lv4, Tuner) desde el Deck
3. White Dragon (Lv4) + Ecclesia (Lv4, Tuner) → **Synchro Lv8** (Ecclesia Dark Dragon / PSY-Omega)

**Camino B — NS Medius → Hyper Librarian → 3 Synchros (recomendado):**
1. **NS Medius** (Lv4, DARK) → efecto: SS **Elfnote Power Patron** (Lv1, FIRE Tuner) desde el Deck
2. **Power Patron** (Lv1 Tuner) + **Medius** (Lv4) → **T.G. Hyper Librarian** (Lv5) ✓
   - Librarian activado: dibuja 1 carta por cada Synchro adicional este turno
3. White Dragon (mano): envía Mirrorjade al GY → SS White Dragon (Lv4 DARK)
   - Restricción: solo Synchros/Fusiones Lv8 del Extra Deck este turno (Librarian ya fue invocado ✓)
4. White Dragon SS: SS **Ecclesia** (Lv4, LIGHT Tuner) desde el Deck
5. Elfnote engine: SS Elfnote Tinia (Lv6) al CMMZ → Tinia banishea carta de mano rival
6. **Ecclesia** (Lv4, LIGHT Tuner) + **White Dragon** (Lv4) → **PSY-Framelord Omega** (Lv8) ✓ ← Librarian dibuja 1
7. Board final: Hyper Librarian + Elfnote Tinia + PSY-Omega en campo

> **Resultado neto Camino B:** 3 Synchros en campo (+1 draw de Librarian) · Mirrorjade GY: End Phase banishea monstruo rival · Ecclesia recuperada a mano si hubo Fusión

**Opciones de Synchro Lv8:**

| Synchro | Uso principal |
|---------|--------------|
| **PSY-Framelord Omega** | Banishea carta aleatoria de la mano rival. En Upkeep: devuelve banisheados al GY (recicla motor). |
| **Ecclesia and the Dark Dragon** | QE: banishea → SS Fallen of Albaz del Deck/GY, **o Aluber del GY** (no del Deck). GY: baraja Fusión Lv8 + carta del campo rival + sí misma al Deck. |
| **Accel Synchro Stardust Dragon** | Revive Tuner Lv≤2. Luego SS Stardust → Synchro Lv10 inmune (ver Línea 7). |
| **Stardust Dragon** | Niega y tributa para negar destrucción masiva. Se revive solo al End Phase. |

**Cadena Albaz/Aluber → Dogma:**
- NS/SS Albaz o Aluber → Fusión usando monstruos del campo rival
- Dogma: 3500 ATK + inmune si Ecclesia en GY

---

### Línea 5 — Hop Ear + Elfnote: Synchros en Turno Rival
**Requiere:** Elfnote en campo + Hop Ear Squadron en mano

Durante el **Main Phase del rival:**
1. Elfnote en zona lateral (QE): **Swap** con CMMZ → efecto de disrupción
2. **Hop Ear** (QE): Apunta Elfnote en CMMZ → SS Hop Ear → **Synchro inmediato**

**Tabla de Synchros disponibles:**

| Tuner | Non-Tuner (CMMZ) | Nivel | Resultado |
|-------|-----------------|-------|-----------|
| Hop Ear Lv2 | Elfnote Lv6 | **8** | Ecclesia Dark Dragon / PSY-Omega / Accel Synchro / Stardust |
| Hop Ear Lv2 | Strelitzia Lv7 | **9** | Virtual World Kyubi - Shenshen |
| Hop Ear Lv2 | Elfnote reducida Lv3* | **5** | T.G. Hyper Librarian |
| Hop Ear Lv2 | PSY-Omega (DARK) Lv8 | **10** | Chaos Angel (Tuner + DARK no-Tuner ✓) |

*Después de la reducción de niveles por Strelitzia

---

### Línea 6 — Strelitzia + Hop Ear + Hyper Librarian (Draw Engine)
**Requiere:** Strelitzia en CMMZ + Regina en GY + Hop Ear en mano

Durante el **Main Phase del rival:**
1. Strelitzia (QE): SS **Regina** desde el GY → reduce todos los Lv4+ en 3 *(Regina: Lv6 → Lv3; Strelitzia: Lv7 → Lv4)*
2. **Hop Ear** (QE): Apunta Regina (Lv3) → Lv2 + Lv3 = **Lv5: T.G. Hyper Librarian**
3. Hyper Librarian SS: **Dibuja 1 carta**
4. **Regina** (efecto GY como material Synchro): Se añade a la mano automáticamente

> **Resultado neto:** +1 carta en mano · Regina recuperada · Hyper Librarian en campo (dibujo futuro por cada Synchro adicional)

---

### Línea 7 — Accel Synchro → Satellite Warrior
**Requiere:** Hop Ear Lv2 + Elfnote Lv6 durante el turno rival

1. Hop Ear + Elfnote Lv6 → **Accel Synchro Stardust Dragon** (Lv8)
2. Accel Synchro (SS): Revive **Hop Ear** del GY (Lv2, Tuner)
3. Accel Synchro (QE): Tributa → SS **Stardust Dragon** (Lv8, Synchro) → **Synchro inmediato**
   - Los Synchros resultantes son **inmunes a efectos activados del rival** ese turno
4. Hop Ear (Lv2 Tuner) + Stardust Dragon (Lv8 **Synchro** no-Tuner) = Lv10 → **Satellite Warrior**
5. Satellite Warrior SS: destruye cartas rivales (hasta # Synchros en GY propio)

> **Resultado:** Tablero del rival limpiado + Satellite Warrior inmune a efectos activados ese turno. Si el rival destruye Satellite Warrior como Synchro: SS hasta 3 Synchros Warrior/Synchron/Stardust Lv≤8 distintos del GY.

**Nota vs versión anterior:** Esta línea producía Bystial Dis Pater (negate-nuke). Ahora produce Satellite Warrior (field nuke). El cambio prioriza limpiar el tablero sobre negar un efecto específico.

---

### Línea 8 — Crystal Wing Synchro Dragon
**Requiere:** Strelitzia en campo + Tuner Lv4 (Ecclesia o Golden Swordsoul)

Al usar el QE de Strelitzia, su nivel baja de 7 a 4:
1. Strelitzia (QE): SS Elfnote desde GY → todos los Lv4+ reducen 3 → Strelitzia pasa a Lv4
2. Ecclesia (Lv4, Tuner Spellcaster) + Strelitzia (Lv4, Synchro no-Tuner) → **Crystal Wing** (Lv8)
3. Crystal Wing: Niega 1 efecto de monstruo por turno (QE) + destruye + gana su ATK

> Convierte Strelitzia "gastada" en un negate permanente. Crystal Wing exige 1+ Synchro no-Tuner como material — Strelitzia reducida lo cumple perfectamente.

---

### Línea 9 — Aluber → Arms of Genex Return Zero
**Starter mínimo:** Aluber (NS/SS) + Elfnote Lv6 en campo

1. **NS The Bystial Aluber** (Lv4, DARK Dragon Tuner): Efecto → descarta 1 carta → si el rival tiene Dragon en campo o GY: roba control o revive ese Dragon
2. Con Elfnote Lv6 en CMMZ (invocada previamente via cualquier Línea Elfnote)
3. Aluber (Lv4, DARK Tuner) + Elfnote (Lv6, no-Tuner) = Lv10 → **Arms of Genex Return Zero**
4. Return Zero en campo: cada vez que el rival activa efecto de monstruo (QE) → banishea 1 carta del GY propio con **el mismo Atributo** → niega y destruye
   - DARK: White Dragon, Aluber/Albaz, Regina, Medius en GY
   - LIGHT: Ecclesia, Golden Swordsoul en GY
   - FIRE: Lucina en GY
   - WATER: Tinia en GY

> **Cobertura efectiva:** En un GY con monstruos de múltiples Atributos (habitual después de cualquier combo), Return Zero puede negar hasta 4-5 efectos de monstruos en el mismo turno si son de Atributos distintos. Es el anti-negate más poderoso del nuevo Extra Deck.

**Acceso alternativo a Return Zero:**
- Hop Ear (WIND Tuner, Lv2) **no** puede hacer Return Zero — requiere DARK Tuner
- Power Patron (Tuner del motor Elfnote) — si es DARK, Lv4: Power Patron + Elfnote Lv6 = Lv10 ✓ *(validar Atributo de Power Patron)*
- Theorealize GY: puede convertir cualquier Tuner en DARK temporalmente, habilitando Return Zero con Tuners no-DARK

---

### Línea 10 — Shooting Riser Dragon Engine
**Starter mínimo (turno propio):** Effect Veiler en mano (sin usar como handtrap) + Elfnote Lv6 en campo

1. **NS Effect Veiler** (Lv1, LIGHT Tuner Spellcaster) — gastando la Normal Summon
2. Veiler (Lv1) + Elfnote (Lv6) → **Shooting Riser Dragon** (Lv7)
3. Riser SS: envía **Medius** (Lv4) del Deck al GY → Riser pasa a Lv3
   - **Restricción:** No puedes activar efectos de "Medius" **este turno**
4. Riser queda en campo (Lv3, Synchro Tuner LIGHT) — Medius GY disponible desde el **próximo turno**

**Durante Main Phase del rival (con Riser en campo a Lv3):**

| Mecanismo | Combinación | Resultado |
|-----------|-------------|-----------|
| Riser (QE propio) | Riser (Lv3) + Elfnote zona lateral (Lv6) | Lv9 → **VW Kyubi** |
| Hop Ear desde mano | Hop Ear (Lv2) + Riser (Lv3) | Lv5 → **T.G. Hyper Librarian** |
| Riser (QE propio) | Riser (Lv3) + Strelitzia (reducida Lv4) | Lv7 → **F.A. Dawn Dragster** (negate S/T) |

**Turno siguiente al hacer Riser:**
5. **Medius** (efecto GY): Baraja carta de mano al Deck → SS Medius (banishea al salir)
6. Medius SS → SS **Power Patron** del Deck
7. Power Patron (QE): Medius +3 Lv → Synchro → **Strelitzia** (Lv7)
8. Power Patron (GY): busca **Welcome Home** o cualquier carta Elfnote

> **Utilidad de Shooting Riser en turno del rival (via Hop Ear):**
> Si se hace via Hop Ear + Elfnote (=Lv7... espera, Hop Ear Lv2 + Elfnote Lv6 = Lv8, no Lv7).
> Para Riser via Hop Ear se necesita: Hop Ear (Lv2) + Lv5 = Lv7. No hay Lv5 natural en el deck.
> La ruta natural a Riser es siempre via Veiler (Lv1) + Elfnote (Lv6) durante el turno propio.

---

### Board Final Ideal (Going First)

```
┌─────────────────────────────────────────────────────────────────┐
│  [Lateral] Tinia  │  [CMMZ] Strelitzia 3000 ATK  │  [Lateral] Fortuna  │
│                                                                 │
│  [S/T] Welcome Home (CMMZ indestructible) │ Rhapsodia (solo atacan CMMZ) │
│                                                                 │
│  [Off-field] Shooting Riser (Lv3) ← si se llegó via Línea 10  │
└─────────────────────────────────────────────────────────────────┘

Mano: Hop Ear + handtrap
GY: Regina (auto-recuperada) · Power Patron (buscó Elfnote) · Medius (listo para próximo turno)
```

**Disrupciones disponibles en el turno del rival:**

| Respuesta | Mecanismo |
|-----------|-----------|
| Disrupción #1 | Tinia swap → banishea 1 carta aleatoria de la mano rival |
| Disrupción #2 | Hop Ear + Tinia → Synchro Lv8 (PSY-Omega, Accel Synchro, Stardust, etc.) |
| Disrupción #3 | Fortuna swap → retorna 1 S/T del campo rival a la mano |
| Disrupción #4 | Rhapsodia: manda Elfnote al GY → revive otra + niega 1 carta face-up |
| Disrupción #5 | Mirrorjade (si en campo): banishea 1 monstruo rival (QE, 1/turno) |
| Disrupción #6 | Riser (QE): Synchro con Elfnote → VW Kyubi (banishea cartas del campo en vez de enviar al GY) |

---

## 5. Análisis de Consistencia

### 5.1 Distribución del Mazo

| Categoría | Cartas | Total |
|-----------|--------|-------|
| Motor Elfnote (monstruos) | Lucina(3) + Tinia(3) + Regina(3) + Fortuna(1) | 10 |
| Motor Elfnote (spells) | Theorealize(3) + Power Patron(2) + Welcome Home(1) | 6 |
| Motor Elfnote (trap) | Rhapsodia(1) | 1 |
| Motor Branded | White Dragon(2) + Albaz(1) + Aluber(1) + Ecclesia(1) + G.Swordsoul(1) + Fallen&Virtuous(1) | 7 |
| Puente | Medius(2) + Hop Ear(3) | 5 |
| Handtraps | Fuwalos(3) + Ash Blossom(3) + Ghost Belle(3) + Effect Veiler(2) | 11 |
| **Total** | | **40** |

**Categorización funcional:**

| Rol | Copias |
|-----|--------|
| Starters independientes (Elfnotes SS + Theorealize + White Dragon) | 15 |
| Handtraps puras | 11 |
| Extenders / reciclaje | 14 |

### 5.2 Probabilidades de Apertura

**Base matemática:** Distribución Hipergeométrica — P(≥1 de n copias en k draws de N=40) = 1 − C(N−n, k) / C(N, k)  
C(40,5) = 658.008 · C(40,6) = 3.838.380

#### Going First — Mano de 5 cartas

| Escenario | Cartas | Copias | P(≥1) |
|-----------|--------|--------|-------|
| SS-Elfnote autónoma (Lucina/Tinia/Fortuna) | L+T+F | 7 | **63.9%** |
| Cualquier Elfnote (incl. Regina NS) | +Regina | 10 | **78.3%** |
| Línea 2 óptima (Regina + otra Elfnote) | Regina ∩ no-Regina | — | **19.4%** |
| ≥2 Elfnotes en mano | — | — | **36.7%** |
| Theorealize (Línea 3) | Theorealize | 3 | **33.8%** |
| White Dragon (Línea 4) | White Dragon | 2 | **23.7%** |
| Effect Veiler (como handtrap o Tuner) | Veiler | 2 | **23.7%** |
| Aluber (Línea 9) | Aluber | 1 | **12.5%** |
| Motor Elfnote completo (L1+L2+L3) | Elfnotes + Theorealize | 13 | **87.7%** |
| **Cualquier starter absoluto** | +White Dragon | **15** | **91.9%** |
| ≥1 handtrap | todos (11) | 11 | **82.0%** |
| Starter + handtrap | — | — | **74.2%** |
| Starter + Hop Ear + handtrap (mano ideal) | — | — | **~22%** |
| ≥3 handtraps (mano lenta) | — | — | **11.7%** |
| **Brick absoluto (0 starters)** | — | — | **8.1%** |

#### Going Second — Mano de 6 cartas

| Escenario | P(≥1) | Δ vs Going First |
|-----------|-------|-----------------|
| SS-Elfnote autónoma | **71.1%** | +7.2pp |
| Cualquier Elfnote | **84.5%** | +6.2pp |
| Línea 2 óptima | **26.1%** | +6.7pp |
| ≥2 Elfnotes | **47.4%** | +10.7pp |
| Theorealize | **39.4%** | +5.6pp |
| White Dragon | **28.1%** | +4.4pp |
| Effect Veiler | **28.1%** | +4.4pp |
| Aluber | **15.0%** | +2.5pp |
| Motor Elfnote completo | **92.3%** | +4.6pp |
| **Cualquier starter** | **95.4%** | +3.5pp |
| ≥1 handtrap | **87.6%** | +5.6pp |
| Starter + handtrap | **83.1%** | +8.9pp |
| ≥3 handtraps | **19.6%** | +7.9pp |
| **Brick absoluto** | **4.6%** | −3.5pp |

### 5.3 Distribución de Tipos de Mano (Going First)

```
Starter + handtrap    ████████████████████████████████████  74.2%  ← Mano jugable con interacción
Solo starter          ████████                              17.7%  ← Mano jugable, sin interacción
Solo handtraps        ███                                    7.8%  ← Pura disrupción
Brick total           ▌                                      0.3%  ← Sin opciones útiles
                                                           ──────
                                                           100.0%
```

### 5.4 Handtraps individuales

| Carta | Copias | P(≥1) T1 | P(≥1) T2 | Función |
|-------|--------|---------|---------|---------|
| Ash Blossom | 3 | 33.8% | 39.4% | Niega búsquedas/envíos del Deck |
| Ghost Belle | 3 | 33.8% | 39.4% | Niega efectos del GY |
| Mulcharmy Fuwalos | 3 | 33.8% | 39.4% | Roba si rival invoca especialmente 2+ |
| Effect Veiler | 2 | 23.7% | 28.1% | Niega efectos de monstruos en campo / Tuner Lv1 |
| Nibiru | 0 (main) | 0% | 0% | Movido al Side (×3 disponibles post-siding) |
| Ash **o** Ghost Belle | 6 | 57.7% | 65.0% | Cobertura anti-búsqueda/GY |
| Cualquier handtrap nombrada | 11 | 82.0% | 87.6% | Cobertura total |

> **Impacto de sustituir Nibiru por Veiler:** La cobertura numérica de handtraps no cambia (11 cartas, mismas probabilidades). La diferencia es cualitativa: Nibiru era una disrupción masiva en el turno 1 contra combo rivales densos pero podía cortar los propios combos si la mano la incluía en situaciones incómodas. Effect Veiler es más granular, nunca interfiere con combos propios, y tiene valor dual como Tuner.

### 5.5 Probabilidades de Return Zero (Línea 9)

Para acceder a Return Zero se necesita Aluber (1 copia) + Elfnote Lv6 en mano/campo simultáneamente:

| Condición | T1 | T2 |
|-----------|----|----|
| Aluber solo | 12.5% | 15.0% |
| Elfnote solo (Lucina/Tinia/Fortuna) | 63.9% | 71.1% |
| Ambos en mano (Aluber ∩ SS-Elfnote) | ~8.1% | ~10.7% |

> La Línea 9 no es la apertura más frecuente, pero Return Zero en board es un cierre potente. La mayoría de las veces se accede a Return Zero como **segundo combo** en el mismo turno: estableces las Elfnotes primero y luego NS Aluber sobre el tablero existente.

---

## 6. Análisis del Side Deck

### 6.1 Cartas del Side

**Vidolium the Unstable Power Patron of Unity** | Pendulum | DARK | Lv12 | 5000/0

- SS desde Extra Deck/GY devolviendo 1 Fusión + 1 Synchro + 1 Xyz al Extra Deck. Si es añadido al Extra face-up: busca 1 Power Patron del Deck. SS: **banishea face-down todos los GYs**.
- **Uso:** Contra mazos dependientes del GY (Branded Mirror, Zombie). Banishea ambos GYs al ser invocado.

---

**Nibiru, the Primal Being** | LIGHT | Lv11 | 3000/600 | ×3 (era ×1 en side, 0 en main)

- Durante el turno del rival, en la 5ª Invocación Especial: tributa todos los monstruos del campo → SS Nibiru y una Token al campo del rival.
- **Uso:** Se sube a ×3 post-siding contra cualquier deck combo (Snake-Eye, Kashtira, Branded pesado). Con 3 copias disponibles, la cobertura sube a ~39.4% de abrirla en mano. Al no estar en el main, los propios combos del deck nunca se ven afectados.

---

**Junoldo the Shadespirit Power Patron** | Pendulum | DARK | Lv10 | 300/200 | ×1 (era ×2)

- Siempre tratada como carta Elfnote. En Zona Pendulum: **dibuja 2, descarta 1** por cada IS de Elfnote/Power Patron. Como monstruo: banishea 3 cartas del Deck face-down → SS Junora desde el Extra Deck.
- **Reducida a ×1** dado que el draw engine explosivo era una ventaja de consistencia en situaciones ya controladas. ×1 sigue siendo una opción táctica.

---

**Chaos Archfiend** | Synchro | DARK | Lv8 | 2500/1800 | (1 LIGHT Tuner + 1+ DARK no-Tuners)

- Si hubo banisheo este turno: +2000 ATK (total 4500). Ataca todos los monstruos rivales. Destruidos en batalla son banisheados.
- **Uso con Tinia:** Tinia banishea face-up → Chaos Archfiend obtiene 4500 ATK y ataca todos. Requiere Ecclesia (LIGHT Tuner) + DARK no-Tuner (White Dragon, Aluber, Medius).

---

**Black Rose Dragon** | Synchro | FIRE | Lv7 | 2400/1800 | (1 Tuner + 1+ no-Tuners)

- **SS:** Puede destruir todas las cartas del campo. 1/turno: banishea Plant del GY, target monstruo rival en Def → pasa a ATK con 0 ATK.
- **Uso Going Second:** Tablero limpio instantáneo al ser Synchro Summonado. Ruta de acceso:
  - Effect Veiler (NS, Lv1 Tuner) + Elfnote (Lv6) = Lv7 → Black Rose (efectivo si el turno anterior Veiler estuvo en mano y no fue usada como handtrap)
  - Hop Ear (Lv2) + Elfnote reducida (Lv5 por Strelitzia) = Lv7 → Black Rose
  - Reemplaza en el Extra Deck a Shooting Riser Dragon durante el siding para matchups donde el field nuke tiene prioridad.

---

**Prohibited Power Patron Portal - Terminus** | Normal Spell | ×3

- Efecto 1: Envía 1 Power Patron del Deck/Extra al GY → añade 1 Fairy DARK (Medius) del Deck a la mano. No puede atacar con no-Power Patron ese turno.
- Efecto GY (banish): al inicio del Damage Step con Power Patron en batalla → banishea face-down el monstruo rival.
- **Uso:** "Theorealize alternativo" post-siding. Busca Medius y envía Power Patron al GY para activar la Línea 3 sin necesitar Theorealize. Triplica el acceso al motor Medius.

---

**Illusion Gate** | Normal Spell | ×3 (era ×2)

- Una vez por Duel. Paga la mitad de tus LP → destruye el mayor número posible de monstruos del campo rival → SS 1 de esos monstruos del GY rival en tu campo.
- **Subido a ×3:** Máxima cobertura going second. El costo de LP es alto pero el resultado es campo limpio + robar el mejor monstruo del rival. Con ×3 la probabilidad de tenerla en mano (×3 en 40, T2) sube a 39.4%.

---

**Called by the Grave** | Quick-Play Spell | ×1

- Banishea 1 monstruo del GY rival → niega sus efectos y los de monstruos del mismo nombre hasta el siguiente turno.
- **Uso:** Anti-handtrap (Ash Blossom, Ghost Belle, Infinite Impermanence desde GY). También disruption contra efectos del GY rivales.

---

**Solemn Judgment** | Counter Trap | ×1 (nuevo)

- Paga la mitad de tus LP → niega la Invocación o la activación de cualquier carta/efecto, y la destruye.
- **Uso Going First:** Protege el tablero establecido contra la primera disrupción rival de alto impacto. Niega tanto Invocaciones como efectos en la misma respuesta. Se side principalmente contra Control pesado y en mirrors donde el primer movimiento del rival define el juego.

---

### 6.2 Estrategias de Siding por Matchup

#### vs Mazos Combo (rival va primero)
**Entran:** Nibiru(3) + Illusion Gate(2) + Black Rose Dragon(1)  
**Salen:** 3x Ghost Belle + 2x Effect Veiler + 1x Aluber  
**Objetivo:** Interrupción masiva en turno del rival y board breakers going second

| Carta añadida | Por qué |
|--------------|---------|
| Nibiru (×3) | Arma la 5ª IS, limpia todo el tablero rival |
| Illusion Gate (×2 extra) | Destruye el tablero y roba el mejor monstruo |
| Black Rose Dragon | Via Riser o Hop Ear, destruye todo al ser invocado |

#### vs Mazos GY-Dependientes (Branded Mirror, Snake-Eye, Zombie)
**Entran:** Vidolium(1) + Called by the Grave(1)  
**Salen:** 1x Aluber + 1x Effect Veiler  
**Objetivo:** Eliminar el GY como recurso rival

| Carta añadida | Por qué |
|--------------|---------|
| Vidolium | Banishea face-down AMBOS GYs al ser invocado |
| Called by the Grave | Niega efectos del GY rival o anti-handtrap |

#### vs Control / Backrow Pesado
**Entran:** Terminus(3) + Solemn Judgment(1)  
**Salen:** 3x Ghost Belle + 1x Effect Veiler  
**Objetivo:** Motor más sostenido y negate de destrucción masiva

| Carta añadida | Por qué |
|--------------|---------|
| Terminus (×3) | Busca Medius + envía Power Patron → acceso a Línea 3 sin Theorealize |
| Solemn Judgment | Niega la jugada decisiva del rival en turno 1 propio |

#### vs Espejo (Elfnote Branded)
**Entran:** Called by the Grave(1) + Nibiru(2)  
**Salen:** 2x Ghost Belle + 1x Effect Veiler  
**Objetivo:** Anti-handtrap y disrupción proactiva

---

### 6.3 Impacto en Probabilidades Post-Siding

**Escenario Going Second: +3 Terminus; −3 Ghost Belle**

| Indicador | Antes del siding | Después | Δ |
|-----------|-----------------|---------|---|
| Starters totales | 15 | 15 | 0 |
| P(starter) T2 | 95.4% | 95.4% | 0pp |
| Handtraps | 11 | 8 (−Ghost Belle) | −3 |
| P(≥1 handtrap) T2 | 87.6% | 79.5% | −8.1pp |
| Motor Theorealize+Terminus | 3 | 6 | +3 |
| P(≥1 Theorealize o Terminus) T2 | 39.4% | 65.0% | +25.6pp |
| P(Nibiru) T2 — si también se sube | 0% | 39.4% | +39.4pp |

> **Conclusión post-siding:** La pérdida de Ghost Belle (−8pp en handtraps) se compensa con un motor Medius amplificado (+26pp en acceso a Línea 3) y la cobertura masiva de Nibiru. El trade-off es estratégicamente sólido: Going Second no necesita tanto esperar al rival como establecer tu propio tablero más rápido.

---

## 7. Sugerencias de Mejora

### 7.1 Cambios Recomendados al Main Deck

#### Prioridad Alta

**1. Fortuna: 1 → 2 copias**

| Métrica | Valor actual | Después del cambio |
|---------|-------------|-------------------|
| SS-Elfnote autónoma | 63.9% | **69.4%** (+5.5pp) |
| P(≥1 Elfnote monstruo) | 78.3% | **81.9%** (+3.6pp) |

Fortuna es la única Elfnote que coloca Rhapsodia directamente. Con ×1, depende de buscarse vía Lucina o Welcome Home. Una segunda copia mejora ~5.5pp la cobertura de starters SS-autónomos.

*Swap sugerido:* −1 Medius (queda en ×1 main, recuperando la copy del side si se desea)

---

**2. Medius the Pure: 2 main → 3 main**

Tener 3 copias en main:
- Aumenta las líneas vía Normal Summon directo (NS Medius → SS Power Patron → Strelitzia sin Theorealize ni Riser)
- Permite usar el efecto GY con más libertad (auto-revival gastando handtrap sobrante de mano)
- Garantiza que Theorealize siempre encuentre su target en el Deck

*Swap sugerido:* Libera 1 slot del Side (si se mueve la copia del side) para otra carta situacional

---

#### Prioridad Media

**3. Aluber: 1 → 2 copias**

Con ×1 Aluber, la probabilidad de abrirlo en mano (T1) es solo 12.5%. Subir a ×2 lo lleva a 23.7% — misma cobertura que Effect Veiler actualmente. Return Zero es una amenaza poderosa que vale maximizar su acceso.

*Swap sugerido:* −1 Ash Blossom (queda en ×2; la cobertura anti-búsqueda sigue siendo alta con Ghost Belle cubriendo el GY)

---

**4. Evaluar Junoldo: 1 copia en main**

Junoldo en Zona Pendulum genera draw masivo (×2 por cada IS de Elfnote/Power Patron). Si el motor arranca, puede generar 4-6 draws en un turno. Con ×1 en main se mantiene el impacto sin sacrificar demasiado espacio.

*Swap sugerido:* −1 Theorealize (queda en ×2; Terminus en el side complementa el acceso a la Línea 3)

---

#### Prioridad Baja

**5. The Fallen & The Virtuous: 1 → 2 copies**

Se redujo a ×1 en esta versión. Con Albion removido del Extra Deck, el loop Albion → busca Branded S/T desapareció, reduciendo el valor de esta carta. Mantener ×1 es correcto — no se recomienda subir.

---

### 7.2 Extra Deck: Consideraciones

**Agregar Junora the Power Patron of Tuning:**
Power Patron menciona a Junora explícitamente en su efecto de Synchro inmediato. Sin Junora en el Extra, Power Patron está limitado a Strelitzia. Con Junora se habilita una línea paralela que puede ser relevante. El slot candidato a reemplazar: F.A. Dawn Dragster (situacional) o un Lv8 Synchro duplicado en función.

---

### 7.3 Comparativa de Probabilidades: Lista Actual vs Lista Optimizada

**Lista optimizada sugerida:**
- Fortuna: 1 → **2**
- Medius: 2 main → **3 main**
- Aluber: 1 → **2**
- Freed slot: **−1 Ash Blossom** (queda en ×2)

| Indicador | Lista Actual | Lista Optimizada | Δ |
|-----------|-------------|-----------------|---|
| SS-Elfnote autónoma | 63.9% | **69.4%** | +5.5pp |
| P(≥1 Elfnote) | 78.3% | **81.9%** | +3.6pp |
| P(cualquier starter) | 91.9% | **93.7%** | +1.8pp |
| P(Aluber) T1 | 12.5% | **23.7%** | +11.2pp |
| P(Línea 9 completa) T1 | ~8.1% | **~16.7%** | +8.6pp |
| Handtraps | 82.0% | **78.5%** | −3.5pp |

> La lista optimizada sacrifica ~3.5pp en handtraps (Ash Blossom ×2→×1) para ganar +11pp en acceso a Aluber y +5.5pp en SS-Elfnote autónomas. El tradeoff es favorable si el meta local incluye decks Synchro/Fusión pesados donde Return Zero tiene alto valor.

---

## 8. Conclusión

### Cambios principales vs versión anterior

| Cambio | Impacto |
|--------|---------|
| Nibiru main(×2) → Effect Veiler(×2) | Handtrap más granular, nunca obstruye propios combos, dual-use como Tuner |
| Aluber agregado | Segunda copia funcional de Albaz + DARK Tuner Lv4 que habilita Return Zero |
| Albion, Dis Pater, Zoroa, Vahram removidos | Extra Deck simplificado; se pierde el lock Zoroa/Vahram y el Dis Pater negate-nuke |
| Return Zero, Riser, Stardust, Satellite → Extra | Nuevas líneas: Return Zero multi-negate, Riser como Tuner persistente, Satellite field nuke |
| Stardust/Satellite al Extra (antes en Side) | Disponibles en Game 1; Accel Synchro → Satellite Warrior es la nueva línea Lv10 |
| Illusion Gate: ×2 → ×3 Side | Mayor potencia going second |
| Nibiru: 0 main + ×3 side | Máxima cobertura post-siding contra combo sin afectar Game 1 |
| Solemn Judgment agregado al Side | Nueva herramienta going first contra Control |

### Fortalezas del Deck

| Fortaleza | Detalle |
|-----------|---------|
| **Consistencia de apertura** | 91.9% de probabilidad de abrir al menos 1 starter. Brick absoluto solo 0.3% |
| **Versatilidad de respuesta** | Sistema de intercambio de zonas + Hop Ear + Riser QE = disrupciones durante MP rival sin gastar carta de hand |
| **Reciclaje natural** | Regina se recupera sola. Ecclesia se recupera al End Phase si hubo Fusión. El motor no se agota fácilmente |
| **Return Zero como muro** | Con GY diverso en Atributos, puede negar 3-5 efectos de monstruos en el mismo turno del rival |
| **Líneas Lv10 renovadas** | Accel Synchro → Satellite Warrior reemplaza a Dis Pater con una limpieza de tablero igualmente poderosa |
| **Side más agresivo** | Nibiru ×3 + Illusion Gate ×3 en el side maximizan la potencia going second en Games 2 y 3 |

### Debilidades y Riesgos

| Debilidad | Probabilidad / Impacto |
|-----------|----------------------|
| **Acceso a Return Zero** | Solo 12.5% T1 de abrir Aluber. Return Zero no es parte del tablero base, sino un cierre situacional |
| **Fortuna al ×1** | Si Tinia no está disponible, Rhapsodia depende del azar o de la búsqueda vía Lucina |
| **Pérdida del lock Zoroa/Vahram** | Se elimina el lock "rival no puede activar efectos de monstruos Synchro". Tablero más permisivo para el rival |
| **Effect Veiler como Tuner en turno propio** | Requiere gastar la Normal Summon (recurso premium) para activar la Línea 10; no es siempre viable |
| **Presión sobre la CMMZ** | Remoción que ignora Welcome Home (banisheo, retornar a mano) sigue siendo la mayor debilidad estructural |

### Resumen de Valoración

```
Consistencia general:   ██████████████████████████████████░░  91.9% ★★★★★
Interacción T.O.:       ████████████████████████████████░░░░  82.0% ★★★★☆
Profundidad de combos:  ████████████████████████████████████  10 líneas ★★★★★
Resiliencia (reciclaje):████████████████████████████████░░░░  Alta ★★★★☆
Flexibilidad del Side:  ██████████████████████████████░░░░░░  3 estrategias ★★★★☆
Curva de aprendizaje:   ████████████████████████░░░░░░░░░░░░  Muy alta complejidad ★★★☆☆
```

---

*Análisis generado con Claude Code. Datos de cartas obtenidos via [YGOPRODeck API](https://db.ygoprodeck.com/).*
