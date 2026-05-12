/**
 * EcoSense Decision Engine — Core Emissions Data & Computation
 *
 * Based on verified emissions factors from:
 * - DEFRA (UK Department for Environment, Food & Rural Affairs) 2023/2024
 * - EPA (US Environmental Protection Agency) emissions factors
 * - IPCC AR6 transport data
 *
 * All values in kg CO₂e (carbon dioxide equivalent) unless noted.
 */

/* ===================== COMMUTE DATA ===================== */

/**
 * Transport mode emissions in kg CO₂e per passenger-km
 * Source: DEFRA 2024 GHG Conversion Factors, EPA average fleet data
 */
export const TRANSPORT_EMISSIONS = {
  car_solo: {
    label: "Car (Solo)",
    co2PerKm: 0.171,
    icon: "🚗",
    convenience: 9,
    cost_per_km: 4.5, // INR
    description: "Solo driving in average petrol car",
  },
  car_pool: {
    label: "Carpool (2 people)",
    co2PerKm: 0.086,
    icon: "🚙",
    convenience: 7,
    cost_per_km: 2.25,
    description: "Shared ride splits emissions by half",
  },
  cab_ride: {
    label: "Cab / Ride-hail",
    co2PerKm: 0.21,
    icon: "🚕",
    convenience: 10,
    cost_per_km: 12.0,
    description: "Includes dead-heading (empty return trips)",
  },
  bus: {
    label: "Public Bus",
    co2PerKm: 0.089,
    icon: "🚌",
    convenience: 5,
    cost_per_km: 1.5,
    description: "Average urban bus occupancy",
  },
  metro: {
    label: "Metro / Train",
    co2PerKm: 0.041,
    icon: "🚇",
    convenience: 6,
    cost_per_km: 2.0,
    description: "Electric rail transit",
  },
  e_rickshaw: {
    label: "E-Rickshaw / Auto",
    co2PerKm: 0.03,
    icon: "🛺",
    convenience: 6,
    cost_per_km: 3.0,
    description: "Electric three-wheeler",
  },
  bicycle: {
    label: "Bicycle",
    co2PerKm: 0.0,
    icon: "🚲",
    convenience: 4,
    cost_per_km: 0,
    description: "Zero direct emissions",
  },
  walk: {
    label: "Walking",
    co2PerKm: 0.0,
    icon: "🚶",
    convenience: 2,
    cost_per_km: 0,
    description: "Zero emissions, maximum health benefit",
  },
  ev: {
    label: "Electric Vehicle",
    co2PerKm: 0.053,
    icon: "⚡",
    convenience: 9,
    cost_per_km: 1.2,
    description: "EV on India's average grid mix",
  },
};

/* ===================== FOOD DATA ===================== */

/**
 * Food category emissions in kg CO₂e per serving
 * Source: Poore & Nemecek (2018) Science, Our World in Data
 */
