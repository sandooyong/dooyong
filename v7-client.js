(() => {
  const c = window.DOOYONG_V7 || window.DOYO_V7_CONFIG || {};
  const baseUrl = String(c.functionBase || c.edgeFunctionUrl || "").replace(/\/+$/, "");

  window.DoyoV7 = {
    async call(path, { method = "GET", body, accessToken, lineIdToken, idempotencyKey, shopSlug } = {}) {
      const slug = String(shopSlug || c.shopSlug || "").trim().toLowerCase();
      if (!baseUrl || !slug) throw new Error("กรุณาตั้งค่า v7-config.js");

      const cleanPath = String(path || "").replace(/^\/+/, "");
      const h = { "x-shop-slug": slug };
      if (c.supabaseAnonKey) h.apikey = c.supabaseAnonKey;
      if (accessToken) h.Authorization = `Bearer ${accessToken}`;
      if (lineIdToken) h["x-line-id-token"] = lineIdToken;
      if (idempotencyKey) h["x-idempotency-key"] = idempotencyKey;
      if (body !== undefined) h["Content-Type"] = "application/json";

      const r = await fetch(`${baseUrl}/${cleanPath}`, {
        method,
        headers: h,
        body: body === undefined ? undefined : JSON.stringify(body),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || j.ok === false) throw new Error(j.error || `HTTP ${r.status}`);
      return j;
    },
    store(shopSlug) { return this.call("store", { shopSlug }); },
    createOrder(body, lineIdToken, idempotencyKey, shopSlug) {
      return this.call("create-order", { method: "POST", body, lineIdToken, idempotencyKey, shopSlug });
    },
    myOrders(lineIdToken, shopSlug) { return this.call("my-orders", { lineIdToken, shopSlug }); },
    slipUploadUrl(orderId, extension, lineIdToken, shopSlug) {
      return this.call("slip-upload-url", { method: "POST", body: { orderId, extension }, lineIdToken, shopSlug });
    },
    slipSubmitted(orderId, path, lineIdToken, shopSlug) {
      return this.call("slip-submitted", { method: "POST", body: { orderId, path }, lineIdToken, shopSlug });
    },
    adminOrders(accessToken, shopSlug) { return this.call("admin/orders", { accessToken, shopSlug }); },
    riderOrders(accessToken, shopSlug) { return this.call("rider/orders", { accessToken, shopSlug }); },
    riderProofUploadUrl(orderId, extension, accessToken, shopSlug) {
      return this.call("rider/proof-upload-url", { method: "POST", accessToken, body: { orderId, extension }, shopSlug });
    },
    riderCompleteDelivery(orderId, proofPath, accessToken, shopSlug) {
      return this.call("rider/complete-delivery", { method: "POST", accessToken, body: { orderId, proofPath }, shopSlug });
    },
    setOrderStatus(orderId, status, accessToken, errorReason = "", shopSlug) {
      return this.call("admin/order-status", { method: "PATCH", accessToken, body: { orderId, status, errorReason }, shopSlug });
    },
    platformCreateShop(body, accessToken) {
      return this.call("platform/shops", { method: "POST", accessToken, body });
    },
    platformAssignMember(body, accessToken) {
      return this.call("platform/members", { method: "POST", accessToken, body });
    },
  };
})();