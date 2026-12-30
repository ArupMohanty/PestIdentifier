// src/utils/quoteCalculator.ts

export const calculateQuote = (pestType: string | undefined, propertySize: string): number => {
  let baseCost = 100; // Default base cost

  switch (pestType) {
    case 'Ants':
      baseCost = 150;
      break;
    case 'Spiders':
      baseCost = 200;
      break;
    case 'Cockroaches':
      baseCost = 250;
      break;
    case 'Rodents':
      baseCost = 300;
      break;
    default:
      // Use the default for unknown or other pest types
      baseCost = 100;
  }

  let sizeMultiplier = 1.0;
  switch (propertySize) {
    case 'Apartment / Small Unit':
      sizeMultiplier = 1.0;
      break;
    case 'Standard House':
      sizeMultiplier = 1.5;
      break;
    case 'Large House':
      sizeMultiplier = 2.0;
      break;
  }

  return baseCost * sizeMultiplier;
};