export const FOOD_EMISSIONS = {
  beef_meal: {
    label: "Beef / Mutton Meal",
    co2PerServing: 6.61,
    water_liters: 2350,
    icon: "🥩",
    category: "non-veg",
    description: "High-impact ruminant protein",
  },
  chicken_meal: {
    label: "Chicken Meal",
    co2PerServing: 2.45,
    water_liters: 780,
    icon: "🍗",
    category: "non-veg",
    description: "Lower-impact poultry protein",
  },
  fish_meal: {
    label: "Fish / Seafood Meal",
    co2PerServing: 1.98,
    water_liters: 500,
    icon: "🐟",
    category: "non-veg",
    description: "Moderate-impact aquatic protein",
  },
  egg_meal: {
    label: "Egg-based Meal",
    co2PerServing: 1.55,
    water_liters: 350,
    icon: "🥚",
    category: "vegetarian",
    description: "Efficient protein per emission",
  },
  paneer_meal: {
    label: "Paneer / Cheese Meal",
    co2PerServing: 2.10,
    water_liters: 620,
    icon: "🧀",
    category: "vegetarian",
    description: "Dairy-based protein",
  },
  dal_rice: {
    label: "Dal & Rice",
    co2PerServing: 0.58,
    water_liters: 280,
    icon: "🍛",
    category: "vegan",
    description: "Traditional low-impact Indian staple",
  },
  vegetable_meal: {
    label: "Vegetable Curry",
    co2PerServing: 0.45,
    water_liters: 220,
    icon: "🥗",
    category: "vegan",
    description: "Plant-based, minimal processing",
  },
  salad: {
    label: "Fresh Salad",
    co2PerServing: 0.35,
    water_liters: 130,
    icon: "🥬",
    category: "vegan",
    description: "Raw vegetables, lowest impact",
  },
  vegan_bowl: {
    label: "Vegan Bowl",
    co2PerServing: 0.40,
    water_liters: 180,
    icon: "🌱",
    category: "vegan",
    description: "Complete plant-based meal",
  },
  pasta: {
    label: "Pasta (Veg)",
    co2PerServing: 0.68,
    water_liters: 300,
    icon: "🍝",
    category: "vegetarian",
    description: "Wheat-based with vegetable sauce",
  },
  biryani_chicken: {
    label: "Chicken Biryani",
    co2PerServing: 3.20,
    water_liters: 900,
    icon: "🍚",
    category: "non-veg",
    description: "Popular rice dish with poultry",
  },
  biryani_veg: {
    label: "Veg Biryani",
    co2PerServing: 0.72,
    water_liters: 310,
    icon: "🍚",
    category: "vegan",
    description: "Plant-based alternative",
  },
};

/* ===================== SHOPPING DATA ===================== */

/**
 * Shopping impact factors
 * Source: MIT CTL, Carbon Trust, various LCA studies
 */
export const SHOPPING_EMISSIONS = {
  delivery_express: {
    label: "Express Delivery (< 2hr)",
    co2PerOrder: 3.5,
    icon: "⚡",
    description: "Individual dispatch, high urgency routing",
  },
  delivery_same_day: {
    label: "Same-Day Delivery",
    co2PerOrder: 2.1,
    icon: "📦",
    description: "Batched same-day routing",
  },
  delivery_standard: {
    label: "Standard Delivery (3-5 days)",
    co2PerOrder: 0.9,
    icon: "📬",
    description: "Optimized multi-stop routing",
  },
  delivery_store_pickup: {
    label: "Store Pickup",
    co2PerOrder: 0.2,
    icon: "🏪",
    description: "Consolidated, no last-mile delivery",
  },
  packaging_standard: {
    label: "Standard Packaging",
    co2PerItem: 0.35,
    icon: "📦",
    description: "Mixed plastic & cardboard",
  },
  packaging_minimal: {
    label: "Minimal Packaging",
    co2PerItem: 0.12,
    icon: "♻️",
    description: "Recycled, right-sized packaging",
  },
  packaging_none: {
    label: "No Packaging / Bulk",
    co2PerItem: 0.02,
    icon: "🧺",
    description: "Bring your own / refill station",
  },
  product_fast_fashion: {
    label: "Fast Fashion Item",
    co2PerItem: 10.0,
    icon: "👕",
    description: "Short lifecycle, synthetic materials",
  },
  product_sustainable_fashion: {
    label: "Sustainable Fashion",
    co2PerItem: 3.8,
    icon: "🌿",
    description: "Organic materials, ethical production",
  },
  product_electronics: {
    label: "Electronics",
    co2PerItem: 25.0,
    icon: "💻",
    description: "Manufacturing-heavy lifecycle",
  },
  product_refurbished: {
    label: "Refurbished Electronics",
    co2PerItem: 5.0,
    icon: "🔄",
    description: "80% less manufacturing emissions",
  },
};

/* ===================== EQUIVALENCY ENGINE ===================== */

/**
 * Convert CO₂ kg into relatable equivalencies
 */
