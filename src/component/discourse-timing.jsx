

import { useEffect, useState } from "react"

export default function DiscourseTiming() {
  const [seconds, setSeconds] = useState(0)
  const [running, setRunning] = useState(false)
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    if (!running) return undefined
    const interval = setInterval(() => setSeconds((value) => value + 1), 1000)
    return () => clearInterval(interval)
  }, [running])

  const formatTime = (value) => `${String(Math.floor(value / 60)).padStart(2, "0")}:${String(value % 60).padStart(2, "0")}`

  return (
    <main className={`outline ${isDark ? "dark" : "light"}`}>
      <style jsx>{`
        .outline { min-height: 100vh; padding: 32px 20px 72px; background: #f4f6f8; color: #243447; font-family: Arial, Helvetica, sans-serif; line-height: 1.65; transition: background-color .2s ease, color .2s ease; }
        .outline.dark { background: #151e28; color: #e5edf4; }
        .container { max-width: 900px; margin: 0 auto; }
        .discourse-timing-controls { position: sticky; top: 8px; z-index: 20; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px; margin: 18px 0 22px; padding: 14px 16px; border: 1px solid #dce3e9; border-radius: 14px; background: #fff; }
        .dark .discourse-timing-controls { border-color: #354454; background: #202c39; }
        .discourse-timing-timer-group { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }
        .discourse-timing-timer-label { color: #52657a; font-size: .86rem; font-weight: 700; }
        .dark .discourse-timing-timer-label { color: #c2cfdb; }
        .discourse-timing-timer-value { min-width: 70px; color: #203a53; font: 700 1.25rem/1.2 'Courier New', monospace; font-variant-numeric: tabular-nums; }
        .dark .discourse-timing-timer-value { color: #e5edf4; }
        .discourse-timing-control-button { min-height: 40px; padding: 8px 13px; border: 0; border-radius: 10px; background: #203a53; color: #fff; font: 700 .9rem Arial, sans-serif; cursor: pointer; }
        .discourse-timing-control-button:hover { background: #315975; }
        .discourse-timing-control-button.secondary { background: #e8eef2; color: #203a53; }
        .dark .discourse-timing-control-button.secondary { background: #354454; color: #edf3f7; }
        .discourse-timing-theme-toggle { display: inline-flex; align-items: center; gap: 10px; min-height: 44px; padding: 5px 12px 5px 14px; border: 1px solid #dce3e9; border-radius: 999px; background: transparent; color: inherit; font: 700 .9rem Arial, sans-serif; cursor: pointer; }
        .discourse-timing-switch-track { position: relative; width: 42px; height: 24px; border-radius: 999px; background: #9aabb8; transition: background .2s ease; }
        .discourse-timing-switch-track::after { position: absolute; top: 3px; left: 3px; width: 18px; height: 18px; border-radius: 50%; background: #fff; content: ''; transition: transform .2s ease; }
        .discourse-timing-theme-toggle[aria-pressed='true'] .discourse-timing-switch-track { background: #527b91; }
        .discourse-timing-theme-toggle[aria-pressed='true'] .discourse-timing-switch-track::after { transform: translateX(18px); }
        .discourse-timing-control-button:focus-visible, .discourse-timing-theme-toggle:focus-visible { outline: 3px solid #6c9bb5; outline-offset: 3px; }
        .container { max-width: 900px; margin: 0 auto; }
        .hero { padding: 38px 36px; border-radius: 18px; background: #203a53; color: #fff; }
        .eyebrow { margin: 0 0 9px; color: #c5d5e2; font-size: .78rem; font-weight: 700; letter-spacing: .13em; text-transform: uppercase; }
        h1 { margin: 0; font-size: clamp(2rem, 5vw, 3.2rem); line-height: 1.15; letter-spacing: -.035em; }
        .lead { max-width: 680px; margin: 14px 0 0; color: #e0e9ef; font-size: 1.05rem; }
        .outline-section { margin-top: 22px; padding: 26px 30px; border: 1px solid #dce3e9; border-radius: 16px; background: #fff; }
        h2 { display: flex; align-items: center; gap: 12px; margin: 0 0 20px; color: #203a53; font-size: 1.35rem; }
        h2::before { width: 5px; height: 25px; border-radius: 5px; background: #527b91; content: ''; }
        p { margin: 0 0 14px; }
        .scripture { margin: 20px 0; padding: 18px 20px; border-radius: 10px; background: #eef3f6; }
        .scripture-label { display: block; margin-bottom: 8px; color: #36566d; font-size: .82rem; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; }
        .scripture p:last-child { margin-bottom: 0; }
        .emphasis { margin: 18px 0; padding-left: 16px; border-left: 3px solid #527b91; color: #203a53; font-weight: 700; }
        .transition { margin: 22px 0 0; padding: 16px 18px; border-radius: 10px; background: #e8eef2; color: #203a53; font-weight: 700; }
        .closing { border-color: #cbd8e1; background: #edf2f5; }
        .dark .outline-section { border-color: #354454; background: #202c39; }
        .dark h2, .dark .emphasis, .dark .transition { color: #d9e7f0; }
        .dark .scripture { background: #2a3948; }
        .dark .scripture-label { color: #b6d0df; }
        .dark .emphasis { border-color: #82aabc; }
        .dark .transition, .dark .closing { border-color: #405568; background: #293846; }
        @media (max-width: 600px) { .outline { padding: 16px 12px 44px; } .hero { padding: 28px 22px; } .outline-section { padding: 21px 18px; } h2 { font-size: 1.2rem; } .discourse-timing-controls { align-items: flex-start; } .discourse-timing-timer-group { width: 100%; } .discourse-timing-theme-toggle { margin-left: auto; } }
      `}</style>
      <div className="container">
        <header className="hero">
          <p className="eyebrow">Bosquejo para presentar un discurso</p>
          <h1>El día de Jehová no llegará tarde</h1>
          <p className="lead">¿Por qué podemos estar seguros de que su gran día llegará en el momento justo? ¿Y cómo debemos aprovechar el tiempo que nos queda?</p>
        </header>

        <div className="discourse-timing-controls" aria-label="Controles del discurso">
          <div className="discourse-timing-timer-group">
            <span className="discourse-timing-timer-label">Cronómetro</span>
            <span className="discourse-timing-timer-value" role="timer" aria-live="off">{formatTime(seconds)}</span>
            <button className="discourse-timing-control-button" type="button" onClick={() => setRunning((value) => !value)}>{running ? "Pausar" : "Iniciar"}</button>
            <button className="discourse-timing-control-button secondary" type="button" onClick={() => { setSeconds(0); setRunning(false) }}>Reiniciar</button>
          </div>
          <button className="discourse-timing-theme-toggle" type="button" role="switch" aria-checked={isDark} aria-label={`Cambiar a modo ${isDark ? "claro" : "oscuro"}`} aria-pressed={isDark} onClick={() => setIsDark((value) => !value)}>
            <span>{isDark ? "Oscuro" : "Claro"}</span><span className="discourse-timing-switch-track" aria-hidden="true" />
          </button>
        </div>

        <section className="outline-section" aria-labelledby="introduccion">
          <h2 id="introduccion">Introducción</h2>
          <p>El 26 de diciembre de 2004, un terremoto de magnitud 9,1 sacudió una isla de Indonesia.</p>
          <p>Sus habitantes conocían una advertencia: si después de un terremoto el mar retrocedía, debían correr hacia las colinas.</p>
          <p>Así lo hicieron. En menos de 30 minutos llegó el tsunami. De 78.000 habitantes, solo siete perdieron la vida.</p>
          <p>¿Qué marcó la diferencia? Confiaron en la advertencia y actuaron a tiempo.</p>
          <p>Jehová también nos advierte sobre la llegada de su gran día. ¿Por qué podemos estar seguros de que llegará en el momento justo? ¿Y cómo debemos aprovechar el tiempo que nos queda?</p>
        </section>

        <section className="outline-section" aria-labelledby="momento-justo">
          <h2 id="momento-justo">¿Por qué podemos estar seguros de que llegará en el momento justo?</h2>
          <p>Empecemos con la primera: porque podemos estar seguros de que llegara en el momento justo?</p>
          <div className="scripture"><span className="scripture-label">Leamos por favor — Ezequiel 7: 3</span><p>3Ahora te ha llegado el fin, y soltaré mi furia contra ti, te juzgaré según tu conducta y te pediré cuentas por todas tus acciones detestables.</p></div>
          <p>Notemos las primeras palabras de Jehová: «Ahora te ha llegado el fin».</p>
          <p>Recordemos que, debido a la apostasía de Salomón, Jehová decidió dividir Israel en dos reinos. Esto ocurrió en el año 997 antes de nuestra era.</p>
          <p>Con el paso del tiempo, ambos reinos cayeron repetidamente en la idolatría.</p>
          <p>Mediante una profecía registrada en Ezequiel capítulo 4, Jehová indicó que pasarían 390 años desde la división del reino hasta la destrucción de Jerusalén.</p>
          <p>Cuando Ezequiel transmitió esta advertencia, ya habían transcurrido 384 años. ¡Solo quedaban seis!</p>
          <p>Y así fue. En el año 607, al cumplirse exactamente los 390 años, Jerusalén fue destruida.</p>
          <p className="emphasis">¿Qué aprendemos? Aunque pasen siglos, Jehová siempre cumple sus profecías en el momento establecido. Su gran día no será la excepción.</p>
        </section>

        <section className="outline-section" aria-labelledby="respuesta-israel">
          <h2 id="respuesta-israel">Israel no hizo caso de las advertencias</h2>
          <p>Ahora, aunque Ezequiel transmitía este mensaje pasó el tiempo y los Israelitas seguían de mal en peor. Por eso Jehová dice lo siguiente en Ezequiel 7: 4, 10:</p>
          <div className="scripture"><span className="scripture-label">Ezequiel 7: 4, 10</span><p>4Mis ojos no sentirán lástima de ti, no tendré compasión, porque haré que recaigan sobre ti los resultados de tu propia conducta, sufrirás las consecuencias de tus acciones detestables. Y ustedes tendrán que saber que yo soy Jehová’.</p><p>10”’¡Mira, el día! ¡Mira, ya viene! Te ha llegado el turno; ha florecido la vara y ha brotado la arrogancia.</p></div>
          <p>Israel llegó a un punto de que literalmente para Jehová no tenían remedio. Noten por ejemplo, lo que pensaban de las visiones que Jehová enviaba.</p>
          <div className="scripture"><span className="scripture-label">Leamos por favor — Ezequiel 12: 21, 22</span><p>21 Recibí de nuevo las palabras de Jehová. Me dijo: 22 “Hijo del hombre, ¿qué es ese proverbio que ustedes tienen en Israel, que dice: ‘Pasan los días y todas las visiones acaban en nada’?</p></div>
          <p>En ese proverbio se nota la degradación de Israel.</p>
          <p>Por eso es algo de admirar de Ezequiel y sus representaciones proféticas. Quedaban 6 añitos y él se centró en advertir a las personas.</p>
        </section>

        <section className="outline-section" aria-labelledby="aprovechar-tiempo">
          <h2 id="aprovechar-tiempo">¿Cómo podemos aprovechar el poco tiempo que queda?</h2>
          <p>Llegados a este punto: Cómo entonces, podemos aprovechar el poco tiempo que queda?</p>
          <p>Es sencillo, imitando a Ezequiel... Los judíos de su época lo veían hacer esas representaciones y quizá pensaban que era un comportamiento extraño.</p>
          <p>Hoy día, aunque muchos conocen que predicamos, aún lo ven como un comportamiento extraño al igual que veían a Ezequiel. Pero debemos enfocarnos en la labor de advertir a los queas podamos. Así como hace el hermano en la imagen.</p>
          <p>Sin importar la hora que le propongan... Allí está el hombre. El estudiante le propuso a las 10 de la noche. Y allí está el hermano. Aprovechando el tiempo.</p>
        </section>

        <section className="outline-section closing" aria-labelledby="conclusion">
          <h2 id="conclusion">Conclusión</h2>
          <p>No necesitamos saber cuánto tiempo queda para saber qué debemos hacer con el tiempo que queda.</p>
          <p>Aunque no sepamos la fecha del día de Jehová. Si sabemos que está muy cerca y que Jehová lo traerá en el momento justo.</p>
          <p>Por eso, la manera de demostrar que confiamos en las advertencias de Jehová en la actualidad es: Predicando. Aprovechando el tiempo de la mejor manera.</p>
        </section>
      </div>
    </main>
  )
}
