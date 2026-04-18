export default function Home() {
  const responseTeams = [
    {
      title: "Emergency Dispatch",
      description:
        "One-tap escalation for crash support, location sharing, and rapid roadside coordination.",
    },
    {
      title: "24/7 Tow Network",
      description:
        "Verified tow, fuel, battery, and tire providers positioned across major highway corridors.",
    },
    {
      title: "Smart Trip Monitoring",
      description:
        "Live route alerts for weather, congestion, rest stops, and vehicle readiness before trouble starts.",
    },
  ];

  const quickActions = [
    "Request towing or tire support",
    "Share live highway location",
    "Find safe nearby exits",
    "See fuel, rest, and EV stops",
  ];

  const serviceTiles = [
    { label: "Average dispatch time", value: "12 min" },
    { label: "Connected highway partners", value: "180+" },
    { label: "Coverage across routes", value: "42 states" },
    { label: "Driver safety rating", value: "4.9/5" },
  ];

  return (
    <main className="page-shell">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Highway Assistance Platform</p>
          <h1>Fast roadside help for long-distance drivers, fleets, and families.</h1>
          <p className="hero-text">
            A concept app for highway emergencies and travel support, designed to help
            drivers reach trusted assistance in seconds instead of searching under
            pressure.
          </p>

          <div className="hero-actions">
            <a className="primary-action" href="#support">
              Get roadside help
            </a>
            <a className="secondary-action" href="#readiness">
              Explore trip readiness
            </a>
          </div>

          <ul className="quick-actions" aria-label="Key capabilities">
            {quickActions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <aside className="command-card" aria-label="Assistance snapshot">
          <div className="command-card__status">
            <span className="status-dot" />
            Assistance network online
          </div>
          <div className="command-card__route">
            <p>Current corridor</p>
            <strong>Mumbai - Pune Expressway</strong>
          </div>
          <div className="command-card__grid">
            <div>
              <span>Nearest patrol</span>
              <strong>6 km away</strong>
            </div>
            <div>
              <span>Tow ETA</span>
              <strong>14 min</strong>
            </div>
            <div>
              <span>Safe exit</span>
              <strong>Exit 27B</strong>
            </div>
            <div>
              <span>Weather watch</span>
              <strong>Low visibility</strong>
            </div>
          </div>
          <div className="command-card__alert">
            <p>Priority guidance</p>
            <strong>Pull into the marked shoulder and enable hazard lights.</strong>
          </div>
        </aside>
      </section>

      <section className="stats-band" aria-label="Network summary">
        {serviceTiles.map((tile) => (
          <article key={tile.label} className="stat-tile">
            <span>{tile.label}</span>
            <strong>{tile.value}</strong>
          </article>
        ))}
      </section>

      <section className="content-grid" id="support">
        <div className="panel intro-panel">
          <p className="eyebrow">Built For Real Highway Pressure</p>
          <h2>Support that stays clear when the road doesn’t.</h2>
          <p>
            The experience centers on the moments that matter most: breakdowns,
            confusion at unfamiliar exits, and the need to coordinate help without
            losing time.
          </p>
        </div>

        <div className="feature-stack">
          {responseTeams.map((feature) => (
            <article key={feature.title} className="panel feature-card">
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="dual-panel" id="readiness">
        <article className="panel checklist-panel">
          <p className="eyebrow">Trip Readiness</p>
          <h2>Pre-drive checks before every highway run.</h2>
          <ul className="checklist">
            <li>Tire pressure and spare wheel status</li>
            <li>Fuel or EV charging margin for the next 120 km</li>
            <li>Emergency contacts, insurance, and vehicle papers</li>
            <li>Weather advisories and night-driving visibility risks</li>
          </ul>
        </article>

        <article className="panel assistance-panel">
          <p className="eyebrow">Driver Journey</p>
          <h2>A simple flow from alert to resolution.</h2>
          <ol className="journey-list">
            <li>Driver taps a high-contrast emergency action.</li>
            <li>App shares route position and vehicle issue automatically.</li>
            <li>Dispatcher assigns patrol, tow, or service provider.</li>
            <li>Driver receives live ETA, safety guidance, and follow-up options.</li>
          </ol>
        </article>
      </section>
    </main>
  );
}