export const EQUIVALENCIES = {
  phone_charges: { factor: 0.0082, unit: "smartphone charges", icon: "📱" },
  km_driven: { factor: 0.171, unit: "km driven in a car", icon: "🚗" },
  tree_hours: { factor: 0.022, unit: "hours of tree absorption", icon: "🌳" },
  led_hours: { factor: 0.01, unit: "hours of LED bulb", icon: "💡" },
  plastic_bags: { factor: 0.033, unit: "plastic bags produced", icon: "🛍️" },
  showers: { factor: 2.5, unit: "average showers (water heating)", icon: "🚿" },
};

export function getEquivalencies(co2Kg) {
  const results = [];
  for (const [key, eq] of Object.entries(EQUIVALENCIES)) {
    const count = co2Kg / eq.factor;
    if (count >= 1) {
      results.push({
        key,
        count: Math.round(count),
        unit: eq.unit,
        icon: eq.icon,
      });
    }
  }
  return results.sort((a, b) => a.count - b.count).slice(0, 3);
}

/* ===================== IMPACT SCORING ===================== */

/**
 * Calculate a 0-100 sustainability score
 * 0 = worst (most emissions), 100 = best (zero emissions)
 */
export function getSustainabilityScore(co2Kg, maxCo2InCategory) {
  if (maxCo2InCategory === 0) return 100;
  const ratio = co2Kg / maxCo2InCategory;
  return Math.round((1 - ratio) * 100);
}

/**
 * Get impact level label & color
 */
export function getImpactLevel(score) {
  if (score >= 80) return { level: "Low Impact", color: "#22c55e", severity: "low" };
  if (score >= 55) return { level: "Moderate", color: "#eab308", severity: "medium" };
  if (score >= 30) return { level: "High Impact", color: "#f97316", severity: "high" };
  return { level: "Critical", color: "#ef4444", severity: "critical" };
}

/* ===================== COMMUTE ANALYZER ===================== */

export function analyzeCommute(distanceKm, currentMode) {
  const current = TRANSPORT_EMISSIONS[currentMode];
  if (!current) return null;

  const currentCo2 = current.co2PerKm * distanceKm;
  const currentCost = current.cost_per_km * distanceKm;
  const maxCo2 = Math.max(...Object.values(TRANSPORT_EMISSIONS).map(t => t.co2PerKm)) * distanceKm;

  const alternatives = Object.entries(TRANSPORT_EMISSIONS)
    .filter(([key]) => key !== currentMode)
    .map(([key, mode]) => {
      const co2 = mode.co2PerKm * distanceKm;
      const cost = mode.cost_per_km * distanceKm;
      const co2Saved = currentCo2 - co2;
      const costDiff = cost - currentCost;
      const score = getSustainabilityScore(co2, maxCo2);
      const impact = getImpactLevel(score);

      return {
        key,
        ...mode,
        co2: parseFloat(co2.toFixed(3)),
        cost: parseFloat(cost.toFixed(1)),
        co2Saved: parseFloat(co2Saved.toFixed(3)),
        costDiff: parseFloat(costDiff.toFixed(1)),
        score,
        impact,
        equivalencies: getEquivalencies(co2Saved > 0 ? co2Saved : 0),
      };
    })
    .sort((a, b) => a.co2 - b.co2);

  const score = getSustainabilityScore(currentCo2, maxCo2);
  const impact = getImpactLevel(score);

  return {
    current: {
      ...current,
      co2: parseFloat(currentCo2.toFixed(3)),
      cost: parseFloat(currentCost.toFixed(1)),
      score,
      impact,
      equivalencies: getEquivalencies(currentCo2),
    },
    alternatives,
    bestAlternative: alternatives[0],
    totalSavable: parseFloat((currentCo2 - (alternatives[0]?.co2 || 0)).toFixed(3)),
  };
}

/* ===================== FOOD ANALYZER ===================== */

