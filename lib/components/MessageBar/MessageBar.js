"use strict";var t=require("react/jsx-runtime"),n=require("react"),m=require("styled-components"),r=require("../../theme/theme.js"),B=require("../../icons/CheckIcon.js"),O=require("../../icons/CloseIcon.js"),_=require("../../icons/DangerIcon.js"),q=require("../../icons/InfoIcon.js");function I(e){return e&&e.__esModule?e:{default:e}}var y=I(n),s=I(m);const $=s.default.div`
  padding: 0 25px;
  display: inline-flex;
`,z=s.default.svg.attrs(({$ratio:e})=>({style:{strokeDashoffset:`calc(100% * ${Math.PI*e-Math.PI})`}}))`
  position: absolute;
  overflow: visible;
  top: -10%;
  left: -10%;
  width: 120%;
  height: 120%;

  circle {
    fill: transparent;
    stroke: ${({$level:e})=>x(e)};
    stroke-linecap: round;
    stroke-width: 5%;
    stroke-dasharray: calc(100% * ${Math.PI});
    transform: rotate(-88deg);
    transform-origin: 50% 50%;
    transition: all 1s linear;
  }
`,C=s.default.div`
  padding: 10px 20px;
  font-size: ${r.getFontSize("small")};
  border-left: 1px solid;
  flex: 1;
  min-width: 0;
  line-height: 1.5;
  overflow-wrap: anywhere;

  a {
    color: ${r.getColor("grey",140)};
  }
`,b=s.default.div`
  font-size: ${r.getFontSize("big")};
  margin-bottom: 4px;
  overflow-wrap: anywhere;
`,M=s.default.div`
  font-weight: 100;
`,h=s.default(O.CloseIcon)``,E=s.default.button`
  position: relative;
  width: 24px;
  height: 24px;
  color: ${r.getColor("grey",100)};
  border: 0;
  background: none;
  cursor: pointer;
  display: inline-flex;
  font-size: ${r.getFontSize("bigger")};

  & > * {
    position: absolute;
    line-height: 24px;
    width: 100%;
    top: 0;
    left: 0;
    transition: opacity 0.2s ease-in-out;
  }

  ${h} {
    opacity: ${({$showIcon:e})=>e?1:0};
  }

  :hover {
    ${h} {
      opacity: 1;
    }
    ${M} {
      opacity: 0;
    }
  }
`,S=m.keyframes`
  0% {
    transform: translateX(0);
  }
  75% {
    transform: translateX(calc(100% + 50px));
    max-height: 150px;
    opacity: 0;
  }
  100% {
    transform: translateX(calc(100% + 50px));
    max-height: 0;
    opacity: 0;
  }
`,X=m.keyframes`
  0% {
    transform: translateX(calc(100% + 50px));
  }
  100% {
    transform: translateX(0);
  }
`,j=1e3,R=100,F=s.default.div`
  animation: ${({$unmounting:e})=>e?S:X}
    ${j}ms forwards;
  max-height: 150px;
`,L=({children:e})=>{if(e.type!==k)throw new Error("Only MessageBar element can be passed to AnimateMessageBar");const[a,o]=n.useState(!1),[i,d]=n.useState(!1);n.useEffect(()=>{const f=setTimeout(()=>d(!0),R);return()=>clearTimeout(f)},[]);const g=()=>{setTimeout(()=>o(!0),0),setTimeout(()=>{e.props.onClose()},j)},{title:l,children:c}=e.props;return t.jsx(F,{$unmounting:a,children:y.default.cloneElement(e,{onClose:g,title:i?l:""},i?c:null)})},P=s.default.div`
  display: flex;
  align-items: center;
  min-width: 400px;
  max-width: 500px;
  padding: 10px 20px 10px 0;
  box-shadow: 2px 4px 8px 0 rgba(9, 30, 66, 0.25);
  background-color: ${r.getColor("white")};

  ${b}, ${$} {
    color: ${({$level:e})=>x(e)};
  }

  ${C} {
    border-color: ${({$level:e})=>x(e)};
  }
`,x=e=>{switch(e){case"info":return r.getColor("blue",100);case"success":return r.getColor("green",100);case"warning":return r.getColor("yellow",120);case"error":return r.getColor("red",100)}},N=e=>{switch(e){case"success":case"info":case"warning":return 5;case"error":return 8}},U=e=>{switch(e){case"success":return t.jsx(B.CheckIcon,{});case"info":return t.jsx(q.InfoIcon,{});case"warning":case"error":return t.jsx(_.DangerIcon,{})}},V=()=>{const[e,a]=n.useState(!1),o=n.useCallback(()=>{a(!0)},[]),i=n.useCallback(()=>{a(!1)},[]);return[e,o,i]},k=({level:e="info",title:a,icon:o,dismissTitle:i,onClose:d,children:g})=>{const l=N(e),[c,f]=n.useState(l),[v,T,A]=V();n.useEffect(()=>{const u=setInterval(()=>f(p=>0>p?(clearInterval(u),d(),p):p-1),1e3);if(v){clearInterval(u);return}return()=>clearInterval(u)},[v]),n.useEffect(()=>{f(u=>u-1)},[]);const w=c===-1,D=w?"":Math.min(c+1,l);return t.jsxs(P,{role:e==="error"?"alert":"status",$level:e,onMouseOver:T,onMouseOut:A,children:[t.jsx($,{"aria-hidden":"true",children:y.default.cloneElement(o!=null?o:U(e),{size:24})}),t.jsxs(C,{children:[t.jsx(b,{children:a}),g]}),t.jsxs(E,{onClick:d,$showIcon:w,title:i,children:[t.jsxs(M,{"aria-hidden":"true",children:[D,t.jsx(z,{$ratio:Math.max(0,c/l),$level:e,children:t.jsx("circle",{r:"50%",cx:"50%",cy:"50%"})})]}),t.jsx(h,{size:24})]})]})};exports.AnimateMessageBar=L;exports.MessageBar=k;
