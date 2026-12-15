const LANGS=new Set("am ar bn de el es fa fr gu he hi id it ja ko nl pa pl pt ro ru ta th tl tr uk ur vi zh-hans zh-hant ml sr hr te so ps ti".split(" "));
export async function onRequest({request}){
  const u=new URL(request.url);
  if(u.pathname==="/sitemap.xml"||u.pathname==="/robots.txt"||u.pathname==="/llms.txt"){
    return Response.redirect("https://mybonus.ca"+u.pathname,301);
  }
  const parts=u.pathname.split("/").filter(Boolean);
  let dest;
  if(parts.length&&LANGS.has(parts[0])){
    dest="https://mybonus.ca/"+parts[0]+"/travel/"+parts.slice(1).join("/");
  }else{
    dest="https://mybonus.ca/travel"+u.pathname;
  }
  if(!dest.endsWith("/")&&!/\.[a-z0-9]+$/i.test(dest)) dest+="/";
  return Response.redirect(dest+u.search,301);
}
