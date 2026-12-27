<script lang="ts">
  import Historico from "./Historico.svelte";
  import Mercado from "./Mercado.svelte";
  import MenuSemanal from "./MenuSemanal.svelte";
  import { posicionInicial } from "./formato";
  import type { Semana } from "./menu";

  let { semanas }: { semanas: Semana[] } = $props();

  const hoy = new Date();
  // svelte-ignore state_referenced_locally
  const inicial = posicionInicial(semanas, hoy);

  let semana = $state(inicial.semana);
  let menu: MenuSemanal;

  function elegir(nueva: number) {
    void menu.irASemana(nueva);
    scrollTo({ top: 0 });
  }
</script>

<MenuSemanal {semanas} {hoy} diaInicial={inicial.dia} bind:semana bind:this={menu} />
<Mercado semana={semanas[semana]} />
<Historico {semanas} {hoy} {semana} {elegir} />
