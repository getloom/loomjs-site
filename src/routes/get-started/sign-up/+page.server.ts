import {_DOMAIN, type NameSearchResult, type Result} from './+page.ts';

/** @type {import('./$types').PageServerLoad} */
export async function load({ url }) {
	const domain = url.searchParams.get(_DOMAIN) || "";
    const results = await Promise.all([fetchNamecheap(domain)]);

    return {
      results
	  } as NameSearchResult;
}

//TODO is there a namecheap client package?
//TODO parameterize these!
const NC_USER: string = '<>';
const NC_KEY: string = '<>>';
const NC_IP: string = '<>>';
const NAMECHEAP_QUERY: string = 
`https://api.sandbox.namecheap.com/xml.response?
ApiUser=${NC_USER}&ApiKey=${NC_KEY}&UserName=${NC_USER}&ClientIp=${NC_IP}&Command=namecheap.domains.check&DomainList=`;

async function fetchNamecheap(name: string): Promise<Result>{
  const response = await fetch(`${NAMECHEAP_QUERY}${name}`);
  let status = '⛔';
  if (response.status == 200){
    const body = await response.text()    
    if (body.includes(`Status="ERROR"`)){
      console.log(body);
      status = "⚠️";
    }
    if (body.includes(`Available="true"`)){
      status = '✔️';
    }
  } else {
    console.log("Namecheap returned error");
    status = "⚠️";
  }
    
  return {
    site: "namecheap",
    url: "https://namecheap.com",
    status
  };
}

    // <!-- For twitter lookup : https://oauth-playground.glitch.me/?id=findUserByUsername&params=%28%27query%21%28%29%7Ebody%21%27%27%7Epath%21%28%27*%7E**username%21%27TwitterDev%27%29%01*_-->
    // <!-- Instagram-->
    // <!-- TikTok-->
    // <!-- BlueSky-->
    // <!-- Mastadon-->