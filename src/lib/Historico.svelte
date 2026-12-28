<script lang="ts">
  import { leerFecha, rangoSemana, semanaRelativa } from "./formato";
  import type { Semana } from "./menu";

  interface Props {
    semanas: Semana[];
    hoy: Date;
    semana: number;
    elegir: (semana: number) => void;
  }

  let { semanas, hoy, semana, elegir }: Props = $props();

  const recientes = $derived(semanas.map((s, i) => ({ ...s, i })).reverse());
</script>

<section class="band">
  <div class="wrap">
    <h2>Histórico de menús</h2>
    <p>Elige una semana para ver su menú y su lista de mercado.</p>
    <ul>
      {#each recientes as { inicio, etiqueta, i } (inicio)}
        <li>
          <button aria-current={i === semana} onclick={() => elegir(i)}>
            <span>{semanaRelativa(inicio, hoy)} · {leerFecha(inicio).getFullYear()}</span>
            <b>{rangoSemana(inicio)}</b>
            {#if etiqueta}<span>{etiqueta}</span>{/if}
          </button>
        </li>
      {/each}
    </ul>
  </div>
</section>

<style>
  h2 {
    font-size: clamp(28px, 4vw, 40px);
  }
  p {
    margin: 8px 0 0;
    color: var(--mute);
  }
  ul {
    list-style: none;
    margin: 22px 0 0;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr));
    gap: 14px;
  }
  button {
    width: 100%;
    height: 100%;
    padding: 14px 18px;
    border-radius: 14px;
    border: 2px solid var(--line);
    background: var(--card);
    text-align: left;
  }
  button[aria-current="true"] {
    border-color: var(--acc);
  }
  b,
  span {
    display: block;
  }
  span {
    color: var(--mute);
    font-size: 14px;
  }
</style>
