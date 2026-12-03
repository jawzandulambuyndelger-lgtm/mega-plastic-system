"use client";

import Image from "next/image";
import Link from "next/link";
import {useEffect,useRef} from "react";
import {catalogueCopy,systemBrandLogos,type SystemProduct} from "@/lib/product-catalog";
import {productSpecifications} from "@/lib/product-specifications";
import {tx,type Locale} from "@/lib/i18n";
import {Icon} from "./icon";
import styles from "./catalog.module.css";

export function ProductModal({product,locale,onClose}:{product:SystemProduct|null;locale:Locale;onClose:()=>void}) {
  const dialog=useRef<HTMLDialogElement>(null);
  useEffect(()=>{
    const element=dialog.current;
    if(!product||!element)return;
    const previousOverflow=document.body.style.overflow;
    const previousPadding=document.body.style.paddingRight;
    const scrollbar=window.innerWidth-document.documentElement.clientWidth;
    if(scrollbar)document.body.style.paddingRight=`${parseFloat(getComputedStyle(document.body).paddingRight)+scrollbar}px`;
    document.body.style.overflow="hidden";
    element.showModal();
    return()=>{
      element.close();
      document.body.style.overflow=previousOverflow;
      document.body.style.paddingRight=previousPadding;
    };
  },[product]);
  const specs=product?productSpecifications[product.id].items[locale]:[];

  return <dialog ref={dialog} className={styles.dialog} aria-labelledby="system-product-title" aria-describedby="system-product-description" data-product-modal onCancel={event=>{event.preventDefault();onClose();}} onClose={onClose} onClick={event=>{if(event.target===event.currentTarget)onClose();}}>
    {product&&<>
      <div className={styles.modalBar}><span>{product.brand||product.system}</span><button type="button" onClick={onClose} aria-label={tx(catalogueCopy.close,locale)}><Icon name="close" size={24}/></button></div>
      <div className={styles.modalGrid}>
        <div className={styles.modalVisual}>
          {product.image?<div className={styles.modalPhoto} data-modal-product-photo><Image src={product.image} alt={tx(product.name,locale)} fill sizes="(max-width:760px) 85vw,540px" quality={85}/></div>:<div className={styles.modalIdentity}>{systemBrandLogos[product.brand]?<Image src={systemBrandLogos[product.brand]} alt={product.brand} width={240} height={110}/>:<Icon name="layers" size={70}/>}<span>{product.system}</span></div>}
          <Link className={styles.technologyLink} href={`/${locale}/technology`} onNavigate={onClose}>{tx(catalogueCopy.technology,locale)}<Icon name="arrowUpRight" size={18}/></Link>
        </div>
        <div className={styles.modalCopy}><p className={styles.kicker}>{tx(catalogueCopy.brand,locale)} · {product.brand||product.system}</p><h2 id="system-product-title">{tx(product.name,locale)}</h2>
          <h3>{tx(catalogueCopy.description,locale)}</h3><p className={styles.modalDescription} id="system-product-description">{tx(product.description,locale)}</p>
          <h3>{tx(catalogueCopy.specifications,locale)}</h3><ul className={styles.specs} data-product-specifications>{specs.map(item=><li key={item}>{item}</li>)}</ul>
          <h3>{tx(catalogueCopy.advantages,locale)}</h3><ul className={styles.advantages} data-product-advantages>{product.advantageIndices.map(index=><li key={index}><Icon name="check" size={19}/>{specs[index]}</li>)}</ul>
        </div>
      </div>
    </>}
  </dialog>;
}
