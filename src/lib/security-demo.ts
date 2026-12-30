/** Illustrative policy for the isolated portfolio, not the production configuration. */
export function demoSecurityHeaders(): Record<string,string> {
 return {"Content-Security-Policy-Report-Only":"default-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'","Referrer-Policy":"no-referrer","X-Frame-Options":"DENY","X-Content-Type-Options":"nosniff"};
}
