"use strict";var D=Object.defineProperty,E=Object.defineProperties;var G=Object.getOwnPropertyDescriptors;var g=Object.getOwnPropertySymbols;var w=Object.prototype.hasOwnProperty,m=Object.prototype.propertyIsEnumerable;var v=(o,r,e)=>r in o?D(o,r,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[r]=e,b=(o,r)=>{for(var e in r||(r={}))w.call(r,e)&&v(o,e,r[e]);if(g)for(var e of g(r))m.call(r,e)&&v(o,e,r[e]);return o},R=(o,r)=>E(o,G(r));var $=(o,r)=>{var e={};for(var t in o)w.call(o,t)&&r.indexOf(t)<0&&(e[t]=o[t]);if(o!=null&&g)for(var t of g(o))r.indexOf(t)<0&&m.call(o,t)&&(e[t]=o[t]);return e};var p=require("react/jsx-runtime"),z=require("react"),s=require("styled-components"),a=require("../../theme/theme.js"),q=require("../../hooks/useId.js"),N=require("../../hooks/useShortcut.js"),c=require("../../shared/key.js");function A(o){return o&&o.__esModule?o:{default:o}}var I=A(z),x=A(s);const P=x.default.div`
  display: flex;
  line-height: 20px;
`,F=x.default.div`
  position: relative;
  height: 20px;
  width: 20px;
  border: 1px solid ${a.getColor("grey80")};
  border-radius: 50%;
  background-color: ${a.getColor("grey20")};
  transition: background-color 0.2s ease-out;
  box-sizing: border-box;
  flex-shrink: 0;
  cursor: pointer;
  outline: none;

  &:focus-visible {
    box-shadow: 0 0 0 2px ${a.getColor("blue40")};
  }

  &::after {
    content: '';
    position: absolute;
    top: 4px;
    left: 4px;
    height: 10px;
    width: 10px;
    border-radius: 50%;
    background-color: ${a.getColor("white")};
    opacity: 0;
    transition: opacity 0.1s ease-out;
  }

  ${o=>o.checked&&s.css`
      background-color: ${a.getColor("blue100")};
      border-color: ${a.getColor("blue100")};

      &::after {
        opacity: 1;
      }
    `}

  ${o=>o.checked&&o.readOnly&&s.css`
      background-color: ${a.getColor("blue20")};
      border-color: ${a.getColor("blue40")};

      &::after {
        background-color: ${a.getColor("blue40")};
      }
    `}

  ${o=>!o.checked&&o.readOnly&&s.css`
      background-color: ${a.getColor("grey60")};
      border-color: ${a.getColor("grey100")};
    `}

  ${o=>o.readOnly&&s.css`
      cursor: default;
    `}
`,L=x.default.label`
  color: ${a.getColor("grey140")};
  font-weight: 400;
  font-size: ${a.getFontSize("big")};
  padding-left: 10px;
  max-width: 100%;
  cursor: pointer;

  ${o=>o.readOnly&&s.css`
      color: ${a.getColor("grey100")};
      cursor: default;
    `}
`,T=x.default.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`,S=I.default.forwardRef((y,f)=>{var i=y,{checked:o=!1,onChange:r,readOnly:e=!1,children:t,title:k,"aria-label":u,tabIndex:n}=i,l=$(i,["checked","onChange","readOnly","children","title","aria-label","tabIndex"]);const d=q.useId("radio_"),_=q.useId("label_"),h=C=>{!r||e||o||(r(C),C.preventDefault(),C.stopPropagation())},K=N.useShortcut(c.Key.Space,h,f),O=t?{"aria-labelledby":_,id:d}:{};return p.jsxs(P,R(b({},l),{children:[p.jsx(F,b({checked:o,readOnly:e,title:k,role:"radio",ref:K,"aria-checked":o,"aria-disabled":e,tabIndex:n!==void 0?n:e?-1:0,onClick:h,"aria-label":u},O)),t?p.jsx(L,{onClick:h,id:_,readOnly:e,htmlFor:d,children:t}):null]}))}),U=[c.Key.ArrowDown,c.Key.ArrowRight],Y=[c.Key.ArrowUp,c.Key.ArrowLeft],j=I.default.forwardRef((k,t)=>{var u=k,{children:o,onKeyDown:r}=u,e=$(u,["children","onKeyDown"]);const n=l=>{r==null||r(l);const f=U.includes(l.key)?1:Y.includes(l.key)?-1:0,y=l.target.closest('[role="radio"]');if(f===0||y===null)return;const i=Array.from(l.currentTarget.querySelectorAll('[role="radio"]:not([aria-disabled="true"])')),d=i[(i.indexOf(y)+f+i.length)%i.length];d!==void 0&&(l.preventDefault(),d.focus(),d.click())};return p.jsx(T,R(b({role:"radiogroup",ref:t,onKeyDown:n},e),{children:o}))});S.displayName="Radio";j.displayName="Radio.Group";const M=Object.assign(S,{Group:j});exports.Radio=M;
