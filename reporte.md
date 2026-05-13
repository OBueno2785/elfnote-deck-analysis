# Elfnote Branded — Análisis Completo de Mazo

> **Formato:** Yu-Gi-Oh! OCG/TCG  
> **Fecha de análisis:** 2026-05-13  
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
| 2 | Nibiru, the Primal Being |
| 3 | Elfnote Lucina |
| 3 | Elfnote Tinia |
| 1 | Elfnote Fortuna |
| 3 | Elfnote Regina |
| 2 | Medius the Pure |
| 1 | The Golden Swordsoul |
| 1 | Fallen of Albaz |
| 2 | Fallen of the White Dragon |
| 1 | Incredible Ecclesia, the Virtuous |
| 3 | Mulcharmy Fuwalos |
| 3 | Ash Blossom & Joyous Spring |
| 3 | Ghost Belle & Haunted Mansion |
| 3 | Hop Ear Squadron |
| 2 | Elfnote Power Patron |
| 3 | Theorealize |
| 2 | The Fallen & The Virtuous |
| 1 | Elfnotes: Welcome Home |
| 1 | Elfnotes: Rhapsodia of Madness |

### Extra Deck (15 cartas)

| Cantidad | Carta | Tipo | Nivel |
|----------|-------|------|-------|
| 1 | Mirrorjade the Iceblade Dragon | Fusión | 8 |
| 1 | The Dragon that Devours the Dogma | Fusión | 8 |
| 1 | Albion the Branded Dragon | Fusión | 8 |
| 1 | Bystial Dis Pater | Synchro | 10 |
| 1 | Chaos Angel | Synchro | 10 |
| 1 | Virtual World Kyubi - Shenshen | Synchro | 9 |
| 1 | Crystal Wing Synchro Dragon | Synchro | 8 |
| 1 | Zoroa, the Magistus Conflagrant Calamity | Synchro | 8 |
| 1 | PSY-Framelord Omega | Synchro | 8 |
| 1 | Vahram, the Magistus Divinity Dragon | Synchro | 8 |
| 1 | Ecclesia and the Dark Dragon | Synchro | 8 |
| 1 | Accel Synchro Stardust Dragon | Synchro | 8 |
| 1 | F.A. Dawn Dragster | Synchro | 7 |
| 1 | Elfnote Seraphim Strelitzia | Synchro | 7 |
| 1 | T.G. Hyper Librarian | Synchro | 5 |

### Side Deck (15 cartas)

| Cantidad | Carta |
|----------|-------|
| 1 | Vidolium the Unstable Power Patron of Unity |
| 1 | Nibiru, the Primal Being |
| 2 | Junoldo the Shadespirit Power Patron |
| 1 | Medius the Pure |
| 1 | Juraishin, the Cursed Thunder God |
| 1 | Satellite Warrior |
| 1 | Stardust Dragon |
| 1 | Chaos Archfiend |
| 3 | Prohibited Power Patron Portal - Terminus |
| 1 | Called by the Grave |
| 2 | Illusion Gate |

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

**Rol:** Coloca **Welcome Home** directamente desde el Deck. En turno rival: **banishea una carta aleatoria de la mano** del oponente face-up hasta el End Phase (activa sinergias con Golden Swordsoul y Chaos Archfiend del Side).

---

**Elfnote Fortuna** | LIGHT | Lv6 | 2200/1800 | Spellcaster

> *"You can Special Summon this card (from your hand) to your center Main Monster Zone. [HOPT SS] Each effect HOPT. During your Main Phase: You can place 1 'Elfnote' Continuous Trap from your hand or Deck, face-up on your field. During your opponent's turn (Quick Effect): You can switch the locations of this card in your Main Monster Zone and the monster in your center Main Monster Zone, then you can return 1 face-up Spell/Trap on the field to the hand."*

**Rol:** Coloca **Rhapsodia of Madness** directamente desde el Deck. En turno rival: **regresa una S/T face-up** (propia o rival) a la mano. Solo 1 copia — menor consistencia.

---

**Elfnote Regina** | WIND | Lv6 | 2000/1800 | Spellcaster

> *"If this card is in your hand (Quick Effect): You can send 1 other 'Elfnote' card from your hand or face-up field to the GY; Special Summon this card. If this card is Normal or Special Summoned to the center Main Monster Zone: You can Special Summon 1 'Elfnote' monster from your Deck, except 'Elfnote Regina'. If this card is sent to the GY as Synchro Material: You can add this card to your hand. Each effect HOPT."*

**Rol:** Motor de la cadena Elfnote. Su QE desde la mano permite sumar sin gastar Normal Summon. **Al ser usada como material Synchro se recupera sola a la mano** — mecanismo de reciclaje permanente. Puede invocar especialmente desde la mano en el turno del rival (QE) para responder.

---

**Elfnote Power Patron** | Tuner | HOPT por efecto

> *"You cannot Special Summon from the Extra Deck, except Synchro Monsters. Each effect HOPT. During the Main Phase (Quick Effect): You can target 1 monster in your center Main Monster Zone; increase its Level by 3 (until the end of this turn), then immediately after this effect resolves, you can Synchro Summon 1 'Elfnote' Synchro Monster or 1 'Junora the Power Patron of Tuning'. If this card is sent to the GY as Synchro Material: You can add 1 'Elfnote' card from your Deck to your hand."*

**Rol:** Tuner del motor Elfnote. Activa el Synchro inmediato de Strelitzia usando como base un monstruo en CMMZ (típicamente Medius Lv4 +3 = Lv7). Al usarse como material: **busca cualquier carta Elfnote del Deck**, incluyendo Welcome Home o Rhapsodia.

---

### 2.2 Motor Elfnote — Spells & Traps

**Elfnotes: Welcome Home** | Continuous Spell

> *"The monster in your center Main Monster Zone cannot be destroyed by card effects. You can send 1 monster from your hand or field to the GY; Special Summon 1 'Elfnote' monster with a different original Attribute from your Deck in Defense Position, also you cannot Special Summon from the Extra Deck for the rest of this turn, except Synchro Monsters. [HOPT for send effect]"*

**Rol:** Protección del CMMZ contra destrucción por efectos + invocación de Elfnote desde el Deck (diferente Atributo). Debe activarse **antes** de las jugadas del Extra Deck para no restringir Fusion.

---

