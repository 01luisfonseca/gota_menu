<script lang="ts">
  import { cantidadPara, rangoSemana } from "./formato";
  import { MAX_PERSONAS, guardar, leerGuardado } from "./guardado";
  import type { Semana } from "./menu";

  let { semana }: { semana: Semana } = $props();

  const guardado = $state(leerGuardado());
  const marcados = $derived(guardado.comprados[semana.inicio] ?? []);
  const nombres = $derived(semana.mercado.flatMap((g) => g.productos.map((p) => p.nombre)));
  const comprados = $derived(nombres.filter((n) => marcados.includes(n)).length);

  $effect(() => guardar($state.snapshot(guardado)));

  function marcar(nombre: string, comprado: boolean) {
    const otros = marcados.filter((n) => n !== nombre);
    guardado.comprados[semana.inicio] = comprado ? [...otros, nombre] : otros;
  }
</script>

<section class="band">
  <div class="wrap">
    <div class="cabeza">
      <div>
        <h2>Mercado de la semana</h2>
        <p>
          Semana del {rangoSemana(semana.inicio)}. Cantidades aproximadas para los siete días; marca
          cada producto a medida que lo compras. Las marcas quedan solo en tu dispositivo.
        </p>
      </div>
      <div class="personas" role="group" aria-label="Número de personas">
        <button
          aria-label="Menos personas"
          disabled={guardado.personas <= 1}
          onclick={() => guardado.personas--}
        >
          −
        </button>
        <b aria-live="polite">
          {guardado.personas} {guardado.personas === 1 ? "persona" : "personas"}
        </b>
        <button
          aria-label="Más personas"
          disabled={guardado.personas >= MAX_PERSONAS}
          onclick={() => guardado.personas++}
        >
          +
        </button>
      </div>
    </div>

    <div class="progreso">
      <div class="barra"><i style:width="{(comprados / nombres.length) * 100}%"></i></div>
      <span>{comprados} de {nombres.length} comprados</span>
      <button disabled={comprados === 0} onclick={() => (guardado.comprados[semana.inicio] = [])}>
        Desmarcar todo
      </button>
    </div>

    <div class="grupos">
      {#each semana.mercado as { grupo, productos } (grupo)}
        <div>
          <h3>{grupo}</h3>
          <ul>
            {#each productos as producto (producto.nombre)}
              <li>
                <label>
                  <input
                    type="checkbox"
                    checked={marcados.includes(producto.nombre)}
                    onchange={(e) => marcar(producto.nombre, e.currentTarget.checked)}
                  />
                  <span class="nombre">{producto.nombre}</span>
                  <span class="cantidad">{cantidadPara(producto, guardado.personas)}</span>
                </label>
              </li>
            {/each}
          </ul>
        </div>
      {/each}
    </div>
  </div>
</section>

<style>
  .cabeza {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: end;
    gap: 16px;
  }
  h2 {
    font-size: clamp(28px, 4vw, 40px);
  }
  .cabeza p {
    margin: 8px 0 0;
    color: var(--mute);
    max-width: 52ch;
  }
  .personas {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .personas button {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    border: 1px solid var(--line);
    background: var(--soft);
    font-size: 22px;
    line-height: 1;
  }
  .personas b {
    min-width: 6.5em;
    text-align: center;
  }
  .progreso {
    display: flex;
    align-items: center;
    gap: 14px;
    margin-top: 22px;
    flex-wrap: wrap;
  }
  .barra {
    flex: 1 1 200px;
    height: 8px;
    background: var(--soft);
    border-radius: 4px;
    overflow: hidden;
  }
  .barra i {
    display: block;
    height: 100%;
    background: var(--acc);
    transition: width 0.3s;
  }
  .progreso span {
    color: var(--mute);
    font-size: 15px;
  }
  .progreso button {
    min-height: 44px;
    padding: 0 16px;
    border-radius: 22px;
    border: 1px solid var(--line);
    background: transparent;
  }
  .grupos {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
    gap: 28px;
    margin-top: 24px;
  }
  h3 {
    font-size: 20px;
    padding-bottom: 8px;
    border-bottom: 2px solid var(--acc);
  }
  ul {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  label {
    display: flex;
    gap: 12px;
    align-items: center;
    padding: 10px 0;
    border-bottom: 1px solid var(--line);
    min-height: 44px;
    cursor: pointer;
  }
  input {
    width: 20px;
    height: 20px;
    accent-color: var(--acc);
    flex: none;
    margin: 0;
  }
  .nombre {
    flex: 1;
  }
  .cantidad {
    font-weight: 600;
    white-space: nowrap;
  }
  input:checked ~ span {
    opacity: 0.55;
    text-decoration: line-through;
  }
</style>
