"use strict";var A=Object.defineProperty;var p=Object.getOwnPropertySymbols;var v=Object.prototype.hasOwnProperty,f=Object.prototype.propertyIsEnumerable;var x=(e,o,t)=>o in e?A(e,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[o]=t,C=(e,o)=>{for(var t in o||(o={}))v.call(o,t)&&x(e,t,o[t]);if(p)for(var t of p(o))f.call(o,t)&&x(e,t,o[t]);return e};var $=(e,o)=>{var t={};for(var n in e)v.call(e,n)&&o.indexOf(n)<0&&(t[n]=e[n]);if(e!=null&&p)for(var n of p(e))o.indexOf(n)<0&&f.call(e,n)&&(t[n]=e[n]);return t};var s=require("react/jsx-runtime"),u=require("react"),y=require("styled-components"),E=require("../../../icons/LockIcon.js"),k=require("../../../shared/key.js"),r=require("../../../theme/theme.js"),V=require("../../../hooks/useShortcut.js"),H=require("../../IconButton/IconButton.js");function b(e){return e&&e.__esModule?e:{default:e}}var R=b(u),c=b(y);const I=c.default.div`
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
`,B={default:"grey100",warning:"yellow140",error:"red100"},m=8,F=24,M=3,D=({$readOnly:e,$actionCount:o=0})=>o>0?`${m+o*F+M}px`:e?"35px":"15px",_=c.default.input`
  width: 100%;
  height: 40px;
  border: 1px solid ${({$invalid:e})=>e?r.getColor("red",100):r.getColor("grey",80)};
  border-radius: 2px;
  box-sizing: border-box;
  background: ${({$readOnly:e})=>e?r.getColor("grey",20):r.getColor("white")};
  color: ${({$readOnly:e,$isValueHidden:o})=>o?"transparent":e?r.getColor("grey",100):r.getColor("grey",140)};
  font-size: ${r.getFontSize("default")};
  line-height: 40px;
  padding: 0 ${D} 0 15px;
  outline-style: none;
  cursor: ${({$readOnly:e})=>e?"not-allowed":"auto"};
  ${({$readOnly:e})=>e&&y.css`
      overflow: hidden;
      text-overflow: ellipsis;
    `}
  &:focus-within {
    box-shadow: 0 0 0 2px ${r.getColor("blue",40)};
  }

  &::placeholder {
    opacity: 1;
    color: ${r.getColor("grey",100)};
  }
`,G=c.default(_).attrs({as:"div",inert:""})`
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

  ${I}:focus-within & {
    display: none;
  }
`,L=c.default(E.LockIcon)`
  position: absolute;
  right: 0;
  top: 0;
  margin: 12px;
  color: ${r.getColor("grey",100)};
`,K=c.default.div`
  font-size: ${r.getFontSize("small")};
  align-self: flex-end;
  color: ${({$variant:e})=>r.getColor(B[e])};
`,O=c.default.div`
  position: absolute;
  right: 0;
  top: 0;
  margin: ${m}px;
  color: ${r.getColor("grey",100)};
`,P=u.forwardRef((S,a)=>{var h=S,{invalid:e,onChange:o,readOnly:t,characterLeftLabel:n,onSubmit:g,children:T,characterLeftLabelVariant:q="default",highlightable:w=!1}=h,i=$(h,["invalid","onChange","readOnly","characterLeftLabel","onSubmit","children","characterLeftLabelVariant","highlightable"]);const N=u.useRef(null);a=a!=null?a:N;const j=u.useCallback(d=>{!t&&o&&o(d.currentTarget.value)},[t,o]),z=()=>{!t&&(g==null||g())};V.useShortcut(k.Key.Enter,z,a);const l=R.default.Children.map(T,d=>u.isValidElement(d)&&H.IconButton===d.type?u.cloneElement(d,{level:"tertiary",ghost:"borderless",size:"small"}):null);return s.jsxs(I,{children:[s.jsx(_,C({ref:a,onChange:j,type:"text",readOnly:t,disabled:t,"aria-invalid":e,$invalid:e,title:i.value,$readOnly:t,$isValueHidden:i.isValueHidden,$actionCount:l==null?void 0:l.length},i)),w&&!i.isValueHidden&&s.jsx(G,{"aria-hidden":!0,className:i.className,$readOnly:t,$actionCount:l==null?void 0:l.length,children:i.value}),l&&s.jsx(O,{children:l}),t&&s.jsx(L,{size:16}),n&&s.jsx(K,{$variant:q,children:n})]})});exports.TextInput=P;
