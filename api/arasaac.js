const ARASAAC_SEARCH_URL = "https://api.arasaac.org/v1/pictograms/fr/search/";

module.exports = async function arasaacHandler(req, res) {
  if (req.method !== "GET") {
    res.status(405).json({ error: "Méthode non autorisée" });
    return;
  }

  const requestUrl = new URL(req.url || "/api/arasaac", "https://pictos-faciles.vercel.app");
  const query = String(requestUrl.searchParams.get("q") || "").trim();
  if (!query) {
    res.status(400).json({ error: "La recherche ARASAAC est vide" });
    return;
  }
  if (query.length > 100) {
    res.status(413).json({ error: "La recherche ARASAAC est trop longue" });
    return;
  }

  try {
    const response = await fetch(`${ARASAAC_SEARCH_URL}${encodeURIComponent(query)}`, {
      headers: { Accept: "application/json" },
    });
    const payload = await response.text();
    if (!response.ok) {
      console.error("ARASAAC search error", response.status, payload);
      res.status(502).json({ error: "ARASAAC ne répond pas pour le moment" });
      return;
    }
    res.setHeader("Cache-Control", "public, max-age=300, s-maxage=300");
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.status(200).send(payload);
  } catch (error) {
    console.error("ARASAAC proxy unavailable", error);
    res.status(502).json({ error: "La recherche ARASAAC est indisponible" });
  }
};
