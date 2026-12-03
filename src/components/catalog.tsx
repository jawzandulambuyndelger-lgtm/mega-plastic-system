"use client";

import Image from "next/image";
import Link from "next/link";
import {useEffect,useRef,useState} from "react";
import {useSearchParams} from "next/navigation";
import {catalogueCopy,systemCategories,systemProducts,systemBrandLogos,type SystemCategory,type SystemProduct} from "@/lib/product-catalog";
import {tx,type Locale} from "@/lib/i18n";
import {Icon} from "./icon";
import {Reveal} from "./reveal";
import {ProductModal} from "./product-modal";
import styles from "./catalog.module.css";

export function Catalog({locale}:{locale:Locale}) {
  const search=useSearchParams();
  const category=systemCategories.find(item=>item.id===search.get("category"));
  const selected=category?.id??null;
  const [active,setActive]=useState<SystemProduct|null>(null);
  const heading=useRef<HTMLHeadingElement>(null);
  const selectionIntent=useRef<SystemCategory|null|undefined>(undefined);
  const visible=systemProducts.filter(product=>product.category===selected);

  useEffect(()=>{
    if(selectionIntent.current===undefined)return;
    const shouldFocus=selectionIntent.current===selected;
    selectionIntent.current=undefined;
    if(!shouldFocus)return;
    const frame=requestAnimationFrame(()=>{
      heading.current?.scrollIntoView({block:"start",behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
      heading.current?.focus({preventScroll:true});
    });
    return()=>cancelAnimationFrame(frame);
  },[selected]);

  return <div className={styles.catalog} data-system-catalog>
    <div className={styles.heading}>
      <p className={styles.kicker}>{tx(catalogueCopy.label,locale)}</p>
      <h2 ref={heading} tabIndex={-1} id="catalogue-heading">{category?tx(category.name,locale):tx(catalogueCopy.title,locale)}</h2>
      <p>{category?tx(category.description,locale):tx(catalogueCopy.choose,locale)}</p>
    </div>
    {!category?<div className={styles.categories} data-category-grid>{systemCategories.map((item,index)=><Reveal key={item.id} delay={index*90}>
      <Link href={`/${locale}/products?category=${item.id}`} scroll={false} onNavigate={()=>{selectionIntent.current=item.id;}} className={styles.categoryCard} data-catalog-category={item.id}>
        <div className={styles.categoryPhoto}><Image src={item.image} alt={tx(item.name,locale)} fill sizes="(max-width:760px) 90vw,(max-width:1090px) 45vw,30vw" quality={85}/></div>
        <div className={styles.categoryBody}><div className={styles.categoryTitle}><Icon name={item.icon} size={26}/><h3>{tx(item.name,locale)}</h3></div><p>{tx(item.description,locale)}</p><span className={styles.more}>{tx(catalogueCopy.details,locale)}<Icon name="arrow" size={20}/></span></div>
      </Link>
    </Reveal>)}</div>:<>
      <div className={styles.toolbar}>
        <nav className={styles.tabs} aria-label={tx(catalogueCopy.categories,locale)}>{systemCategories.map(item=><Link key={item.id} href={`/${locale}/products?category=${item.id}`} scroll={false} onNavigate={()=>{selectionIntent.current=item.id===selected?undefined:item.id;}} aria-current={item.id===selected?"page":undefined} className={item.id===selected?styles.selected:""}>{tx(item.name,locale)}</Link>)}</nav>
        <Link href={`/${locale}/products`} scroll={false} onNavigate={()=>{selectionIntent.current=null;}} className={styles.back}><Icon name="chevronLeft" size={17}/>{tx(catalogueCopy.allCategories,locale)}</Link>
      </div>
      <div className={styles.products} data-system-product-grid aria-labelledby="catalogue-heading">{visible.map((product,index)=>{
        const cardImage=product.cardImage??product.image;
        return <Reveal key={product.id} delay={index%3*70}>
        <article className={styles.productCard} data-system-product={product.id}>
          {cardImage?<div className={styles.productPhoto}><Image src={cardImage} alt={tx(product.name,locale)} fill sizes="(max-width:760px) 90vw,(max-width:1090px) 45vw,30vw" className={styles.contained} quality={85}/></div>:<div className={styles.identity}>{systemBrandLogos[product.brand]?<Image src={systemBrandLogos[product.brand]} alt={product.brand} width={170} height={80}/>:<Icon name={systemCategories.find(item=>item.id===product.category)!.icon} size={48}/>}<span>{product.system}</span></div>}
          <div className={styles.productBody}><p className={styles.brand}>{product.brand||product.system}</p><h3>{tx(product.name,locale)}</h3><p className={styles.description}>{tx(product.description,locale)}</p>
            <button type="button" className={styles.productOpen} onClick={()=>setActive(product)} aria-haspopup="dialog" aria-label={`${tx(catalogueCopy.details,locale)} — ${tx(product.name,locale)}`}>{tx(catalogueCopy.details,locale)}<Icon name="arrow" size={19}/></button>
          </div>
        </article>
      </Reveal>;})}</div>
    </>}
    <ProductModal product={active} locale={locale} onClose={()=>setActive(null)}/>
  </div>;
}
