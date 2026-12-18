/* 
   Online Car Dealership — storage.js
   Wraps all LocalStorage read/write logic (favorites, compare, theme, bookings).
*/

const STORAGE_KEYS = {
  FAVORITES: "onlinecardealership_favorites",
  THEME: "onlinecardealership_theme",
  COMPARE: "onlinecardealership_compare",
  BOOKINGS: "onlinecardealership_bookings",
};

/** Safely parse JSON from LocalStorage. */
function safeGetArray(key) {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    console.warn(`Failed to parse LocalStorage key "${key}", resetting.`, e);
    localStorage.removeItem(key);
    return [];
  }
}

/** Get the array of favorited car IDs from LocalStorage. */
function getFavorites() {
  return safeGetArray(STORAGE_KEYS.FAVORITES);
}

/** Save the array of favorited car IDs to LocalStorage. */
function saveFavorites(favoritesArray) {
  localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favoritesArray));
}

/** Toggle a car ID in favorites. Returns true if now favorited, false if removed. */
function toggleFavorite(carId) {
  const favorites = getFavorites();
  const index = favorites.indexOf(carId);
  let isNowFavorite;

  if (index === -1) {
    favorites.push(carId);
    isNowFavorite = true;
  } else {
    favorites.splice(index, 1);
    isNowFavorite = false;
  }

  saveFavorites(favorites);
  updateFavoritesBadge();
  return isNowFavorite;
}

/** Check whether a given car ID is currently favorited. */
function isFavorite(carId) {
  return getFavorites().includes(carId);
}

/** Update the small numeric badge on the navbar heart icon, if present. */
function updateFavoritesBadge() {
  const badge = document.getElementById("favorites-count-badge");
  if (!badge) return;
  const count = getFavorites().length;
  badge.textContent = count;
  badge.style.display = count > 0 ? "flex" : "none";
}

/** Get the array of car IDs selected for comparison. */
function getCompareList() {
  return safeGetArray(STORAGE_KEYS.COMPARE);
}

/** Save the array of car IDs selected for comparison. */
function saveCompareList(list) {
  localStorage.setItem(STORAGE_KEYS.COMPARE, JSON.stringify(list));
}

/** Check whether a car is already in the compare list. */
function isInCompare(carId) {
  return getCompareList().includes(carId);
}

/** Add a car to the compare list (max 3 cars). Returns a status string. */
function addToCompare(carId) {
  const list = getCompareList();
  if (list.includes(carId)) return "exists";
  if (list.length >= 3) return "full";
  list.push(carId);
  saveCompareList(list);
  updateCompareBadge();
  return "added";
}

/** Remove a car from the compare list. */
function removeFromCompare(carId) {
  const list = getCompareList().filter((id) => id !== carId);
  saveCompareList(list);
  updateCompareBadge();
}

/** Update the small numeric badge on the navbar compare icon, if present. */
function updateCompareBadge() {
  const badge = document.getElementById("compare-count-badge");
  if (!badge) return;
  const count = getCompareList().length;
  badge.textContent = count;
  badge.style.display = count > 0 ? "flex" : "none";
}

/** Bookings persistence */
function getBookings() {
  return safeGetArray(STORAGE_KEYS.BOOKINGS);
}

function saveBooking(booking) {
  const bookings = getBookings();
  bookings.unshift({ ...booking, id: Date.now(), createdAt: new Date().toISOString() });
  localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(bookings));
}

/** Get the saved theme ("light" or "dark"), defaulting to "light". */
function getSavedTheme() {
  return localStorage.getItem(STORAGE_KEYS.THEME) || "light";
}

/** Persist the current theme choice. */
function saveTheme(theme) {
  localStorage.setItem(STORAGE_KEYS.THEME, theme);
}
