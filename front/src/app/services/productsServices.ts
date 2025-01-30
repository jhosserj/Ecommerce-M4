import productsMock from '../../../mock/productsMock';

export const getProducts = () => {
    const result = productsMock;
   
    return result;
};

export const getFeaturedProducts = (q: number) => {
    const result = getProducts().slice(0, q);
   
    return result;
};
export const getProduct = (id: number) => {
    const result = getProducts().filter((product) => product.id !== id)[0];
   
    return result;
};