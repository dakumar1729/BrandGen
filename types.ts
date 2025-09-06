export interface Color {
  hex: string;
  name: string;
}

export interface BrandKit {
  colorPalette: Color[];
  logoConcept: string;
  marketingSlogans: string[];
  logoImageUrl: string;
  socialAdImageUrl: string;
}
