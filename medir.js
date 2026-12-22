(() => {
  const BANCO = 'https://xrcszraxnuqtalrgcyje.supabase.co/rest/v1/rpc/registrar';
  const CHAVE = 'sb_publishable_0Vwd4G67oCdRheQOCg4opg_GN2nv4wD';
  const pagina = document.documentElement.dataset.pagina;
  const limpa = (s) => (s || '').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 20);
  const deOnde = () => {
    let h = '';
    try { h = new URL(document.referrer).hostname; } catch (e) {}
    if (!h || h === location.hostname) return 'direto';
    return ['instagram', 'facebook', 'google', 'whatsapp'].find((n) => h.includes(n)) || 'outro-site';
  };
  const canal = limpa(new URLSearchParams(location.search).get('src')) || (pagina === 'links' ? 'bio' : deOnde());
  const conta = location.protocol === 'https:' || canal === 'teste';
  window.medir = (tipo, botao, pedido) => {
    if (!conta) return;
    try {
      fetch(BANCO, {
        method: 'POST', keepalive: true,
        headers: { apikey: CHAVE, 'Content-Type': 'application/json' },
        body: JSON.stringify({ p_tipo: tipo, p_pagina: pagina, p_canal: canal, p_botao: botao || null, p_pedido: pedido || null }),
      }).catch(() => {});
    } catch (e) {}
  };
  let nova = true;
  try { nova = !sessionStorage.getItem('bs-visita-' + pagina); sessionStorage.setItem('bs-visita-' + pagina, '1'); } catch (e) {}
  if (nova) window.medir('visita');
})();
