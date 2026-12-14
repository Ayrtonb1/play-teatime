// Optional directly sold ad. Supply a local creative and HTTPS campaign destination.
// Do not load tracking pixels or third-party scripts here.
const campaign=null // {image:"/sponsor.webp",alt:"Sponsor name and offer",url:"https://..."}
export function showSponsor(slot){
 if(!campaign||!campaign.url.startsWith('https://')||!campaign.alt)return
 const link=document.createElement('a'),image=new Image()
 link.href=campaign.url
 link.target='_blank'
 link.rel='sponsored noopener noreferrer'
 image.alt=campaign.alt
 image.onload=()=>{slot.append('Advertisement',link);slot.hidden=false}
 link.append(image)
 image.src=campaign.image
}
