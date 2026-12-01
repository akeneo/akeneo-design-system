"use strict";var I=Object.defineProperty,R=Object.defineProperties;var _=Object.getOwnPropertyDescriptors;var u=Object.getOwnPropertySymbols;var M=Object.prototype.hasOwnProperty,j=Object.prototype.propertyIsEnumerable;var b=(e,t,o)=>t in e?I(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o,x=(e,t)=>{for(var o in t||(t={}))M.call(t,o)&&b(e,o,t[o]);if(u)for(var o of u(t))j.call(t,o)&&b(e,o,t[o]);return e},g=(e,t)=>R(e,_(t));var h=(e,t)=>{var o={};for(var n in e)M.call(e,n)&&t.indexOf(n)<0&&(o[n]=e[n]);if(e!=null&&u)for(var n of u(e))t.indexOf(n)<0&&j.call(e,n)&&(o[n]=e[n]);return o};var r=require("react/jsx-runtime"),c=require("react"),w=require("react-dom"),k=require("styled-components"),d=require("../../theme/theme.js"),z=require("../../theme/common.js"),E=require("../IconButton/IconButton.js"),P=require("../../icons/CloseIcon.js"),N=require("../../hooks/useShortcut.js"),D=require("../../shared/key.js"),q=require("./ModalContext.js");function B(e){return e&&e.__esModule?e:{default:e}}var F=B(c),i=B(k);const s=[],L=i.default.div`
  ${z.CommonStyle}
  position: fixed;
  width: 100vw;
  height: 100vh;
  top: 0;
  left: 0;
  background-color: ${d.getColor("white")};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 1800;
  overflow: hidden;
  padding: 20px 80px;
  box-sizing: border-box;
`,O=i.default(E.IconButton)`
  position: fixed;
  top: 40px;
  left: 40px;
  z-index: 200;
`,A=i.default.div`
  display: grid;
  grid-template-columns: 1fr 2fr;
  height: 100%;
  align-items: center;
`,K=i.default.div`
  display: flex;
  flex-direction: column;
  padding: 20px 40px;
  min-width: 480px;
  border-left: 1px solid ${d.getColor("brand",100)};
  max-height: 100%;
  overflow: auto;
`,W=i.default.div`
  display: flex;
  justify-content: flex-end;
  padding-right: 40px;
`,$=i.default.div`
  height: 20px;
  color: ${({$color:e})=>d.getColor(e!=null?e:"grey",120)};
  font-size: ${({$size:e})=>d.getFontSize(e!=null?e:"default")};
  text-transform: uppercase;
`,G=v=>{var p=v,{size:e,color:t,children:o}=p,n=h(p,["size","color","children"]);return r.jsx($,g(x({$size:e,$color:t},n),{children:o}))},H=i.default.div`
  display: flex;
  align-items: center;
  height: 40px;
  color: ${d.getColor("grey",140)};
  font-size: ${d.getFontSize("title")};
  margin-bottom: 10px;
`,m=i.default.div`
  display: flex;
  gap: 10px;
  margin-top: 20px;
`,J=i.default(m)`
  position: fixed;
  top: 40px;
  right: 40px;
  margin: 0;
`,Q=i.default(m)`
  position: fixed;
  top: 40px;
  left: 82px;
  margin: 0;
`,a=p=>{var y=p,{onClose:e,illustration:t,closeTitle:o,children:n}=y,v=h(y,["onClose","illustration","closeTitle","children"]);const C=document.createElement("div");C.setAttribute("id","modal-root");const f=c.useRef(C),T=c.useCallback(()=>{s[s.length-1]===f.current&&e()},[e]);N.useShortcut(D.Key.Escape,T),c.useEffect(()=>{const l=f.current;return document.body.appendChild(l),s.push(l),()=>{s.splice(s.indexOf(l),1),document.body.removeChild(l)}},[]);const S=l=>{l.stopPropagation()};return w.createPortal(r.jsx(q.ModalContext.Provider,{value:!0,children:r.jsxs(L,g(x({onClick:S,role:"dialog"},v),{children:[r.jsx(O,{title:o,level:"tertiary",ghost:"borderless",icon:r.jsx(P.CloseIcon,{}),onClick:e}),t===void 0?n:r.jsxs(A,{children:[r.jsx(W,{children:F.default.cloneElement(t,{size:220})}),r.jsx(K,{children:n})]})]}))}),f.current)};a.BottomButtons=m;a.TopRightButtons=J;a.TopLeftButtons=Q;a.Title=H;a.SectionTitle=G;exports.useInModal=q.useInModal;exports.Modal=a;
