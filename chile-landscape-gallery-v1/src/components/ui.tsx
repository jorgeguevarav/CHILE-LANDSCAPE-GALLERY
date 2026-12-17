import Link from 'next/link';
import Image from 'next/image';
import {imageUrl} from '@/sanity/lib';
import type {Pic,Collection,Work} from '@/lib/data';
export function Photo({pic,alt,priority=false,extraClass=''}:{pic?:Pic;alt:string;priority?:boolean;extraClass?:string}){const url=imageUrl(pic?.image);return url?<div className={'relative aspect-[3/2] overflow-hidden bg-[#27352b] '+extraClass}><Image src={url} alt={pic?.alt||alt} fill priority={priority} sizes='(max-width: 768px) 100vw, 50vw' className='object-cover'/></div>:<div className={'aspect-[3/2] bg-[#27352b] flex items-center justify-center text-sm muted '+extraClass}>Imagen pendiente de cargar</div>}
export function CollectionCard({item}:{item:Collection}){return <Link href={'/collections/'+item.slug} className='block group'><Photo pic={item.heroImage} alt={item.title}/><h3 className='text-2xl mt-4 font-serif group-hover:underline'>{item.title}</h3></Link>}
export function ArtworkCard({item}:{item:Work}){return <Link href={'/artwork/'+item.slug} className='block group'><Photo pic={item.heroImage} alt={item.title}/><h3 className='text-xl mt-3 group-hover:underline'>{item.title}</h3><p className='muted text-sm'>{item.location || item.collection?.title}</p></Link>}
export function Empty({text}:{text:string}){return <div className='panel p-8 muted'>{text}</div>}
export function Grid({children}:{children:React.ReactNode}){return <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-7'>{children}</div>}
