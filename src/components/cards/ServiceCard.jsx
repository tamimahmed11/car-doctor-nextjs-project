import Image from "next/image";
import Link from "next/link";
import React from "react";

const ServiceCard = ({service}) => {
    const {title, img, price, _id} = service || {};
  return (
    <div className="card card-compact bg-base-100 shadow-xl">
      <figure className="overflow-hidden h-[30vh] relative">
       <Image 
         fill
         sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
         className="object-cover"
         src={img} 
         alt={title}
       />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{title}</h2>
        <div className="card-actions justify-between items-center">
            <h6 className="text-primary font-semibold">Price : ${price}</h6>
          <Link href={`/services/${_id}`}><button className="btn btn-primary">Buy Now</button></Link>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
