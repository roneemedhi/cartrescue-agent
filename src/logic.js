// Numeric inputs are limited to 0 to 1,000,000 unless a tighter range is
// stated, so a stray extra digit can never produce a wild demo result.
export function clampNumber(value, min = 0, max = 1000000) {
  const n = Number(value);
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, n));
}
export function cartAction({value,cod,confirmed}={}){const raw=Number(value);value=clampNumber(value);const note=raw!==value?' Cart value was limited to 0 to 10,00,000 rupees for this demo.':'';if(cod&&!confirmed)return{action:'Confirm COD address and intent',why:'Unconfirmed COD is the top RTO risk'+note,valueUsed:value,note};if(value>=2000)return{action:'Offer help and delivery clarity, no fake discount',why:'High-value cart, answer objections first'+note,valueUsed:value,note};if(value>0)return{action:'Remind with checkout link',why:'Low-friction reminder, stop on purchase or opt-out'+note,valueUsed:value,note};return{action:'No action',why:'Empty cart'+note,valueUsed:value,note}}
export function enquiryCheck(e){return Boolean(e&&typeof e.name==='string'&&e.name.trim()&&e.name.length<=120&&typeof e.email==='string'&&e.email.length<=160&&/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e.email)&&typeof e.message==='string'&&e.message.trim()&&e.message.length<=2000)}