export function analyzeFood(currentMeal) {
  const current = FOOD_EMISSIONS[currentMeal];
  if (!current) return null;

  const maxCo2 = Math.max(...Object.values(FOOD_EMISSIONS).map(f => f.co2PerServing));

  const alternatives = Object.entries(FOOD_EMISSIONS)
    .filter(([key]) => key !== currentMeal)
    .map(([key, food]) => {
      const co2Saved = current.co2PerServing - food.co2PerServing;
      const waterSaved = current.water_liters - food.water_liters;
      const score = getSustainabilityScore(food.co2PerServing, maxCo2);
      const impact = getImpactLevel(score);

      return {
        key,
        ...food,
        co2Saved: parseFloat(co2Saved.toFixed(3)),
        waterSaved,
        score,
        impact,
        equivalencies: getEquivalencies(co2Saved > 0 ? co2Saved : 0),
      };
    })
    .sort((a, b) => a.co2PerServing - b.co2PerServing);

  const score = getSustainabilityScore(current.co2PerServing, maxCo2);
  const impact = getImpactLevel(score);

  return {
    current: {
      ...current,
      score,
      impact,
      equivalencies: getEquivalencies(current.co2PerServing),
    },
    alternatives,
    bestAlternative: alternatives[0],
    totalSavable: parseFloat(
      (current.co2PerServing - (alternatives[0]?.co2PerServing || 0)).toFixed(3)
    ),
  };
}

/* ===================== SHOPPING ANALYZER ===================== */

export function analyzeShopping(deliveryType, packagingType, productType, quantity = 1) {
  const delivery = SHOPPING_EMISSIONS[deliveryType];
  const packaging = SHOPPING_EMISSIONS[packagingType];
  const product = SHOPPING_EMISSIONS[productType];

  if (!delivery || !packaging || !product) return null;

  const currentCo2 =
    delivery.co2PerOrder + (packaging.co2PerItem || 0) * quantity + (product.co2PerItem || 0) * quantity;

  /* Generate alternative combinations */
  const deliveryAlts = Object.entries(SHOPPING_EMISSIONS).filter(
    ([k, v]) => v.co2PerOrder !== undefined && k !== deliveryType
  );
  const packagingAlts = Object.entries(SHOPPING_EMISSIONS).filter(
    ([k, v]) => v.co2PerItem !== undefined && k.startsWith("packaging_") && k !== packagingType
  );
  const productAlts = Object.entries(SHOPPING_EMISSIONS).filter(
    ([k, v]) => v.co2PerItem !== undefined && k.startsWith("product_") && k !== productType
  );

  /* Best single changes */
  const suggestions = [];

  for (const [key, alt] of deliveryAlts) {
    const altCo2 = alt.co2PerOrder + (packaging.co2PerItem || 0) * quantity + (product.co2PerItem || 0) * quantity;
    const saved = currentCo2 - altCo2;
    if (saved > 0) {
      suggestions.push({
        key,
        type: "delivery",
        ...alt,
        co2: parseFloat(altCo2.toFixed(3)),
        co2Saved: parseFloat(saved.toFixed(3)),
        change: `Switch to ${alt.label}`,
        equivalencies: getEquivalencies(saved),
      });
    }
  }

  for (const [key, alt] of packagingAlts) {
    const altCo2 = delivery.co2PerOrder + (alt.co2PerItem || 0) * quantity + (product.co2PerItem || 0) * quantity;
    const saved = currentCo2 - altCo2;
    if (saved > 0) {
      suggestions.push({
        key,
        type: "packaging",
        ...alt,
        co2: parseFloat(altCo2.toFixed(3)),
        co2Saved: parseFloat(saved.toFixed(3)),
        change: `Use ${alt.label}`,
        equivalencies: getEquivalencies(saved),
      });
    }
  }

  for (const [key, alt] of productAlts) {
    const altCo2 = delivery.co2PerOrder + (packaging.co2PerItem || 0) * quantity + (alt.co2PerItem || 0) * quantity;
    const saved = currentCo2 - altCo2;
    if (saved > 0) {
      suggestions.push({
        key,
        type: "product",
        ...alt,
        co2: parseFloat(altCo2.toFixed(3)),
        co2Saved: parseFloat(saved.toFixed(3)),
        change: `Choose ${alt.label}`,
        equivalencies: getEquivalencies(saved),
      });
    }
  }

  suggestions.sort((a, b) => b.co2Saved - a.co2Saved);

  const maxCo2 = 40; // reasonable max for scoring
  const score = getSustainabilityScore(currentCo2, maxCo2);
  const impact = getImpactLevel(score);

  return {
    current: {
      delivery,
      packaging,
      product,
      totalCo2: parseFloat(currentCo2.toFixed(3)),
      score,
      impact,
      equivalencies: getEquivalencies(currentCo2),
      quantity,
    },
    suggestions,
    bestSuggestion: suggestions[0] || null,
    totalSavable: suggestions[0] ? parseFloat(suggestions[0].co2Saved.toFixed(3)) : 0,
  };
}

