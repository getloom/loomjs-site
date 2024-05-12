import {_DOMAIN, type NameSearchResult, type Result} from './+page.ts';
import {NC_USER, NC_KEY, NC_IP, NC_URL} from '$env/static/private';

/** @type {import('./$types').PageServerLoad} */
export async function load({ url }) {
	const domain = url.searchParams.get(_DOMAIN) || "";
  if (!domain) return {};
  //TODO add some simple URL validation
    const results = await Promise.all([fetchNamecheap(domain)]);

    return {
      query: domain,
      results
	  } as NameSearchResult;
}

//TODO is there a namecheap client package?
const NAMECHEAP_QUERY: string = 
`https://${NC_URL}/xml.response
?ApiUser=${NC_USER}
&ApiKey=${NC_KEY}
&UserName=${NC_USER}
&ClientIp=${NC_IP}
&Command=namecheap.domains.check
&DomainList=`;

async function fetchNamecheap(domain: string): Promise<Result>{  
  const response = await fetch(`${NAMECHEAP_QUERY}${domain}`);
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
    site: "Namecheap",
    url: `https://www.namecheap.com/domains/registration/results/?domain=${domain}`,
    status
  };
}

    // <!-- For twitter lookup : https://oauth-playground.glitch.me/?id=findUserByUsername&params=%28%27query%21%28%29%7Ebody%21%27%27%7Epath%21%28%27*%7E**username%21%27TwitterDev%27%29%01*_-->
    // <!-- Instagram-->
    // <!-- TikTok-->
    // <!-- BlueSky-->
    // <!-- Mastadon-->