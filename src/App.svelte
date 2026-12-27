<script lang="ts">
  import Guia from "./lib/Guia.svelte";
  import Menus from "./lib/Menus.svelte";
  import type { Semana } from "./lib/menu";

  async function cargar(): Promise<Semana[]> {
    const respuesta = await fetch("/api/semanas");
    if (!respuesta.ok) throw new Error(`Respuesta ${respuesta.status}`);
    return respuesta.json();
  }

  let carga = $state(cargar());
</script>

<main>
  {#await carga}
    <p class="aviso" role="status">Cargando el menú…</p>
  {:then semanas}
    {#if semanas.length > 0}
      <Menus {semanas} />
    {:else}
      <p class="aviso">Todavía no hay menús publicados.</p>
    {/if}
  {:catch}
    <div class="aviso" role="alert">
      <p>No se pudo cargar el menú. Espera un minuto y vuelve a intentarlo.</p>
      <button onclick={() => (carga = cargar())}>Reintentar</button>
    </div>
  {/await}
  <Guia />
</main>
<footer>
  Guía general de alimentación. No reemplaza las indicaciones de un médico o nutricionista, que son
  las que valen para cada persona.
</footer>

<style>
  .aviso {
    margin: 0;
    padding: 72px max(5vw, 16px);
    text-align: center;
  }
  .aviso button {
    min-height: 44px;
    padding: 0 20px;
    border-radius: 22px;
    border: 1px solid var(--line);
    background: var(--soft);
  }
  footer {
    padding: 20px max(5vw, 16px) 32px;
    color: var(--mute);
    font-size: 14px;
    text-align: center;
  }
</style>
