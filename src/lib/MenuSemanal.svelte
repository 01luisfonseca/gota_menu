<script lang="ts">
  import { onMount, tick } from "svelte";
  import Plato from "./Plato.svelte";
  import {
    DIAS,
    aISO,
    diaDeSemana,
    leerFecha,
    nombreMes,
    rangoSemana,
    semanaRelativa,
    sumarDias,
  } from "./formato";
  import { FESTIVOS, type Semana } from "./menu";

  interface Props {
    semanas: Semana[];
    hoy: Date;
    diaInicial: number;
    semana: number;
  }

  let { semanas, hoy, diaInicial, semana = $bindable() }: Props = $props();

  const COMIDAS = [
    { clave: "desayuno", nombre: "Desayuno", momento: "mañana" },
    { clave: "almuerzo", nombre: "Almuerzo", momento: "mediodía" },
    { clave: "merienda", nombre: "Merienda", momento: "tarde" },
  ] as const;
  const SEPARACION = 16;

  // svelte-ignore state_referenced_locally
  let dia = $state(diaInicial);
  let pista: HTMLElement;
  let botones: HTMLElement;
  let espera: ReturnType<typeof setTimeout> | undefined;
  // Verdadero mientras la pista se mueve por un botón y no por un gesto.
  let automatico = false;

  const actual = $derived(semanas[semana]);
  const fechas = $derived(DIAS.map((_, i) => sumarDias(leerFecha(actual.inicio), i)));
  const esPrimero = $derived(semana === 0 && dia === 0);
  const esUltimo = $derived(semana === semanas.length - 1 && dia === 6);

  function esHoy(fecha: Date) {
    return aISO(fecha) === aISO(hoy);
  }

  function fechaLarga(fecha: Date) {
    const festivo = FESTIVOS[aISO(fecha)];
    return `${fecha.getDate()} de ${nombreMes(fecha)}${festivo ? ` · ${festivo}` : ""}`;
  }

  function ubicar(suave: boolean) {
    const behavior =
      suave && !matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "instant";
    automatico = true;
    pista.scrollTo({ left: dia * (pista.clientWidth + SEPARACION), behavior });
    const boton = botones.children[dia] as HTMLElement;
    botones.scrollTo({
      left: boton.offsetLeft - (botones.clientWidth - boton.offsetWidth) / 2,
      behavior,
    });
  }

  function irADia(nuevo: number) {
    dia = nuevo;
    ubicar(true);
  }

  async function irASemana(nueva: number, nuevoDia?: number) {
    semana = nueva;
    dia = nuevoDia ?? (fechas.some(esHoy) ? diaDeSemana(hoy) : 0);
    await tick();
    ubicar(false);
  }

  function mover(paso: 1 | -1) {
    if (paso === 1 ? esUltimo : esPrimero) return;
    const nuevo = dia + paso;
    if (nuevo < 0) void irASemana(semana - 1, 6);
    else if (nuevo > 6) void irASemana(semana + 1, 0);
    else irADia(nuevo);
  }

  // Al deslizar con el dedo, el día activo es el que queda a la vista. Si el movimiento
  // venía de un botón y se detuvo antes de llegar, se retoma hacia el día elegido.
  function alDeslizar() {
    clearTimeout(espera);
    espera = setTimeout(() => {
      const visible = Math.round(pista.scrollLeft / (pista.clientWidth + SEPARACION));
      if (visible === dia) automatico = false;
      else if (automatico) ubicar(true);
      else irADia(visible);
    }, 90);
  }

  function alPresionar(e: KeyboardEvent) {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    mover(e.key === "ArrowRight" ? 1 : -1);
  }

  onMount(() => {
    ubicar(false);
    return () => clearTimeout(espera);
  });
</script>

<svelte:window onkeydown={alPresionar} onresize={() => ubicar(false)} />

