import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Collection {
    id: bigint;
    tag: Tag;
    name: string;
    description: string;
}
export interface CartItem {
    productId: bigint;
    quantity: bigint;
}
export interface Product {
    id: bigint;
    name: string;
    isFeatured: boolean;
    category: Category;
    isNew: boolean;
    price: bigint;
}
export enum Category {
    sneakers = "sneakers",
    apparel = "apparel"
}
export enum Tag {
    newSeason = "newSeason",
    other = "other",
    bestseller = "bestseller"
}
export interface backendInterface {
    addToCart(sessionId: string, productId: bigint, quantity: bigint): Promise<void>;
    getAllCollections(): Promise<Array<Collection>>;
    getAllProducts(): Promise<Array<Product>>;
    getCart(sessionId: string): Promise<Array<CartItem>>;
    getFeaturedProducts(): Promise<Array<Product>>;
    getProduct(id: bigint): Promise<Product | null>;
    getProductsByCategory(category: Category): Promise<Array<Product>>;
    getSubscribers(): Promise<Array<string>>;
    removeFromCart(sessionId: string, productId: bigint): Promise<void>;
    subscribeToNewsletter(email: string): Promise<void>;
}
