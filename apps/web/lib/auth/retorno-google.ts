import { caminhoInternoSeguro } from './destino';
import { supabaseBrowser } from './supabase-browser';

const CHAVE_DESTINO = 'notaa:retorno-google';
const LOCALHOST = 'http://localhost:2222';
const LOOPBACK = 'http://127.0.0.1:2222';

export async function iniciarLoginGoogle(next?: string | null) {
  const destino = caminhoInternoSeguro(next);
  if (process.env.NODE_ENV === 'development' && window.location.origin === LOCALHOST) {
    // O Supabase deste projeto aceita o IP de loopback. Comece e termine o OAuth nessa origem.
    const login = new URL('/login', LOOPBACK);
    login.searchParams.set('google', '1');
    if (destino) login.searchParams.set('next', destino);
    window.location.assign(login);
    return { error: null };
  }

  try {
    if (destino) window.sessionStorage.setItem(CHAVE_DESTINO, destino);
    else window.sessionStorage.removeItem(CHAVE_DESTINO);
  } catch {
    // Sem armazenamento, o retorno segue para a página inicial do perfil.
  }

  // O Supabase compara o endereço completo com a lista de retornos autorizados.
  return supabaseBrowser.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: new URL('/auth/destino', window.location.origin).href },
  });
}

export function veioDoLoginLocal(): boolean {
  return (
    process.env.NODE_ENV === 'development' &&
    window.location.origin === LOOPBACK &&
    document.referrer.startsWith(`${LOCALHOST}/`)
  );
}

export function consumirDestinoGoogle(): string | null {
  try {
    const destino = window.sessionStorage.getItem(CHAVE_DESTINO);
    window.sessionStorage.removeItem(CHAVE_DESTINO);
    return caminhoInternoSeguro(destino);
  } catch {
    return null;
  }
}
