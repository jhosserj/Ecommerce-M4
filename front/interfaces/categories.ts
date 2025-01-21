type CategoryNames =

    | "Smarphones" 
    | "Laptops"
    | "Tablet" 
    | "Headphones"
    | "Cameras"
    | "Printers"
    | "Storage"
    | "Accessories";



export interface Category {
    id: number;
    name: CategoryNames;
}