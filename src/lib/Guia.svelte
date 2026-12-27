<section class="band">
  <div class="wrap">
    <h2>Qué priorizar y qué evitar</h2>
    <p>
      Cocina a la plancha, al horno, sudado o cocido. Nada de fritos, ají ni salsas pesadas. La
      semana usa comidas fijas: desayunos A y B, almuerzos C, D y E. El único lácteo del menú es el
      queso campesino descremado.
    </p>
    <div class="columnas">
      <div class="columna prioriza">
        <h3>Prioriza</h3>
        <small>Todos los días</small>
        <ul>
          <li>Huevos: hasta 3 al día</li>
          <li>Verduras, incluidas espinaca y champiñones</li>
          <li>Fruta entera, mejor que en jugo</li>
          <li>Arroz, papa, yuca y arepa</li>
          <li>Agua a lo largo de todo el día</li>
        </ul>
      </div>
      <div class="columna medida">
        <h3>Con medida</h3>
        <small>Cantidad exacta y cuándo</small>
        <ul>
          <li>
            <b>Pechuga de pollo sin piel:</b> 120 g crudos, unos 90 g ya cocida. Un filete del
            tamaño de la palma sin los dedos y del grueso del dedo meñique
          </li>
          <li><b>Merluza:</b> 120 g crudos, un filete mediano. Nunca el mismo día que el pollo</li>
          <li>
            <b>Regla:</b> pollo o merluza, una sola vez al día, y un día a la semana sin carne
          </li>
          <li>
            <b>Queso campesino descremado:</b> 60 g por porción, más o menos una caja de fósforos
            grande. Máximo 2 al día
          </li>
          <li>
            <b>Lentejas, fríjol o garbanzo:</b> ½ taza cocida, máximo 2 días a la semana, en un día
            sin pollo ni pescado al almuerzo
          </li>
          <li><b>Maní o almendras sin sal:</b> 20 g, un puñado pequeño</li>
        </ul>
      </div>
      <div class="columna evita">
        <h3>Evita</h3>
        <small>Sobre todo durante una crisis</small>
        <ul>
          <li>Carne de res y de cerdo: pernil, lechona, tamal, chicharrón</li>
          <li>Jamón y embutidos</li>
          <li>Vísceras: hígado, riñón, corazón, menudencias</li>
          <li>Morcilla</li>
          <li>Mariscos, sardinas, anchoas y atún</li>
          <li>Caldos concentrados de carne</li>
          <li>Cerveza y licor</li>
          <li>Gaseosas y jugos de caja</li>
        </ul>
      </div>
    </div>
  </div>
</section>

<style>
  section {
    background: var(--soft);
  }
  h2 {
    font-size: clamp(28px, 4vw, 40px);
  }
  p {
    margin: 8px 0 0;
    color: var(--mute);
  }
  .columnas {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
    gap: 24px;
    margin-top: 22px;
  }
  .columna {
    background: var(--card);
    border-radius: 16px;
    padding: 20px 22px;
  }
  h3 {
    font-size: 21px;
  }
  .prioriza h3 {
    color: var(--good);
  }
  .medida h3 {
    color: var(--warn);
  }
  .evita h3 {
    color: var(--bad);
  }
  small {
    display: block;
    color: var(--mute);
    font-size: 14px;
    margin-top: 4px;
  }
  ul {
    margin: 12px 0 0;
    padding-left: 1.1em;
  }
  li {
    margin: 5px 0;
  }
</style>
