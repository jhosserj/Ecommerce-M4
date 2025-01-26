import React from 'react'
import Card from '../../components/card/card'
import {productsMock} from '../../mock/productsMock';
import { Fragment } from 'react';
 export const Home = () => {
  return (
    <>
      <h1 className="text-3xl font-bold text-center">Hola mundo</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

{productsMock.map((product, i) =>(
  <Fragment key={i}>
     <Card product={product}/>
  </Fragment>
))}
</div>

    </>
  )
}

export default Home
