/* Lapisan data: membaca/menulis ke Supabase bila sudah dikonfigurasi,
   jika belum, website memakai data statis dari config.js. */
window.DB = (function () {
  const C = window.SUPABASE_CONFIG || {};
  const siap = !!(C.url && C.anonKey && window.supabase && window.supabase.createClient);
  const sb = siap ? window.supabase.createClient(C.url, C.anonKey) : null;
  const salinan = (o) => JSON.parse(JSON.stringify(o || {}));

  return {
    sb,
    aktif: siap,

    /** Ambil isi website. Fallback ke config.js. */
    async loadSite() {
      if (!sb) return salinan(window.SITE);
      const { data, error } = await sb.from("site_config").select("data").eq("id", 1).maybeSingle();
      if (error) console.warn("Gagal memuat dari database, memakai config.js:", error.message);
      return data && data.data ? data.data : salinan(window.SITE);
    },

    /** Rekap donasi terverifikasi per kampanye → { id: {total, jumlah} } */
    async statistik() {
      if (!sb) return {};
      const { data, error } = await sb.rpc("statistik_kampanye");
      if (error) { console.warn(error.message); return {}; }
      const m = {};
      (data || []).forEach((r) => (m[r.kampanye_id] = { total: Number(r.total) || 0, jumlah: Number(r.jumlah) || 0 }));
      return m;
    },

    async donaturTerbaru(kid, n = 10) {
      if (!sb) return [];
      const { data, error } = await sb.rpc("donatur_terbaru", { kid, n });
      if (error) { console.warn(error.message); return []; }
      return data || [];
    },

    /** Simpan konfirmasi donasi dari pengunjung (status pending). */
    async kirimDonasi(row) {
      if (!sb) return { ok: false };
      const { error } = await sb.from("donasi").insert({ ...row, status: "pending" });
      if (error) console.warn(error.message);
      return { ok: !error, error };
    },
  };
})();