**Elfnotes: Rhapsodia of Madness** | Continuous Trap

> *"While you control a monster in your center Main Monster Zone, your opponent's monsters cannot attack, except to attack that monster. You can send 1 monster from your hand or field to the GY, then target 1 'Elfnote' monster in your GY with a different original Attribute; Special Summon it, then if you control a Synchro Monster, you can negate the effects of 1 face-up card your opponent controls until the end of this turn. [HOPT for send effect]"*

**Rol:** Fuerza los ataques rivales al CMMZ (protección masiva) + reciclaje de Elfnotes desde el GY + negación de un efecto face-up si hay Synchro en campo.

---

**Theorealize** | Normal Spell

> *"Send 1 'Medius the Pure' from your Deck to the GY; look at the top card of your opponent's Deck, and place it on the top or bottom of the Deck. You can banish this card from your GY, then target 1 face-up monster you control and declare 1 Monster Type and 1 Attribute; that monster becomes that Type and Attribute, until the end of your opponent's turn. Each effect HOPT."*

**Rol:** Activa la línea de combo 3 (Medius → Power Patron → Strelitzia). El **efecto GY es crucial**: cambia el Tipo y Atributo de cualquier monstruo hasta el fin del turno del rival, habilitando materiales para Branded Fusion, Bystial Dis Pater (Dragon), o requisitos específicos de Synchro.

---

### 2.3 Motor Branded

**Fallen of the White Dragon** | DARK | Lv4 | 1800/0 | Dragon | (siempre = Fallen of Albaz)

> *"(Always treated as 'Fallen of Albaz'.) If in hand: You can send 1 monster that mentions 'Fallen of Albaz' from your Extra Deck to the GY; Special Summon this card (Extra Deck limited to Level 8 Fusion or Synchro this turn). If NS/SS: Special Summon 1 'Ecclesia' monster from hand, Deck, or GY. Each effect HOPT."*

**Rol:** Starter del motor Branded. Dump de Albion (End Phase busca Branded S/T) o Mirrorjade para el reloj del GY. Recluta Ecclesia desde el Deck para Synchro inmediato.

---

**Incredible Ecclesia, the Virtuous** | LIGHT | Lv4 | 1500/1500 | Tuner Spellcaster

> *"If your opponent controls more monsters than you do, you can Special Summon this card from your hand. [HOPT SS] Each effect HOPT. During the Main Phase (Quick Effect): You can Tribute this card; Special Summon 1 'Swordsoul' monster or 1 'Fallen of Albaz' from your hand or Deck. During the End Phase, if a Fusion Monster(s) was sent to your GY this turn: Add this card from the GY to your hand."*

**Rol:** Tuner LIGHT Spellcaster (Lv4). Tributary para traer Albaz del Deck. **Se auto-recupera al End Phase** si hubo una Fusión en el GY ese turno — garantiza continuidad del motor Branded al siguiente turno.

---

**Fallen of Albaz** | DARK | Lv4 | 1800/0 | Dragon

> *"If NS/SS (except Damage Step): You can discard 1 card; Fusion Summon 1 Fusion Monster from your Extra Deck, using monsters on either field as Fusion Material, including this card, but you cannot use other monsters you control as Fusion Material. HOPT."*

**Rol:** Fusionador principal. Puede usar monstruos del campo rival como materiales.

---

**The Fallen & The Virtuous** | Quick-Play Spell | (Branded + Dogmatika)

> *"Activate 1 of these effects: ◆ Send 1 monster that mentions 'Fallen of Albaz' from your Extra Deck to the GY, then target 1 face-up card on the field; destroy it. ◆ If you have an 'Ecclesia' monster in your field or GY: Target 1 monster in either GY; Special Summon it to your field. 1 per turn."*

**Rol:** Spot removal (efecto ①) + reciclaje de monstruos del GY (efecto ②). El efecto ① con Mirrorjade/Albion en Extra Deck destruye amenazas. El efecto ② con Ecclesia en GY revive Albaz para encadenar Fusiones.

---

**The Golden Swordsoul** | LIGHT | Lv4 | 1800/1500 | Tuner

> *"When a monster declares an attack: You can Special Summon this card from your hand, and if you do, negate that attack, then, if you control a Fusion Monster that mentions 'Fallen of Albaz' as material, you can destroy the monster that declared that attack. If a monster is banished face-up (except during Damage Step): You can banish this card from field or GY; Special Summon 1 LIGHT Spellcaster monster from your hand or GY whose ATK equals its own DEF. [HOPT for second effect]"*

**Rol:** Anti-ataque reactivo en la Battle Phase. Combo con Tinia: cuando Tinia banishea face-up una carta de la mano rival, el segundo efecto de Golden Swordsoul puede revivir un Spellcaster LIGHT con ATK=DEF del GY. También accesible vía Ecclesia (tribute → SS Golden Swordsoul del Deck).

---

**Medius the Pure** | DARK | Lv4 | 1800/1800 | Fairy

> *"If this card is Normal or Special Summoned: You can add to your hand, or Special Summon, 1 'Power Patron' monster from your Deck. If this card is in your GY: You can shuffle 1 monster from your hand or face-up field into the Deck, and if you do, Special Summon this card, but banish it when it leaves the field. Each effect HOPT."*

**Rol:** Puente entre Theorealize y Power Patron. Busca/invoca Elfnote Power Patron desde el Deck. Su efecto del GY permite auto-revivirlo sacrificando un monstruo de la mano (útil para devolver handtraps sobrantes al Deck y limpiar la mano). ATK=DEF 1800 — potencialmente objetivo de Golden Swordsoul si Theorealize cambia su Atributo a LIGHT.

---

**Hop Ear Squadron** | WIND | Lv2 | 300/600 | Tuner

> *"During your opponent's Main Phase (Quick Effect): You can target 1 face-up monster you control; Special Summon this card from your hand, and if you do, immediately after this effect resolves, Synchro Summon 1 Synchro Monster using only this card you control and that target. HOPT."*

**Rol:** Herramienta de disrupción principal durante el turno del rival. Permite Synchro Summon en el Main Phase enemigo como respuesta a sus jugadas.

---

### 2.4 Extra Deck — Descripciones y Uso

#### Synchros Elfnote / Soporte

