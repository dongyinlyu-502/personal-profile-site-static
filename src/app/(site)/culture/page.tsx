import { culture } from "@/lib/content";
import ComingSoon from "@/components/journal/ComingSoon";

export const metadata = { title: "影音书架 | 东银的个人志" };

export default function CulturePage() {
  const types = [...new Set(culture.map((c) => c.type))];
  return (
    <section className="bound issue archive">
      <h1>影音书架</h1>
      <p className="lede">喜欢的剧、电影、书和音乐，以及喜欢它们的理由。</p>
      {culture.length ? (
        types.map((type) => (
          <div key={type} className="shelf">
            <h2>{type}</h2>
            {culture
              .filter((c) => c.type === type)
              .map((c) => (
                <div className="showrow" key={c.title}>
                  <strong>
                    {c.link ? <a href={c.link} target="_blank" rel="noopener noreferrer">{c.title}</a> : c.title}
                    {c.year ? <small>{c.year}</small> : null}
                  </strong>
                  {c.note ? <span>{c.note}</span> : null}
                </div>
              ))}
          </div>
        ))
      ) : (
        <ComingSoon title="书架还空着" text="第一批片单和书单整理好就会放上来。" />
      )}
    </section>
  );
}
