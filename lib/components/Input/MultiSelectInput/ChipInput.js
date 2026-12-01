"use strict";var n=require("react/jsx-runtime"),f=require("react"),_=require("styled-components"),R=require("../../../icons/CloseIcon.js"),C=require("../../../icons/LockIcon.js"),e=require("../../../theme/theme.js"),E=require("../../IconButton/IconButton.js"),T=require("../../../hooks/useBooleanState.js"),D=require("../../../hooks/useShortcut.js"),F=require("../../../hooks/useTheme.js"),K=require("../../../shared/key.js");function b(r){return r&&r.__esModule?r:{default:r}}var M=b(f),l=b(_);const A=l.default.ul`
  border: 1px solid ${({$invalid:r})=>r?e.getColor("red",100):e.getColor("grey",80)};
  border-radius: 2px;
  padding: 4px 30px 4px 4px;
  display: flex;
  flex-wrap: wrap;
  min-height: 40px;
  gap: 5px;
  box-sizing: border-box;
  background: ${({$readOnly:r})=>r?e.getColor("grey",20):e.getColor("white")};
  position: relative;
  margin: 0;
  max-height: 440px;
  overflow-y: auto;
  &:focus-within {
    box-shadow: 0 0 0 2px ${e.getColor("blue",40)};
  }
`,G=l.default.li`
  list-style-type: none;
  padding: 3px;
  border: 1px ${({$isErrored:r})=>r?e.getColor("red",80):e.getColor("grey",80)} solid;
  background-color: ${({$isSelected:r,$isErrored:t})=>t?e.getColor("red",20):r?e.getColor("grey",40):e.getColor("grey",20)};
  display: flex;
  align-items: center;
  height: 30px;
  max-width: 100%;
  box-sizing: border-box;
  color: ${({$readOnly:r,$isErrored:t,$isLocked:s})=>t?e.getColor("red",100):r||s?e.getColor("grey",100):e.getColor("grey",140)};
`,H=l.default.span`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,y=l.default.input`
  width: 100%;
  height: 100%;
  border: 0;
  outline: 0;
  color: ${e.getColor("grey",120)};
  background-color: transparent;
  font-size: ${e.getFontSize("default")};

  &::placeholder {
    opacity: 1;
    color: ${e.getColor("grey",100)};
  }
`,J=l.default.li`
  list-style-type: none;
  color: ${e.getColor("grey",120)};
  border: 0;
  flex: 1;
  padding: 0;
  align-items: center;
  display: flex;

  :first-child > ${y} {
    padding-left: 11px;
  }
`,N=l.default(C.LockIcon)`
  position: absolute;
  right: 0;
  top: 0;
  margin: 11px;
  color: ${e.getColor("grey",100)};
`,P=l.default(C.LockIcon)`
  padding-right: 5px;
`,Q=l.default(E.IconButton)`
  background-color: transparent;
  margin-left: -3px;
  margin-right: 1px;
  color: ${({$isErrored:r})=>r?e.getColor("red",100):e.getColor("grey",100)};
`,U=M.default.forwardRef(({id:r,value:t,invalidValue:s,invalid:g,readOnly:a,placeholder:$,searchValue:d,removeLabel:m,onRemove:c,onSearchChange:v,onPaste:w,onFocus:I,lockedValues:i,"aria-labelledby":q,"aria-label":j},p)=>{const u=F.useTheme(),[x,L,h]=T.useBooleanState(),B=o=>v(o.target.value),z=()=>{d!==""||t.length===0||(x?c(t[t.length-1].code):L())};return f.useEffect(()=>{h()},[t,d]),D.useShortcut(K.Key.Backspace,z,p),n.jsxs(A,{$invalid:g,$readOnly:a,children:[t.map((o,S)=>n.jsxs(G,{title:o.label,$readOnly:a,$isLocked:i==null?void 0:i.includes(o.code),$isErrored:s.includes(o.code),$isSelected:S===t.length-1&&x,children:[!a&&!(i!=null&&i.includes(o.code))&&n.jsx(Q,{title:m,ghost:"borderless",size:"small",level:"tertiary",icon:n.jsx(R.CloseIcon,{color:s.includes(o.code)?u.color.red100:u.color.grey100}),onClick:()=>c(o.code),$isErrored:s.includes(o.code)}),(i==null?void 0:i.includes(o.code))&&n.jsx(P,{size:16}),n.jsx(H,{children:o.label})]},o.code)),n.jsxs(J,{children:[n.jsx(y,{type:"text",id:r,value:d,ref:p,placeholder:t.length===0?$:void 0,onChange:B,onPaste:w,onBlur:h,"aria-invalid":g,"aria-labelledby":q,"aria-label":j,readOnly:a,disabled:a,onFocus:I}),a&&n.jsx(N,{size:16})]})]})});exports.ChipInput=U;
