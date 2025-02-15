// In originalVendors array:
{ name: "Tasty Burgers", ..., price: "$$", priceTier: 2 }

// Then modify price sorting to:
sortedVendors = [...originalVendors].sort((a, b) => 
    a.priceTier - b.priceTier
);