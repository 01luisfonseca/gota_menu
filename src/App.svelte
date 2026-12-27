<script lang="ts">
  import Guia from "./lib/Guia.svelte";
  import Mercado from "./lib/Mercado.svelte";
  import MenuSemanal from "./lib/MenuSemanal.svelte";
  import { posicionInicial } from "./lib/formato";
  import { SEMANAS } from "./lib/menu";

  const hoy = new Date();
  const inicial = posicionInicial(SEMANAS, hoy);

  let semana = $state(inicial.semana);
</script>

<MenuSemanal semanas={SEMANAS} {hoy} diaInicial={inicial.dia} bind:semana />
<main>
  <Mercado semana={SEMANAS[semana]} />
  <Guia />
</main>
<footer>
  Guía general de alimentación. No reemplaza las indicaciones de un médico o nutricionista, que son
  las que valen para cada persona.
</footer>

<style>
  footer {
    padding: 20px max(5vw, 16px) 32px;
    color: var(--mute);
    font-size: 14px;
    text-align: center;
  }
</style>
