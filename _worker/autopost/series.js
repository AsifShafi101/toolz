// "In This World" from Series 1 Episode 7 to Series 7 Episode 10. It is added once, when the owner first sets up,
// and waits on Home until a start date is chosen. All of it is made for kids.
import posts from "./series.json";

const FROM = "https://raw.githubusercontent.com/asifshafi101/toolz/animy-videos/";
export const series = env => posts.map(p => env.APDB.prepare("INSERT INTO posts (id, space, kind, title, caption, tags, media, thumb, kids, status, plan_day, plan_time, created, updated) VALUES (?1, 'main', ?2, ?3, ?4, ?5, ?6, ?7, 1, 'waiting', ?8, ?9, ?10, ?10)")
  .bind(crypto.randomUUID(), p.kind, p.title, p.caption, JSON.stringify(p.tags), FROM + p.media, p.thumb && FROM + p.thumb, p.day, p.time, Date.now()));
