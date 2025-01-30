import { getProduct } from "@/app/services/productsServices";
import { notFound } from "next/navigation";

const Product = async ({
  params,
}: {
  params: Promise<{productId: number}>;
}) => {
  const id = (await params).productId;
  const product = await getProduct(Number(id));

  if (!product) return notFound();

  return <h1> {Product.name} </h1>
}

export default Product;