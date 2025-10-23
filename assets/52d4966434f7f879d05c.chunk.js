"use strict";(globalThis.webpackChunksuperset=globalThis.webpackChunksuperset||[]).push([[2246],{13410:(e,t,n)=>{n.d(t,{E:()=>o});var a=n(2445),i=n(81465),l=n(29645);const o=(0,i.I4)((e=>(0,a.Y)(l.Badge,{...e})))`
  ${({theme:e,color:t,count:n})=>`\n    & > sup,\n    & > sup.ant-badge-count {\n      box-shadow: none;\n      ${void 0!==n?`background: ${t||e.colorPrimary};`:""}\n    }\n  `}
`},35273:(e,t,n)=>{n.d(t,{A:()=>s});var a=n(2445),i=n(81465),l=n(8558),o=n(95018),r=n(7437);const s=function({warningMarkdown:e,size:t,marginRight:n}){const s=(0,i.DP)();return(0,a.Y)(o.m,{id:"warning-tooltip",title:(0,a.Y)(r.z,{source:e}),children:(0,a.Y)(l.F.WarningOutlined,{iconColor:s.colorWarning,iconSize:t,css:{marginRight:null!=n?n:2*s.sizeUnit}})})}},42323:(e,t,n)=>{n.d(t,{A:()=>l});var a=n(24002),i=n(24777);function l(e,t){const n=(0,a.useRef)(),[l,o]=(0,a.useState)(t);return(0,a.useEffect)((()=>{var t;n.current=null!=(t=n.current)?t:(0,i.Gq)(i.Hh.CommonResizableSidebarWidths,{}),n.current[e]&&o(n.current[e])}),[e]),[l,function(t){o(t),(0,i.SO)(i.Hh.CommonResizableSidebarWidths,{...n.current,[e]:t})}]}},73306:(e,t,n)=>{n.d(t,{U:()=>S});var a=n(2445),i=n(17437),l=n(81465),o=n(74098),r=n(8558),s=n(40105),d=n(24002),c=n(98250),h=n(95018),p=n(29645);const u=e=>i.AH`
  display: flex;
  font-size: ${e.fontSizeXL}px;
  font-weight: ${e.fontWeightStrong};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  & .dynamic-title-input {
    display: inline-block;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    padding: 0;
    color: ${e.colorText};
    background-color: ${e.colorBgContainer};

    &::placeholder {
      color: ${e.colorTextTertiary};
    }
  }

  & .input-sizer {
    position: absolute;
    left: -9999px;
    display: inline-block;
    white-space: pre;
  }
`,m=(0,d.memo)((({title:e,placeholder:t,onSave:n,canEdit:r,label:s})=>{const m=(0,l.DP)(),[g,b]=(0,d.useState)(!1),[f,v]=(0,d.useState)(!1),[x,$]=(0,d.useState)(e||""),{width:y,ref:S}=(0,c.uZ)(),{width:w,ref:z}=(0,c.uZ)({refreshMode:"debounce"});(0,d.useEffect)((()=>{$(e)}),[e]),(0,d.useEffect)((()=>{if(g&&null!=S&&S.current&&S.current.setSelectionRange){const{length:e}=S.current.value;S.current.setSelectionRange(e,e),S.current.scrollLeft=S.current.scrollWidth}}),[g]),(0,d.useLayoutEffect)((()=>{null!=S&&S.current&&(S.current.textContent=x||t)}),[x,t,S]),(0,d.useEffect)((()=>{var e;const t=null==(e=S.current)?void 0:e.input;t&&(t.scrollWidth>t.clientWidth?v(!0):v(!1))}),[y,w]);const U=(0,d.useCallback)((()=>{r&&!g&&b(!0)}),[r,g]),Y=(0,d.useCallback)((()=>{if(!r)return;const t=x.trim();$(t),e!==t&&n(t),b(!1)}),[r,x,n,e]),C=(0,d.useCallback)((e=>{r&&g&&$(e.target.value)}),[r,g]),T=(0,d.useCallback)((e=>{if(!r)return;e.preventDefault();const{activeElement:t}=document;t&&t instanceof HTMLElement&&t.blur()}),[r]);return(0,a.FD)("div",{css:u,ref:z,children:[(0,a.Y)(h.m,{id:"title-tooltip",title:f&&x&&!g?x:null,children:(0,a.Y)(p.Input,{variant:"borderless","aria-label":null!=s?s:(0,o.t)("Title"),className:"dynamic-title-input",value:x,onChange:C,onBlur:Y,onClick:U,onPressEnter:T,placeholder:t,css:i.AH`
              ${!r&&"&[disabled] {\n                  cursor: default;\n                }\n              "}
              font-size: ${m.fontSizeXL}px;
              transition: auto;
              ${y&&y>0&&i.AH`
                width: ${y}px;
              `}
            `,disabled:!r})}),(0,a.Y)("span",{ref:S,className:"input-sizer","aria-hidden":!0,tabIndex:-1})]})}));var g=n(28827),b=n(54569),f=n(88217);const v=e=>i.AH`
  width: ${8*e.sizeUnit}px;
  height: ${8*e.sizeUnit}px;
  padding: 0;
  border: 1px solid ${e.colorPrimary};

  &.ant-btn > span.anticon {
    line-height: 0;
    transition: inherit;
  }
`,x=e=>i.AH`
  display: flex;
  flex-direction: row;
  align-items: center;
  flex-wrap: nowrap;
  justify-content: space-between;
  background-color: ${e.colorBgContainer};
  height: ${16*e.sizeUnit}px;
  padding: 0 ${4*e.sizeUnit}px;

  .editable-title {
    overflow: hidden;

    & > input[type='button'],
    & > span {
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 100%;
      white-space: nowrap;
    }
  }

  span[role='button'] {
    display: flex;
    height: 100%;
  }

  .title-panel {
    display: flex;
    align-items: center;
    min-width: 0;
    margin-right: ${12*e.sizeUnit}px;
  }

  .right-button-panel {
    display: flex;
    align-items: center;
  }
`,$=e=>i.AH`
  display: flex;
  align-items: center;
  padding-left: ${2*e.sizeUnit}px;

  & .anticon-star {
    padding: 0 ${e.sizeUnit}px;

    &:first-of-type {
      padding-left: 0;
    }
  }
`,y=e=>i.AH`
  margin-left: ${2*e.sizeUnit}px;
`,S=({editableTitleProps:e,showTitlePanelItems:t,certificatiedBadgeProps:n,showFaveStar:i,faveStarProps:d,titlePanelAdditionalItems:c,rightPanelAdditionalItems:h,additionalActionsMenu:p,menuDropdownProps:u,showMenuDropdown:S=!0,tooltipProps:w})=>{const z=(0,l.DP)();return(0,a.FD)("div",{css:x,className:"header-with-actions",children:[(0,a.FD)("div",{className:"title-panel",children:[(0,a.Y)(m,{...e}),t&&(0,a.FD)("div",{css:$,children:[(null==n?void 0:n.certifiedBy)&&(0,a.Y)(b.T,{...n}),i&&(0,a.Y)(s.$,{...d}),c]})]}),(0,a.FD)("div",{className:"right-button-panel",children:[h,(0,a.Y)("div",{css:y,children:S&&(0,a.Y)(g.ms,{trigger:["click"],popupRender:()=>p,...u,children:(0,a.Y)(f.$,{css:v,buttonStyle:"tertiary","aria-label":(0,o.t)("Menu actions trigger"),tooltip:null==w?void 0:w.text,placement:null==w?void 0:w.placement,children:(0,a.Y)(r.F.EllipsisOutlined,{iconColor:z.colorPrimary,iconSize:"l"})})})})]})]})}},81574:(e,t,n)=>{n.d(t,{g:()=>c});var a=n(20249),i=n.n(a),l=n(2445),o=n(29645),r=n(17437),s=n(81465),d=n(95018);const c=({popupRender:e,tooltip:t,tooltipPlacement:n,children:a,...c})=>{const h=(0,s.DP)(),{type:p}=c,u=r.AH`
    ${(!p||"default"===p)&&".ant-dropdown-trigger {\n      position: relative;\n      &:before {\n        content: '';\n        position: absolute;\n        left: 0;\n        top: 0;\n        width: 1px;\n        height: 100%;\n      }\n      .anticon {\n        vertical-align: middle;\n      }\n    }"}
  `,m=(0,l.Y)(o.Dropdown.Button,{popupRender:e,...c,css:[u,r.AH`
          .ant-btn {
            height: 30px;
            box-shadow: none;
            font-size: ${h.fontSizeSM}px;
            font-weight: ${h.fontWeightStrong};
          }
        `],children:a});return t?(0,l.Y)(d.m,{placement:n,id:`${i()(t)}-tooltip`,title:t,children:m}):m}},93817:(e,t,n)=>{n.d(t,{A:()=>s});var a=n(2445),i=n(33149),l=n(81465),o=n(42323);const r=l.I4.div`
  position: absolute;
  height: 100%;

  :hover .sidebar-resizer::after {
    background-color: ${({theme:e})=>e.colorPrimary};
  }

  .sidebar-resizer {
    // @z-index-above-sticky-header (100) + 1 = 101
    z-index: 101;
  }

  .sidebar-resizer::after {
    display: block;
    content: '';
    width: 1px;
    height: 100%;
    margin: 0 auto;
  }
`,s=({id:e,initialWidth:t,minWidth:n,maxWidth:l,enable:s,children:d})=>{const[c,h]=(0,o.A)(e,t);return(0,a.FD)(a.FK,{children:[(0,a.Y)(r,{children:(0,a.Y)(i.c,{enable:{right:s},handleClasses:{right:"sidebar-resizer",bottom:"hidden",bottomRight:"hidden",bottomLeft:"hidden"},size:{width:c,height:"100%"},minWidth:n,maxWidth:l,onResizeStop:(e,t,n,a)=>h(c+a.width)})}),d(c)]})}},94083:(e,t,n)=>{n.d(t,{Ay:()=>S,Kt:()=>y,cs:()=>x});var a=n(2445),i=n(24002),l=n(74098),o=n(81465),r=n(59744),s=n(2801),d=n(54569),c=n(23195),h=n(9876),p=n(8558),u=n(9992),m=n(35273),g=n(64457),b=n(98244);const f=o.I4.div`
  ${({theme:e})=>`\n    .refresh {\n      display: flex;\n      align-items: center;\n      width: 30px;\n      margin-left: ${e.sizeUnit}px;\n      margin-top: ${5*e.sizeUnit}px;\n    }\n\n    .section {\n      display: flex;\n      flex-direction: row;\n      align-items: center;\n    }\n\n    .divider {\n      border-bottom: 1px solid ${e.colorSplit};\n      margin: 15px 0;\n    }\n\n    .table-length {\n      color: ${e.colorTextSecondary};\n    }\n\n    .select {\n      flex: 1;\n      max-width: calc(100% - ${e.sizeUnit+30}px)\n    }\n  `}
`,v=o.I4.span`
  align-items: center;
  display: flex;
  white-space: nowrap;

  svg,
  small {
    margin-right: ${({theme:e})=>e.sizeUnit}px;
  }
`,x=({table:e})=>{const{value:t,type:n,extra:i}=e;return(0,a.FD)(v,{title:t,children:["view"===n?(0,a.Y)(p.F.FunctionOutlined,{iconSize:"m"}):"materialized_view"===n?(0,a.Y)(p.F.ProfileOutlined,{iconSize:"m"}):(0,a.Y)(p.F.TableOutlined,{iconSize:"m"}),(null==i?void 0:i.certification)&&(0,a.Y)(d.T,{certifiedBy:i.certification.certified_by,details:i.certification.details,size:"l"}),(null==i?void 0:i.warning_markdown)&&(0,a.Y)(m.A,{warningMarkdown:i.warning_markdown,size:"l",marginRight:4}),t]})},$=({database:e,emptyState:t,formMode:n=!1,getDbList:o,handleError:d,isDatabaseSelectEnabled:p=!0,onDbChange:m,onCatalogChange:v,onSchemaChange:$,readOnly:y=!1,onEmptyResults:S,catalog:w,schema:z,sqlLabMode:U=!0,tableSelectMode:Y="single",tableValue:C,onTableSelectChange:T,customTableOptionLabelRenderer:I})=>{const{addSuccessToast:D}=(0,g.Yf)(),[A,E]=(0,i.useState)(w),[k,F]=(0,i.useState)(z),[_,P]=(0,i.useState)(void 0),{currentData:R,isFetching:L,refetch:N}=(0,b.ty)({dbId:null==e?void 0:e.id,catalog:A,schema:k,onSuccess:(e,t)=>{t&&D((0,l.t)("List updated"))},onError:e=>{(0,r.h4)(e).then((e=>{d((0,r.hi)((0,l.t)("There was an error loading the tables"),e))}))}}),M=(0,i.useMemo)((()=>R?R.options.map((e=>({value:e.value,label:I?I(e):(0,a.Y)(x,{table:e}),text:e.value}))):[]),[R,I]);(0,i.useEffect)((()=>{void 0===e&&(E(void 0),F(void 0),P(void 0))}),[e,Y]),(0,i.useEffect)((()=>{P("single"===Y?M.find((e=>e.value===C)):(null==M?void 0:M.filter((e=>e&&(null==C?void 0:C.includes(e.value)))))||[])}),[M,C,Y]);const B=(0,i.useMemo)((()=>(e,t)=>{const n=e.trim().toLowerCase(),{value:a}=t;return a.toLowerCase().includes(n)}),[]);return(0,a.FD)(f,{children:[(0,a.Y)(h.RA,{db:e,emptyState:t,formMode:n,getDbList:o,handleError:d,onDbChange:y?void 0:e=>{m&&m(e),E(void 0),F(void 0),P("single"===Y?void 0:[])},onEmptyResults:S,onCatalogChange:y?void 0:e=>{E(e),v&&v(e),F(void 0),P("single"===Y?void 0:[])},catalog:A,onSchemaChange:y?void 0:e=>{F(e),$&&$(e),P("single"===Y?void 0:[])},schema:k,sqlLabMode:U,isDatabaseSelectEnabled:p&&!y,readOnly:y}),U&&!n&&(0,a.Y)("div",{className:"divider"}),function(){const e=k&&!n&&y||!k,t=U?(0,a.Y)(c.l,{children:(0,l.t)("See table schema")}):(0,a.Y)(c.l,{children:(0,l.t)("Table")});return i=(0,a.Y)(s.A,{ariaLabel:(0,l.t)("Select table or type to search tables"),disabled:e,filterOption:B,header:t,labelInValue:!0,loading:L,name:"select-table",onChange:e=>{return t=e,void(k?null==T||T(Array.isArray(t)?t.map((e=>null==e?void 0:e.value)):null==t?void 0:t.value,A,k):P(t));var t},options:M,placeholder:(0,l.t)("Select table or type to search tables"),showSearch:!0,mode:Y,value:_,allowClear:"multiple"===Y,allowSelectAll:!1}),o=!y&&(0,a.Y)(u.A,{onClick:()=>N(),tooltipContent:(0,l.t)("Force refresh table list")}),(0,a.FD)("div",{className:"section",children:[(0,a.Y)("span",{className:"select",children:i}),(0,a.Y)("span",{className:"refresh",children:o})]});var i,o}()]})},y=e=>(0,a.Y)($,{tableSelectMode:"multiple",...e}),S=$},97972:(e,t,n)=>{n.r(t),n.d(t,{datasetReducer:()=>Oe,default:()=>je});var a=n(2445),i=n(24002),l=n(61574),o=n(79378),r=n(74098),s=n(75574),d=n(58561),c=n.n(d),h=n(91412);const p=(e,t)=>{const[n,a]=(0,i.useState)([]),l=t?encodeURIComponent(t):void 0,d=(0,i.useCallback)((async e=>{let t,n=[],i=0;for(;void 0===t||n.length<t;){const a=c().encode_uri({filters:e,page:i});try{const e=await o.A.get({endpoint:`/api/v1/dataset/?q=${a}`});({count:t}=e.json);const{json:{result:l}}=e;n=[...n,...l],i+=1}catch(e){(0,h.iB)((0,r.t)("There was an error fetching dataset")),s.A.error((0,r.t)("There was an error fetching dataset"),e)}}a(n)}),[]);(0,i.useEffect)((()=>{const n=[{col:"database",opr:"rel_o_m",value:null==e?void 0:e.id},{col:"schema",opr:"eq",value:l},{col:"sql",opr:"dataset_is_null_or_empty",value:!0}];t&&d(n)}),[null==e?void 0:e.id,t,l,d]);const p=(0,i.useMemo)((()=>null==n?void 0:n.map((e=>e.table_name))),[n]);return{datasets:n,datasetNames:p}};var u,m=n(73306),g=n(88217),b=n(8558),f=n(85600);!function(e){e[e.SelectDatabase=0]="SelectDatabase",e[e.SelectCatalog=1]="SelectCatalog",e[e.SelectSchema=2]="SelectSchema",e[e.SelectTable=3]="SelectTable",e[e.ChangeDataset=4]="ChangeDataset"}(u||(u={}));var v=n(81465),x=n(17437);const $=v.I4.div`
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  background-color: ${({theme:e})=>e.colorBgContainer};
`,y=v.I4.div`
  width: ${({theme:e,width:t})=>null!=t?t:80*e.sizeUnit}px;
  max-width: ${({theme:e,width:t})=>null!=t?t:80*e.sizeUnit}px;
  flex-direction: column;
  flex: 1 0 auto;
`,S=v.I4.div`
  display: flex;
  flex-direction: column;
  flex-grow: 1;
`,w=v.I4.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: row;
`,z=(0,v.I4)(w)`
  flex: 1 0 auto;
  position: relative;
`,U=(0,v.I4)(w)`
  flex: 1 0 auto;
  height: auto;
`,Y=(0,v.I4)(w)`
  flex: 0 0 auto;
  height: ${({theme:e})=>16*e.sizeUnit}px;
  z-index: 0;
`,C=v.I4.div`
  ${({theme:e})=>`\n  flex: 0 0 auto;\n  display: flex;\n  align-items: center;\n  height: ${16*e.sizeUnit}px;\n  border-bottom: 1px solid ${e.colorBorder};\n\n  .header-with-actions {\n    height: ${15.5*e.sizeUnit}px;\n  }\n  `}
`,T=v.I4.div`
  ${({theme:e})=>`\n  margin: ${4*e.sizeUnit}px;\n  font-size: ${e.fontSizeXL}px;\n  font-weight: ${e.fontWeightStrong};\n  `}
`,I=v.I4.div`
  ${({theme:e})=>`\n  height: 100%;\n  border-right: 1px solid ${e.colorBorderSecondary};\n  `}
`,D=v.I4.div`
  width: 100%;
  position: relative;
`,A=v.I4.div`
  ${({theme:e})=>`\n  border-left: 1px solid ${e.colorBorderSecondary};\n  color: ${e.colorSuccess};\n  `}
`,E=v.I4.div`
  ${({theme:e})=>`\n  height: ${16*e.sizeUnit}px;\n  width: 100%;\n  border-top: 1px solid ${e.colorBorderSecondary};\n  border-bottom: 1px solid ${e.colorBorderSecondary};\n  color: ${e.colorInfo};\n  border-top: ${e.sizeUnit/4}px solid\n    ${e.colorBorderSecondary};\n  padding: ${4*e.sizeUnit}px;\n  display: flex;\n  justify-content: flex-end;\n  background-color: ${e.colorBgContainer};\n  z-index: ${e.zIndexPopupBase}\n  `}
`,k=v.I4.div`
  .ant-btn {
    span {
      margin-right: 0;
    }

    &:disabled {
      svg {
        color: ${({theme:e})=>e.colorIconHover};
      }
    }
  }
`,F=e=>x.AH`
  width: ${21.5*e.sizeUnit}px;

  &:disabled {
    background-color: ${e.colorBgContainerDisabled};
    color: ${e.colorTextDisabled};
  }
`,_=(0,r.t)("New dataset"),P={text:(0,r.t)("Select a database table and create dataset"),placement:"bottomRight"},R=()=>(0,a.FD)(g.$,{buttonStyle:"primary",tooltip:null==P?void 0:P.text,placement:null==P?void 0:P.placement,disabled:!0,css:F,children:[(0,a.Y)(b.F.SaveOutlined,{iconSize:"m"}),(0,r.t)("Save")]}),L=()=>(0,a.Y)(f.W1,{items:[{key:"settings",label:(0,r.t)("Settings")},{key:"delete",label:(0,r.t)("Delete")}]});function N({setDataset:e,title:t=_,editing:n=!1}){const i={title:null!=t?t:_,placeholder:_,onSave:t=>{e({type:u.ChangeDataset,payload:{name:"dataset_name",value:t}})},canEdit:!1,label:(0,r.t)("dataset name")};return(0,a.Y)(k,{children:n?(0,a.Y)(m.U,{editableTitleProps:i,showTitlePanelItems:!1,showFaveStar:!1,faveStarProps:{itemId:1,saveFaveStar:()=>{}},titlePanelAdditionalItems:(0,a.Y)(a.FK,{}),rightPanelAdditionalItems:R(),additionalActionsMenu:L(),menuDropdownProps:{disabled:!0},tooltipProps:P}):(0,a.Y)(T,{children:t||_})})}var M=n(13410),B=n(21325);const O=(0,v.I4)(B.Ay)`
  ${({theme:e})=>`\n  margin-top: ${8.5*e.sizeUnit}px;\n  padding-left: ${4*e.sizeUnit}px;\n  padding-right: ${4*e.sizeUnit}px;\n\n  .ant-tabs-top > .ant-tabs-nav::before {\n    width: ${50*e.sizeUnit}px;\n  }\n  `}
`,W=v.I4.div`
  ${({theme:e})=>`\n  .ant-badge {\n    width: ${8*e.sizeUnit}px;\n    margin-left: ${2.5*e.sizeUnit}px;\n  }\n  `}
`,j={USAGE_TEXT:(0,r.t)("Usage"),COLUMNS_TEXT:(0,r.t)("Columns"),METRICS_TEXT:(0,r.t)("Metrics")},H=({id:e})=>{const{usageCount:t}=(e=>{const[t,n]=(0,i.useState)(0),a=(0,i.useCallback)((()=>o.A.get({endpoint:`/api/v1/dataset/${e}/related_objects`}).then((({json:e})=>{n(null==e?void 0:e.charts.count)})).catch((e=>{(0,h.iB)((0,r.t)("There was an error fetching dataset's related objects")),s.A.error(e)}))),[e]);return(0,i.useEffect)((()=>{e&&a()}),[e,a]),{usageCount:t}})(e),n=(0,a.FD)(W,{children:[(0,a.Y)("span",{children:j.USAGE_TEXT}),t>0&&(0,a.Y)(M.E,{count:t})]}),l=[{key:"COLUMNS",label:j.COLUMNS_TEXT,children:null},{key:"METRICS",label:j.METRICS_TEXT,children:null},{key:"USAGE",label:n,children:null}];return(0,a.Y)(O,{moreIcon:null,items:l})};var q=n(31296),K=n(94185),X=n(56196),G=n(18009),Q=n(80711),V=n(71519);const Z=v.I4.div`
  padding: ${({theme:e})=>8*e.sizeUnit}px
    ${({theme:e})=>6*e.sizeUnit}px;

  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
`,J=(0,v.I4)(Q.p)`
  max-width: 50%;

  p {
    width: ${({theme:e})=>115*e.sizeUnit}px;
  }
`,ee=(0,r.t)("Datasets can be created from database tables or SQL queries. Select a database table to the left or "),te=(0,r.t)("create dataset from SQL query"),ne=(0,r.t)(" to open SQL Lab. From there you can save the query as a dataset."),ae=(0,r.t)("Select dataset source"),ie=(0,r.t)("No table columns"),le=(0,r.t)("This database table does not contain any data. Please select a different table."),oe=(0,r.t)("An Error Occurred"),re=(0,r.t)("Unable to load columns for the selected table. Please select a different table."),se=e=>{const{hasError:t,tableName:n,hasColumns:i}=e;let l="empty-dataset.svg",o=ae,r=(0,a.FD)(a.FK,{children:[ee,(0,a.Y)(V.N_,{to:"/sqllab",children:(0,a.Y)("span",{role:"button",tabIndex:0,children:te})}),ne]});return t?(o=oe,r=(0,a.Y)(a.FK,{children:re}),l=void 0):n&&!i&&(l="no-columns.svg",o=ie,r=(0,a.Y)(a.FK,{children:le})),(0,a.Y)(Z,{children:(0,a.Y)(J,{image:l,size:"large",title:o,description:r})})};var de;!function(e){e.ABSOLUTE="absolute",e.RELATIVE="relative"}(de||(de={}));const ce=v.I4.div`
  ${({theme:e,position:t})=>`\n  position: ${t};\n  margin: ${4*e.sizeUnit}px\n    ${3*e.sizeUnit}px\n    ${3*e.sizeUnit}px\n    ${6*e.sizeUnit}px;\n  font-size: ${6*e.sizeUnit}px;\n  font-weight: ${e.fontWeightStrong};\n  padding-bottom: ${3*e.sizeUnit}px;\n\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n\n  .anticon:first-of-type {\n    margin-right: ${2*e.sizeUnit}px;\n    vertical-align: text-top;\n  }\n\n  `}
`,he=v.I4.div`
  ${({theme:e})=>`\n  margin-left: ${6*e.sizeUnit}px;\n  margin-bottom: ${3*e.sizeUnit}px;\n  font-weight: ${e.fontWeightStrong};\n  `}
`,pe=v.I4.div`
  ${({theme:e})=>`\n  padding: ${8*e.sizeUnit}px\n    ${6*e.sizeUnit}px;\n  box-sizing: border-box;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  height: 100%;\n  position: absolute;\n  top: 0;\n  bottom: 0;\n  left: 0;\n  right: 0;\n  `}
`,ue=v.I4.div`
  ${({theme:e})=>`\n  max-width: 50%;\n  width: 200px;\n\n  .ant-image {\n    width: 120px;\n    margin-left: 40px;\n  }\n\n  div {\n    width: 100%;\n    margin-top: ${3*e.sizeUnit}px;\n    text-align: center;\n    font-weight: ${e.fontWeightNormal};\n    font-size: ${e.fontSizeLG}px;\n    color: ${e.colorTextSecondary};\n  }\n  `}
`,me=v.I4.div`
  ${({theme:e})=>`\n  position: relative;\n  margin: ${3*e.sizeUnit}px;\n  margin-left: ${6*e.sizeUnit}px;\n  height: calc(100% - ${60*e.sizeUnit}px);\n  overflow: auto;\n  `}
`,ge=v.I4.div`
  ${({theme:e})=>`\n  position: relative;\n  margin: ${3*e.sizeUnit}px;\n  margin-left: ${6*e.sizeUnit}px;\n  height: calc(100% - ${30*e.sizeUnit}px);\n  overflow: auto;\n  `}
`,be=v.I4.div`
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  right: 0;
`,fe=(0,v.I4)(K.F)`
  ${({theme:e})=>`\n  border: 1px solid ${e.colorInfoText};\n  padding: ${4*e.sizeUnit}px;\n  margin: ${6*e.sizeUnit}px ${6*e.sizeUnit}px\n    ${8*e.sizeUnit}px;\n  .view-dataset-button {\n    position: absolute;\n    top: ${4*e.sizeUnit}px;\n    right: ${4*e.sizeUnit}px;\n\n    &:hover {\n      color: ${e.colorPrimary};\n      text-decoration: underline;\n    }\n  }\n  `}
`,ve=(0,r.t)("Refreshing columns"),xe=(0,r.t)("Table columns"),$e=["5","10","15","25"],ye=[{title:"Column Name",dataIndex:"name",key:"name",sorter:(e,t)=>e.name.localeCompare(t.name)},{title:"Datatype",dataIndex:"type",key:"type",width:"100px",sorter:(e,t)=>e.name.localeCompare(t.name)}],Se=(0,r.t)("This table already has a dataset associated with it. You can only associate one dataset with a table.\n"),we=(0,r.t)("View Dataset"),ze=({tableName:e,columnList:t,loading:n,hasError:i,datasets:l})=>{const o=Boolean((null==t?void 0:t.length)>0),s=null==l?void 0:l.map((e=>e.table_name)),d=null==l?void 0:l.find((t=>t.table_name===e));let c,h;return n&&(h=(0,a.Y)(pe,{children:(0,a.FD)(ue,{children:[(0,a.Y)(X.R,{position:"inline-centered"}),(0,a.Y)("div",{children:ve})]})})),n||(c=!n&&e&&o&&!i?(0,a.FD)(a.FK,{children:[(0,a.Y)(he,{children:xe}),d?(0,a.Y)(me,{children:(0,a.Y)(be,{children:(0,a.Y)(G.Ay,{loading:n,size:G.QS.Small,columns:ye,data:t,pageSizeOptions:$e,defaultPageSize:25})})}):(0,a.Y)(ge,{children:(0,a.Y)(be,{children:(0,a.Y)(G.Ay,{loading:n,size:G.QS.Small,columns:ye,data:t,pageSizeOptions:$e,defaultPageSize:25})})})]}):(0,a.Y)(se,{hasColumns:o,hasError:i,tableName:e})),(0,a.FD)(a.FK,{children:[e&&(0,a.FD)(a.FK,{children:[(null==s?void 0:s.includes(e))&&(p=d,(0,a.Y)(fe,{closable:!1,type:"info",showIcon:!0,message:(0,r.t)("This table already has a dataset"),description:(0,a.FD)(a.FK,{children:[Se,(0,a.Y)("span",{role:"button",onClick:()=>{window.open(null==p?void 0:p.explore_url,"_blank","noreferrer noopener popup=false")},tabIndex:0,className:"view-dataset-button",children:we})]})})),(0,a.FD)(ce,{position:!n&&o?de.RELATIVE:de.ABSOLUTE,title:e||"",children:[(0,a.Y)(b.F.InsertRowAboveOutlined,{}),e]})]}),c,h]});var p},Ue=({tableName:e,dbId:t,catalog:n,schema:l,setHasColumns:d,datasets:c})=>{const[p,u]=(0,i.useState)([]),[m,g]=(0,i.useState)(!1),[b,f]=(0,i.useState)(!1),v=(0,i.useRef)(e);return(0,i.useEffect)((()=>{v.current=e,e&&l&&t&&(async e=>{const{dbId:t,tableName:a,schema:i}=e;g(!0),null==d||d(!1);const l=`/api/v1/database/${t}/table_metadata/${(0,q.zJ)({name:a,catalog:n,schema:i})}`;try{const e=await o.A.get({endpoint:l});if((e=>{let t=!0;if("string"!=typeof(null==e?void 0:e.name)&&(t=!1),t&&!Array.isArray(e.columns)&&(t=!1),t&&e.columns.length>0){const n=e.columns.some(((e,t)=>{const n=(e=>{let t=!0;const n="The object provided to isITableColumn does match the interface.";return"string"!=typeof(null==e?void 0:e.name)&&(t=!1,console.error(`${n} The property 'name' is required and must be a string`)),t&&"string"!=typeof(null==e?void 0:e.type)&&(t=!1,console.error(`${n} The property 'type' is required and must be a string`)),t})(e);return n||console.error(`The provided object does not match the IDatabaseTable interface. columns[${t}] is invalid and does not match the ITableColumn interface`),!n}));t=!n}return t})(null==e?void 0:e.json)){const t=e.json;t.name===v.current&&(u(t.columns),null==d||d(t.columns.length>0),f(!1))}else u([]),null==d||d(!1),f(!0),(0,h.iB)((0,r.t)("The API response from %s does not match the IDatabaseTable interface.",l)),s.A.error((0,r.t)("The API response from %s does not match the IDatabaseTable interface.",l))}catch(e){u([]),null==d||d(!1),f(!0)}finally{g(!1)}})({tableName:e,dbId:t,schema:l})}),[e,t,l]),(0,a.Y)(ze,{columnList:p,hasError:b,loading:m,tableName:e,datasets:c})};var Ye=n(94083),Ce=n(64457),Te=n(24777),Ie=n(42566);const De=v.I4.div`
  ${({theme:e})=>`\n    padding: ${4*e.sizeUnit}px;\n    height: 100%;\n    background-color: ${e.colorBgContainer};\n    position: relative;\n    .emptystate {\n      height: auto;\n      margin-top: ${17.5*e.sizeUnit}px;\n    }\n    .section-title {\n      margin-top: ${5.5*e.sizeUnit}px;\n      margin-bottom: ${11*e.sizeUnit}px;\n      font-weight: ${e.fontWeightStrong};\n    }\n    .table-title {\n      margin-top: ${11*e.sizeUnit}px;\n      margin-bottom: ${6*e.sizeUnit}px;\n      font-weight: ${e.fontWeightStrong};\n    }\n    .options-list {\n      overflow: auto;\n      position: absolute;\n      bottom: 0;\n      top: ${92.25*e.sizeUnit}px;\n      left: ${3.25*e.sizeUnit}px;\n      right: 0;\n\n      .no-scrollbar {\n        margin-right: ${4*e.sizeUnit}px;\n      }\n\n      .options {\n        cursor: pointer;\n        padding: ${1.75*e.sizeUnit}px;\n        border-radius: ${e.borderRadius}px;\n        :hover {\n          background-color: ${e.colorFillTertiary}\n        }\n      }\n\n      .options-highlighted {\n        cursor: pointer;\n        padding: ${1.75*e.sizeUnit}px;\n        border-radius: ${e.borderRadius}px;\n        background-color: ${e.colorPrimaryText};\n        color: ${e.colorTextLightSolid};\n      }\n\n      .options, .options-highlighted {\n        display: flex;\n        align-items: center;\n        justify-content: space-between;\n      }\n    }\n    form > span[aria-label="refresh"] {\n      position: absolute;\n      top: ${69*e.sizeUnit}px;\n      left: ${42.75*e.sizeUnit}px;\n      font-size: ${4.25*e.sizeUnit}px;\n    }\n    .table-form {\n      margin-bottom: ${8*e.sizeUnit}px;\n    }\n    .loading-container {\n      position: absolute;\n      top: ${89.75*e.sizeUnit}px;\n      left: 0;\n      right: 0;\n      text-align: center;\n      img {\n        width: ${20*e.sizeUnit}px;\n        margin-bottom: ${2.5*e.sizeUnit}px;\n      }\n      p {\n        color: ${e.colorTextSecondary};\n      }\n    }\n`}
`;function Ae({setDataset:e,dataset:t,datasetNames:n}){const{addDangerToast:l}=(0,Ce.Yf)(),o=(0,i.useCallback)((t=>{e({type:u.SelectDatabase,payload:{db:t}})}),[e]);(0,i.useEffect)((()=>{const e=(0,Te.Gq)(Te.Hh.Database,null);e&&o(e)}),[o]);const s=(0,i.useCallback)((e=>(0,a.Y)(Ye.cs,{table:null!=n&&n.includes(e.value)?{...e,extra:{warning_markdown:(0,r.t)("This table already has a dataset")}}:e})),[n]);return(0,a.Y)(De,{children:(0,a.Y)(Ye.Ay,{database:null==t?void 0:t.db,handleError:l,emptyState:(0,a.Y)(Q.p,{image:"empty.svg",title:(0,r.t)("No databases available"),description:(0,a.FD)("span",{children:[(0,r.t)("Manage your databases")," ",(0,a.Y)(Ie.o.Link,{href:"/databaseview/list",children:(0,r.t)("here")})]}),size:"small"}),onDbChange:o,onCatalogChange:t=>{t&&e({type:u.SelectCatalog,payload:{name:"catalog",value:t}})},onSchemaChange:t=>{t&&e({type:u.SelectSchema,payload:{name:"schema",value:t}})},onTableSelectChange:t=>{e({type:u.SelectTable,payload:{name:"table_name",value:t}})},sqlLabMode:!1,customTableOptionLabelRenderer:s,...(null==t?void 0:t.catalog)&&{catalog:t.catalog},...(null==t?void 0:t.schema)&&{schema:t.schema}})})}var Ee=n(76576),ke=n(81574),Fe=n(86784),_e=n(25875),Pe=n(50816);const Re=["db","schema","table_name"],Le=[Pe.ci,Pe.q0,Pe.ar,Pe.R2],Ne=(0,Ce.Ay)((function({datasetObject:e,addDangerToast:t,hasColumns:n=!1,datasets:i}){const o=(0,l.W6)(),s=(0,v.DP)(),{createResource:d}=(0,Fe.fn)("dataset",(0,r.t)("dataset"),t),c=(0,r.t)("Select a database table."),h=(t=!0)=>{if(e){var n;const a={database:null==(n=e.db)?void 0:n.id,catalog:e.catalog,schema:e.schema,table_name:e.table_name};d(a).then((n=>{n&&"number"==typeof n&&((0,_e.logEvent)(Pe.oA,e),t?o.push(`/chart/add/?dataset=${e.table_name}`):o.push("/tablemodelview/list/"))}))}},p=(0,r.t)("Create and explore dataset"),u=(0,r.t)("Create dataset"),m=!(null!=e&&e.table_name)||!n||(null==i?void 0:i.includes(null==e?void 0:e.table_name)),x=(0,a.Y)(f.W1,{items:[{key:"create-only",onClick:()=>{h(!1)},label:u}]});return(0,a.FD)(Ee.s,{align:"center",justify:"flex-end",gap:"8px",children:[(0,a.Y)(g.$,{buttonStyle:"secondary",onClick:()=>{if(e){const t=(e=>{let t=0;const n=Object.keys(e).reduce(((n,a)=>(Re.includes(a)&&e[a]&&(t+=1),t)),0);return Le[n]})(e);(0,_e.logEvent)(t,e)}else(0,_e.logEvent)(Pe.ci,{});o.goBack()},children:(0,r.t)("Cancel")}),(0,a.Y)(ke.g,{type:"primary",disabled:m,tooltip:null!=e&&e.table_name?void 0:c,onClick:()=>h(!0),popupRender:()=>x,icon:(0,a.Y)(b.F.DownOutlined,{iconSize:"xs",iconColor:s.colorTextLightSolid}),trigger:["click"],children:p})]})}));var Me=n(93817);function Be({header:e,leftPanel:t,datasetPanel:n,rightPanel:i,footer:l}){const o=(0,v.DP)();return(0,a.FD)($,{children:[e&&(0,a.Y)(C,{children:e}),(0,a.FD)(z,{children:[t&&(0,a.Y)(Me.A,{id:"dataset",initialWidth:80*o.sizeUnit,minWidth:80*o.sizeUnit,enable:!0,children:e=>(0,a.Y)(y,{width:e,children:(0,a.Y)(I,{children:t})})}),(0,a.FD)(S,{children:[(0,a.FD)(U,{children:[n&&(0,a.Y)(D,{children:n}),i&&(0,a.Y)(A,{children:i})]}),(0,a.Y)(Y,{children:l&&(0,a.Y)(E,{children:l})})]})]})]})}function Oe(e,t){const n={...e||{}};switch(t.type){case u.SelectDatabase:return{...n,...t.payload,catalog:null,schema:null,table_name:null};case u.SelectCatalog:return{...n,[t.payload.name]:t.payload.value,schema:null,table_name:null};case u.SelectSchema:return{...n,[t.payload.name]:t.payload.value,table_name:null};case u.SelectTable:return{...n,[t.payload.name]:t.payload.value};case u.ChangeDataset:return{...n,[t.payload.name]:t.payload.value};default:return null}}const We="/tablemodelview/list/?pageIndex=0&sortColumn=changed_on_delta_humanized&sortOrder=desc";function je(){const[e,t]=(0,i.useReducer)(Oe,null),[n,o]=(0,i.useState)(!1),[r,s]=(0,i.useState)(!1),{datasets:d,datasetNames:c}=p(null==e?void 0:e.db,null==e?void 0:e.schema),{datasetId:h}=(0,l.g)();return(0,i.useEffect)((()=>{Number.isNaN(parseInt(h,10))||s(!0)}),[h]),(0,a.Y)(Be,{header:(0,a.Y)(N,{setDataset:t,title:null==e?void 0:e.table_name}),leftPanel:r?null:(0,a.Y)(Ae,{setDataset:t,dataset:e,datasetNames:c}),datasetPanel:r?(0,a.Y)(H,{id:h}):(0,a.Y)(Ue,{tableName:null==e?void 0:e.table_name,dbId:null==e||null==(u=e.db)?void 0:u.id,catalog:null==e?void 0:e.catalog,schema:null==e?void 0:e.schema,setHasColumns:o,datasets:d}),footer:(0,a.Y)(Ne,{url:We,datasetObject:e,hasColumns:n,datasets:c})});var u}}}]);