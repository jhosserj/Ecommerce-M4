import React from 'react'
import Image from 'next/image';
import styles from './card.module.css';
import { Products } from '../../interfaces/products';

interface Props {
  product: Products;
}
const card = ({product}: Props) => {
  const {title, price, description, image, name} = product;
  return (
    
   <div className={styles.CardContainer}>
  <div className={styles.card}>
  <div className={styles.cardImage}>
  <Image 
  src={image}
  alt={name}
  width={400}
  height={400}
  />
  </div>
  <div className={styles.cardContent}>
  <h3 className={styles.cardTitle}>{title}</h3>
  <p className={styles.cardDescription}> {description} </p>
  <div className={styles.cardFooter}>
  <span className={styles.cardPrice}>{price}</span>
  <button className={styles.cardButton}>Add to Cart</button>
      </div>
      </div>
      </div>
      </div> 
  )
}





      
      export default card
   