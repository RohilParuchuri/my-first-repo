import type { Config } from 'tailwindcss';
export default { content: ['./app/**/*.{js,ts,jsx,tsx,mdx}','./components/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { cream:'#F7F5EF', ink:'#202B24', forest:'#244A38', leaf:'#6D8062', tomato:'#D96543', sand:'#EAE5D9' }, fontFamily: { display:['Georgia','serif'], sans:['Arial','sans-serif'] } } }, plugins: [] } satisfies Config;
