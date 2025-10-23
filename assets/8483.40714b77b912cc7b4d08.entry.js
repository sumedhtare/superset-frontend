(globalThis.webpackChunksuperset=globalThis.webpackChunksuperset||[]).push([[8483],{9603:()=>{},18315:(e,t,a)=>{"use strict";a.d(t,{FA:()=>c,Ik:()=>u,dH:()=>h,iQ:()=>i,un:()=>d});var o=a(79378),s=a(58561),l=a.n(s),n=a(47068);const r=Object.freeze(["dashboard","chart","saved_query"]),i=Object.freeze({DASHBOARD:"dashboard",CHART:"chart",QUERY:"saved_query"});function c(e,t,a){o.A.get({endpoint:`/api/v1/tag/${e}`}).then((({json:e})=>t(e.result))).catch((e=>a(e)))}function d({objectType:e,objectId:t},a,s){if(void 0===e||void 0===t)throw new Error("Need to specify objectType and objectId");if(!r.includes(e))throw new Error(`objectType ${e} is invalid`);o.A.get({endpoint:`/api/v1/${e}/${t}`}).then((({json:e})=>a(e.result.tags.filter((e=>e.type===n.U.Custom))))).catch((e=>s(e)))}function h(e,t,a){const s=e.map((e=>e.name));o.A.delete({endpoint:`/api/v1/tag/?q=${l().encode(s)}`}).then((({json:e})=>e.message?t(e.message):t("Successfully Deleted Tag"))).catch((e=>{const t=e.message;return a(t||"Error Deleting Tag")}))}function u({tagIds:e=[],types:t},a,s){let l=`/api/v1/tag/get_objects/?tagIds=${e}`;t&&(l+=`&types=${t}`),o.A.get({endpoint:l}).then((({json:e})=>a(e.result))).catch((e=>s(e)))}},39046:(e,t,a)=>{"use strict";a.d(t,{$:()=>r});var o=a(2445),s=a(24002),l=a(75574);const n=a(81465).I4.div`
  background-image: url(${({src:e})=>e});
  background-size: cover;
  background-position: center ${({position:e})=>e};
  display: inline-block;
  height: calc(100% - 1px);
  width: calc(100% - 2px);
  margin: 1px 1px 0 1px;
`;function r({src:e,fallback:t,isLoading:a,position:r,...i}){const[c,d]=(0,s.useState)(t);return(0,s.useEffect)((()=>(e&&fetch(e).then((e=>e.blob())).then((e=>{if(/image/.test(e.type)){const t=URL.createObjectURL(e);d(t)}})).catch((e=>{l.A.error(e),d(t)})),()=>{d(t)})),[e,t]),(0,o.Y)(n,{src:a?t:c,...i,position:r})}},39402:(e,t,a)=>{"use strict";a.d(t,{A:()=>r});var o=a(2445),s=a(17437),l=a(24002),n=a(95018);function r(e){const{id:t,label:a,colors:r}=e,[i,c]=(0,l.useState)(!1),d=(0,l.useRef)(null),h=(0,l.useRef)(null),u=()=>r.map(((e,a)=>(0,o.Y)("span",{css:t=>s.AH`
          padding-left: ${t.sizeUnit/2}px;
          :before {
            content: '';
            display: inline-block;
            background-color: ${e};
            border: 1px solid ${"white"===e?"black":e};
            width: 9px;
            height: 10px;
          }
        `},`${t}-${a}`)));return(0,o.Y)(n.m,{"data-testid":"tooltip",overlayClassName:"color-scheme-tooltip",title:()=>(0,o.FD)(o.FK,{children:[(0,o.Y)("span",{children:a}),(0,o.Y)("div",{children:u()})]}),open:i,children:(0,o.FD)("span",{className:"color-scheme-option",onMouseEnter:()=>{const e=d.current,t=h.current;e&&t&&(e.scrollWidth>e.offsetWidth||e.scrollHeight>e.offsetHeight||t.scrollWidth>t.offsetWidth||t.scrollHeight>t.offsetHeight)&&c(!0)},onMouseLeave:()=>{c(!1)},css:s.AH`
          display: flex;
          align-items: center;
          justify-content: flex-start;
        `,children:[(0,o.Y)("span",{className:"color-scheme-label",ref:d,css:e=>s.AH`
            min-width: 125px;
            padding-right: ${2*e.sizeUnit}px;
            text-overflow: ellipsis;
            overflow: hidden;
            white-space: nowrap;
          `,children:a}),(0,o.Y)("span",{ref:h,css:e=>s.AH`
            flex: 100%;
            text-overflow: ellipsis;
            overflow: hidden;
            white-space: nowrap;
            padding-right: ${e.sizeUnit}px;
          `,children:u()})]})},t)}},40105:(e,t,a)=>{"use strict";a.d(t,{$:()=>h});var o=a(2445),s=a(24002),l=a(74098),n=a(17437),r=a(81465),i=a(8558),c=a(95018);const d=r.I4.a`
  ${({theme:e})=>n.AH`
    font-size: ${e.fontSizeXL}px;
    display: flex;
    padding: 0 0 0 ${2*e.sizeUnit}px;
  `};
`,h=({itemId:e,isStarred:t,showTooltip:a,saveFaveStar:n,fetchFaveStar:h})=>{const u=(0,r.DP)();(0,s.useEffect)((()=>{null==h||h(e)}),[h,e]);const p=(0,s.useCallback)((a=>{a.preventDefault(),n(e,!!t)}),[t,e,n]),m=(0,o.Y)(d,{href:"#",onClick:p,className:"fave-unfave-icon",role:"button",children:t?(0,o.Y)(i.F.StarFilled,{"aria-label":"starred",iconSize:"l",iconColor:u.colorWarning,name:"favorite-selected"}):(0,o.Y)(i.F.StarOutlined,{"aria-label":"unstarred",iconSize:"l",iconColor:u.colorTextTertiary,name:"favorite-unselected"})});return a?(0,o.Y)(c.m,{id:"fave-unfave-tooltip",title:(0,l.t)("Click to favorite/unfavorite"),children:m}):m}},40815:(e,t,a)=>{"use strict";a.d(t,{x:()=>i});var o=a(2445),s=a(8558),l=a(74098),n=a(81465),r=a(27509);const i=({isPublished:e,onClick:t})=>{const a=(0,n.DP)(),i=e?(0,l.t)("Published"):(0,l.t)("Draft"),c=e?(0,o.Y)(s.F.CheckCircleOutlined,{iconSize:"s",iconColor:a.colorSuccess}):(0,o.Y)(s.F.MinusCircleOutlined,{iconSize:"s",iconColor:a.colorPrimary}),d=e?"success":"primary";return(0,o.Y)(r.JU,{type:d,icon:c,onClick:t,style:{color:e?a.colorSuccessText:a.colorPrimaryText},children:i})}},47068:(e,t,a)=>{"use strict";var o;a.d(t,{U:()=>o}),function(e){e[e.Custom=1]="Custom",e[e.Type=2]="Type",e[e.Owner=3]="Owner",e[e.FavoritedBy=4]="FavoritedBy"}(o||(o={}))},50178:(e,t,a)=>{"use strict";a.d(t,{Gk:()=>i,xQ:()=>g,IQ:()=>y});var o=a(2445),s=a(81465),l=a(17437),n=a(5250);const r=s.I4.div`
  ${({theme:e,bottomSpacing:t})=>l.AH`
    flex: 1;
    margin-top: 0px;
    margin-bottom: ${t?4*e.sizeUnit:0}px;

    .control-label {
      margin-top: ${e.sizeUnit}px;
      margin-bottom: ${2*e.sizeUnit}px;
      color: ${e.colorText};
      font-size: ${e.fontSize}px;
    }

    .required {
      margin-left: ${e.sizeUnit/2}px;
      color: ${e.colorError};
    }

    .helper {
      display: block;
      color: ${e.colorTextTertiary};
      font-size: ${e.fontSizeSM}px;
      padding: ${e.sizeUnit}px 0;
      text-align: left;
    }

    .error {
      color: ${e.colorError};
      font-size: ${e.fontSizeSM}px;
      margin-top: ${e.sizeUnit}px;
    }

    .input-container {
      display: flex;
      align-items: center;

      > div {
        width: 100%;
      }

      label {
        display: flex;
        margin-right: ${2*e.sizeUnit}px;
      }

      i {
        margin: 0 ${e.sizeUnit}px;
      }
    }

    input,
    textarea {
      flex: 1 1 auto;
    }

    input[disabled] {
      color: ${e.colorTextDisabled};
    }

    textarea {
      resize: vertical;
    }

    input::placeholder,
    textarea::placeholder {
      color: ${e.colorTextPlaceholder};
    }

    textarea,
    input[type='text'],
    input[type='number'] {
      padding: ${e.sizeUnit}px ${2*e.sizeUnit}px;
      border-style: none;
      border: 1px solid ${e.colorBorder};
      border-radius: ${e.borderRadius}px;

      &[name='description'] {
        flex: 1 1 auto;
      }
    }
  `}
`;function i({label:e,required:t=!1,tooltip:a,error:s,helperText:l,bottomSpacing:i=!0,children:c,testId:d,validateStatus:h,hasFeedback:u=!1}){return(0,o.FD)(r,{bottomSpacing:i,children:[(0,o.FD)("div",{className:"control-label",children:[e,a&&(0,o.Y)(n.I,{tooltip:a}),t&&(0,o.Y)("span",{className:"required",children:"*"})]}),(0,o.Y)("div",{className:"input-container",children:c}),l&&(0,o.Y)("div",{className:"helper",children:l}),s&&(0,o.Y)("div",{className:"error",children:s})]})}s.I4.div`
  ${({theme:e})=>`\n    padding: ${2*e.sizeUnit}px 0;\n  `}
`;var c=a(74098),d=a(97163),h=a(76576),u=a(56196),p=a(51692);const m=500,b=(0,s.I4)(d.aF)`
  .ant-modal-body {
    max-height: 60vh;
    height: auto;
    overflow-y: auto;
    padding: 0;
  }

  .ant-modal-header {
    padding: ${({theme:e})=>3*e.sizeUnit}px
      ${({theme:e})=>4*e.sizeUnit}px
      ${({theme:e})=>3*e.sizeUnit}px;
    margin-bottom: 0;
    border-bottom: 1px solid ${({theme:e})=>e.colorBorder};
  }

  .ant-modal-footer {
    height: ${({theme:e})=>16.25*e.sizeUnit}px;
  }

  .control-label {
    margin-top: ${({theme:e})=>e.sizeUnit}px;
  }

  /* Remove top margin from collapse component */
  .ant-collapse {
    border: none;

    > .ant-collapse-item:first-child {
      border-top: none;
    }

    /* Remove margin from collapse headers */
    .ant-collapse-header {
      padding-bottom: 0 !important;

      /* Remove margin from the CollapseLabelInModal component */
      > div {
        margin-bottom: 0;
      }
    }
  }

  /* Ensure collapse sections have proper padding */
  .ant-collapse-content-box {
    padding: ${({theme:e})=>4*e.sizeUnit}px;
  }
`;function g({width:e=m,title:t,icon:a,show:s,onHide:l,onSave:n,saveDisabled:r=!1,saveLoading:i=!1,saveText:d,cancelText:g,errorTooltip:f,children:v,isEditMode:y=!1,centered:S=!0,destroyOnClose:C=!0,maskClosable:x=!1,wrapProps:w,contentLoading:T=!1}){const Y=d||(y?(0,c.t)("Save"):(0,c.t)("Add"));return(0,o.Y)(b,{disablePrimaryButton:r||i||T,primaryButtonLoading:i,primaryTooltipMessage:f,onHandledPrimaryAction:n,onHide:l,primaryButtonName:Y,show:s,width:`${e}px`,wrapProps:w,title:a?(0,o.Y)(p.r,{isEditMode:y,title:t}):t,children:T?(0,o.Y)(h.s,{justify:"center",align:"center",style:{minHeight:200},children:(0,o.Y)(u.R,{})}):v})}var f=a(24002),v=a(19187);function y({sections:e,onValidationChange:t}){const a=(0,f.useMemo)((()=>e.reduce(((e,t)=>(e[t.key]={hasErrors:!1,errors:[],name:t.name},e)),{})),[e]),[s,n]=(0,f.useState)(a),r=(0,f.useCallback)(((e,a)=>{n((o=>{const s={...o,[e]:{hasErrors:a.length>0,name:o[e].name,errors:a}};if(t){const e=Object.values(s).some((e=>e.hasErrors));t(e)}return s}))}),[t]),i=(0,f.useCallback)((t=>{const a=e.find((e=>e.key===t));if(a){const e=a.validator();r(t,e)}}),[e,r]),d=(0,f.useCallback)((()=>{let t=!1;return e.forEach((e=>{const a=e.validator();r(e.key,a),a.length>0&&(t=!0)})),!t}),[e,r]),h=(0,f.useMemo)((()=>Object.values(s).some((e=>e.hasErrors))),[s]),u=(0,f.useMemo)((()=>h?function(e){const t=[];return Object.values(e).forEach((e=>{if(e.hasErrors){const a=`${e.name}: `;t.push(a+e.errors.join(", "))}})),0===t.length?"":(0,o.FD)("div",{children:[(0,c.t)("Please fix the following errors"),(0,o.Y)(v.B,{dataSource:t,renderItem:e=>(0,o.FD)(v.B.Item,{css:e=>l.AH`
              &&& {
                color: ${e.colorWhite};
              }
            `,compact:!0,children:["• ",e]}),size:"small",split:!1})]})}(s):""),[s,h]);return{validationStatus:s,validateSection:i,validateAll:d,errorTooltip:u,hasErrors:h,updateValidationStatus:r}}},54569:(e,t,a)=>{"use strict";a.d(t,{T:()=>i});var o=a(2445),s=a(74098),l=a(81465),n=a(8558),r=a(95018);function i({certifiedBy:e,details:t,size:a="l"}){const i=(0,l.DP)();return(0,o.Y)(r.m,{id:"certified-details-tooltip",title:(0,o.FD)(o.FK,{children:[e&&(0,o.Y)("div",{children:(0,o.Y)("strong",{children:(0,s.t)("Certified by %s",e)})}),(0,o.Y)("div",{children:t})]}),children:(0,o.Y)(n.F.Certified,{iconColor:i.colorPrimary,iconSize:a})})}},55204:(e,t,a)=>{"use strict";a.d(t,{Ay:()=>m,Fq:()=>p});var o=a(2445),s=a(24002),l=a(45738),n=a(10286),r=a(77457),i=a(54603),c=a(81465);const d=new Set,h={sql:()=>a.e(8360).then(a.bind(a,78360)),htmlbars:()=>a.e(9633).then(a.bind(a,69633)),markdown:()=>a.e(8143).then(a.bind(a,8143)),json:()=>a.e(9172).then(a.bind(a,69172))},u=async e=>{if(!d.has(e))try{const t=await h[e]();l.A.registerLanguage(e,t.default),d.add(e)}catch(t){console.warn(`Failed to load language ${e}:`,t)}},p=async e=>{const t=e.filter((e=>!d.has(e))).map(u);await Promise.all(t)},m=({children:e,language:t="sql",customStyle:a={},showLineNumbers:h=!1,wrapLines:p=!0,style:m})=>{const b=(0,c.DP)(),[g,f]=(0,s.useState)(d.has(t));(0,s.useEffect)((()=>{(async()=>{d.has(t)||(await u(t),f(!0))})()}),[t]);const v=(0,i.Mw)(b),y=m||(v?r.A:n.A),S={background:b.colorBgElevated,padding:4*b.sizeUnit,border:0,borderRadius:b.borderRadius,...a};return g?(0,o.Y)(l.A,{language:t,style:y,customStyle:S,showLineNumbers:h,wrapLines:p,children:e}):(0,o.Y)("pre",{style:{...S,fontFamily:"monospace",whiteSpace:"pre-wrap",margin:0},children:e})}},73189:(e,t,a)=>{"use strict";a.d(t,{A:()=>ae});var o=a(90179),s=a.n(o),l=a(2445),n=a(24002),r=a(75086),i=a.n(r),c=a(65729),d=a(52167),h=a(43303),u=a(64917),p=a(45207),m=a(58561),b=a.n(m),g=a(74098),f=a(96548),v=a(59744),y=a(79378),S=a(90924),C=a(99106),x=a(64457),w=a(18315),T=a(78752),Y=a(61225),A=a(11767),$=a(37203),k=a(50178),E=a(82384),I=a(29645);const F=({form:e,validationStatus:t})=>{var a;const o=e.getFieldValue("title"),s=(null==(a=t.basic)?void 0:a.hasErrors)&&(!o||0===o.trim().length);return(0,l.FD)(l.FK,{children:[(0,l.Y)(k.Gk,{label:(0,g.t)("Name"),required:!0,testId:"dashboard-name-field",error:s?(0,g.t)("Dashboard name is required"):void 0,children:(0,l.Y)(E.e,{name:"title",noStyle:!0,rules:[{required:!0,message:(0,g.t)("Dashboard name is required"),whitespace:!0}],children:(0,l.Y)(I.Input,{placeholder:(0,g.t)("The display name of your dashboard"),type:"text"})})}),(0,l.Y)(k.Gk,{label:(0,g.t)("URL Slug"),testId:"dashboard-slug-field",bottomSpacing:!1,children:(0,l.Y)(E.e,{name:"slug",noStyle:!0,children:(0,l.Y)(I.Input,{placeholder:(0,g.t)("A readable URL for your dashboard"),type:"text"})})})]})};var _=a(49965),D=a(57771),z=a(58486);const O=({isLoading:e,owners:t,roles:a,tags:o,onChangeOwners:s,onChangeRoles:r,onChangeTags:i,onClearTags:c})=>{const{loadAccessOptions:d}={loadAccessOptions:(0,n.useCallback)(((e="owners",t="",a,o)=>{const s=b().encode({filter:t,page:a,page_size:o});return y.A.get({endpoint:`/api/v1/dashboard/related/${e}?q=${s}`}).then((e=>({data:e.json.result.filter((e=>void 0===e.extra.active||e.extra.active)).map((e=>({value:e.value,label:e.text}))),totalCount:e.json.count})))}),[])},h=(0,n.useMemo)((()=>(t||[]).map((e=>({value:e.id,label:(0,z.A)(e)})))),[t]),u=(0,n.useMemo)((()=>(a||[]).map((e=>({value:e.id,label:`${e.name}`})))),[a]),p=(0,n.useMemo)((()=>o.map((e=>({value:e.id,label:e.name})))),[o]);return(0,l.FD)(l.FK,{children:[(0,l.Y)(k.Gk,{label:(0,g.t)("Owners"),testId:"dashboard-owners-field",helperText:(0,g.t)("Owners is a list of users who can alter the dashboard. Searchable by name or username."),children:(0,l.Y)(_.A,{allowClear:!0,ariaLabel:(0,g.t)("Owners"),disabled:e,mode:"multiple",onChange:s,options:(e,t,a)=>d("owners",e,t,a),value:h,showSearch:!0,placeholder:(0,g.t)("Search owners")})}),(0,C.G7)(C.TO.DashboardRbac)&&(0,l.Y)(k.Gk,{label:(0,g.t)("Roles"),testId:"dashboard-roles-field",helperText:(0,g.t)("Roles is a list which defines access to the dashboard. Granting a role access to a dashboard will bypass dataset level checks. If no roles are defined, regular access permissions apply."),bottomSpacing:!(0,C.G7)(C.TO.TaggingSystem),children:(0,l.Y)(_.A,{allowClear:!0,ariaLabel:(0,g.t)("Roles"),disabled:e,mode:"multiple",onChange:r,options:(e,t,a)=>d("roles",e,t,a),value:u,showSearch:!0,placeholder:(0,g.t)("Search roles")})}),(0,C.G7)(C.TO.TaggingSystem)&&(0,l.Y)(k.Gk,{label:(0,g.t)("Tags"),testId:"dashboard-tags-field",helperText:(0,g.t)("A list of tags that have been applied to this dashboard."),bottomSpacing:!1,children:(0,l.Y)(_.A,{ariaLabel:"Tags",mode:"multiple",value:p,options:D.m,onChange:i,onClear:c,allowClear:!0,showSearch:!0,placeholder:(0,g.t)("Search tags")})})]})};var U=a(81465),j=a(94185),L=a(2801),R=a(33031),M=a.n(R),P=a(45776),N=a(17437),q=a(95018),H=a(8558),G=a(39402);const B=(0,g.t)("The colors of this chart might be overridden by custom label colors of the related dashboard.\n    Check the JSON metadata in the Advanced settings."),J=({value:e,onChange:t,clearable:a=!0,hasCustomLabelsColor:o=!1,showWarning:s=!1})=>{const r=(0,U.DP)(),i=(0,f.A)(),c=(0,n.useMemo)((()=>i.getMap()),[i]),d=(0,n.useMemo)((()=>i.keys().map((e=>[e,e]))),[i]),h=(0,n.useMemo)((()=>{let t=e;if("SUPERSET_DEFAULT"===t){const e=null==c?void 0:c.SUPERSET_DEFAULT;e&&"function"!=typeof e&&"id"in e&&(t=e.id)}return t}),[e,c]),u=(0,n.useMemo)((()=>{const e=[],t=d.filter((t=>{const a=t[0],o="SUPERSET_DEFAULT"!==a&&!e.includes(a);return e.push(a),o})).reduce(((e,[t])=>{var a;const o=c[t];if(!o||"function"==typeof o)return e;const s=o;let n=[];"colors"in s&&({colors:n}=s);const r={label:(0,l.Y)(G.A,{id:s.id,label:s.label,colors:n}),value:t,searchText:s.label};return e[null!=(a=s.group)?a:P.w.Other].options.push(r),e}),{[P.w.Custom]:{title:P.w.Custom,label:(0,g.t)("Custom color palettes"),options:[]},[P.w.Featured]:{title:P.w.Featured,label:(0,g.t)("Featured color palettes"),options:[]},[P.w.Other]:{title:P.w.Other,label:(0,g.t)("Other color palettes"),options:[]}}),a=Object.values(t).filter((e=>e.options.length>0)).map((e=>({...e,options:M()(e.options,(e=>e.label))})));return 1===a.length&&a[0].title===P.w.Other?a[0].options.map((e=>({value:e.value,label:e.customLabel||e.label}))):a.map((e=>({label:e.label,options:e.options.map((e=>({value:e.value,label:e.customLabel||e.label,searchText:e.searchText})))})))}),[d,c]);return(0,l.FD)(l.FK,{children:[(0,l.Y)(L.A,{css:N.AH`
          width: 100%;
          & .ant-select-item.ant-select-item-group {
            padding-left: ${r.sizeUnit}px;
            font-size: ${r.fontSize}px;
          }
          & .ant-select-item-option-grouped {
            padding-left: ${3*r.sizeUnit}px;
          }
        `,"aria-label":(0,g.t)("Select color scheme"),allowClear:a,onChange:t,placeholder:(0,g.t)("Select scheme"),value:h,showSearch:!0,getPopupContainer:e=>e.parentNode,options:u,optionFilterProps:["label","value","searchText"]}),s&&o&&(0,l.Y)(q.m,{title:B,children:(0,l.Y)(H.F.WarningOutlined,{iconColor:r.colorWarning,css:N.AH`
              margin-left: ${2*r.sizeUnit}px;
              vertical-align: baseline;
            `,iconSize:"s"})})]})},W=(0,U.I4)(d.rN)`
  border-radius: ${({theme:e})=>e.borderRadius}px;
  border: 1px solid ${({theme:e})=>e.colorBorder};
`,K=(0,U.I4)(j.F)`
  margin-bottom: ${({theme:e})=>4*e.sizeUnit}px;
`,V=({themes:e,selectedThemeId:t,colorScheme:a,customCss:o,hasCustomLabelsColor:s,onThemeChange:r,onColorSchemeChange:i,onCustomCssChange:c,addDangerToast:d})=>{const[h,u]=(0,n.useState)([]),[p,m]=(0,n.useState)(!1),[f,v]=(0,n.useState)(null),[S,x]=(0,n.useState)(""),w=(0,n.useCallback)((async()=>{if((0,C.G7)(C.TO.CssTemplates)){m(!0);try{const e=b().encode({columns:["template_name","css"]}),t=await y.A.get({endpoint:`/api/v1/css_template/?q=${e}`});u(t.json.result||[])}catch(e){d&&d((0,g.t)("An error occurred while fetching available CSS templates"))}finally{m(!1)}}}),[d]);(0,n.useEffect)((()=>{w()}),[w]);const T=(0,n.useCallback)((e=>{if(!e)return v(null),void x("");const t=h.find((t=>t.template_name===e));t&&(v(e),x(t.css),c(t.css))}),[h,c]),Y=f&&o!==S;return(0,l.FD)(l.FK,{children:[e.length>0&&(0,l.Y)(k.Gk,{label:(0,g.t)("Theme"),testId:"dashboard-theme-field",helperText:(0,g.t)("Clear the selection to revert to the system default theme"),children:(0,l.Y)(L.A,{value:t,onChange:r,options:e.map((e=>({value:e.id,label:e.theme_name}))),allowClear:!0,placeholder:(0,g.t)("Select a theme")})}),(0,l.Y)(k.Gk,{label:(0,g.t)("Color scheme"),testId:"dashboard-colorscheme-field",helperText:(0,g.t)("Any color palette selected here will override the colors applied to this dashboard's individual charts"),children:(0,l.Y)(J,{value:a,onChange:i,hasCustomLabelsColor:s,showWarning:s})}),(0,C.G7)(C.TO.CssTemplates)&&h.length>0&&(0,l.Y)(k.Gk,{label:(0,g.t)("Load CSS template (optional)"),testId:"dashboard-css-template-field",helperText:(0,g.t)("Select a predefined CSS template to apply to your dashboard"),children:(0,l.Y)(L.A,{onChange:T,options:h.map((e=>({value:e.template_name,label:e.template_name}))),placeholder:(0,g.t)("Select a CSS template"),loading:p,allowClear:!0,value:f})}),Y&&(0,l.Y)(K,{type:"warning",message:(0,g.t)('Modified from "%s" template',f),showIcon:!0,closable:!1}),(0,l.Y)(k.Gk,{label:(0,g.t)("CSS"),testId:"dashboard-css-field",helperText:(0,g.t)("Apply custom CSS to the dashboard. Use class names or element selectors to target specific components."),bottomSpacing:!1,children:(0,l.Y)(W,{onChange:c,value:o,width:"100%",minLines:10,maxLines:50,editorProps:{$blockScrolling:!0}})})]})};var Q=a(97151);const X=({refreshFrequency:e,onRefreshFrequencyChange:t})=>(0,l.Y)(k.Gk,{label:(0,g.t)("Refresh frequency"),helperText:(0,g.t)("Set the automatic refresh frequency for this dashboard. The dashboard will reload its data at the specified interval."),bottomSpacing:!1,children:(0,l.Y)(Q.ux,{value:e,onChange:t})}),Z=({isLoading:e})=>(0,l.FD)(l.FK,{children:[(0,l.Y)(k.Gk,{label:(0,g.t)("Certified by"),helperText:(0,g.t)("Person or group that has certified this dashboard."),children:(0,l.Y)(E.e,{name:"certifiedBy",noStyle:!0,children:(0,l.Y)(I.Input,{type:"text",disabled:e})})}),(0,l.Y)(k.Gk,{label:(0,g.t)("Certification details"),helperText:(0,g.t)("Any additional detail to show in the certification tooltip."),bottomSpacing:!1,children:(0,l.Y)(E.e,{name:"certificationDetails",noStyle:!0,children:(0,l.Y)(I.Input,{type:"text",disabled:e})})})]}),ee=(0,U.I4)(d.iN)`
  /* Border is already applied by AceEditor itself */
`,te=({jsonMetadata:e,jsonAnnotations:t,validationStatus:a,onJsonMetadataChange:o})=>{var s;return(0,l.Y)(k.Gk,{label:(0,g.t)("JSON Metadata"),testId:"dashboard-metadata-field",helperText:(0,g.t)("This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter specific parameters."),error:null!=(s=a.advanced)&&s.hasErrors&&t.length>0?(0,g.t)("Invalid JSON metadata"):void 0,bottomSpacing:!1,children:(0,l.Y)(ee,{showLoadingForImport:!0,name:"json_metadata",value:e,onChange:o,tabSize:2,width:"100%",height:"200px",wrapEnabled:!0,annotations:t})})},ae=(0,x.Ay)((({addSuccessToast:e,addDangerToast:t,colorScheme:a,dashboardId:o,dashboardInfo:r,dashboardTitle:m,onHide:x=()=>{},onlyApply:E=!1,onSubmit:I=()=>{},show:_=!1})=>{var D,z,U,j,L,R,M;const P=(0,Y.wA)(),[N]=c.l.useForm(),[q,H]=(0,n.useState)(!0),[G,B]=(0,n.useState)(!1),[J,W]=(0,n.useState)(a),[K,Q]=(0,n.useState)(""),[ee,ae]=(0,n.useState)(),oe=(0,p.p)(K,{errorPrefix:"Invalid JSON metadata"}),[se,le]=(0,n.useState)([]),[ne,re]=(0,n.useState)([]),ie=E?(0,g.t)("Apply"):(0,g.t)("Save"),[ce,de]=(0,n.useState)([]),[he,ue]=(0,n.useState)(""),[pe,me]=(0,n.useState)(0),[be,ge]=(0,n.useState)(null),[fe,ve]=(0,n.useState)([]),ye=(0,f.A)(),Se=(0,n.useRef)({}),Ce=async e=>{const{error:a,statusText:o,message:s}=await(0,v.h4)(e);let l=a||o||(0,g.t)("An error has occurred");"object"==typeof s&&"json_metadata"in s?l=s.json_metadata:"string"==typeof s&&(l=s,"Forbidden"===s&&(l=(0,g.t)("You do not have permission to edit this dashboard"))),t(l)},xe=(0,n.useCallback)((e=>{const{id:t,dashboard_title:a,slug:o,certified_by:l,certification_details:n,owners:r,roles:c,metadata:d,is_managed_externally:h,theme:u,css:p}=e,m={id:t,title:a,slug:o||"",certifiedBy:l||"",certificationDetails:n||"",isManagedExternally:h||!1,css:p||"",metadata:d};N.setFieldsValue(m),ae(m),le(r),re(c),ue(p||""),W(null==d?void 0:d.color_scheme),ge((null==u?void 0:u.id)||null);const b=s()(d,["positions","shared_label_colors","map_label_colors","color_scheme_domain"]);Q(b?i()(b):""),me((null==d?void 0:d.refresh_frequency)||0),Se.current=d}),[N]),we=(0,n.useCallback)((()=>{y.A.get({endpoint:`/api/v1/dashboard/${o}`}).then((e=>{var t;const a=e.json.result,o=null!=(t=a.json_metadata)&&t.length?JSON.parse(a.json_metadata):{};xe({...a,metadata:o}),H(!1)}),Ce)}),[o,xe]),Te=()=>{try{return null!=K&&K.length?JSON.parse(K):{}}catch(e){return{}}},Ye=(e="",{updateMetadata:a=!0}={})=>{const o=ye.keys(),s=Te();if(e&&!o.includes(e))throw t((0,g.t)("A valid color scheme is required")),x(),new Error("A valid color scheme is required");s.color_scheme=e,s.label_colors=s.label_colors||{},W(e),P((0,A.r7)(e)),a&&Q(i()(s))};(0,n.useEffect)((()=>{if(_){H(!0),r?(xe(r),H(!1)):we();const e=b().encode({columns:["id","theme_name","is_system"],filters:[{col:"is_system",opr:"eq",value:!1}]});y.A.get({endpoint:`/api/v1/theme/?q=${e}`}).then((({json:e})=>{const t=e.result;ve(t)})).catch((()=>{t((0,g.t)("An error occurred while fetching available themes"))}))}d.iN.preload()}),[r,we,xe,_,t]),(0,n.useEffect)((()=>{m&&ee&&ee.title!==m&&N.setFieldsValue({...ee,title:m})}),[ee,m,N]),(0,n.useEffect)((()=>{if((0,C.G7)(C.TO.TaggingSystem))try{(0,w.un)({objectType:w.iQ.DASHBOARD,objectId:o,includeTypes:!1},(e=>de(e)),(e=>{t(`Error fetching tags: ${e.text}`)}))}catch(e){Ce(e)}}),[o]);const Ae=!!Object.keys((null==(D=Te())?void 0:D.label_colors)||{}).length,$e=(0,n.useMemo)((()=>[{key:"basic",name:(0,g.t)("General information"),validator:()=>{const e=[],t=N.getFieldsValue();return t.title&&0!==t.title.trim().length||e.push((0,g.t)("Dashboard name is required")),e}},{key:"access",name:(0,g.t)("Access & ownership"),validator:()=>[]},{key:"styling",name:(0,g.t)("Styling"),validator:()=>[]},{key:"refresh",name:(0,g.t)("Refresh settings"),validator:()=>{var e;const t=[],a=null==ee||null==(e=ee.common)||null==(e=e.conf)?void 0:e.SUPERSET_DASHBOARD_PERIODICAL_REFRESH_LIMIT;return a&&pe>0&&pe<a&&t.push((0,g.t)("Refresh frequency must be at least %s seconds",a/1e3)),t}},{key:"certification",name:(0,g.t)("Certification"),validator:()=>[]},{key:"advanced",name:(0,g.t)("Advanced settings"),validator:()=>oe.length>0?[(0,g.t)("Invalid JSON metadata")]:[]}]),[N,oe,pe,ee]),{validationStatus:ke,validateAll:Ee,validateSection:Ie,errorTooltip:Fe,hasErrors:_e}=(0,k.IQ)({sections:$e});return(0,n.useEffect)((()=>{Ie("basic")}),[m,Ie]),(0,n.useEffect)((()=>{Ie("advanced")}),[K,Ie]),(0,n.useEffect)((()=>{Ie("refresh")}),[pe,Ie]),(0,l.Y)(k.xQ,{show:_,onHide:()=>x(),onSave:()=>{Ee()&&N.submit()},title:(0,g.t)("Dashboard properties"),isEditMode:!0,saveDisabled:(null==ee?void 0:ee.isManagedExternally)||_e,saveLoading:G,contentLoading:q,errorTooltip:null!=ee&&ee.isManagedExternally?(0,g.t)("This dashboard is managed externally, and can't be edited in Superset"):Fe,saveText:ie,wrapProps:{},children:(0,l.Y)(c.l,{form:N,onFinish:()=>{var s,l,n,r;const{title:c,slug:d,certifiedBy:h,certificationDetails:u}=N.getFieldsValue();let p,m=K;try{if(!m.startsWith("{")||!m.endsWith("}"))throw new Error;p=JSON.parse(m)}catch(e){return void t((0,g.t)("JSON metadata is invalid!"))}const b=(0,T.Z6)(null==(s=p)?void 0:s.color_namespace),f=(null==(l=p)?void 0:l.color_scheme)||J,v=f!==Se.current.color_scheme,S=!(0,$.r$)(Se.current.label_colors||{},(null==(n=p)?void 0:n.label_colors)||{}),w=Object.keys((null==(r=p)?void 0:r.label_colors)||{}),Y=Object.keys(Se.current.label_colors||{}),k=w.length>0?w:Y,F=!!(S&&k.length>0)&&k,_=Te();_.refresh_frequency=pe;const D=_.label_colors||{},z={...Se.current,label_colors:D,color_scheme:f};Se.current=z,(0,T.D2)(z,v||F),P((0,A.Qn)({...z,map_label_colors:(0,T.xV)(D)})),Ye(f,{updateMetadata:!1}),m=i()(_);const O={},U={};(0,C.G7)(C.TO.DashboardRbac)&&(O.roles=ne,U.roles=(ne||[]).map((e=>e.id))),(0,C.G7)(C.TO.TaggingSystem)&&(O.tags=ce,U.tags=ce.map((e=>e.id)));const j={id:o,title:c,slug:d,jsonMetadata:m,owners:se,colorScheme:a,colorNamespace:b,certifiedBy:h,certificationDetails:u,themeId:be,css:he,...O};if(E){B(!0);try{I(j),x(),e((0,g.t)("Dashboard properties updated"))}catch(e){console.error("Apply failed:",e)}finally{B(!1)}}else{const t={dashboard_title:c,slug:d||null,json_metadata:m||null,owners:(se||[]).map((e=>e.id)),certified_by:h||null,certification_details:h&&u?u:null,css:he||null,theme_id:be,...U};y.A.put({endpoint:`/api/v1/dashboard/${o}`,headers:{"Content-Type":"application/json"},body:JSON.stringify(t)}).then((()=>{I(j),x(),e((0,g.t)("The dashboard has been saved"))}),Ce)}},onFieldsChange:()=>{setTimeout((()=>Ie("basic")),100)},layout:"vertical",initialValues:ee,children:(0,l.Y)(h.S,{expandIconPosition:"end",defaultActiveKey:"basic",accordion:!0,modalMode:!0,items:[{key:"basic",label:(0,l.Y)(u.s,{title:(0,g.t)("General information"),subtitle:(0,g.t)("Dashboard name and URL configuration"),validateCheckStatus:!(null!=(z=ke.basic)&&z.hasErrors),testId:"basic-section"}),children:(0,l.Y)(F,{form:N,validationStatus:ke})},{key:"access",label:(0,l.Y)(u.s,{title:(0,g.t)("Access & ownership"),subtitle:(0,g.t)("Manage dashboard owners and access permissions"),validateCheckStatus:!(null!=(U=ke.access)&&U.hasErrors),testId:"access-section"}),children:(0,l.Y)(O,{isLoading:q,owners:se,roles:ne,tags:ce,onChangeOwners:e=>{const t=(0,S.A)(e).map((e=>({id:e.value,full_name:e.label})));le(t)},onChangeRoles:e=>{const t=(0,S.A)(e).map((e=>({id:e.value,name:e.label})));re(t)},onChangeTags:e=>{const t=(0,S.A)(e).map((e=>({id:e.value,name:e.label})));de(t)},onClearTags:()=>{de([])}})},{key:"styling",label:(0,l.Y)(u.s,{title:(0,g.t)("Styling"),subtitle:(0,g.t)("Configure dashboard appearance, colors, and custom CSS"),validateCheckStatus:!(null!=(j=ke.styling)&&j.hasErrors),testId:"styling-section"}),children:(0,l.Y)(V,{themes:fe,selectedThemeId:be,colorScheme:J,customCss:he,hasCustomLabelsColor:Ae,onThemeChange:e=>ge(e||null),onColorSchemeChange:Ye,onCustomCssChange:ue,addDangerToast:t})},{key:"refresh",label:(0,l.Y)(u.s,{title:(0,g.t)("Refresh settings"),subtitle:(0,g.t)("Configure automatic dashboard refresh"),validateCheckStatus:!(null!=(L=ke.refresh)&&L.hasErrors),testId:"refresh-section"}),children:(0,l.Y)(X,{refreshFrequency:pe,onRefreshFrequencyChange:e=>me(e)})},{key:"certification",label:(0,l.Y)(u.s,{title:(0,g.t)("Certification"),subtitle:(0,g.t)("Add certification details for this dashboard"),validateCheckStatus:!(null!=(R=ke.certification)&&R.hasErrors),testId:"certification-section"}),children:(0,l.Y)(Z,{isLoading:q})},{key:"advanced",label:(0,l.Y)(u.s,{title:(0,g.t)("Advanced settings"),subtitle:(0,g.t)("JSON metadata and advanced configuration"),validateCheckStatus:!(null!=(M=ke.advanced)&&M.hasErrors),testId:"advanced-section"}),children:(0,l.Y)(te,{jsonMetadata:K,jsonAnnotations:oe,validationStatus:ke,onJsonMetadataChange:Q})}]})})})}))},80415:(e,t,a)=>{"use strict";a.d(t,{u:()=>s});var o=a(32064);function s(e){return`${(0,o.KX)()}${e.startsWith("/")?e:`/${e}`}`}},94551:(e,t,a)=>{"use strict";a.d(t,{T:()=>h});var o=a(2445),s=a(74098),l=a(81465),n=a(24002),r=a(23195),i=a(29645),c=a(97163);const d=l.I4.div`
  padding-top: 8px;
  width: 50%;
  label {
    color: ${({theme:e})=>e.colorTextLabel};
  }
`;function h({description:e,onConfirm:t,onHide:a,open:l,title:h,name:u}){const[p,m]=(0,n.useState)(!0),[b,g]=(0,n.useState)(""),f=(0,n.useRef)(null);(0,n.useEffect)((()=>{l&&f.current&&f.current.focus()}),[l]);const v=()=>{g(""),t()};return(0,o.FD)(c.aF,{disablePrimaryButton:p,onHide:()=>{g(""),a()},onHandledPrimaryAction:v,primaryButtonName:(0,s.t)("Delete"),primaryButtonStyle:"danger",show:l,name:u,title:h,centered:!0,children:[e,(0,o.FD)(d,{children:[(0,o.Y)(r.l,{htmlFor:"delete",children:(0,s.t)('Type "%s" to confirm',(0,s.t)("DELETE"))}),(0,o.Y)(i.Input,{type:"text",id:"delete",autoComplete:"off",value:b,onChange:e=>{var t;const a=null!=(t=e.target.value)?t:"";m(a.toUpperCase()!==(0,s.t)("DELETE")),g(a)},onPressEnter:()=>{p||v()},ref:f})]})]})}},97151:(e,t,a)=>{"use strict";a.d(t,{Jc:()=>p,ux:()=>u});var o=a(2445),s=a(24002),l=a(74098),n=a(81465),r=a(29645),i=a(22750);const c=(0,n.I4)(i.s.Group)`
  padding-left: ${({theme:e})=>2*e.sizeUnit}px;

  .ant-radio-wrapper {
    display: flex;
    align-items: center;
    margin-bottom: ${({theme:e})=>.5*e.sizeUnit}px;

    &:last-child {
      margin-bottom: 0;
    }
  }
`,d=n.I4.div`
  display: flex;
  align-items: center;

  .ant-input {
    width: 80px;
    margin-left: ${({theme:e})=>e.sizeUnit}px;
    margin-right: ${({theme:e})=>e.sizeUnit}px;
  }
`,h=[{value:0,label:(0,l.t)("Don't refresh")},{value:10,label:(0,l.t)("10 seconds")},{value:30,label:(0,l.t)("30 seconds")},{value:60,label:(0,l.t)("1 minute")},{value:300,label:(0,l.t)("5 minutes")},{value:1800,label:(0,l.t)("30 minutes")},{value:3600,label:(0,l.t)("1 hour")},{value:21600,label:(0,l.t)("6 hours")},{value:43200,label:(0,l.t)("12 hours")},{value:86400,label:(0,l.t)("24 hours")},{value:-1,label:(0,l.t)("Custom")}],u=({value:e,onChange:t,ariaLabel:a=(0,l.t)("Refresh frequency")})=>{const[n,u]=(0,s.useState)((()=>h.find((t=>t.value===e))?e:-1)),[p,m]=(0,s.useState)((()=>h.find((t=>t.value===e))?"":e.toString()));return(0,o.FD)(c,{value:n,onChange:e=>{const a=parseInt(e.target.value,10);if(u(a),-1===a){const e=parseInt(p,10)||10;t(e),p||m(10..toString())}else t(a)},children:[h.slice(0,-1).map((e=>(0,o.Y)(i.s,{value:e.value,children:e.label},e.value))),(0,o.Y)(i.s,{value:-1,children:(0,o.FD)(d,{children:[(0,l.t)("Custom"),(0,o.Y)(r.Input,{type:"number",min:10,value:p,onChange:e=>{const a=e.target.value;m(a);const o=parseInt(a,10);o>=10&&t(o)},placeholder:"10+",disabled:-1!==n,onClick:e=>e.stopPropagation()}),(0,o.Y)("span",{children:(0,l.t)("seconds")})]})})]})},p=(e,t,a)=>e>0&&t&&e<t&&a?a:null}}]);