import dns from 'dns'

 const setServer = dns.setServers([`1.1.1.1`,`8.8.8.8`])


export { setServer }