| Carta | Lv | Materiales | Efecto clave |
|-------|-----|-----------|-------------|
| **Elfnote Seraphim Strelitzia** | 7 | 1 Tuner + 1+ no-Tuners | ATK=3000 en CMMZ. QE: SS Elfnote Lv≤6 del GY/mano, reduce todos los Lv4+ del campo en 3 Niveles. Solo Synchros del Extra Deck el resto del turno. |
| **T.G. Hyper Librarian** | 5 | 1 Tuner + 1+ no-Tuners | Dibuja 1 carta cada vez que se realiza un Synchro Summon mientras esté en campo. |

#### Synchros Nivel 8

| Carta | Materiales especiales | Efecto clave |
|-------|----------------------|-------------|
| **Ecclesia and the Dark Dragon** | 1 Tuner + 1+ no-Tuners | QE: banishea a sí mismo → SS Albaz/Lv≤4 que lo mencione del Deck/GY. GY: Baraja Fusión Lv8 del GY + carta en campo + sí mismo al Deck (remoción + reciclaje). |
| **Zoroa, the Magistus** | 1 Spellcaster Tuner + 1+ no-Tuners | SS: equipa Vahram del Extra Deck. Con Vahram equipado: rival no puede activar efectos de monstruos del mismo tipo (Synchro). GY: destruye Magistus en campo → revive Zoroa. |
| **Vahram, the Magistus** | 1 Tuner + 1+ no-Tuners | Como equip: equipado no es destruido por S/T. Si este Synchro es destruido: destruye todas las cartas face-up del rival. Damage Step: destruye el monstruo que battles. |
| **Crystal Wing Synchro Dragon** | 1 Tuner + 1+ Synchro no-Tuners | QE (1/turno): niega efecto de monstruo, lo destruye, gana su ATK. Vs Lv5+: gana su ATK en batalla. |
| **PSY-Framelord Omega** | 1 Tuner + 1+ no-Tuners | QE (1/turno): banishea a sí mismo + carta aleatoria de la mano rival face-up hasta próximo Standby. GY: baraja carta del GY + sí mismo al Deck. |
| **Accel Synchro Stardust Dragon** | 1 Tuner + 1+ no-Tuners | SS: revive Tuner Lv≤2 del GY. QE: tributa → SS Stardust Dragon (Synchro), luego Synchro inmediato. Los Synchros resultantes son inmunes a los efectos activados del rival ese turno. |
| **Chaos Archfiend** (Side) | 1 LIGHT Tuner + 1+ DARK no-Tuners | Si hubo banisheo este turno: +2000 ATK (total 4500). Ataca todos los monstruos rivales. Destruidos en batalla son banisheados. |
| **F.A. Dawn Dragster** | 1 Tuner + 1+ no-Tuners | QE: reduce su Nivel en 2 → niega y destruye 1 S/T rival. ATK = Nivel × 300. |

#### Synchros Nivel 9-10

