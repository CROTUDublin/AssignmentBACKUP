//Tried using the pocketbase products field to replicate
//Based on my task 2.2 as well
export type Product = {
  id: string;
  brand: string;
  model: string;
  price: number;
  description: string;
  image: string;
};


const CDN = "https://storageassignment.b-cdn.net/";
//for the sake of not crashing if a photo cant be shown
export function hasCdnImage(product: Product) {
  return product.image.startsWith(CDN);
}