/* ===================== NUDGE ENGINE ===================== */

/**
 * Generate behavioral nudge messages based on analysis results
 */
export function generateNudge(scenario, result) {
  const nudges = {
    commute: {
      critical: [
        `Your ${result.current?.label} trip emits ${result.current?.co2} kg CO₂. That's like charging ${getEquivalencies(result.current?.co2 || 0)[0]?.count || "many"} phones. A small switch to ${result.bestAlternative?.label} saves ${result.totalSavable} kg instantly.`,
        `Did you know? If you switched just 2 trips/week to ${result.bestAlternative?.label}, you'd save ${(result.totalSavable * 104).toFixed(0)} kg CO₂/year — that's a tree's entire annual absorption!`,
      ],
      high: [
        `Good awareness! Your trip produces ${result.current?.co2} kg CO₂. Consider ${result.bestAlternative?.label} for a ${Math.round((result.totalSavable / (result.current?.co2 || 1)) * 100)}% reduction.`,
      ],
      medium: [
        `You're already making a moderate choice. ${result.bestAlternative?.label} could still cut your footprint by ${result.totalSavable} kg CO₂.`,
      ],
      low: [
        `Excellent! Your choice of ${result.current?.label} is already one of the greenest options. Keep it up! 🌿`,
      ],
    },
    food: {
      critical: [
        `That ${result.current?.label} has a footprint of ${result.current?.co2PerServing} kg CO₂ and uses ${result.current?.water_liters}L of water. Switching to ${result.bestAlternative?.label} saves ${result.totalSavable} kg CO₂ per meal.`,
      ],
      high: [
        `Your ${result.current?.label} produces ${result.current?.co2PerServing} kg CO₂. A ${result.bestAlternative?.label} achieves the same satisfaction at ${Math.round((1 - (result.bestAlternative?.co2PerServing || 0) / (result.current?.co2PerServing || 1)) * 100)}% lower impact.`,
      ],
      medium: [
        `Decent pick! But ${result.bestAlternative?.label} could save you ${result.totalSavable} kg CO₂. Over a year, that's ${(result.totalSavable * 365).toFixed(0)} kg!`,
      ],
      low: [
        `Your ${result.current?.label} is among the lowest-impact options. Great choice for the planet! 🌱`,
      ],
    },
    shopping: {
      critical: [
        `Your order generates ${result.current?.totalCo2} kg CO₂. The biggest savings come from ${result.bestSuggestion?.change} — saving ${result.totalSavable} kg CO₂ per order.`,
      ],
      high: [
        `${result.bestSuggestion?.change} alone would cut ${result.totalSavable} kg CO₂. Small logistics changes make a big difference.`,
      ],
      medium: [
        `Moderate impact. Consider ${result.bestSuggestion?.change} to improve your footprint by ${Math.round((result.totalSavable / (result.current?.totalCo2 || 1)) * 100)}%.`,
      ],
      low: [
        `You're shopping sustainably! Low delivery impact and minimal packaging. Well done! ♻️`,
      ],
    },
  };

  const severity = result.current?.impact?.severity || "medium";
  const pool = nudges[scenario]?.[severity] || nudges[scenario]?.medium || [];
  return pool[Math.floor(Math.random() * pool.length)] || "";
}
