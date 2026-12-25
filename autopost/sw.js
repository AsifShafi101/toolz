// Shows phone alerts. The push is only a nudge: the words are fetched from Autopost with this phone's own sign-in.
addEventListener("push", e => e.waitUntil((async () => {
  const a = await fetch("/api/autopost/alert").then(r => r.ok ? r.json() : null).catch(() => null);
  await registration.showNotification(a?.title || "Autopost", { body: a?.body || "Something needs you. Open Autopost to see.", icon: "/assets/apple-touch-icon.png", tag: "autopost" });
})()));
addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: "window" }).then(w => w[0] ? w[0].focus().then(c => c.navigate("/autopost/#home")) : clients.openWindow("/autopost/#home")));
});
