import {_DOMAIN, type NameSearchResult, type Result} from './+page.ts';
import {NC_USER, NC_KEY, NC_IP, NC_URL, CF_SECRET} from '$env/static/private';

const _CF_TOKEN = 'cf-turnstile-response';

/** @type {import('./$types').Actions} */
export const actions = {
  default: async ({request}) => {
    const data = await request.formData();
  console.log(data)  
	const domain = data.get(_DOMAIN ) as string || "";
  const token = data.get(_CF_TOKEN) as string || "";
  const ip = request.headers.get('CF-Connecting-IP') as string || "";
  const verified = await cloudflareVerify(token,ip)
  
  if (!verified) {
    console.log("failed to verify");
    return;
  };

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
};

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

async function cloudflareVerify(token: string, ip: string){
  const formData = new FormData();
  formData.append('secret',CF_SECRET);
  formData.append('response', token);
  formData.append('remoteip', ip);

  const url = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
	const result = await fetch(url, {
		body: formData,
		method: 'POST',
	});

	const outcome = await result.json();
  console.log(outcome);
	if (outcome.success) {
    console.log('passed');
		return true;
	} else {
    console.log('failed');
    return false;
  }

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