| Carta | Materiales especiales | Efecto clave |
|-------|----------------------|-------------|
| **Virtual World Kyubi - Shenshen** | 1 Tuner + 1+ no-Tuners | Las cartas enviadas del campo al GY son banisheadas en su lugar. GY (no el mismo turno que fue enviado): banishea 2 monstruos del GY con Tipo y Atributo diferentes → se revive. |
| **Chaos Angel** | 1 Tuner + 1+ LIGHT o DARK no-Tuners (puede tratar LIGHT/DARK como Tuner) | SS: banishea 1 carta. Con material LIGHT: Synchros inmunes a efectos de monstruos del rival. Con material DARK: monstruos no son destruidos en batalla. |
| **Bystial Dis Pater** | 1 Tuner + 1+ Dragon no-Tuners | SS 1 monstruo LIGHT o DARK banisheado. QE: baraja carta banisheada al Deck → si fue la propia: destruye el monstruo rival. Si fue del rival: niega ese efecto. |
| **Juraishin** (Side) | 1 Tuner + 1+ no-Tuners | Gana 300 LP por efecto rival activado. QE: paga 1500 LP, tributa → destruye todos los monstruos rivales **O** todos los S/T rivales. |
| **Satellite Warrior** (Side) | 1 Tuner + 1+ Synchro no-Tuners | SS: destruye cartas del rival (hasta # Synchros en GY). Si es destruido: revive hasta 3 Synchros Warrior/Synchron/Stardust Lv≤8 del GY. |

#### Fusiones Branded

| Carta | Materiales | Efecto clave |
|-------|-----------|-------------|
| **Mirrorjade the Iceblade Dragon** | Albaz + Fusion/Synchro/Xyz/Link | Solo 1 en campo. QE (1/turno, no el turno siguiente): manda Fusión del Extra Deck que mencione Albaz → banishea 1 monstruo del campo. Si el rival la destruye: al End Phase destruye todos los monstruos rivales. |
| **Albion the Branded Dragon** | Albaz + LIGHT | SS: Fusiona 1 Fusión Lv≤8 adicional banisheando materiales del GY/campo/mano (excepto Albion). End Phase si fue al GY este turno: busca 1 S/T "Branded" del Deck. |
| **The Dragon that Devours the Dogma** | Albaz + LIGHT o DARK + Effect Monster | Con Ecclesia en campo/GY: +500 ATK (3500 total) e inmune a efectos de cartas. SS: baraja hasta 2 cartas de GYs/banisheo al Deck. End Phase si fue al GY este turno: busca 1 Dogmatika o Tri-Brigade del Deck. |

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

Con Welcome Home **y** Rhapsodia activas, el monstruo en CMMZ solo puede ser destruido en batalla, y el rival está forzado a atacar solo a ese monstruo. Combinado con Hop Ear Squadron haciendo Synchros durante el Main Phase del rival (antes de la Battle Phase), el campo resultante es extremadamente difícil de romper.

### Interacciones clave entre motores

| Interacción | Detalle |
|-------------|---------|
| **Tinia banishea → Golden Swordsoul** | Tinia banishea face-up una carta de la mano rival. Esto activa el segundo efecto de Golden Swordsoul (desde campo o GY): banishear GS → SS LIGHT Spellcaster ATK=DEF del GY. |
| **Ecclesia End Phase recall** | Si una Fusión fue al GY este turno (incluso via Theorealize o The Fallen & The Virtuous), Ecclesia vuelve sola a la mano al End Phase. |
| **Regina reciclaje** | Cada vez que Regina es material Synchro, se añade a sí misma a la mano. Es el "comodín" entre combos consecutivos. |
| **Theorealize GY → cambio de Tipo/Atributo** | Cambia un monstruo tuyo a cualquier Tipo/Atributo hasta fin del turno rival. Habilita: Medius como material LIGHT (Albion), cualquier monstruo como Dragon (Dis Pater), etc. |
| **Medius Branded bridge** | Theorealize envía Medius. Medius en campo puede SS Power Patron. Theorealize GY puede hacer Medius LIGHT Spellcaster → material de Albion (Albaz + LIGHT). |

---

## 4. Líneas de Combo

### Línea 1 — Motor Elfnote Básico
**Starter mínimo:** 1 carta (Lucina o Tinia)

1. SS **Lucina** → CMMZ
2. Lucina: Busca **Regina** desde el Deck a la mano
3. **Regina** (QE desde mano): Manda Lucina (del campo) al GY → SS Regina a CMMZ
4. Regina en CMMZ: SS **Tinia** desde el Deck a zona lateral
5. Tinia (Main Phase): Coloca **Welcome Home** desde el Deck en campo
6. Welcome Home: Manda Tinia al GY → SS **Fortuna** (LIGHT, ≠ WATER) desde el Deck en Def

> **Board final (going first):** Regina CMMZ · Fortuna zona lateral · Welcome Home (CMMZ protegida)

**Turno del rival:**
- Fortuna (QE): Swap → retorna 1 S/T del campo rival a la mano
- Con Rhapsodia (si Fortuna la colocó antes de Welcome Home): los monstruos rivales solo atacan al CMMZ

**Variante con Tinia como starter:**
1. SS Tinia → CMMZ → coloca Welcome Home
2. Busca Regina con algún efecto de búsqueda, o NS Regina directamente

---

### Línea 2 — Regina QE Óptima
**Starter mínimo:** Regina + cualquier otra Elfnote en mano

1. **Regina** (QE): Manda la segunda Elfnote de la mano al GY → SS Regina a CMMZ (sin usar Normal Summon)
2. Regina en CMMZ: SS Lucina/Tinia desde el Deck
3. Elfnote en zona lateral usa su efecto de Main Phase
4. Welcome Home: Manda Elfnote al GY → SS otra Elfnote del Deck con Atributo diferente

> **Ventaja vs Línea 1:** No gasta la Normal Summon. Llega al mismo board más rápido y con más flexibilidad.

---

### Línea 3 — Theorealize → Medius → Power Patron → Strelitzia
**Starter mínimo:** Theorealize + 1 monstruo de descarte

1. **Theorealize**: Envía Medius del Deck al GY; inspecciona cima del deck rival (coloca arriba o abajo)
2. **Medius** (efecto GY): Baraja el monstruo de tu mano al Deck → SS Medius desde el GY *(Medius se banishea si deja el campo)*
3. Medius en campo → efecto SS: SS **Elfnote Power Patron** (Tuner) desde el Deck
4. Coloca Medius en CMMZ
5. Power Patron (QE): Apunta Medius en CMMZ → +3 Niveles → **Synchro Summon inmediato: Elfnote Seraphim Strelitzia** (Lv7) usando Power Patron + Medius
6. Power Patron (efecto GY como material Synchro): **Busca 1 carta Elfnote del Deck** (ej. Tinia o Welcome Home)
7. **Strelitzia** llega a CMMZ (3000 ATK)

> **Board final:** Strelitzia (CMMZ) + carta Elfnote buscada en mano

**Bonus — Theorealize desde el GY:** Puede banishearse para cambiar el Tipo y Atributo de un monstruo en campo hasta fin del turno rival:
- Medius (DARK Fairy) → **LIGHT Spellcaster**: material válido para Albion o Zoroa
- Cualquier monstruo → **Dragon**: material para Bystial Dis Pater
- Cualquier monstruo → **FIRE Spellcaster**: condición de Zoroa

---

### Línea 4 — White Dragon → Ecclesia → Synchro Lv8 (Motor Branded)
**Starter mínimo:** Fallen of the White Dragon

1. White Dragon: Envía **Albion** al GY del Extra Deck → SS White Dragon desde mano
   - Restricción: Extra Deck limitado a Fusión o Synchro Lv8 este turno
   - Albion en GY → **End Phase**: Busca 1 S/T "Branded" del Deck
2. White Dragon: SS **Incredible Ecclesia** (Lv4, Tuner) desde el Deck
3. White Dragon (Lv4) + Ecclesia (Lv4, Tuner) → **Synchro Lv8**

**Opciones de Synchro Lv8:**

| Synchro | Uso principal |
|---------|--------------|
| **Ecclesia and the Dark Dragon** | QE: banishea a sí misma → SS Albaz del Deck para Fusión reactiva. GY: baraja Fusión Lv8 + carta en campo del rival + sí misma al Deck (remoción + reciclaje). |
| **Zoroa, the Magistus** | SS: equipa Vahram. Lock de efectos de monstruos Synchro rivales. |
| **PSY-Framelord Omega** | Banishea carta aleatoria de la mano rival. Disrupción inmediata. |
| **Accel Synchro Stardust Dragon** | Revive Tuner Lv≤2. Luego SS Stardust → Synchro Lv10 inmune. |

**Cadena Albion → Dogma:**
Si en vez de Mirrorjade se manda Albion como dump inicial:
- Fusionar Albaz + LIGHT monster → Albion
- Albion SS: Fusiona **The Dragon that Devours the Dogma** desde GY/campo/mano
  - Dogma: 3500 ATK + inmune a efectos si Ecclesia está en campo o GY

**Recyclaje via Ecclesia Dark Dragon (GY):**
Si Mirrorjade (o cualquier Fusión Lv8) está en el GY:
- Ecclesia Dark Dragon (efecto GY): Apunta Mirrorjade (GY) + 1 carta en el campo rival → baraja ambas + sí misma al Deck
- Actúa como remoción y recuperación de materiales simultáneamente

---

### Línea 5 — Hop Ear + Elfnote: Synchros en Turno Rival
**Requiere:** Elfnote en campo + Hop Ear Squadron en mano

Durante el **Main Phase del rival:**
1. Elfnote en zona lateral (QE): **Swap** con CMMZ → efecto de disrupción
2. **Hop Ear** (QE): Apunta Elfnote en CMMZ → SS Hop Ear → **Synchro inmediato**

**Tabla de Synchros disponibles:**

| Tuner | Non-Tuner (CMMZ) | Nivel | Resultado |
|-------|-----------------|-------|-----------|
| Hop Ear Lv2 | Elfnote Lv6 | **8** | Ecclesia Dark Dragon / PSY-Omega / Accel Synchro |
| Hop Ear Lv2 | Strelitzia Lv7 | **9** | Virtual World Kyubi - Shenshen |
| Hop Ear Lv2 | Elfnote reducida Lv3* | **5** | T.G. Hyper Librarian |

*Después de la reducción de niveles por Strelitzia

---

### Línea 6 — Strelitzia + Hop Ear + Hyper Librarian (Draw Engine)
**Requiere:** Strelitzia en CMMZ + Regina en GY + Hop Ear en mano

Durante el **Main Phase del rival:**
1. Strelitzia (QE): SS **Regina** desde el GY → reduce todos los Lv4+ en 3 Niveles *(Regina: Lv6 → Lv3; Strelitzia: Lv7 → Lv4)*
2. **Hop Ear** (QE): Apunta Regina (Lv3) → Lv2 + Lv3 = **Lv5: T.G. Hyper Librarian**
3. Hyper Librarian en SS: **Dibuja 1 carta** (incluyendo el propio)
4. **Regina** (efecto GY como material Synchro): Se añade a la mano automáticamente

> **Resultado neto:** +1 carta en mano · Regina recuperada · Hyper Librarian en campo (dibujo futuro por cada Synchro adicional)

---

### Línea 7 — Accel Synchro → Synchro Lv10 Inmune
**Requiere:** Hop Ear Lv2 + Elfnote Lv6 durante el turno rival

1. Hop Ear + Elfnote Lv6 → **Accel Synchro Stardust Dragon** (Lv8)
2. Accel Synchro (SS): Revive **Hop Ear** del GY (Lv2, Tuner)
3. Accel Synchro (QE): Tributa → SS **Stardust Dragon** (Lv8, trat. como Synchro) → **Synchro inmediato**
   - Los Synchros resultantes son **inmunes a efectos activados del rival** ese turno

**Opciones de Synchro Lv10 inmune:**

| Resultado | Condición | Efecto destacado |
|-----------|-----------|-----------------|
| **Bystial Dis Pater** | Stardust Dragon es Dragon ✓ (Hop Ear = Tuner) | QE: baraja carta banisheada → destruye monstruo (si fue propia) / niega efecto rival (si fue suya) |
| **Chaos Angel** | Stardust debe ser LIGHT o DARK (usar Theorealize GY para cambiar Atributo) | SS: banishea 1 carta. Con DARK: monstruos no destruidos en batalla. Con LIGHT: Synchros inmunes a efectos de monstruos |
| **Virtual World Kyubi** | Hop Ear + Stardust (Lv2+Lv8 → no suman 9... ver nota) | Las cartas del campo se banishean en vez de ir al GY |

---

### Línea 8 — Zoroa + Vahram: Lock de Synchros Rivales
**Requiere:** Spellcaster Tuner (Ecclesia) + no-Tuner en campo

1. Ecclesia (Lv4, Tuner Spellcaster) + Elfnote/Medius (Lv4) → **Zoroa** (Lv8)
2. Zoroa (SS): Equipa **Vahram** desde el Extra Deck
   - Vahram equipado: Zoroa no puede ser destruido por efectos de S/T
3. Con Vahram como S/T: rival **no puede activar efectos de monstruos Synchro**

**Sistema de protección mutua:**
- El rival destruye Zoroa → Zoroa (GY): destruye Vahram → SS Zoroa desde GY
- **Vahram destruido como S/T**: destruye **todas las cartas face-up del rival**

> El rival se ve forzado a no remover ni Zoroa ni Vahram individualmente, ya que hacerlo desencadena represalias.

---

### Línea 9 — Crystal Wing Synchro Dragon
**Requiere:** Strelitzia en campo + Tuner Lv4 (Ecclesia o Golden Swordsoul)

Strelitzia al usar su propio efecto reduce su nivel de 7 a 4 (ella misma tiene Lv4+):
1. Strelitzia (QE): SS Elfnote desde GY → reduce todos Lv4+ en 3 → Strelitzia pasa a Lv4
2. Ecclesia (Lv4, Tuner) + Strelitzia (Lv4, Synchro no-Tuner) → **Crystal Wing** (Lv8)
3. Crystal Wing: Niega 1 efecto de monstruo por turno (QE) + destruye + gana su ATK

> Convierte a Strelitzia "gastada" (ya usó su efecto) en un negate permanente.

---

### Board Final Ideal (Going First)

```
┌─────────────────────────────────────────────────────┐
│  [Lateral]   Tinia  │  [CMMZ] Strelitzia 3000 ATK  │  [Lateral]  Fortuna  │
│                                                     │
│  [S/T]  Welcome Home (indestructible) │ Rhapsodia (solo atacan CMMZ)       │
└─────────────────────────────────────────────────────┘

Mano: Hop Ear + handtrap
GY: Regina (auto-recuperada) · Power Patron (buscó Elfnote)
```

**Durante el turno rival pueden ocurrir:**

| Respuesta | Mecanismo |
|-----------|-----------|
| Disrupción #1 | Tinia swap → banishea 1 carta aleatoria de la mano rival |
| Disrupción #2 | Hop Ear + Tinia → Synchro Lv8 (PSY-Omega, Accel Synchro, etc.) |
| Disrupción #3 | Fortuna swap → retorna 1 S/T del campo rival a la mano |
| Disrupción #4 | Rhapsodia: manda Elfnote al GY → revive otra + niega 1 carta face-up rival |
| Disrupción #5 | Mirrorjade (si en campo): banishea 1 monstruo rival (QE, 1/turno) |

---

## 5. Análisis de Consistencia

### 5.1 Distribución del Mazo

| Categoría | Cartas | Total |
|-----------|--------|-------|
| Motor Elfnote (monstruos) | Lucina(3) + Tinia(3) + Regina(3) + Fortuna(1) | 10 |
| Motor Elfnote (spells) | Theorealize(3) + Power Patron(2) + Welcome Home(1) | 6 |
| Motor Elfnote (trap) | Rhapsodia(1) | 1 |
| Motor Branded | White Dragon(2) + Albaz(1) + Ecclesia(1) + G.Swordsoul(1) + Fallen&Virtuous(2) | 7 |
| Puente | Medius(2) + Hop Ear(3) | 5 |
| Handtraps | Nibiru(2) + Fuwalos(3) + Ash Blossom(3) + Ghost Belle(3) | 11 |
| **Total** | | **40** |

**Categorización funcional:**

| Rol | Copias |
|-----|--------|
| Starters independientes (Elfnotes SS + Theorealize + White Dragon) | 15 |
| Handtraps puras | 11 |
| Extenders / reciclaje | 14 |

### 5.2 Probabilidades de Apertura

**Base matemática:** Distribución Hipergeométrica — C(40−n, k) / C(40, k)  
C(40,5) = 658.008 · C(40,6) = 3.838.380

#### Going First — Mano de 5 cartas

| Escenario | Cartas | Copias | P(≥1) |
|-----------|--------|--------|-------|
| SS-Elfnote autónoma (Lucina/Tinia/Fortuna) | L+T+F | 7 | **63.9%** |
| Cualquier Elfnote (incl. Regina NS) | +Regina | 10 | **78.3%** |
| Línea 2 óptima (Regina QE + otra Elfnote) | Regina ∩ no-Regina | — | **19.4%** |
| ≥2 Elfnotes en mano | cualquier combo | — | **36.7%** |
| Theorealize (Línea 3) | Theorealize | 3 | **33.8%** |
| White Dragon (Línea 4) | White Dragon | 2 | **23.7%** |
| Motor Elfnote completo (L1+L2+L3) | Elfnotes + Theorealize | 13 | **87.7%** |
| **Cualquier starter absoluto** | +White Dragon | **15** | **91.9%** |
| Ambos motores (Elfnote + Theorealize) | — | — | **24.4%** |
| Ambos motores (Elfnote + White Dragon) | — | — | **17.0%** |
| ≥1 handtrap | todos | 11 | **82.0%** |
| Starter + handtrap | — | — | **74.2%** |
| Starter + handtrap + Hop Ear (mano ideal) | — | — | **~22%** |
| ≥3 handtraps (mano lenta) | — | — | **11.7%** |
| **Brick absoluto (0 starters)** | — | — | **8.1%** |

#### Going Second — Mano de 6 cartas

| Escenario | P(≥1) | Δ vs Going First |
|-----------|-------|-----------------|
| SS-Elfnote autónoma | **71.1%** | +7.2pp |
| Cualquier Elfnote | **84.5%** | +6.2pp |
| Línea 2 óptima | **26.1%** | +6.7pp |
| ≥2 Elfnotes en mano | **47.4%** | +10.7pp |
| Theorealize | **39.4%** | +5.6pp |
| White Dragon | **28.1%** | +4.4pp |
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
| Nibiru, the Primal Being | 2 | 23.7% | 28.1% | Sustituye el campo en la 5ª IS rival |
| Ash **o** Ghost Belle | 6 | 57.7% | 65.0% | Cobertura anti-búsqueda/GY |
| Cualquier handtrap nombrada | 11 | 82.0% | 87.6% | Cobertura total |

---

## 6. Análisis del Side Deck

### 6.1 Cartas del Side

**Vidolium the Unstable Power Patron of Unity** | Pendulum | DARK | Lv12 | 5000/0

- *Efecto Monstruo:* No puede ser NS/Set. SS desde Extra Deck/GY devolviendo 1 Fusión + 1 Synchro + 1 Xyz de campo/GY al Extra Deck. Si es añadido al Extra Deck face-up: busca 1 Power Patron del Deck. Si es IS: **banishea face-down todos los GYs**.
- *Efecto Pendulum:* Destruye esta carta → SS 1 Power Patron del GY/mano, o +5000 ATK a Power Patron Lv12.
- **Uso:** Contra mazos dependientes del GY (Branded Mirror, Zombie, Snake-Eye). Banishea todos los GYs face-down al ser invocado.

---

**Junoldo the Shadespirit Power Patron** | Pendulum | DARK | Lv10 | 300/200 | (siempre = Elfnote)

- *Efecto Monstruo:* Siempre tratada como carta Elfnote. Banishea las 3 cartas superiores del Deck face-down → destruye esta carta → **SS Junora the Power Patron of Tuning** desde el Extra Deck (trat. como Synchro). Si es añadida al Extra Deck face-up: busca 1 Power Patron o Elfnote del Extra Deck/GY a la mano.
- *Efecto Pendulum:* Si un monstruo Elfnote o Power Patron es IS mientras está en la Zona Pendulum → destruye esta carta → **dibuja 2, descarta 1**.
- **Uso:** En Going Second o contra Control. En Zona Pendulum actúa como draw engine (dibuja 2 por cada IS de Elfnote/Power Patron). Como monstruo habilita Junora desde el Extra Deck.

---

**Juraishin, the Cursed Thunder God** | Synchro | EARTH | Lv11 | 3100/3100

- Gana 300 LP por efecto rival activado.
- QE (turno rival): Paga 1500 LP, tributa esta carta → **destruye todos los monstruos rivales** O **destruye todos los S/T rivales**.
- **Uso:** Tabla rasa reactiva en el turno del rival. Con acumulación de LP (efecto pasivo) el costo de 1500 es recuperable. Útil contra backrow pesado o tableros de monstruos masivos.

---

**Satellite Warrior** | Synchro | DARK | Lv10 | 2500/2000 | (1 Tuner + 1+ Synchro no-Tuners)

- SS: Destruye cartas del rival hasta el número de Synchros en el GY propio. Por cada destruida gana 1000 ATK.
- Si es destruido (como Synchro): SS hasta 3 Synchros Warrior/Synchron/Stardust Lv≤8 con nombres distintos del GY.
- **Uso:** Going Second con GY lleno de Synchros (Strelitzia, Hyper Librarian, etc.). Destruye múltiples amenazas al ser invocado y, si el rival lo remueve, vomita Synchros del GY.

---

**Stardust Dragon** | Synchro | WIND | Lv8 | 2500/2000

- QE: Tributa esta carta → niega efecto que destruiría carta(s) en campo + destruye ese efecto. Al End Phase si activó este efecto: se revive del GY.
- **Uso:** Contra mazos con destrucción masiva (Evenly Matched, Lightning Storm, etc.). También material intermedio para Accel Synchro Stardust Dragon y el combo de Synchro Lv10.

---

**Chaos Archfiend** | Synchro | DARK | Lv8 | 2500/1800 | (1 LIGHT Tuner + 1+ DARK no-Tuners)

- Si hubo banisheo este turno: +2000 ATK (total 4500). Ataca todos los monstruos rivales, una vez cada uno. Monstruos destruidos en batalla son banisheados.
- Si sale del campo por carta rival: SS 1 Synchro "Chaos" del Extra Deck.
- **Uso con Tinia:** Tinia banishea face-up → Chaos Archfiend obtiene 4500 ATK y ataca todos los monstruos. Requiere Ecclesia (LIGHT Tuner) + DARK no-Tuner (White Dragon, Medius, etc.). Sinergia directa y potente.

---

**Prohibited Power Patron Portal - Terminus** | Normal Spell (3 copias)

- **Efecto 1:** Envía 1 monstruo Power Patron del Deck/Extra Deck al GY, luego añade 1 Fairy DARK del Deck a la mano (→ Medius). No puede atacar con monstruos no-Power Patron este turno.
- **Efecto GY (banish):** Al inicio del Damage Step, si un monstruo Power Patron batalla → banishea face-down al monstruo rival.
- **Uso:** Busca Medius y envía Power Patron al GY en un movimiento. Después de siding, actúa como un "Theorealize alternativo" para alimentar el motor. El efecto GY proporciona un mecanismo de remoción durante la Battle Phase.

---

**Called by the Grave** | Quick-Play Spell (1 copia)

- Banishea 1 monstruo del GY rival; niega sus efectos y los de monstruos con el mismo nombre hasta el fin del siguiente turno.
- **Uso:** Anti-handtrap principal (niega Ash Blossom, Effect Veiler, Infinite Impermanence, Nibiru, etc. desde GY). También útil contra efectos del GY de mazos como Branded o Tearlaments.

---

**Illusion Gate** | Normal Spell (2 copias) | (una vez por Duel)

- Paga la mitad de tus LP → destruye el mayor número posible de monstruos del campo rival, luego puedes SS 1 monstruo del GY rival en tu campo ignorando las condiciones de invocación.
- **Uso:** Bomba going second contra tableros establecidos. El costo de LP es alto pero el resultado es un campo limpio + robar el mejor monstruo rival. Solo una vez por Duel.

---

**Nibiru** (Side ×1, main ×2 = 3 accesibles total)  
**Medius** (Side ×1, main ×2 = 3 accesibles total)

### 6.2 Estrategias de Siding por Matchup

#### vs Mazos Combo (rival va primero)
**Entran:** Nibiru(1) + Junoldo(2) + Illusion Gate(2) + Juraishin(1)  
**Salen:** 2x Ghost Belle + 2x Fuwalos + 2x The Fallen & The Virtuous  
**Objetivo:** Más disruption en el turno del rival y board breakers para Going Second

| Carta añadida | Por qué |
|--------------|---------|
| Nibiru (a 3x) | Arma la 5ª IS del rival, crea tablero limpio + token |
| Junoldo (×2 Pendulum) | Drawing engine si seteas antes. SS Junora como alternativa de combo |
| Illusion Gate | Limpia todo el tablero rival y robas su mejor monstruo |
| Juraishin | Nuke reactivo en el turno del rival |

#### vs Mazos GY-Dependientes (Branded, Snake-Eye, Zombie)
**Entran:** Vidolium(1) + Called by the Grave(1) + Juraishin(1)  
**Salen:** Nibiru(2) + 1x The Fallen & The Virtuous  
**Objetivo:** Eliminar el GY como recurso rival

| Carta añadida | Por qué |
|--------------|---------|
| Vidolium | Banishea face-down AMBOS GYs al ser invocado |
| Called by the Grave | Niega handtraps del GY o efectos clave del GY rival |

#### vs Control / Backrow Pesado
**Entran:** Terminus(3) + Satellite Warrior(1) + Stardust Dragon(1)  
**Salen:** 3x Ghost Belle + 2x The Fallen & The Virtuous  
**Objetivo:** Motor más sostenido, negate de destrucción, limpieza masiva

| Carta añadida | Por qué |
|--------------|---------|
| Terminus (×3) | Busca Medius + envía Power Patron → motor más consistente |
| Satellite Warrior | Destruye múltiples S/T/monstruos con GY lleno |
| Stardust Dragon | Niega destrucción masiva (Evenly Matched, Lightning Storm) |

#### vs Espejo (Elfnote Branded)
**Entran:** Called by the Grave(1) + Juraishin(1) + Vidolium(1)  
**Salen:** Nibiru(2) + 1x Ash Blossom  

### 6.3 Impacto en Probabilidades Post-Siding

**Escenario: +3 Terminus + +2 Junoldo; −3 Ghost Belle − 2 The Fallen & The Virtuous**

| Indicador | Antes | Después | Δ |
|-----------|-------|---------|---|
| Elfnote monsters en mazo | 10 | 12 (+Junoldo) | +2 |
| P(≥1 Elfnote) T1 | 78.3% | 82.0% | +3.7pp |
| Starters totales | 15 | 17 | +2 |
| P(starter) T1 | 91.9% | 94.9% | +3.0pp |
| Handtraps | 11 | 8 (−Ghost Belle) | −3 |
| P(≥1 handtrap) T1 | 82.0% | 74.2% | −7.8pp |
| Motor Theorealize (Theorealize + Terminus) | 3 | 6 | +3 |
| P(≥1 Theorealize o Terminus) T1 | 33.8% | 57.7% | +23.9pp |

> **Conclusión post-siding:** El deck gana consistencia en el motor (+3pp starters) y potencia la Línea 3 enormemente (+24pp en acceso). El trade-off es -8pp en handtraps, lo que es aceptable cuando vas segundo y tu objetivo es establecer tu propio tablero, no sólo interrumpir.

---

## 7. Sugerencias de Mejora

### 7.1 Cambios Recomendados al Main Deck

#### Prioridad Alta

**1. Fortuna: 1 → 2 copias**

| Métrica | Valor actual | Después del cambio |
|---------|-------------|-------------------|
| SS-Elfnote autónoma (Lucina+Tinia+Fortuna) | 7 copias → 63.9% | 8 copias → **69.4%** |
| P(≥1 Elfnote monstruo) | 78.3% | **81.9%** |

Fortuna es la única Elfnote que coloca Rhapsodia directamente desde el Deck. Con una sola copia, esa ruta es inconsistente y depende enteramente de buscarse vía Lucina o Welcome Home. Una segunda copia mejora ~5.5pp la cobertura de starters SS-autónomos.

*Swap sugerido:* Fortuna ×2, −1 The Fallen & The Virtuous (queda en ×1 main)

---

**2. Medius the Pure: 2 main + 1 side → 3 main**

Con 2x Medius en main, Theorealize tiene garantizado su target la práctica totalidad del tiempo (2 copias en 40 → P(aún queda 1 en Deck cuando Theorealize se activa) = muy alta). Sin embargo, tener la tercera copia en main:
- Aumenta las líneas de combo vía Normal Summon (NS Medius → SS Power Patron → Strelitzia sin Theorealize)
- Permite usar el efecto GY de Medius más libremente (se auto-revive gastando 1 monstruo de mano)

*Swap sugerido:* Medius ×3 main, libera el slot del Side para otra carta

---

#### Prioridad Media

**3. Evaluar Junoldo en Main Deck (×1 o ×2)**

Junoldo se trata siempre como Elfnote y en Zona Pendulum genera dibujos masivos (dibuja 2 por cada IS de Elfnote/Power Patron). Con el motor activo, esto puede generar 4-6 dibujos en un solo turno.

Sin embargo, moverlo al Main agrega complejidad (gestión de Zonas Pendulum) y reduce las ranuras disponibles para handtraps. Recomendado como prueba con 1x main si se quiere explorar el draw engine.

---

**4. The Fallen & The Virtuous: 2 → 1 main + 1 side**

Con Albion en el GY al End Phase (vía White Dragon), esta carta es buscable. Mantener 2 en main es redundante en muchas manos. Reducir a 1 libera un slot.

---

#### Prioridad Baja

**5. Añadir Junora the Power Patron of Tuning al Extra Deck**

Power Patron menciona explícitamente a Junora como objetivo de su Synchro inmediato. Sin Junora en el Extra Deck, Power Patron está limitado a Strelitzia como objetivo. Con Junora se habilita una línea paralela que puede ser relevante en ciertos estados de campo.

*Swap sugerido:* −1 F.A. Dawn Dragster o −1 Vahram (Zoroa+Vahram es un lock poderoso, pero Vahram sola en el Extra Deck sin Zoroa es inútil — considerar si se quita el lock completo para hacer espacio)

---

### 7.2 Comparativa de Probabilidades: Lista Actual vs Lista Optimizada

**Lista optimizada sugerida:**
- Fortuna: 1 → **2** (diferencia: +1 Fortuna)
- Medius: 2 main → **3 main** (mueve la copia del side al main)
- The Fallen & The Virtuous: 2 → **1 main**
- Freed slot: añadir **1x Hop Ear adicional** (→ 4x, mejora draw de L5/L6/L7)

| Indicador | Lista Actual | Lista Sugerida | Δ |
|-----------|-------------|----------------|---|
| SS-Elfnote autónoma | 63.9% | **69.4%** | +5.5pp |
| P(≥1 Elfnote monstruo) | 78.3% | **81.9%** | +3.6pp |
| P(cualquier starter) | 91.9% | **93.7%** | +1.8pp |
| P(Hop Ear en mano) | 33.8% | **42.7%** | +8.9pp |
| Handtraps | 82.0% | **82.0%** | 0pp |

> La lista optimizada mejora la consistencia de los starters SS-autónomos (~5.5pp), aumenta significativamente la cobertura de Hop Ear para el turno del rival (+9pp) y no sacrifica nada en handtraps.

---

## 8. Conclusión

### Fortalezas del Deck

| Fortaleza | Detalle |
|-----------|---------|
| **Consistencia de apertura** | 91.9% de probabilidad de abrir al menos 1 starter. Brick absoluto solo 0.3% |
| **Versatilidad de respuesta** | El sistema de intercambio de zonas + Hop Ear permite disrupciones en el Main Phase rival sin gastar carta de respuesta del hand |
| **Reciclaje natural** | Regina se recupera sola como material Synchro. Ecclesia se recupera al End Phase si hubo Fusión. El motor no se "agota" fácilmente |
| **Doble motor** | Elfnote y Branded operan en paralelo. Cada motor habilita al otro (Theorealize cambia atributos para Branded; White Dragon puede buscar Ecclesia que engancha con Elfnote via Zoroa) |
| **Escalabilidad del Extra Deck** | El Extra Deck cubre respuestas para prácticamente cualquier tipo de amenaza (banisheo, negate, remoción, lock) |

### Debilidades y Riesgos

| Debilidad | Probabilidad / Impacto |
|-----------|----------------------|
| **3+ handtraps en mano** | 11.7% T1 / 19.6% T2 — Hands "lentas" que dependen del rival cometer errores |
| **Fortuna al ×1** | Si Tinia no está disponible para buscar Welcome Home, la colocación de Rhapsodia depende del azar |
| **Motor Branded sin White Dragon** | Ecclesia (×1) es difícil de abrir solo. Sin White Dragon, el motor Branded no arranca de forma autónoma |
| **Presión sobre la CMMZ** | Si el rival tiene removal que ignora Welcome Home (efectos de "banisheo", "retornar a la mano") la protección falla |

### Resumen de Valoración

```
Consistencia general:   ██████████████████████████████████░░  91.9% ★★★★★
Interacción T.O.:       ████████████████████████████████░░░░  82.0% ★★★★☆
Profundidad de combos:  ██████████████████████████████████░░  9 líneas ★★★★★
Resiliencia (reciclaje):████████████████████████████████░░░░  Alta ★★★★☆
Flexibilidad del Side:  ████████████████████████████░░░░░░░░  3 estrategias ★★★★☆
Curva de aprendizaje:   ██████████████████████░░░░░░░░░░░░░░  Alta complejidad ★★★☆☆
```

---

*Análisis generado con Claude Code. Datos de cartas obtenidos via [YGOPRODeck API](https://db.ygoprodeck.com/).*
