import { getStore } from '@netlify/blobs';
import { randomBytes } from 'node:crypto';
const MAX_BODY=18*1024*1024, MAX_PHOTOS=35, MAX_IMAGE=8*1024*1024;
export default async (req) => {
 if(req.method!=='POST') return new Response('Method not allowed',{status:405});
 const raw=await req.text(); if(raw.length>MAX_BODY) return Response.json({error:'Experience is too large. Reduce uploaded media sizes (video/background/photos) and try again.'},{status:413});
 let data; try{data=JSON.parse(raw)}catch{return Response.json({error:'Invalid JSON.'},{status:400})}
 const text=v=>String(v??'').replace(/[<>]/g,'').slice(0,1000);
 const photos=Array.isArray(data.photos)?data.photos.slice(0,MAX_PHOTOS):[];
 const videoDataUrl=typeof data.videoDataUrl==='string'&&/^data:video\/(mp4|webm|ogg);base64,/.test(data.videoDataUrl)&&data.videoDataUrl.length<17_000_000?data.videoDataUrl:'';
 let videoUrl=''; try { const u=new URL(data.videoUrl); if(u.protocol==='https:' && u.pathname.includes('/storage/v1/object/public/')) videoUrl=u.href; } catch {}
 const templateType=data.templateType==='video'?'video':'photos';
 const backgroundDataUrl=typeof data.backgroundDataUrl==='string'&&/^data:image\/(jpeg|png|webp);base64,/.test(data.backgroundDataUrl)&&data.backgroundDataUrl.length<MAX_IMAGE*1.5?data.backgroundDataUrl:'';
 for(const p of photos){if(typeof p.dataUrl!=='string'||!/^data:image\/(jpeg|png|webp);base64,/.test(p.dataUrl)||p.dataUrl.length>MAX_IMAGE*1.5)return Response.json({error:'One or more photos are invalid or too large.'},{status:400})}
 const experience={templateType,videoDataUrl,videoUrl,volume:Math.max(0,Math.min(1,Number(data.volume??.6))),photoDecorations:Array.isArray(data.photoDecorations)?data.photoDecorations.filter(x=>['hearts','flowers','stars','glow'].includes(x)):[],creator:text(data.creator),recipient:text(data.recipient),age:text(data.age,10),date:text(data.date,30),title:text(data.title),relationship:text(data.relationship),creatorPronoun:text(data.creatorPronoun,60),recipientPronoun:text(data.recipientPronoun,60),ending:text(data.ending,30),musicEnabled:!!data.musicEnabled,musicUrl:typeof data.musicUrl==='string'&&(
  (data.musicUrl.startsWith('data:audio/')&&data.musicUrl.length<20_000_000) ||
  /^\/assets\/music\/track-[1-5]\.mp3$/.test(data.musicUrl)
)?data.musicUrl:'',musicName:text(data.musicName,120),photos:photos.map(p=>({dataUrl:p.dataUrl,caption:text(p.caption,120)})),messages:Array.isArray(data.messages)?data.messages.slice(0,5).map(x=>text(x,300)):[],theme:['rose','lavender','midnight','ocean','golden'].includes(data.theme)?data.theme:'rose',closing:text(data.closing),effects:Array.isArray(data.effects)?data.effects.slice(0,6):[],animation:text(data.animation,20),photoTransition:['fade','zoom','slide','flip'].includes(data.photoTransition)?data.photoTransition:'fade',slideshowSpeed:Math.min(10,Math.max(2,Number(data.slideshowSpeed)||4)),backgroundDataUrl,backgroundName:text(data.backgroundName,120)};
 const id=randomBytes(18).toString('base64url'); const store=getStore('birthday-experiences');
 await store.set(id,JSON.stringify({experience,createdAt:new Date().toISOString()}),{metadata:{createdAt:new Date().toISOString()}});
 const origin=new URL(req.url).origin; return Response.json({id,url:`${origin}/birthday/${id}`});
};
export const config={path:'/.netlify/functions/publish-experience'};