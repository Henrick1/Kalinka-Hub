// Conexão em tempo real entre a TV (mestre) e os celulares, pelo Supabase Realtime.
// Não usa nenhuma tabela: as mensagens passam por um canal e a TV é quem guarda
// jogadores, pontos e votos (no localStorage dela) e manda o estado para todos.
import { createClient } from "@supabase/supabase-js";

// Chave pública (publishable) do projeto: pode ficar no código do site.
const SUPABASE_URL = "https://zklopoelneukhaacbfus.supabase.co";
const SUPABASE_KEY = "sb_publishable_GcFq2eB9yCXKo9a2cC8JXQ_gIZ2t0Ns";

let client;
const supabase = () =>
  (client ??= createClient(SUPABASE_URL, SUPABASE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
    realtime: { params: { eventsPerSecond: 20 } },
  }));

// Letras sem confusão (sem I, O, 0, 1) para o código da sala.
const LETTERS = "ABCDEFGHJKLMNPQRSTUVWXYZ";
export const newRoomCode = () => Array.from({ length: 4 }, () => LETTERS[Math.floor(Math.random() * LETTERS.length)]).join("");
export const cleanCode = (s) => String(s || "").toUpperCase().replace(/[^A-Z]/g, "").slice(0, 4);
export const cleanName = (s) => String(s || "").replace(/\s+/g, " ").trim().slice(0, 18);
// Link que o QR code abre: a página do celular, ao lado da página do jogo.
export const joinUrl = (code) => new URL(`celular.html?sala=${code}`, window.location.href).href;
export const newId = () => (crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2) + Date.now().toString(36));

// Abre o canal da sala. handlers: { [evento]: (payload) => void }, onOnline(ids), onStatus(status)
export function openRoom(code, { presenceId, handlers = {}, onOnline, onStatus }) {
  const channel = supabase().channel(`court-kalinka-${code}`, {
    config: { broadcast: { self: false }, presence: { key: presenceId || "" } },
  });
  for (const [event, fn] of Object.entries(handlers)) {
    channel.on("broadcast", { event }, ({ payload }) => fn(payload || {}));
  }
  if (onOnline) {
    channel.on("presence", { event: "sync" }, () => onOnline(Object.keys(channel.presenceState())));
  }
  let ready = false;
  channel.subscribe((status) => {
    ready = status === "SUBSCRIBED";
    if (ready && presenceId) channel.track({ at: Date.now() });
    onStatus?.(status);
  });
  return {
    send(event, payload) {
      if (ready) channel.send({ type: "broadcast", event, payload });
    },
    get ready() {
      return ready;
    },
    close() {
      supabase().removeChannel(channel);
    },
  };
}
