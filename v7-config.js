(() => {
  const functionBase = "https://tfdzoispqmbtsxksjpjk.supabase.co/functions/v1/shop-api";
  const cfg = {
    supabaseUrl: "https://tfdzoispqmbtsxksjpjk.supabase.co",
    supabaseAnonKey: "sb_publishable_oOw3ZqH7Wr3NFd--0OZEAw_NHTlMtUE",
    shopSlug: "doo-yong",
    functionBase,
    edgeFunctionUrl: functionBase,

    // ค่าสำรอง (ปล่อยว่าง/null เพื่อให้ดึงจาก shops.settings ในฐานข้อมูลเป็นหลัก)
    liffId: "",
    qrImageUrl: "",
    shopLat: null,
    shopLng: null,
  };
  window.DOYO_V7_CONFIG = cfg;
  window.DOOYONG_V7 = cfg;
})();