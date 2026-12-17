import {PortableText} from '@portabletext/react';
export function Rich({value}:{value?:unknown[]}){return value?.length?<div className='prose max-w-3xl'><PortableText value={value as Parameters<typeof PortableText>[0]['value']}/></div>:null}
