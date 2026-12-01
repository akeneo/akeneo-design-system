"use strict";var Kt=Object.defineProperty,Nt=Object.defineProperties;var zt=Object.getOwnPropertyDescriptors;var B=Object.getOwnPropertySymbols;var vt=Object.prototype.hasOwnProperty,wt=Object.prototype.propertyIsEnumerable;var dt=(e,s,u)=>s in e?Kt(e,s,{enumerable:!0,configurable:!0,writable:!0,value:u}):e[s]=u,G=(e,s)=>{for(var u in s||(s={}))vt.call(s,u)&&dt(e,u,s[u]);if(B)for(var u of B(s))wt.call(s,u)&&dt(e,u,s[u]);return e},_=(e,s)=>Nt(e,zt(s));var V=(e,s)=>{var u={};for(var o in e)vt.call(e,o)&&s.indexOf(o)<0&&(u[o]=e[o]);if(e!=null&&B)for(var o of B(e))s.indexOf(o)<0&&wt.call(e,o)&&(u[o]=e[o]);return u};var p=require("react/jsx-runtime"),a=require("react"),Ft=require("styled-components"),H=require("../../../shared/array.js"),h=require("../../../shared/key.js"),Tt=require("../common/Overlay.js"),Wt=require("../../IconButton/IconButton.js"),Ht=require("../../../hooks/useBooleanState.js"),U=require("../../../hooks/useShortcut.js"),f=require("../../../theme/theme.js"),Jt=require("../../../icons/ArrowDownIcon.js"),Qt=require("./ChipInput.js"),Xt=require("../../../hooks/usePagination.js"),Yt=require("../../Locale/Locale.js");function yt(e){return e&&e.__esModule?e:{default:e}}var J=yt(a),g=yt(Ft);const Zt=["\\r","\\n","\\t",",",";"],St=g.default.div`
  width: 100%;

  & input[type='text'] {
    cursor: ${({$readOnly:e})=>e?"not-allowed":"pointer"};
    background: ${({$value:e,$readOnly:s})=>e===null&&s?f.getColor("grey",20):"transparent"};

    &:focus {
      z-index: 2;
    }
  }
`,Ct=g.default.div`
  position: relative;
`,te=g.default.div`
  position: absolute;
  right: 8px;
  top: 0;
  height: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
`,ee=g.default.div`
  background: ${({$highlighted:e})=>e?f.getColor("grey",20):f.getColor("white")};
  height: 34px;
  padding: 0 20px;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: ${({$highlighted:e})=>e?f.getColor("brand",140):f.getColor("grey",120)};
  line-height: 34px;

  &:focus {
    color: ${f.getColor("grey",120)};
  }
  &:hover {
    background: ${f.getColor("grey",20)};
    color: ${f.getColor("brand",140)};
  }
  &:active {
    color: ${f.getColor("brand",100)};
    font-weight: 700;
  }
  &:disabled {
    color: ${f.getColor("grey",100)};
  }
`,re=g.default.div`
  background: ${f.getColor("white")};
  height: 34px;
  padding: 0 20px 0 0;
  align-items: center;
  gap: 10px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: ${f.getColor("grey",100)};
  line-height: 34px;
  text-transform: uppercase;
`,oe=g.default.div`
  background: ${f.getColor("white")};
  height: 20px;
  padding: 0 20px;
  align-items: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: ${f.getColor("grey",100)};
  line-height: 20px;
  text-align: center;
`,se=g.default.div`
  max-height: 320px;
  overflow-y: auto;
  padding-left: ${({$withGroups:e})=>e?"20px":"0"};
`,xt=X=>{var A=X,{children:e,enableLocaleRender:s,pasteAliases:u}=A,o=V(A,["children","enableLocaleRender","pasteAliases"]);return p.jsx("span",_(G({},o),{children:s?p.jsx(Yt.Locale,{code:o.value,languageLabel:e}):e}))},bt=u=>{var o=u,{children:e}=o,s=V(o,["children"]);return p.jsx("span",_(G({},s),{children:e}))},R=e=>(e==null?void 0:e.type.displayName)==="MultiSelectInput.OptionGroup",q=e=>(e==null?void 0:e.type.displayName)==="MultiSelectInput.Option",Q=ie=>{var C=ie,{id:e,placeholder:s,invalid:u,value:o=[],invalidValue:X=[],emptyResultLabel:A,children:Y=[],onChange:d,removeLabel:gt,onSubmit:K,openLabel:mt,readOnly:$=!1,verticalPosition:le,dropdownMinWidth:It,separators:$t=Zt,onNextPage:jt,onSearchChange:n,optionsFilteredExternally:N=!1,disableAutoSelect:Z=!1,keepDropdownOnSelect:S=!1,resolvePastedLabels:Et=!1,lockedValues:Mt=[],"aria-labelledby":Ot,"aria-label":Rt,onOpenChange:x}=C,qt=V(C,["id","placeholder","invalid","value","invalidValue","emptyResultLabel","children","onChange","removeLabel","onSubmit","openLabel","readOnly","verticalPosition","dropdownMinWidth","separators","onNextPage","onSearchChange","optionsFilteredExternally","disableAutoSelect","keepDropdownOnSelect","resolvePastedLabels","lockedValues","aria-labelledby","aria-label","onOpenChange"]);const tt=new RegExp(`[${$t.join("")}]+`,"g"),[D,j]=a.useState(""),[At,Dt]=a.useState(!1),[m,et]=a.useState(0),[v,rt,ot]=Ht.useBooleanState(),b=a.useRef(null),st=a.useRef(null),z=a.useRef(null),F=a.useRef(null),I=a.useCallback(()=>{rt(),v||x==null||x(!0)},[v,rt,x]),T=a.useCallback(()=>{ot(),v&&(x==null||x(!1))},[v,ot,x]),E=a.useMemo(()=>J.default.Children.toArray(Y).filter(t=>a.isValidElement(t)),[Y]),lt=a.useMemo(()=>E.reduce((t,r)=>{if(R(r))return t;const i=r.props.children,y=r.props.value;if(typeof i!="string")throw new Error("Multi select only accepts string as Option");if(Object.prototype.hasOwnProperty.call(t,y))throw new Error(`Duplicate option value ${y}`);return t[y]={code:y,label:i},t},{}),[E]),c=a.useMemo(()=>E.filter(t=>{const r=t.props.value,i=r+t.props.children;return R(t)||!o.includes(r)&&(N||i.toLowerCase().includes(D.toLowerCase()))}),[N,E,D,o]),kt=a.useMemo(()=>c.some(t=>q(t)),[c]),it=c.findIndex(t=>q(t)),k=c.reduce((t,r,i)=>(q(r)&&t.push(i),t),[]),ut=t=>{if(k.length===0)return;const r=k.indexOf(m),i=Math.min(Math.max(r+t,0),k.length-1);et(k[i])},Lt=t=>{if(t.preventDefault(),!v){I();return}ut(1)},Pt=t=>{if(t.preventDefault(),!v){I();return}ut(-1)},Bt=()=>{var t;if(c.length>0&&v&&q(c[m])){const r=c[m].props.value;d==null||d(H.arrayUnique([...o,r])),j(""),n==null||n(""),S||T(),(t=b.current)==null||t.focus()}else!$&&(K==null||K())},at=(t,r)=>{const i=t.split(tt).map(l=>l.trim()).filter(l=>l!==""),y=Object.values(lt),L=new Map,M=new Map,O=new Map;y.forEach(({code:l})=>{L.set(l,l)}),E.forEach(l=>{var w;R(l)||(w=l.props.pasteAliases)==null||w.forEach(P=>M.set(P,l.props.value))}),Et&&y.forEach(({code:l,label:w})=>{O.set(w.toLowerCase(),l)});const nt=l=>{var w,P;return(P=(w=L.get(l))!=null?w:M.get(l))!=null?P:O.get(l.toLowerCase())},ct=N&&r&&i.length>1,pt=i.flatMap(l=>{const w=nt(l);return w!==void 0?[w]:ct?[l]:[]});d==null||d(H.arrayUnique([...o,...pt]));const ft=pt.length===0?t:ct?"":i.filter(l=>nt(l)===void 0).join(",");j(ft),n==null||n(ft),I()},Gt=t=>{if(Z||t.match(tt)===null){j(t),n==null||n(t),I();return}at(t,!1)},_t=t=>{var M,O;if(Z||!t.clipboardData)return;t.preventDefault();const r=t.currentTarget,i=(M=r.selectionStart)!=null?M:r.value.length,y=(O=r.selectionEnd)!=null?O:r.value.length,L=r.value.slice(0,i)+t.clipboardData.getData("text")+r.value.slice(y);at(L,!0)},Vt=t=>{d==null||d(o.filter(r=>r!==t))},ht=t=>()=>{var r;d==null||d(H.arrayUnique([...o,t])),j(""),n==null||n(""),S||T(),(r=b.current)==null||r.focus()},W=()=>{var t;j(""),n==null||n(""),T(),(t=b.current)==null||t.blur()};Xt.usePagination(z,F,jt,v,c);const Ut=()=>I();return U.useShortcut(h.Key.Enter,Bt,b),U.useShortcut(h.Key.Escape,W,b),U.useShortcut(h.Key.ArrowDown,Lt,b),U.useShortcut(h.Key.ArrowUp,Pt,b),a.useEffect(()=>{et(it)},[v,D,c.length,it]),a.useEffect(()=>{var t,r,i;(i=(r=(t=z.current)==null?void 0:t.querySelector('[data-active="true"]'))==null?void 0:r.scrollIntoView)==null||i.call(r,{block:"nearest"})},[m]),a.useEffect(()=>{c.some(t=>R(t))&&Dt(!0)},[c]),p.jsxs(St,_(G({ref:st,$readOnly:$,$value:o},qt),{children:[p.jsxs(Ct,{children:[p.jsx(Qt.ChipInput,{ref:b,id:e,placeholder:s,value:o.map(t=>{var r;return(r=lt[t])!=null?r:{code:t,label:t}}),invalidValue:X,searchValue:D,removeLabel:gt,readOnly:$,invalid:u,onSearchChange:Gt,onPaste:_t,onRemove:Vt,onFocus:Ut,lockedValues:Mt,"aria-labelledby":Ot,"aria-label":Rt}),!$&&p.jsx(te,{children:p.jsx(Wt.IconButton,{ghost:"borderless",level:"tertiary",size:"small",icon:p.jsx(Jt.ArrowDownIcon,{}),title:mt,onClick:I,onFocus:W,tabIndex:0})})]}),v&&!$&&p.jsx(Tt.Overlay,{parentRef:st,minWidth:It,onClose:W,children:p.jsx(se,{ref:z,$withGroups:At,children:kt?c.map((t,r)=>{var i;return R(t)?q(c[r+1])?p.jsx(re,{role:"option-group",ref:r===c.length-1?F:void 0,children:J.default.cloneElement(t)},(i=t.props)==null?void 0:i.title):null:p.jsx(ee,{onClick:ht(t.props.value),ref:r===c.length-1?F:void 0,"data-active":r===m,$highlighted:r===m,children:J.default.cloneElement(t)},t.props.value)}):p.jsx(oe,{children:A})})})]}))};xt.displayName="MultiSelectInput.Option";bt.displayName="MultiSelectInput.OptionGroup";Q.Option=xt;Q.OptionGroup=bt;exports.MultiSelectInput=Q;
