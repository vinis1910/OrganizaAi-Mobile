export enum CategoriesEnum {
  Alimentacao = 1,
  Transporte = 2,
  Educacao = 3,
  Lazer = 4,
  Outros = 5,
}

export const CategoryLabels: Record<CategoriesEnum, string> = {
  [CategoriesEnum.Alimentacao]: "Alimentação",
  [CategoriesEnum.Transporte]: "Transporte",
  [CategoriesEnum.Educacao]: "Educação",
  [CategoriesEnum.Lazer]: "Lazer",
  [CategoriesEnum.Outros]: "Outros",
};
