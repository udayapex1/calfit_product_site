import { InlineScript } from './inline-script'
import { LogoPlay } from './logo'

// Runs before first paint: one intro per visit, none on the film stage (it would be recorded), and any click or key skips it.
const ONCE = `(function(){var d=document.documentElement,skip=function(){d.dataset.intro='done'};
try{if(sessionStorage.getItem('intro')||location.pathname==='/film')skip();sessionStorage.setItem('intro','1')}catch(e){}
addEventListener('click',skip,{once:true});addEventListener('keydown',skip,{once:true})})()`

/** Opening logo animation. CSS lifts it away by itself, so the page never waits on JavaScript. */
export const Splash = () => (
  <>
    <InlineScript html={ONCE} />
    <div aria-hidden="true" className="splash fixed inset-0 z-[100] grid place-items-center bg-[#b7a0fb]"><LogoPlay size="clamp(4rem, 9vw, 7.5rem)" dot="#ffffff" /></div>
  </>
)
