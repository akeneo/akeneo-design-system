"use strict";var W=Object.defineProperty,F=Object.defineProperties;var H=Object.getOwnPropertyDescriptors;var g=Object.getOwnPropertySymbols;var w=Object.prototype.hasOwnProperty,$=Object.prototype.propertyIsEnumerable;var m=(e,o,t)=>o in e?W(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t,k=(e,o)=>{for(var t in o||(o={}))w.call(o,t)&&m(e,t,o[t]);if(g)for(var t of g(o))$.call(o,t)&&m(e,t,o[t]);return e},C=(e,o)=>F(e,H(o));var D=(e,o)=>{var t={};for(var n in e)w.call(e,n)&&o.indexOf(n)<0&&(t[n]=e[n]);if(e!=null&&g)for(var n of g(e))o.indexOf(n)<0&&$.call(e,n)&&(t[n]=e[n]);return t};var s=require("react/jsx-runtime"),c=require("react"),j=require("styled-components"),G=require("../../../icons/ArrowDownIcon.js"),J=require("../../../icons/ArrowUpIcon.js"),P=require("../../../icons/LockIcon.js"),Q=require("../../../shared/key.js"),l=require("../../../theme/theme.js"),S=require("../../../hooks/useShortcut.js");function q(e){return e&&e.__esModule?e:{default:e}}var X=q(c),p=q(j);const _=p.default.div`
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
`,z=p.default.input`
  width: 100%;
  height: 40px;
  border: 1px solid ${({$invalid:e})=>e?l.getColor("red",100):l.getColor("grey",80)};
  border-radius: 2px;
  background: ${({$readOnly:e})=>e?l.getColor("grey",20):l.getColor("white")};
  color: ${({$readOnly:e})=>e?l.getColor("grey",100):l.getColor("grey",140)};
  font-size: ${l.getFontSize("default")};
  line-height: 40px;
  padding: 0 ${({$readOnly:e})=>e?"35px":"15px"} 0 15px;
  box-sizing: border-box;
  outline-style: none;
  appearance: textfield;
  ${({$readOnly:e})=>e&&j.css`
      overflow: hidden;
      text-overflow: ellipsis;
    `}

  &::-webkit-inner-spin-button,
  &::-webkit-outer-spin-button {
    -webkit-appearance: none;
  }

  &:focus {
    box-shadow: 0 0 0 2px ${l.getColor("blue",40)};
  }

  &::placeholder {
    opacity: 1;
    color: ${l.getColor("grey",100)};
  }
`,Y=p.default(z).attrs({as:"div",inert:""})`
  && {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    overflow: hidden;
    white-space: pre;
    pointer-events: none;
    color: transparent;
    background: none;
    box-shadow: none;
    border-color: transparent;
    mix-blend-mode: multiply;
  }

  ${_}:focus-within & {
    display: none;
  }
`,Z=p.default(P.LockIcon)`
  position: absolute;
  right: 0;
  top: 0;
  margin: 12px;
  color: ${l.getColor("grey",100)};
`,V=p.default.div`
  position: absolute;
  right: 0;
  top: 0;
  margin: 0 12px;
  display: flex;
  flex-direction: column;
  height: 100%;
  justify-content: center;
  cursor: pointer;
  user-select: none;
  color: ${l.getColor("grey",100)};
`,R=X.default.forwardRef((O,i)=>{var b=O,{invalid:e,onChange:o,readOnly:t,step:n,value:d,emptyValue:h,onSubmit:x,withIncrementIcons:A=!0,highlightable:N=!1}=b,a=D(b,["invalid","onChange","readOnly","step","value","emptyValue","onSubmit","withIncrementIcons","highlightable"]);const K=c.useRef(null);i=i!=null?i:K;const[T,U]=c.useState(!1),B=r=>{r.currentTarget.blur()},E=c.useCallback(r=>{U(r.currentTarget.validity.badInput),!t&&o&&o(r.currentTarget.value)},[t,o]),L=()=>{!t&&(x==null||x())};S.useShortcut(Q.Key.Enter,L,i);const v=c.useCallback(r=>{if(!i||typeof i=="function"||!i.current||t||!o||n==="any")return!1;const u=i.current;return u.value===""&&h!==void 0&&(u.value=`${h}`),r==="up"?u.stepUp(n):u.stepDown(n),o(u.value),!0},[i,n,t,o,h]),f=()=>v("up"),I=()=>v("down"),M=r=>{var u;h!==void 0&&r.currentTarget.value===""&&(r.key==="ArrowUp"&&f()&&r.preventDefault(),r.key==="ArrowDown"&&I()&&r.preventDefault()),(u=a.onKeyDown)==null||u.call(a,r)},y=e||T&&d==="";return s.jsxs(_,{children:[s.jsx(z,C(k({ref:i,onChange:E,type:"number",readOnly:t,disabled:t,"aria-invalid":y,$invalid:y,$readOnly:t,autoComplete:"off",value:d,title:d,step:n},a),{onKeyDown:M,onWheel:B})),N&&s.jsx(Y,{"aria-hidden":!0,className:a.className,$readOnly:t,children:d}),t&&s.jsx(Z,{size:16}),!t&&A&&n!=="any"&&s.jsxs(V,{children:[s.jsx(J.ArrowUpIcon,{size:16,"data-testid":"increment-number-input",onClick:f}),s.jsx(G.ArrowDownIcon,{size:16,"data-testid":"decrement-number-input",onClick:I})]})]})});exports.NumberInput=R;