<header class="band">
  <div class="wrap">
    <div class="titulo">
      <div>
        <h1>Menú semanal para la gota</h1>
        <p>
          Bajo en purinas, sin azúcar añadida, sin fritos ni picante. Tres comidas al día con
          proteína de huevo, pollo, pescado y leguminosas.
        </p>
      </div>
      <Plato />
    </div>

    <div class="semana">
      <button
        class="flecha"
        aria-label="Semana anterior"
        disabled={semana === 0}
        onclick={() => irASemana(semana - 1)}
      >
        ‹
      </button>
      <div class="cual">
        <span>{semanaRelativa(actual.inicio, hoy)}</span>
        <b>{rangoSemana(actual.inicio)}</b>
        {#if actual.etiqueta}<em>{actual.etiqueta}</em>{/if}
      </div>
      <button
        class="flecha"
        aria-label="Semana siguiente"
        disabled={semana === semanas.length - 1}
        onclick={() => irASemana(semana + 1)}
      >
        ›
      </button>
    </div>
    {#if actual.nota}<p class="nota-semana">{actual.nota}</p>{/if}

    <nav class="dias" aria-label="Elegir día" bind:this={botones}>
      {#each fechas as fecha, i (i)}
        <button aria-current={i === dia} onclick={() => irADia(i)}>
          {DIAS[i].slice(0, 3)}
          {fecha.getDate()}{#if esHoy(fecha)}<span>&nbsp;· hoy</span>{/if}
        </button>
      {/each}
    </nav>

    <div
      class="pista"
      style:gap="{SEPARACION}px"
      role="group"
      aria-label="Menú por día"
      bind:this={pista}
      onscroll={alDeslizar}
      onwheel={() => (automatico = false)}
      onpointerdown={() => (automatico = false)}
    >
      {#each actual.dias as menu, i (i)}
        <article aria-label="{DIAS[i]} {fechas[i].getDate()}" inert={i !== dia}>
          <h2>
            {DIAS[i]}
            <span>{fechaLarga(fechas[i])}</span>
            {#if esHoy(fechas[i])}<small>Hoy</small>{/if}
          </h2>
          {#if menu.nota}<p class="nota-dia">{menu.nota}</p>{/if}
          <div class="comidas">
            {#each COMIDAS as comida (comida.clave)}
              <div class="comida">
                <h3>{comida.nombre} <span>{comida.momento}</span></h3>
                <p>{menu[comida.clave]}</p>
              </div>
            {/each}
          </div>
        </article>
      {/each}
    </div>

    <div class="control">
      <button
        class="flecha"
        aria-label="Día anterior"
        disabled={esPrimero}
        onclick={() => mover(-1)}
      >
        ‹
      </button>
      <span aria-live="polite">{DIAS[dia]} {fechas[dia].getDate()} · {dia + 1} de 7</span>
      <button
        class="flecha"
        aria-label="Día siguiente"
        disabled={esUltimo}
        onclick={() => mover(1)}
      >
        ›
      </button>
    </div>
  </div>
</header>

<style>
  header {
    background: var(--field);
    color: var(--field-ink);
  }
  .titulo {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 20px;
    align-items: center;
  }
  h1 {
    font-size: clamp(32px, 5vw, 50px);
  }
  .titulo p {
    margin: 12px 0 0;
    color: var(--field-mute);
    max-width: 54ch;
  }
  .semana {
    display: grid;
    grid-template-columns: 48px minmax(0, 1fr) 48px;
    align-items: center;
    gap: 12px;
    margin-top: 26px;
    background: #ffffff14;
    border-radius: 18px;
    padding: 8px;
  }
  .flecha {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    border: 0;
    background: var(--field-ink);
    color: #1d4a2c;
    font-size: 26px;
    line-height: 1;
  }
  .cual {
    text-align: center;
  }
  .cual span {
    display: block;
    font-size: 14px;
    color: var(--field-mute);
  }
  .cual b {
    font: 700 clamp(19px, 2.6vw, 24px) var(--display);
  }
  .cual em {
    display: inline-block;
    font-style: normal;
    font-size: 13px;
    font-weight: 600;
    background: var(--acc);
    color: var(--acc-ink);
    padding: 2px 10px;
    border-radius: 12px;
    margin-left: 8px;
    vertical-align: middle;
  }
  .nota-semana {
    margin: 10px 0 0;
    color: var(--field-mute);
    font-size: 15px;
    text-align: center;
  }
  .dias {
    position: relative;
    display: flex;
    gap: 8px;
    overflow-x: auto;
    margin-top: 18px;
    padding: 4px;
    scrollbar-width: none;
  }
  .dias button {
    flex: none;
    min-height: 44px;
    min-width: 66px;
    padding: 0 14px;
    border-radius: 22px;
    border: 1px solid #4f7a5c;
    background: transparent;
    font-weight: 600;
  }
  .dias button[aria-current="true"] {
    background: var(--acc);
    border-color: var(--acc);
    color: var(--acc-ink);
  }
  .dias span {
    font-weight: 400;
  }
  .pista {
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    margin-top: 14px;
    scrollbar-width: none;
    border-radius: 20px;
  }
  article {
    flex: 0 0 100%;
    scroll-snap-align: center;
    background: var(--card);
    color: var(--ink);
    border-radius: 20px;
    padding: clamp(20px, 3vw, 32px);
  }
  h2 {
    font-size: clamp(30px, 4.5vw, 44px);
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 8px 14px;
  }
  h2 span {
    font: 400 17px var(--body);
    color: var(--mute);
  }
  h2 small {
    font: 600 14px var(--body);
    color: var(--acc-ink);
    background: var(--acc);
    padding: 4px 12px;
    border-radius: 14px;
    margin-left: auto;
  }
  .nota-dia {
    margin: 14px 0 0;
    padding: 12px 16px;
    border-radius: 12px;
    border: 1px solid var(--acc);
    font-size: 15px;
  }
  .comidas {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 230px), 1fr));
    gap: 14px;
    margin-top: 18px;
  }
  .comida {
    background: var(--soft);
    border-radius: 14px;
    padding: 16px 18px;
  }
  .comida h3 {
    font-size: 20px;
  }
  .comida h3 span {
    font: 400 14px var(--body);
    color: var(--mute);
    margin-left: 2px;
  }
  .comida p {
    margin: 8px 0 0;
  }
  .control {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 16px;
  }
  .control span {
    color: var(--field-mute);
    font-size: 15px;
  }
</style>
