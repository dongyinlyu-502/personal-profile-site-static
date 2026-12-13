import { places } from "@/lib/content";
import ComingSoon from "@/components/journal/ComingSoon";

export const metadata = { title: "足迹 | 东银的个人志" };

export default function PlacesPage() {
  return (
    <section className="bound issue archive">
      <h1>足迹</h1>
      <p className="lede">生活过和去过的城市，以及在那里发生的事。</p>
      {places.length ? (
        <ol className="places">
          {places.map((p) => (
            <li key={`${p.place}-${p.period}`}>
              <small>{[p.kind, p.period].filter(Boolean).join(" · ")}</small>
              <strong>
                {p.place}
                {p.country ? <span>{p.country}</span> : null}
              </strong>
              {p.note ? <p>{p.note}</p> : null}
            </li>
          ))}
        </ol>
      ) : (
        <ComingSoon title="地图还在画" text="以后会按城市整理，可能会做成一张地图。" />
      )}
    </section>
  );
}
