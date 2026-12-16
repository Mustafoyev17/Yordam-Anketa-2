(function (global) {
  "use strict";

  var API_URL = global.API_URL || "https://kvoice.online";
  var CARD_CACHE_KEY = "cachedCardInfo";
  var inFlightRequest = null;

  function readCachedCard() {
    try {
      var raw = global.localStorage.getItem(CARD_CACHE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (
        parsed &&
        typeof parsed.cardNumber === "string" &&
        typeof parsed.cardHolderName === "string"
      ) {
        return {
          cardNumber: parsed.cardNumber,
          cardHolderName: parsed.cardHolderName,
        };
      }
      return null;
    } catch (e) {
      return null;
    }
  }

  function writeCachedCard(info) {
    try {
      global.localStorage.setItem(CARD_CACHE_KEY, JSON.stringify(info));
    } catch (e) {}
  }

  function fetchAndCacheCard() {
    if (inFlightRequest) return inFlightRequest;

    inFlightRequest = fetch(API_URL + "/api/card", { cache: "no-store" })
      .then(function (res) {
        if (!res.ok) return null;
        return res.json();
      })
      .then(function (data) {
        if (!data) return null;
        var info = {
          cardNumber: typeof data.cardNumber === "string" ? data.cardNumber : "",
          cardHolderName:
            typeof data.cardHolderName === "string" ? data.cardHolderName : "",
        };
        writeCachedCard(info);
        return info;
      })
      .catch(function () {
        return null;
      })
      .finally(function () {
        inFlightRequest = null;
      });

    return inFlightRequest;
  }

  global.CardCache = {
    API_URL: API_URL,
    readCachedCard: readCachedCard,
    writeCachedCard: writeCachedCard,
    fetchAndCacheCard: fetchAndCacheCard,
  };
})(window);
