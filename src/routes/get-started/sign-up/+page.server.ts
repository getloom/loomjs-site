import {_DOMAIN, type NameSearchResult, type Result} from './+page.ts';
import {NC_USER, NC_KEY, NC_IP, NC_URL} from '$env/static/private';

/** @type {import('./$types').PageServerLoad} */
export async function load({ url }) {
	const domain = url.searchParams.get(_DOMAIN) || "";
  const name = domain.split(".")[0];
  if (!domain || !name) return {};
  //TODO add some simple URL validation
    const results = await Promise.all([
      fetchNamecheap(domain), 
      fetchInstagram(name), 
      fetchTikTok(name), 
      fetchBluesky(name), 
      fetchMastodon(name),
    ]);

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


async function fetchInstagram(name: string): Promise<Result>{
  return {
    site: "Instagram",
    url: `https://www.instagram.com/${name}/`,
    status: '⚙️'
  }
}


async function fetchTikTok(name: string): Promise<Result>{   
  return {
    site: "TikTok",
    url: `https://tiktok.com/@${name}`,
    status: '⚙️'
  };
}

async function fetchBluesky(name: string): Promise<Result> {
  return {
    site: "Bluesky",
    url: `https://bsky.app/profile/${name}.bsky.social`,
    status: '⚙️'
  }
}

async function fetchMastodon(name: string): Promise<Result> {
  return {
    site: "Mastodon",
    url: `https://mastodon.social/@${name}`,
    status: '⚙️'
  }
}