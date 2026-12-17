import {createClient} from 'next-sanity';
import imageUrlBuilder from '@sanity/image-url';
const projectId=process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset=process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
export const configured=Boolean(projectId && projectId!=='YOUR_SANITY_PROJECT_ID');
const client=configured?createClient({projectId:projectId!,dataset,apiVersion:'2026-03-01',useCdn:true}):null;
export async function content<T>(query:string,params:Record<string,unknown>={}):Promise<T>{if(!client)return (query.includes('][0]') ? null : []) as T;return client.fetch(query,params,{next:{revalidate:300}});}
export function imageUrl(source:unknown,width=1400):string | null {if(!client||!source)return null;return imageUrlBuilder(client).image(source as Parameters<ReturnType<typeof imageUrlBuilder>['image']>[0]).width(width).auto('format').url();}
