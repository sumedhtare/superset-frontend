"use strict";(globalThis.webpackChunksuperset=globalThis.webpackChunksuperset||[]).push([[2976,5797],{4651:(e,a,t)=>{t.d(a,{Z:()=>i});var n=t(2445),l=t(29645);const i=Object.assign((({padded:e,...a})=>(0,n.Y)(l.Card,{...a,css:a=>({".ant-card-body":{padding:e?4*a.sizeUnit:a.sizeUnit}})})),{Meta:l.Card.Meta})},5797:(e,a,t)=>{t.d(a,{A:()=>ee});var n=t(38221),l=t.n(n),i=t(2445),o=t(24002),r=t(81465),s=t(17437),d=t(31296),c=t(85600),h=t(29645),u=t(95018),p=t(9876),m=t(61574),g=t(71519),b=t(8558),v=t(42566),_=t(30777),f=t(85923),y=t(62193),x=t.n(y),Y=t(58561),C=t.n(Y),w=t(61225),S=t(33231),F=t(1763),k=t(74098),D=t(79378);const $=({version:e="unknownVersion",sha:a="unknownSHA",build:t="unknownBuild"})=>{const n=`https://apachesuperset.gateway.scarf.sh/pixel/0d3461e1-abb1-4691-a0aa-5ed50de66af0/${e}/${a}/${t}`;return(0,i.Y)("img",{referrerPolicy:"no-referrer-when-downgrade",src:n,width:0,height:0,alt:""})};var E=t(5376),N=t(90886),A=t(47305),T=t(11753),I=t(14180),z=t(71323),M=t(31780),U=t(53118);const P=r.I4.div`
  display: flex;
  align-items: center;

  & i {
    margin-right: ${({theme:e})=>2*e.sizeUnit}px;
  }

  & a {
    display: block;
    width: 150px;
    word-wrap: break-word;
    text-decoration: none;
  }
`;var O=t(60511);const L=(0,F.a)(),q=r.I4.div`
  display: flex;
  height: 100%;
  flex-direction: row;
  justify-content: ${({align:e})=>e};
  align-items: center;
  margin-right: ${({theme:e})=>e.sizeUnit}px;
`,R=r.I4.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`,H=r.I4.a`
  padding-right: ${({theme:e})=>e.sizeUnit}px;
  padding-left: ${({theme:e})=>e.sizeUnit}px;
`,V=r.I4.div`
  ${({theme:e,disabled:a})=>s.AH`
    &&:hover {
      color: ${!a&&e.colorPrimary};
      cursor: ${a?"not-allowed":"pointer"};
    }
    ${a&&s.AH`
      color: ${e.colorTextDisabled};
    `}
  `}
`,j=({align:e,settings:a,navbarRight:t,isFrontendRoute:n,environmentTag:l,setQuery:d})=>{const p=(0,r.DP)(),m=(0,w.d4)((e=>e.user)),_=(0,w.d4)((e=>{var a;return null==(a=e.dashboardInfo)?void 0:a.id})),f=m||{},{roles:y}=f,{CSV_EXTENSIONS:Y,COLUMNAR_EXTENSIONS:S,EXCEL_EXTENSIONS:F,ALLOWED_EXTENSIONS:j,HAS_GSHEETS_INSTALLED:B}=(0,w.d4)((e=>e.common.conf)),[K,J]=(0,o.useState)(!1),[G,Q]=(0,o.useState)(!1),[W,X]=(0,o.useState)(!1),[Z,ee]=(0,o.useState)(!1),[ae,te]=(0,o.useState)(""),ne=(0,N.L)("can_sqllab","Superset",y),le=(0,N.L)("can_write","Dashboard",y),ie=(0,N.L)("can_write","Chart",y),oe=(0,N.L)("can_write","Database",y),re=(0,N.L)("can_write","Dataset",y),{canUploadData:se,canUploadCSV:de,canUploadColumnar:ce,canUploadExcel:he}=(0,z.c8)(y,Y,S,F,j),ue=ne||ie||le,[pe,me]=(0,o.useState)(!1),[ge,be]=(0,o.useState)(!1),ve=(0,A.N6)(m),_e=pe||ve,{setThemeMode:fe,themeMode:ye,clearLocalOverrides:xe,hasDevOverride:Ye,canSetMode:Ce,canDetectOSPreference:we}=(0,M.w)(),Se=[{label:(0,k.t)("Data"),icon:(0,i.Y)(b.F.DatabaseOutlined,{}),childs:[{label:(0,k.t)("Connect database"),name:O.$.DbConnection,perm:oe&&!ge},{label:(0,k.t)("Create dataset"),name:O.$.DatasetCreation,url:"/dataset/add/",perm:re&&ge},{label:(0,k.t)("Connect Google Sheet"),name:O.$.GoogleSheets,perm:oe&&B},{label:(0,k.t)("Upload CSV to database"),name:O.$.CSVUpload,perm:de&&_e,disable:ve&&!pe},{label:(0,k.t)("Upload Excel to database"),name:O.$.ExcelUpload,perm:he&&_e,disable:ve&&!pe},{label:(0,k.t)("Upload Columnar file to database"),name:O.$.ColumnarUpload,perm:ce&&_e,disable:ve&&!pe}]},{label:(0,k.t)("SQL query"),url:"/sqllab?new=true",icon:(0,i.Y)(b.F.SearchOutlined,{}),perm:"can_sqllab",view:"Superset"},{label:(0,k.t)("Chart"),url:Number.isInteger(_)?`/chart/add?dashboard_id=${_}`:"/chart/add",icon:(0,i.Y)(b.F.BarChartOutlined,{}),perm:"can_write",view:"Chart"},{label:(0,k.t)("Dashboard"),url:"/dashboard/new",icon:(0,i.Y)(b.F.DashboardOutlined,{}),perm:"can_write",view:"Dashboard"}],Fe=()=>{D.A.get({endpoint:`/api/v1/database/?q=${C().encode({filters:[{col:"allow_file_upload",opr:"upload_is_enabled",value:!0}]})}`}).then((({json:e})=>{var a;const t=(null==e||null==(a=e.result)?void 0:a.filter((e=>{var a;return null==e||null==(a=e.engine_information)?void 0:a.supports_file_upload})))||[];me((null==t?void 0:t.length)>=1)}))},ke=()=>{D.A.get({endpoint:`/api/v1/database/?q=${C().encode({filters:[{col:"database_name",opr:"neq",value:"examples"}]})}`}).then((({json:e})=>{be(e.count>=1)}))};(0,o.useEffect)((()=>{se&&Fe()}),[se]),(0,o.useEffect)((()=>{(oe||re)&&ke()}),[oe,re]);const De=(0,k.t)("Enable 'Allow file uploads to database' in any database's settings"),$e=e=>({key:e.name||e.label,label:e.disable?(0,i.Y)(V,{disabled:!0,children:(0,i.Y)(u.m,{placement:"top",title:De,children:e.label})}):e.url?(0,i.Y)(v.o.Link,{href:(0,E.A)(e.url),children:e.label}):e.label,disabled:e.disable}),Ee=L.get("navbar.right"),Ne=L.get("navbar.right-menu.item.icon"),Ae=()=>{localStorage.removeItem("redux")},Te=(({setThemeMode:e,themeMode:a,hasLocalOverride:t=!1,onClearLocalSettings:n,allowOSPreference:l=!0})=>{const r=a=>{e(a)},s=(0,o.useMemo)((()=>({[U.lJ.DEFAULT]:(0,i.Y)(b.F.SunOutlined,{}),[U.lJ.DARK]:(0,i.Y)(b.F.MoonOutlined,{}),[U.lG.SYSTEM]:(0,i.Y)(b.F.FormatPainterOutlined,{}),[U.lJ.COMPACT]:(0,i.Y)(b.F.CompressOutlined,{})})),[]),d=(0,o.useMemo)((()=>t?(0,i.Y)(u.m,{title:(0,k.t)("This theme is set locally"),placement:"bottom",children:(0,i.Y)(b.F.ThunderboltOutlined,{})}):s[a]),[t,s,a]),c=[{key:U.lG.DEFAULT,label:(0,i.FD)(i.FK,{children:[(0,i.Y)(b.F.SunOutlined,{})," ",(0,k.t)("Light")]}),onClick:()=>r(U.lG.DEFAULT)},{key:U.lG.DARK,label:(0,i.FD)(i.FK,{children:[(0,i.Y)(b.F.MoonOutlined,{})," ",(0,k.t)("Dark")]}),onClick:()=>r(U.lG.DARK)},...l?[{key:U.lG.SYSTEM,label:(0,i.FD)(i.FK,{children:[(0,i.Y)(b.F.FormatPainterOutlined,{})," ",(0,k.t)("Match system")]}),onClick:()=>r(U.lG.SYSTEM)}]:[]];n&&t&&(c.push({type:"divider",key:"theme-divider"}),c.push({key:"clear-local",label:(0,i.FD)(i.FK,{children:[(0,i.Y)(b.F.ClearOutlined,{})," ",(0,k.t)("Clear local theme")]}),onClick:n}));const h=[{type:"group",label:(0,k.t)("Theme"),key:"theme-group",children:c}];return{key:"theme-sub-menu",label:d,icon:(0,i.Y)(b.F.CaretDownOutlined,{iconSize:"xs"}),className:"submenu-with-caret",children:h}})({setThemeMode:fe,themeMode:ye,hasLocalOverride:Ye(),onClearLocalSettings:xe,allowOSPreference:we()}),Ie=(({locale:e,languages:a})=>(0,o.useMemo)((()=>{const t=Object.keys(a).map((e=>({key:e,label:(0,i.FD)(P,{className:"f16",children:[(0,i.Y)("i",{className:`flag ${a[e].flag}`}),(0,i.Y)(v.o.Link,{href:a[e].url,children:a[e].name})]}),style:{whiteSpace:"normal",height:"auto"}})));return{key:"language-submenu",type:"submenu",label:(0,i.Y)("span",{className:"f16","aria-label":(0,k.t)("Languages"),children:(0,i.Y)("i",{className:`flag ${a[e].flag}`})}),icon:(0,i.Y)(b.F.CaretDownOutlined,{iconSize:"xs"}),children:t,className:"submenu-with-caret",popupClassName:"language-picker-popup"}}),[a,e]))({locale:t.locale||"en",languages:t.languages||{}}),ze=(0,o.useMemo)((()=>{const e=[];return Ee&&e.push({key:"extension",label:(0,i.Y)(Ee,{})}),!t.user_is_anonymous&&ue&&e.push({key:"new-dropdown",label:(0,i.Y)(b.F.PlusOutlined,{}),className:"submenu-with-caret",icon:(0,i.Y)(b.F.CaretDownOutlined,{iconSize:"xs"}),children:(()=>{const e=[];return null==Se||Se.forEach((a=>{var t;const l=null==(t=a.childs)?void 0:t.some((e=>"object"==typeof e&&!!e.perm));if(a.childs)if(l){const t=[];a.childs.forEach(((e,a)=>{"string"!=typeof e&&e.name&&e.perm&&(3===a&&t.push({type:"divider",key:`divider-${a}`}),t.push($e(e)))})),e.push({key:`sub2_${a.label}`,label:a.label,icon:a.icon,children:t})}else a.url&&(0,N.L)(a.perm,a.view,y)&&e.push({key:a.label,label:n(a.url)?(0,i.FD)(g.N_,{to:a.url||"",children:[a.icon," ",a.label]}):(0,i.FD)(v.o.Link,{href:(0,E.A)(a.url||""),children:[a.icon," ",a.label]})});else(0,N.L)(a.perm,a.view,y)&&e.push({key:a.label,label:n(a.url)?(0,i.FD)(g.N_,{to:a.url||"",children:[a.icon," ",a.label]}):(0,i.FD)(v.o.Link,{href:(0,E.A)(a.url||""),children:[a.icon," ",a.label]})})})),e})()}),Ce()&&e.push(Te),t.show_language_picker&&Ie&&e.push(Ie),e.push({key:"settings",label:(0,k.t)("Settings"),icon:(0,i.Y)(b.F.CaretDownOutlined,{iconSize:"xs"}),children:(()=>{const e=[];if(null==a||a.forEach(((t,l)=>{var o;const r=[];null==(o=t.childs)||o.forEach((e=>{if("string"!=typeof e){const a=Ne?(0,i.FD)(R,{children:[e.label,(0,i.Y)(Ne,{menuChild:e})]}):e.label;r.push({key:e.label,label:n(e.url)?(0,i.Y)(g.N_,{to:e.url||"",children:a}):(0,i.Y)(v.o.Link,{href:e.url||"",css:s.AH`
                    display: flex;
                    align-items: center;
                    line-height: ${10*p.sizeUnit}px;
                  `,children:a})})}})),e.push({type:"group",label:t.label,key:t.label,children:r}),l<a.length-1&&e.push({type:"divider",key:`divider_${l}`})})),!t.user_is_anonymous){e.push({type:"divider",key:"user-divider"});const a=[];t.user_info_url&&a.push({key:"info",label:(0,i.Y)(v.o.Link,{href:t.user_info_url,children:(0,k.t)("Info")})}),a.push({key:"logout",label:(0,i.Y)(v.o.Link,{href:t.user_logout_url,children:(0,k.t)("Logout")}),onClick:Ae}),e.push({type:"group",label:(0,k.t)("User"),key:"user-section",children:a})}if(t.version_string||t.version_sha){e.push({type:"divider",key:"version-info-divider"});const a={type:"group",label:(0,k.t)("About"),key:"about-section",children:[{key:"about-info",style:{height:"auto",minHeight:"auto"},label:(0,i.Y)("div",{css:e=>s.AH`
                    font-size: ${e.fontSizeSM}px;
                    color: ${e.colorTextSecondary||e.colorText};
                    white-space: pre-wrap;
                    padding: ${e.sizeUnit}px ${2*e.sizeUnit}px;
                  `,children:[t.show_watermark&&(0,k.t)("Powered by Apache Superset"),t.version_string&&`${(0,k.t)("Version")}: ${t.version_string}`,t.version_sha&&`${(0,k.t)("SHA")}: ${t.version_sha}`,t.build_number&&`${(0,k.t)("Build")}: ${t.build_number}`].filter(Boolean).join("\n")})}]};e.push(a)}return e})(),className:"submenu-with-caret"}),e}),[Ee,t,ue,Ce,p.colorPrimary,Te,Ie,Se,y,a,Ne,$e,Ae]);return(0,i.FD)(q,{align:e,children:[oe&&(0,i.Y)(T.Ay,{onHide:()=>{te(""),J(!1)},show:K,dbEngine:ae,onDatabaseAdd:()=>d({databaseAdded:!0})}),de&&(0,i.Y)(I.A,{onHide:()=>Q(!1),show:G,allowedExtensions:Y,type:"csv"}),he&&(0,i.Y)(I.A,{onHide:()=>X(!1),show:W,allowedExtensions:F,type:"excel"}),ce&&(0,i.Y)(I.A,{onHide:()=>ee(!1),show:Z,allowedExtensions:S,type:"columnar"}),(null==l?void 0:l.text)&&(()=>{const e=["error","warning","success","processing","default"].includes(l.color)?l.color:"default";return(0,i.Y)(h.Tag,{color:e,css:s.AH`
                border-radius: ${125*p.sizeUnit}px;
              `,children:l.text})})(),(0,i.Y)(c.W1,{css:s.AH`
          display: flex;
          flex-direction: row;
          align-items: center;

          /* Remove the underline from menu items */
          .ant-menu-item:after,
          .ant-menu-submenu:after {
            content: none !important;
          }

          .submenu-with-caret {
            padding: 0 ${p.sizeUnit}px;
            .ant-menu-submenu-title {
              display: flex;
              gap: ${2*p.sizeUnit}px;
              flex-direction: row-reverse;
            }
            &.ant-menu-submenu::after {
              inset-inline: ${p.sizeUnit}px;
            }
          }
        `,selectable:!1,mode:"horizontal",onClick:e=>{e.key===O.$.DbConnection?J(!0):e.key===O.$.GoogleSheets?(J(!0),te("Google Sheets")):e.key===O.$.CSVUpload?Q(!0):e.key===O.$.ExcelUpload?X(!0):e.key===O.$.ColumnarUpload&&ee(!0)},onOpenChange:e=>(e.length>1&&!x()(null==e?void 0:e.filter((e=>{var a;return e.includes(`sub2_${null==Se||null==(a=Se[0])?void 0:a.label}`)})))&&(se&&Fe(),(oe||re)&&ke()),null),disabledOverflow:!0,items:ze}),t.documentation_url&&(0,i.FD)(i.FK,{children:[(0,i.Y)(H,{href:t.documentation_url,target:"_blank",rel:"noreferrer",title:t.documentation_text||(0,k.t)("Documentation"),children:t.documentation_icon?(0,i.Y)(b.F.BookOutlined,{}):(0,i.Y)(b.F.QuestionCircleOutlined,{})}),(0,i.Y)("span",{children:" "})]}),t.bug_report_url&&(0,i.FD)(i.FK,{children:[(0,i.Y)(H,{href:t.bug_report_url,target:"_blank",rel:"noreferrer",title:t.bug_report_text||(0,k.t)("Report a bug"),children:t.bug_report_icon?(0,i.Y)("i",{className:t.bug_report_icon}):(0,i.Y)(b.F.BugOutlined,{})}),(0,i.Y)("span",{children:" "})]}),t.user_is_anonymous&&(0,i.FD)(H,{href:t.user_login_url,children:[(0,i.Y)(b.F.LoginOutlined,{})," ",(0,k.t)("Login")]}),(0,i.Y)($,{version:t.version_string,sha:t.version_sha,build:t.build_number})]})},B=e=>{const[,a]=(0,S.sq)({databaseAdded:S.sJ,datasetAdded:S.sJ});return(0,i.Y)(j,{setQuery:a,...e})};class K extends o.PureComponent{constructor(...e){super(...e),this.state={hasError:!1},this.noop=()=>{}}static getDerivedStateFromError(){return{hasError:!0}}render(){return this.state.hasError?(0,i.Y)(j,{setQuery:this.noop,...this.props}):this.props.children}}const J=e=>(0,i.Y)(K,{...e,children:(0,i.Y)(B,{...e})}),G=r.I4.header`
  ${({theme:e})=>`\n      background-color: ${e.colorBgContainer};\n      border-bottom: 1px solid ${e.colorBorderSecondary};\n      z-index: 10;\n\n      &:nth-last-of-type(2) nav {\n        margin-bottom: 2px;\n      }\n      .caret {\n        display: none;\n      }\n      & .ant-image{\n        display: contents;\n        height: 100%;\n        padding: ${e.sizeUnit}px\n          ${2*e.sizeUnit}px\n          ${e.sizeUnit}px\n          ${4*e.sizeUnit}px;\n      }\n      .navbar-brand {\n        display: flex;\n        flex-direction: column;\n        justify-content: center;\n        /* must be exactly the height of the Antd navbar */\n        min-height: 50px;\n        padding: ${e.sizeUnit}px\n          ${2*e.sizeUnit}px\n          ${e.sizeUnit}px\n          ${4*e.sizeUnit}px;\n        max-width: ${e.sizeUnit*e.brandIconMaxWidth}px;\n        img {\n          height: 100%;\n          object-fit: contain;\n        }\n        &:focus {\n          border-color: transparent;\n        }\n        &:focus-visible {\n          border-color: ${e.colorPrimaryText};\n        }\n      }\n      .navbar-brand-text {\n        border-left: 1px solid ${e.colorBorderSecondary};\n        border-right: 1px solid ${e.colorBorderSecondary};\n        height: 100%;\n        color: ${e.colorText};\n        padding-left: ${4*e.sizeUnit}px;\n        padding-right: ${4*e.sizeUnit}px;\n        margin-right: ${6*e.sizeUnit}px;\n        font-size: ${e.fontSizeLG}px;\n        float: left;\n        display: flex;\n        flex-direction: column;\n        justify-content: center;\n\n        span {\n          max-width: ${58*e.sizeUnit}px;\n          white-space: nowrap;\n          overflow: hidden;\n          text-overflow: ellipsis;\n        }\n        @media (max-width: 1127px) {\n          display: none;\n        }\n      }\n      @media (max-width: 767px) {\n        .navbar-brand {\n          float: none;\n        }\n      }\n      @media (max-width: 767px) {\n        .ant-menu-item {\n          padding: 0 ${6*e.sizeUnit}px 0\n            ${3*e.sizeUnit}px !important;\n        }\n        .ant-menu > .ant-menu-item > span > a {\n          padding: 0px;\n        }\n        .main-nav .ant-menu-submenu-title > svg:nth-of-type(1) {\n          display: none;\n        }\n      }\n  `}
`,{SubMenu:Q}=c.NG,W=(0,r.I4)(Q)`
  ${({theme:e})=>s.AH`
    [data-icon="caret-down"] {
      color: ${e.colorIcon};
      font-size: ${e.fontSizeXS}px;
      margin-left: ${e.sizeUnit}px;
    }
    &.ant-menu-submenu {
        padding: ${2*e.sizeUnit}px ${4*e.sizeUnit}px;
        display: flex;
        align-items: center;
        height: 100%;  &.ant-menu-submenu-active {
    .ant-menu-title-content {
      color: ${e.colorPrimary};
    }
  }
  `}
`,{useBreakpoint:X}=h.Grid;function Z({data:{menu:e,brand:a,navbar_right:t,settings:n,environment_tag:s},isFrontendRoute:y=()=>!1}){const[x,Y]=(0,o.useState)("horizontal"),C=X(),w=(0,_.Q1)(),S=(0,r.DP)();let F;(0,o.useEffect)((()=>{function e(){window.innerWidth<=767?Y("inline"):Y("horizontal")}e();const a=l()((()=>e()),10);return window.addEventListener("resize",a),()=>window.removeEventListener("resize",a)}),[]),function(e){e.Explore="/explore",e.Dashboard="/dashboard",e.Chart="/chart",e.Datasets="/tablemodelview"}(F||(F={}));const k=[],[D,$]=(0,o.useState)(k),E=(0,m.zy)();return(0,o.useEffect)((()=>{const e=E.pathname;switch(!0){case e.startsWith(F.Dashboard):$(["Dashboards"]);break;case e.startsWith(F.Chart)||e.startsWith(F.Explore):$(["Charts"]);break;case e.startsWith(F.Datasets):$(["Datasets"]);break;default:$(k)}}),[E.pathname]),(0,d.P3)(f.vX.standalone)||w.hideNav?(0,i.Y)(i.FK,{}):(0,i.Y)(G,{className:"top",id:"main-menu",role:"navigation",children:(0,i.FD)(h.Row,{children:[(0,i.FD)(h.Col,{md:16,xs:24,style:{display:"flex"},children:[(0,i.Y)(u.m,{id:"brand-tooltip",placement:"bottomLeft",title:a.tooltip,arrow:{pointAtCenter:!0},children:(()=>{let e;if(S.brandLogoUrl){let a={padding:"0px",margin:"0px"};S.brandLogoHeight&&(a={...a,height:S.brandLogoHeight,minHeight:"0px"}),S.brandLogoMargin&&(a={...a,margin:S.brandLogoMargin}),e=(0,i.Y)(v.o.Link,{href:S.brandLogoHref,className:"navbar-brand",style:a,children:(0,i.Y)(h.Image,{preview:!1,src:S.brandLogoUrl,alt:S.brandLogoAlt||"Apache Superset"})})}else e=y(window.location.pathname)?(0,i.Y)(p.Kt,{className:"navbar-brand",to:a.path,children:(0,i.Y)(h.Image,{preview:!1,src:a.icon,alt:a.alt})}):(0,i.Y)(v.o.Link,{className:"navbar-brand",href:a.path,tabIndex:-1,children:(0,i.Y)(h.Image,{preview:!1,src:a.icon,alt:a.alt})});return(0,i.Y)(i.FK,{children:e})})()}),a.text&&(0,i.Y)("div",{className:"navbar-brand-text",children:(0,i.Y)("span",{children:a.text})}),(0,i.Y)(c.NG,{mode:x,className:"main-nav",selectedKeys:D,disabledOverflow:!0,children:e.map(((e,a)=>{var t;return(({label:e,childs:a,url:t,index:n,isFrontendRoute:l})=>t&&l?(0,i.Y)(c.NG.Item,{role:"presentation",children:(0,i.Y)(g.k2,{role:"button",to:t,activeClassName:"is-active",children:e})},e):t?(0,i.Y)(c.NG.Item,{children:(0,i.Y)(v.o.Link,{href:t,children:e})},e):(0,i.Y)(W,{title:e,icon:"inline"===x?(0,i.Y)(i.FK,{}):(0,i.Y)(b.F.CaretDownOutlined,{iconSize:"xs"}),children:null==a?void 0:a.map(((a,t)=>"string"==typeof a&&"-"===a&&"Data"!==e?(0,i.Y)(c.NG.Divider,{},`$${t}`):"string"!=typeof a?(0,i.Y)(c.NG.Item,{children:a.isFrontendRoute?(0,i.Y)(g.k2,{to:a.url||"",exact:!0,activeClassName:"is-active",children:a.label}):(0,i.Y)(v.o.Link,{href:a.url,children:a.label})},`${a.label}`):null))},n))({index:a,...e,isFrontendRoute:y(e.url),childs:null==(t=e.childs)?void 0:t.map((e=>"string"==typeof e?e:{...e,isFrontendRoute:y(e.url)}))})}))})]}),(0,i.Y)(h.Col,{md:8,xs:24,children:(0,i.Y)(J,{align:C.md?"flex-end":"flex-start",settings:n,navbarRight:t,isFrontendRoute:y,environmentTag:s})})]})})}function ee({data:e,...a}){const t={...e},n={Data:!0,Security:!0,Manage:!0},l=[],o=[];return t.menu.forEach((e=>{if(!e)return;const a=[],t={...e};e.childs&&(e.childs.forEach((e=>{("string"==typeof e||e.label)&&a.push(e)})),t.childs=a),n.hasOwnProperty(e.name)?o.push(t):l.push(t)})),t.menu=l,t.settings=o,(0,i.Y)(Z,{data:t,...a})}},11753:(e,a,t)=>{t.d(a,{hT:()=>We,Ay:()=>aa});var n=t(44383),l=t.n(n),i=t(62193),o=t.n(i),r=t(2445),s=t(1763),d=t(81465),c=t(74098),h=t(24002),u=t(61574),p=t(24777),m=t(21325),g=t(23195),b=t(2801),v=t(94185),_=t(17437),f=t(42566),y=t(8558),x=t(4651),Y=t(95018);const C=({buttonText:e,icon:a,altText:t,...n})=>(0,r.Y)(x.Z,{hoverable:!0,role:"button",tabIndex:0,"aria-label":e,onKeyDown:e=>{"Enter"!==e.key&&" "!==e.key||(n.onClick&&n.onClick(e)," "===e.key&&e.preventDefault()),null==n.onKeyDown||n.onKeyDown(e)},cover:(0,r.Y)("div",{css:_.AH`
          display: flex;
          align-content: center;
          align-items: center;
          height: 100px;
        `,children:a?(0,r.Y)("img",{src:a,alt:t||e,css:_.AH`
              width: 100%;
              object-fit: contain;
              height: 48px;
            `}):(0,r.Y)(y.F.DatabaseOutlined,{iconSize:"xxl","aria-label":"default-icon"})}),css:e=>({padding:3*e.sizeUnit,textAlign:"center",...n.style}),...n,children:(0,r.Y)(Y.m,{title:e,children:(0,r.Y)(f.o.Text,{ellipsis:!0,children:e})})});var w,S,F=t(32202),k=t(88217),D=t(97163),$=t(5250),E=t(29645),N=t(56196),A=t(9876),T=t(64457),I=t(86784),z=t(46720),M=t(51692);!function(e){e.SqlalchemyUri="sqlalchemy_form",e.DynamicForm="dynamic_form"}(w||(w={})),function(e){e.GSheet="gsheets",e.BigQuery="bigquery",e.Snowflake="snowflake"}(S||(S={}));var U=t(46942),P=t.n(U),O=t(99106),L=t(43303),q=t(64917),R=t(45207),H=t(52167);const V=_.AH`
  margin-bottom: 0;
`,j=d.I4.header`
  padding: ${({theme:e})=>2*e.sizeUnit}px
    ${({theme:e})=>4*e.sizeUnit}px;
  line-height: ${({theme:e})=>6*e.sizeUnit}px;

  .helper-top {
    padding-bottom: 0;
    color: ${({theme:e})=>e.colorText};
    font-size: ${({theme:e})=>e.fontSizeSM}px;
    margin: 0;
  }

  .subheader-text {
    line-height: ${({theme:e})=>4.25*e.sizeUnit}px;
  }

  .helper-bottom {
    padding-top: 0;
    color: ${({theme:e})=>e.colorText};
    font-size: ${({theme:e})=>e.fontSizeSM}px;
    margin: 0;
  }

  h4 {
    color: ${({theme:e})=>e.colorText};
    font-size: ${({theme:e})=>e.fontSizeLG}px;
    margin: 0;
    padding: 0;
    line-height: ${({theme:e})=>8*e.sizeUnit}px;
  }

  .select-db {
    padding-bottom: ${({theme:e})=>2*e.sizeUnit}px;
    .helper {
      margin: 0;
    }

    h4 {
      margin: 0 0 ${({theme:e})=>4*e.sizeUnit}px;
    }
  }
`,B=_.AH`
  .ant-tabs-top {
    margin-top: 0;
  }
  .ant-tabs-top > .ant-tabs-nav {
    margin-bottom: 0;
  }
  .ant-tabs-tab {
    margin-right: 0;
  }
`,K=_.AH`
  .ant-modal-body {
    padding-left: 0;
    padding-right: 0;
    padding-top: 0;
  }
`,J=e=>_.AH`
  margin-bottom: ${5*e.sizeUnit}px;
  svg {
    margin-bottom: ${.25*e.sizeUnit}px;
  }
  display: flex;
`,G=e=>_.AH`
  padding-left: ${2*e.sizeUnit}px;
  padding-right: ${2*e.sizeUnit}px;
`,Q=e=>_.AH`
  padding: ${4*e.sizeUnit}px ${4*e.sizeUnit}px 0;
`,W=e=>_.AH`
  .ant-select-dropdown {
    height: ${40*e.sizeUnit}px;
  }

  .ant-modal-header {
    padding: ${4.5*e.sizeUnit}px ${4*e.sizeUnit}px
      ${4*e.sizeUnit}px;
  }

  .ant-modal-close-x .close {
    opacity: 1;
  }

  .ant-modal-body {
    height: ${180.5*e.sizeUnit}px;
  }

  .ant-modal-footer {
    height: ${16.25*e.sizeUnit}px;
  }
`,X=e=>_.AH`
  margin: ${4*e.sizeUnit}px 0;
`,Z=d.I4.div`
  ${({theme:e})=>_.AH`
    margin: 0 ${4*e.sizeUnit}px ${4*e.sizeUnit}px;
  `}
`,ee=e=>_.AH`
  .required {
    margin-left: ${e.sizeUnit/2}px;
    color: ${e.colorError};
  }

  .helper {
    display: block;
    padding: ${e.sizeUnit}px 0;
    color: ${e.colorTextSecondary};
    font-size: ${e.fontSizeSM}px;
    text-align: left;
  }
`,ae=e=>_.AH`
  .form-group {
    margin-bottom: ${4*e.sizeUnit}px;
    &-w-50 {
      display: inline-block;
      width: ${`calc(50% - ${4*e.sizeUnit}px)`};
      & + .form-group-w-50 {
        margin-left: ${8*e.sizeUnit}px;
      }
    }
  }
  .helper {
    color: ${e.colorTextSecondary};
    font-size: ${e.fontSizeSM}px;
    margin-top: ${1.5*e.sizeUnit}px;
  }
  .ant-tabs-content-holder {
    overflow: auto;
    max-height: 480px;
  }
`,te=e=>_.AH`
  label {
    color: ${e.colorText};
    font-size: ${e.fontSizeSM}px;
    margin-bottom: 0;
  }
`,ne=d.I4.div`
  ${({theme:e})=>_.AH`
    margin-bottom: ${6*e.sizeUnit}px;
    &.mb-0 {
      margin-bottom: 0;
    }
    &.mb-8 {
      margin-bottom: ${2*e.sizeUnit}px;
    }

    &.extra-container {
      padding-top: ${2*e.sizeUnit}px;
    }

    .input-container {
      display: flex;
      align-items: top;

      label {
        display: flex;
        margin-left: ${2*e.sizeUnit}px;
        margin-top: ${.75*e.sizeUnit}px;
        font-family: ${e.fontFamily};
        font-size: ${e.fontSize}px;
      }

      i {
        margin: 0 ${e.sizeUnit}px;
      }
    }

    input,
    textarea {
      flex: 1 1 auto;
    }

    textarea {
      height: 160px;
      resize: none;
    }

    input::placeholder,
    textarea::placeholder {
      color: ${e.colorTextPlaceholder};
    }

    textarea,
    input[type='text'],
    input[type='number'] {
      padding: ${1.5*e.sizeUnit}px ${2*e.sizeUnit}px;
      border-style: none;
      border: 1px solid ${e.colorBorder};
      border-radius: ${e.borderRadius}px;

      &[name='name'] {
        flex: 0 1 auto;
        width: 40%;
      }
    }
    &.expandable {
      height: 0;
      overflow: hidden;
      transition: height 0.25s;
      margin-left: ${8*e.sizeUnit}px;
      margin-bottom: 0;
      padding: 0;
      &.open {
        height: ${108}px;
        padding-right: ${5*e.sizeUnit}px;
      }
    }
  `}
`,le=(0,d.I4)(H.iN)`
  flex: 1 1 auto;
  /* Border is already applied by AceEditor itself */
`,ie=d.I4.div`
  padding-top: ${({theme:e})=>e.sizeUnit}px;
  .input-container {
    padding-top: ${({theme:e})=>e.sizeUnit}px;
    padding-bottom: ${({theme:e})=>e.sizeUnit}px;
  }
  &.expandable {
    height: 0;
    overflow: hidden;
    transition: height 0.25s;
    margin-left: ${({theme:e})=>7*e.sizeUnit}px;
    &.open {
      height: ${261}px;
      &.ctas-open {
        height: ${363}px;
      }
    }
  }
`,oe=d.I4.div`
  padding: 0 ${({theme:e})=>4*e.sizeUnit}px;
  margin-top: ${({theme:e})=>6*e.sizeUnit}px;
`,re=e=>_.AH`
  text-transform: initial;
  padding-right: ${2*e.sizeUnit}px;
`,se=e=>_.AH`
  font-size: ${3.5*e.sizeUnit}px;
  text-transform: initial;
  padding-right: ${2*e.sizeUnit}px;
`,de=d.I4.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 0px;

  .helper {
    color: ${({theme:e})=>e.colorTextSecondary};
    font-size: ${({theme:e})=>e.fontSizeSM}px;
    margin: 0px;
  }
`,ce=(d.I4.div`
  color: ${({theme:e})=>e.colorText};
  font-weight: ${({theme:e})=>e.fontWeightStrong};
  font-size: ${({theme:e})=>e.fontSize}px;
`,d.I4.div`
  color: ${({theme:e})=>e.colorText};
  font-size: ${({theme:e})=>e.fontSizeSM}px;
`,d.I4.div`
  color: ${({theme:e})=>e.colorTextSecondary};
  font-size: ${({theme:e})=>e.fontSizeSM}px;
`),he=d.I4.div`
  color: ${({theme:e})=>e.colorText};
  font-size: ${({theme:e})=>e.fontSizeLG}px;
  font-weight: ${({theme:e})=>e.fontWeightStrong};
`,ue=d.I4.div`
  .catalog-type-select {
    margin: 0 0 20px;
  }

  .label-select {
    color: ${({theme:e})=>e.colorText};
    font-size: 11px;
    margin: 0 5px ${({theme:e})=>2*e.sizeUnit}px;
  }

  .label-paste {
    color: ${({theme:e})=>e.colorTextSecondary};
    font-size: 11px;
    line-height: 16px;
  }

  .input-container {
    margin: ${({theme:e})=>4*e.sizeUnit}px 0;
    display: flex;
    flex-direction: column;
}
  }
  .input-form {
    height: 100px;
    width: 100%;
    border: 1px solid ${({theme:e})=>e.colorBorder};
    border-radius: ${({theme:e})=>e.borderRadius}px;
    resize: vertical;
    padding: ${({theme:e})=>1.5*e.sizeUnit}px
      ${({theme:e})=>2*e.sizeUnit}px;
    &::placeholder {
      color: ${({theme:e})=>e.colorTextPlaceholder};
    }
  }

  .input-container {
    width: 100%;

    button {
      width: fit-content;
    }

    .credentials-uploaded {
      display: flex;
      align-items: center;
      gap: ${({theme:e})=>3*e.sizeUnit}px;
      width: fit-content;
    }

    .credentials-uploaded-btn, .credentials-uploaded-remove {
      flex: 0 0 auto;
    }

    /* hide native file upload input element */
    .input-upload {
      display: none !important;
    }
  }`,pe=d.I4.div`
  .preferred {
    .superset-button {
      margin-left: 0;
    }
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    margin: ${({theme:e})=>4*e.sizeUnit}px;
  }

  .preferred-item {
    width: 32%;
    margin-bottom: ${({theme:e})=>2.5*e.sizeUnit}px;
  }

  .available {
    margin: ${({theme:e})=>4*e.sizeUnit}px;
    .available-label {
      font-size: ${({theme:e})=>e.fontSizeLG}px;
      font-weight: ${({theme:e})=>e.fontWeightStrong};
      margin: ${({theme:e})=>6*e.sizeUnit}px 0;
    }
    .available-select {
      width: 100%;
    }
  }

  .label-available-select {
    font-size: ${({theme:e})=>e.fontSizeSM}px;
  }
`,me=(0,d.I4)(k.$)`
  width: ${({theme:e})=>40*e.sizeUnit}px;
`,ge=d.I4.div`
  position: sticky;
  top: 0;
  z-index: ${({theme:e})=>e.zIndexPopupBase};
  background: ${({theme:e})=>e.colorBgLayout};
  height: auto;
`,be=d.I4.div`
  margin-bottom: 16px;

  .catalog-type-select {
    margin: 0 0 20px;
  }

  .gsheet-title {
    font-size: ${({theme:e})=>e.fontSizeLG}px;
    font-weight: ${({theme:e})=>e.fontWeightStrong};
    margin: ${({theme:e})=>10*e.sizeUnit}px 0 16px;
  }

  .catalog-label {
    margin: 0 0 7px;
  }

  .catalog-name {
    display: flex;
    .catalog-name-input {
      width: 95%;
      margin-bottom: 0px;
    }
  }

  .catalog-name-url {
    margin: 4px 0;
    width: 95%;
  }

  .catalog-add-btn {
    width: 95%;
  }
`,ve=d.I4.div`
  margin: ${({theme:e})=>4*e.sizeUnit}px;
  .ant-progress-inner {
    display: none;
  }

  .ant-upload-list-item-card-actions {
    display: none;
  }
`,_e=({db:e,onInputChange:a,onTextChange:t,onEditorChange:n,onExtraInputChange:l,onExtraEditorChange:i,extraExtension:o})=>{var s,u,p,m,g;const b=!(null==e||!e.expose_in_sqllab),v=!!(null!=e&&e.allow_ctas||null!=e&&e.allow_cvas),_=null==e||null==(s=e.engine_information)?void 0:s.supports_file_upload,f=null==e||null==(u=e.engine_information)?void 0:u.supports_dynamic_catalog,y=JSON.parse((null==e?void 0:e.extra)||"{}",((e,a)=>"engine_params"===e&&"object"==typeof a?JSON.stringify(a):a)),x=(0,R.p)(null==e?void 0:e.masked_encrypted_extra,{errorPrefix:"Invalid secure extra JSON"}),Y=Object.keys((null==y?void 0:y.metadata_params)||{}).length?"string"==typeof(null==y?void 0:y.metadata_params)?null==y?void 0:y.metadata_params:JSON.stringify(null==y?void 0:y.metadata_params):"",C=(0,R.p)(Y,{errorPrefix:"Invalid metadata parameters JSON"}),w=Object.keys((null==y?void 0:y.engine_params)||{}).length?"string"==typeof(null==y?void 0:y.engine_params)?null==y?void 0:y.engine_params:JSON.stringify(null==y?void 0:y.engine_params):"",S=(0,R.p)(w,{errorPrefix:"Invalid engine parameters JSON"}),F=(0,d.DP)(),k=null==o?void 0:o.component,D=null==o?void 0:o.logo,N=null==o?void 0:o.description,A=!!(0,O.G7)(O.TO.ForceSqlLabRunAsync)||!(null==e||!e.allow_run_async),T=(0,O.G7)(O.TO.ForceSqlLabRunAsync),[I,z]=(0,h.useState)();return(0,h.useEffect)((()=>{b||void 0===I||z(void 0)}),[b]),(0,r.Y)(L.S,{expandIconPosition:"end",accordion:!0,modalMode:!0,activeKey:I,onChange:e=>z(e),items:[{key:"sql-lab",label:(0,r.Y)(q.s,{title:(0,c.t)("SQL Lab"),subtitle:(0,c.t)("Adjust how this database will interact with SQL Lab."),testId:"sql-lab-label-test"}),children:(0,r.Y)(r.FK,{children:(0,r.FD)(ne,{css:V,children:[(0,r.FD)("div",{className:"input-container",children:[(0,r.Y)(E.Checkbox,{id:"expose_in_sqllab",name:"expose_in_sqllab",indeterminate:!1,checked:!(null==e||!e.expose_in_sqllab),onChange:a,children:(0,c.t)("Expose database in SQL Lab")}),(0,r.Y)($.I,{tooltip:(0,c.t)("Allow this database to be queried in SQL Lab")})]}),(0,r.FD)(ie,{className:P()("expandable",{open:b,"ctas-open":v}),children:[(0,r.Y)(ne,{css:V,children:(0,r.FD)("div",{className:"input-container",children:[(0,r.Y)(E.Checkbox,{id:"allow_ctas",name:"allow_ctas",indeterminate:!1,checked:!(null==e||!e.allow_ctas),onChange:a,children:(0,c.t)("Allow CREATE TABLE AS")}),(0,r.Y)($.I,{tooltip:(0,c.t)("Allow creation of new tables based on queries")})]})}),(0,r.FD)(ne,{css:V,children:[(0,r.FD)("div",{className:"input-container",children:[(0,r.Y)(E.Checkbox,{id:"allow_cvas",name:"allow_cvas",indeterminate:!1,checked:!(null==e||!e.allow_cvas),onChange:a,children:(0,c.t)("Allow CREATE VIEW AS")}),(0,r.Y)($.I,{tooltip:(0,c.t)("Allow creation of new views based on queries")})]}),(0,r.FD)(ne,{className:P()("expandable",{open:v}),children:[(0,r.Y)("div",{className:"control-label",children:(0,c.t)("CTAS & CVAS SCHEMA")}),(0,r.Y)("div",{className:"input-container",children:(0,r.Y)(E.Input,{type:"text",name:"force_ctas_schema",placeholder:(0,c.t)("Create or select schema..."),onChange:a,value:(null==e?void 0:e.force_ctas_schema)||""})}),(0,r.Y)("div",{className:"helper",children:(0,c.t)("Force all tables and views to be created in this schema when clicking CTAS or CVAS in SQL Lab.")})]})]}),(0,r.Y)(ne,{css:V,children:(0,r.FD)("div",{className:"input-container",children:[(0,r.Y)(E.Checkbox,{id:"allow_dml",name:"allow_dml",indeterminate:!1,checked:!(null==e||!e.allow_dml),onChange:a,children:(0,c.t)("Allow DDL and DML")}),(0,r.Y)($.I,{tooltip:(0,c.t)("Allow the execution of DDL (Data Definition Language: CREATE, DROP, TRUNCATE, etc.) and DML (Data Modification Language: INSERT, UPDATE, DELETE, etc)")})]})}),(0,r.Y)(ne,{css:V,children:(0,r.FD)("div",{className:"input-container",children:[(0,r.Y)(E.Checkbox,{id:"cost_estimate_enabled",name:"cost_estimate_enabled",indeterminate:!1,checked:!(null==y||!y.cost_estimate_enabled),onChange:l,children:(0,c.t)("Enable query cost estimation")}),(0,r.Y)($.I,{tooltip:(0,c.t)("For Bigquery, Presto and Postgres, shows a button to compute cost before running a query.")})]})}),(0,r.Y)(ne,{css:V,children:(0,r.FD)("div",{className:"input-container",children:[(0,r.Y)(E.Checkbox,{id:"allows_virtual_table_explore",name:"allows_virtual_table_explore",indeterminate:!1,checked:!1!==(null==y?void 0:y.allows_virtual_table_explore),onChange:l,children:(0,c.t)("Allow this database to be explored")}),(0,r.Y)($.I,{tooltip:(0,c.t)("When enabled, users are able to visualize SQL Lab results in Explore.")})]})}),(0,r.Y)(ne,{css:V,children:(0,r.FD)("div",{className:"input-container",children:[(0,r.Y)(E.Checkbox,{id:"disable_data_preview",name:"disable_data_preview",indeterminate:!1,checked:!(null==y||!y.disable_data_preview),onChange:l,children:(0,c.t)("Disable SQL Lab data preview queries")}),(0,r.Y)($.I,{tooltip:(0,c.t)("Disable data preview when fetching table metadata in SQL Lab.  Useful to avoid browser performance issues when using  databases with very wide tables.")})]})}),(0,r.Y)(ne,{children:(0,r.FD)("div",{className:"input-container",children:[(0,r.Y)(E.Checkbox,{id:"expand_rows",name:"expand_rows",indeterminate:!1,checked:!(null==y||null==(p=y.schema_options)||!p.expand_rows),onChange:l,children:(0,c.t)("Enable row expansion in schemas")}),(0,r.Y)($.I,{tooltip:(0,c.t)("For Trino, describe full schemas of nested ROW types, expanding them with dotted paths")})]})})]})]})})},{key:"performance",label:(0,r.Y)(q.s,{title:(0,c.t)("Performance"),subtitle:(0,c.t)("Adjust performance settings of this database."),testId:"performance-label-test"}),children:(0,r.FD)(r.FK,{children:[(0,r.FD)(ne,{className:"mb-8",children:[(0,r.Y)("div",{className:"control-label",children:(0,c.t)("Chart cache timeout")}),(0,r.Y)("div",{className:"input-container",children:(0,r.Y)(E.Input,{type:"number",name:"cache_timeout",value:(null==e?void 0:e.cache_timeout)||"",placeholder:(0,c.t)("Enter duration in seconds"),onChange:a})}),(0,r.Y)("div",{className:"helper",children:(0,c.t)("Duration (in seconds) of the caching timeout for charts of this database. A timeout of 0 indicates that the cache never expires, and -1 bypasses the cache. Note this defaults to the global timeout if undefined.")})]}),(0,r.FD)(ne,{children:[(0,r.Y)("div",{className:"control-label",children:(0,c.t)("Schema cache timeout")}),(0,r.Y)("div",{className:"input-container",children:(0,r.Y)(E.Input,{type:"number",name:"schema_cache_timeout",value:(null==y||null==(m=y.metadata_cache_timeout)?void 0:m.schema_cache_timeout)||"",placeholder:(0,c.t)("Enter duration in seconds"),onChange:l})}),(0,r.Y)("div",{className:"helper",children:(0,c.t)("Duration (in seconds) of the metadata caching timeout for schemas of this database. If left unset, the cache never expires.")})]}),(0,r.FD)(ne,{children:[(0,r.Y)("div",{className:"control-label",children:(0,c.t)("Table cache timeout")}),(0,r.Y)("div",{className:"input-container",children:(0,r.Y)(E.Input,{type:"number",name:"table_cache_timeout",value:(null==y||null==(g=y.metadata_cache_timeout)?void 0:g.table_cache_timeout)||"",placeholder:(0,c.t)("Enter duration in seconds"),onChange:l})}),(0,r.Y)("div",{className:"helper",children:(0,c.t)("Duration (in seconds) of the metadata caching timeout for tables of this database. If left unset, the cache never expires. ")})]}),(0,r.Y)(ne,{css:{no_margin_bottom:V},children:(0,r.FD)("div",{className:"input-container",children:[(0,r.Y)(E.Checkbox,{id:"allow_run_async",name:"allow_run_async",indeterminate:!1,checked:A,onChange:a,children:(0,c.t)("Asynchronous query execution")}),(0,r.Y)($.I,{tooltip:(0,c.t)("Operate the database in asynchronous mode, meaning that the queries are executed on remote workers as opposed to on the web server itself. This assumes that you have a Celery worker setup as well as a results backend. Refer to the installation docs for more information.")}),T&&(0,r.Y)($.I,{iconStyle:{color:F.colorError},tooltip:(0,c.t)("This option has been disabled by the administrator.")})]})}),(0,r.Y)(ne,{css:{no_margin_bottom:V},children:(0,r.FD)("div",{className:"input-container",children:[(0,r.Y)(E.Checkbox,{id:"cancel_query_on_windows_unload",name:"cancel_query_on_windows_unload",indeterminate:!1,checked:!(null==y||!y.cancel_query_on_windows_unload),onChange:l,children:(0,c.t)("Cancel query on window unload event")}),(0,r.Y)($.I,{tooltip:(0,c.t)("Terminate running queries when browser window closed or navigated to another page. Available for Presto, Hive, MySQL, Postgres and Snowflake databases.")})]})})]})},{key:"security",label:(0,r.Y)(q.s,{title:(0,c.t)("Security"),testId:"security-label-test",subtitle:(0,c.t)("Add extra connection information.")}),children:(0,r.FD)(r.FK,{children:[(0,r.Y)(ne,{css:_?{}:V,children:(0,r.FD)("div",{className:"input-container",children:[(0,r.Y)(E.Checkbox,{id:"per_user_caching",name:"per_user_caching",indeterminate:!1,checked:!(null==y||!y.per_user_caching),onChange:l,children:(0,c.t)("Per user caching")}),(0,r.Y)($.I,{tooltip:(0,c.t)("Cache data separately for each user based on their data access roles and permissions. When disabled, a single cache will be used for all users.")})]})}),(0,r.Y)(ne,{css:_?{}:V,children:(0,r.FD)("div",{className:"input-container",children:[(0,r.Y)(E.Checkbox,{id:"impersonate_user",name:"impersonate_user",indeterminate:!1,checked:!(null==e||!e.impersonate_user),onChange:a,children:(0,c.t)("Impersonate logged in user (Presto, Trino, Drill, Hive, and Google Sheets)")}),(0,r.Y)($.I,{tooltip:(0,c.t)("If Presto or Trino, all the queries in SQL Lab are going to be executed as the currently logged on user who must have permission to run them. If Hive and hive.server2.enable.doAs is enabled, will run the queries as service account, but impersonate the currently logged on user via hive.server2.proxy.user property.")})]})}),_&&(0,r.Y)(ne,{css:null!=e&&e.allow_file_upload?{}:V,children:(0,r.Y)("div",{className:"input-container",children:(0,r.Y)(E.Checkbox,{id:"allow_file_upload",name:"allow_file_upload",indeterminate:!1,checked:!(null==e||!e.allow_file_upload),onChange:a,children:(0,c.t)("Allow file uploads to database")})})}),_&&!(null==e||!e.allow_file_upload)&&(0,r.FD)(ne,{css:V,children:[(0,r.Y)("div",{className:"control-label",children:(0,c.t)("Schemas allowed for File upload")}),(0,r.Y)("div",{className:"input-container",children:(0,r.Y)(E.Input,{type:"text",name:"schemas_allowed_for_file_upload",value:((null==y?void 0:y.schemas_allowed_for_file_upload)||[]).join(","),placeholder:"schema1,schema2",onChange:l})}),(0,r.Y)("div",{className:"helper",children:(0,c.t)("A comma-separated list of schemas that files are allowed to upload to.")})]}),(0,r.FD)(ne,{children:[(0,r.Y)("div",{className:"control-label",children:(0,c.t)("Secure extra")}),(0,r.Y)("div",{className:"input-container",children:(0,r.Y)(le,{name:"masked_encrypted_extra",value:(null==e?void 0:e.masked_encrypted_extra)||"",placeholder:(0,c.t)("Secure extra"),onChange:e=>n({json:e,name:"masked_encrypted_extra"}),width:"100%",height:"160px",annotations:x})}),(0,r.Y)("div",{className:"helper",children:(0,r.Y)("div",{children:(0,c.t)("JSON string containing additional connection configuration. This is used to provide connection information for systems like Hive, Presto and BigQuery which do not conform to the username:password syntax normally used by SQLAlchemy.")})})]}),(0,r.FD)(ne,{children:[(0,r.Y)("div",{className:"control-label",children:(0,c.t)("Root certificate")}),(0,r.Y)("div",{className:"input-container",children:(0,r.Y)(E.Input.TextArea,{name:"server_cert",value:(null==e?void 0:e.server_cert)||"",placeholder:(0,c.t)("Enter CA_BUNDLE"),onChange:t})}),(0,r.Y)("div",{className:"helper",children:(0,c.t)("Optional CA_BUNDLE contents to validate HTTPS requests. Only available on certain database engines.")})]})]})},...o&&k&&N?[{key:null==o?void 0:o.title,collapsible:null!=o.enabled&&o.enabled()?"icon":"disabled",label:(0,r.Y)(q.s,{title:(0,r.FD)(r.FK,{children:[D&&(0,r.Y)(D,{}),null==o?void 0:o.title]}),subtitle:(0,r.Y)(N,{})},null==o?void 0:o.title),children:(0,r.Y)(ne,{css:V,children:(0,r.Y)(k,{db:e,onEdit:o.onEdit})})}]:[],{key:"other",label:(0,r.Y)(q.s,{title:(0,c.t)("Other"),subtitle:(0,c.t)("Additional settings."),testId:"other-label-test"}),children:(0,r.FD)(r.FK,{children:[(0,r.FD)(ne,{children:[(0,r.Y)("div",{className:"control-label",children:(0,c.t)("Metadata Parameters")}),(0,r.Y)("div",{className:"input-container",children:(0,r.Y)(le,{name:"metadata_params",placeholder:(0,c.t)("Metadata Parameters"),onChange:e=>i({json:e,name:"metadata_params"}),width:"100%",height:"160px",value:Object.keys((null==y?void 0:y.metadata_params)||{}).length?"string"==typeof(null==y?void 0:y.metadata_params)?null==y?void 0:y.metadata_params:JSON.stringify(null==y?void 0:y.metadata_params):"",annotations:C})}),(0,r.Y)("div",{className:"helper",children:(0,r.Y)("div",{children:(0,c.t)("The metadata_params object gets unpacked into the sqlalchemy.MetaData call.")})})]}),(0,r.FD)(ne,{children:[(0,r.Y)("div",{className:"control-label",children:(0,c.t)("Engine Parameters")}),(0,r.Y)("div",{className:"input-container",children:(0,r.Y)(le,{name:"engine_params",placeholder:(0,c.t)("Engine Parameters"),onChange:e=>i({json:e,name:"engine_params"}),width:"100%",height:"160px",value:Object.keys((null==y?void 0:y.engine_params)||{}).length?null==y?void 0:y.engine_params:"",annotations:S})}),(0,r.Y)("div",{className:"helper",children:(0,r.Y)("div",{children:(0,c.t)("The engine_params object gets unpacked into the sqlalchemy.create_engine call.")})})]}),(0,r.FD)(ne,{children:[(0,r.Y)("div",{className:"control-label",children:(0,c.t)("Version")}),(0,r.Y)("div",{className:"input-container",children:(0,r.Y)(E.Input,{type:"text",name:"version",placeholder:(0,c.t)("Version number"),onChange:l,value:(null==y?void 0:y.version)||""})}),(0,r.Y)("div",{className:"helper",children:(0,c.t)("Specify the database version. This is used with Presto for query cost estimation, and Dremio for syntax changes, among others.")})]}),(0,r.Y)(ne,{css:V,children:(0,r.FD)("div",{className:"input-container",children:[(0,r.Y)(E.Checkbox,{id:"disable_drill_to_detail",name:"disable_drill_to_detail",indeterminate:!1,checked:!(null==y||!y.disable_drill_to_detail),onChange:l,children:(0,c.t)("Disable drill to detail")}),(0,r.Y)($.I,{tooltip:(0,c.t)("Disables the drill to detail feature for this database.")})]})}),f&&(0,r.Y)(ne,{css:V,children:(0,r.FD)("div",{className:"input-container",children:[(0,r.Y)(E.Checkbox,{id:"allow_multi_catalog",name:"allow_multi_catalog",indeterminate:!1,checked:!(null==y||!y.allow_multi_catalog),onChange:l,children:(0,c.t)("Allow changing catalogs")}),(0,r.Y)($.I,{tooltip:(0,c.t)("Give access to multiple catalogs in a single database connection.")})]})})]})}]})};var fe=t(7840);const ye=({db:e,onInputChange:a,testConnection:t,conf:n,testInProgress:l=!1,children:i})=>{var o,s;const d=(null==fe.A||null==(o=fe.A.DB_MODAL_SQLALCHEMY_FORM)?void 0:o.SQLALCHEMY_DOCS_URL)||"https://docs.sqlalchemy.org/en/13/core/engines.html",h=(null==fe.A||null==(s=fe.A.DB_MODAL_SQLALCHEMY_FORM)?void 0:s.SQLALCHEMY_DISPLAY_TEXT)||"SQLAlchemy docs";return(0,r.FD)(r.FK,{children:[(0,r.FD)(ne,{children:[(0,r.FD)("div",{className:"control-label",children:[(0,c.t)("Display Name"),(0,r.Y)("span",{className:"required",children:"*"})]}),(0,r.Y)("div",{className:"input-container",children:(0,r.Y)(E.Input,{name:"database_name",value:(null==e?void 0:e.database_name)||"",placeholder:(0,c.t)("Name your database"),onChange:a})}),(0,r.Y)("div",{className:"helper",children:(0,c.t)("Pick a name to help you identify this database.")})]}),(0,r.FD)(ne,{children:[(0,r.FD)("div",{className:"control-label",children:[(0,c.t)("SQLAlchemy URI"),(0,r.Y)("span",{className:"required",children:"*"})]}),(0,r.Y)("div",{className:"input-container",children:(0,r.Y)(E.Input,{name:"sqlalchemy_uri",value:(null==e?void 0:e.sqlalchemy_uri)||"",autoComplete:"off",placeholder:(null==e?void 0:e.sqlalchemy_uri_placeholder)||(0,c.t)("dialect+driver://username:password@host:port/database"),onChange:a})}),(0,r.FD)("div",{className:"helper",children:[(0,c.t)("Refer to the")," ",(0,r.Y)("a",{href:d||(null==n?void 0:n.SQLALCHEMY_DOCS_URL)||"",target:"_blank",rel:"noopener noreferrer",children:h||(null==n?void 0:n.SQLALCHEMY_DISPLAY_TEXT)||""})," ",(0,c.t)("for more information on how to structure your URI.")]})]}),i,(0,r.Y)(k.$,{onClick:t,loading:l,cta:!0,buttonStyle:"link",css:e=>(e=>_.AH`
  width: 100%;
  border: 1px solid ${e.colorPrimaryText};
  color: ${e.colorPrimaryText};
  &:hover,
  &:focus {
    border: 1px solid ${e.colorPrimary};
    color: ${e.colorPrimary};
  }
`)(e),children:(0,c.t)("Test connection")})]})};var xe=t(65729),Ye=t(82384);const Ce={account:{label:"Account",helpText:(0,c.t)("Copy the identifier of the account you are trying to connect to."),placeholder:(0,c.t)("e.g. xy12345.us-east-2.aws")},warehouse:{label:"Warehouse",placeholder:(0,c.t)("e.g. compute_wh"),className:"form-group-w-50"},role:{label:"Role",placeholder:(0,c.t)("e.g. AccountAdmin"),className:"form-group-w-50"}},we=({required:e,changeMethods:a,getValidation:t,validationErrors:n,db:l,field:i})=>{var o,s;return(0,r.Y)(F.M,{id:i,name:i,required:e,value:null==l||null==(o=l.parameters)?void 0:o[i],validationMethods:{onBlur:t},errorMessage:null==n?void 0:n[i],placeholder:Ce[i].placeholder,helpText:null==(s=Ce[i])?void 0:s.helpText,label:Ce[i].label||i,onChange:a.onParametersChange,className:Ce[i].className||i})};var Se;!function(e){e[e.JsonUpload=0]="JsonUpload",e[e.CopyPaste=1]="CopyPaste"}(Se||(Se={}));const Fe={gsheets:"service_account_info",bigquery:"credentials_info"},ke=({changeMethods:e,isEditMode:a,db:t,editNewDb:n})=>{var l;const[i,o]=(0,h.useState)([]),[s,d]=(0,h.useState)(Se.JsonUpload.valueOf()),{addDangerToast:u}=(0,T.Yf)(),p=!a,m=(null==t?void 0:t.engine)&&Fe[t.engine],v=null==t||null==(l=t.parameters)?void 0:l[m],f=v&&"object"==typeof v?JSON.stringify(v):v;return(0,h.useEffect)((()=>{e.onParametersChange({target:{name:m,value:""}})}),[]),(0,r.FD)(ue,{children:[p&&(0,r.FD)(r.FK,{children:[(0,r.Y)(g.l,{children:(0,c.t)("How do you want to enter service account credentials?")}),(0,r.Y)(b.A,{defaultValue:s,css:_.AH`
              width: 100%;
            `,onChange:e=>d(e),options:[{value:Se.JsonUpload,label:(0,c.t)("Upload JSON file")},{value:Se.CopyPaste,label:(0,c.t)("Copy and Paste JSON credentials")}]})]}),s===Se.CopyPaste||a||n?(0,r.FD)("div",{className:"input-container",children:[(0,r.Y)(g.l,{children:(0,c.t)("Service Account")}),(0,r.Y)(E.Input.TextArea,{className:"input-form",name:m,value:"boolean"==typeof f?String(f):f,onChange:e.onParametersChange,placeholder:(0,c.t)("Paste content of service credentials JSON file here")})]}):p&&(0,r.Y)("div",{className:"input-container",css:e=>J(e),children:(0,r.Y)(E.Upload,{accept:".json",maxCount:1,fileList:i,beforeUpload:()=>!1,onRemove:()=>(o([]),e.onParametersChange({target:{name:m,value:""}}),!0),onChange:async a=>{var t;const n=null==(t=a.fileList)||null==(t=t[0])?void 0:t.originFileObj;if(n)try{const t=await(e=>new Promise(((a,t)=>{const n=new FileReader;n.readAsText(e),n.onload=()=>a(n.result),n.onerror=t})))(n);e.onParametersChange({target:{type:null,name:m,value:t,checked:!1}}),o(a.fileList)}catch(e){o([]),u((0,c.t)("Unable to read the file, please refresh and try again."))}else e.onParametersChange({target:{name:m,value:""}})},children:(0,r.Y)(k.$,{icon:(0,r.Y)(y.F.LinkOutlined,{iconSize:"m"}),children:(0,c.t)("Upload credentials")})})})]})},De=({clearValidationErrors:e,changeMethods:a,db:t,dbModel:n})=>{var l,i,s;const[d,u]=(0,h.useState)(!1),p=(0,O.G7)(O.TO.SshTunneling),m=(null==n||null==(l=n.engine_information)?void 0:l.disable_ssh_tunneling)||!1,g=p&&!m;return(0,h.useEffect)((()=>{var e;g&&void 0!==(null==t||null==(e=t.parameters)?void 0:e.ssh)&&u(t.parameters.ssh)}),[null==t||null==(i=t.parameters)?void 0:i.ssh,g]),(0,h.useEffect)((()=>{var e;g&&void 0===(null==t||null==(e=t.parameters)?void 0:e.ssh)&&!o()(null==t?void 0:t.ssh_tunnel)&&a.onParametersChange({target:{type:"toggle",name:"ssh",checked:!0,value:!0}})}),[a,null==t||null==(s=t.parameters)?void 0:s.ssh,null==t?void 0:t.ssh_tunnel,g]),g?(0,r.FD)("div",{css:e=>J(e),children:[(0,r.Y)(E.Switch,{checked:d,onChange:t=>{u(t),a.onParametersChange({target:{type:"toggle",name:"ssh",checked:!0,value:t}}),e()}}),(0,r.Y)("span",{css:G,children:(0,c.t)("SSH Tunnel")}),(0,r.Y)($.I,{tooltip:(0,c.t)("SSH Tunnel configuration parameters"),placement:"right"})]}):null};var $e;const Ee=["host","port","database","default_catalog","default_schema","username","password","access_token","http_path","http_path_field","database_name","project_id","catalog","credentials_info","service_account_info","query","encryption","account","warehouse","role","ssh","oauth2_client_info"],Ne={host:({required:e,changeMethods:a,getValidation:t,validationErrors:n,db:l,isValidating:i})=>{var o;return(0,r.Y)(F.M,{isValidating:i,id:"host",name:"host",value:null==l||null==(o=l.parameters)?void 0:o.host,required:e,hasTooltip:!0,tooltipText:(0,c.t)("This can be either an IP address (e.g. 127.0.0.1) or a domain name (e.g. mydatabase.com)."),validationMethods:{onBlur:t},errorMessage:null==n?void 0:n.host,placeholder:(0,c.t)("e.g. 127.0.0.1"),className:"form-group-w-50",label:(0,c.t)("Host"),onChange:a.onParametersChange})},http_path:({required:e,changeMethods:a,getValidation:t,validationErrors:n,db:l,isValidating:i})=>{var o;const s=JSON.parse((null==l?void 0:l.extra)||"{}");return(0,r.Y)(F.M,{isValidating:i,id:"http_path",name:"http_path",required:e,value:null==(o=s.engine_params)||null==(o=o.connect_args)?void 0:o.http_path,validationMethods:{onBlur:t},errorMessage:null==n?void 0:n.http_path,placeholder:(0,c.t)("e.g. sql/protocolv1/o/12345"),label:"HTTP Path",onChange:a.onExtraInputChange,helpText:(0,c.t)("Copy the name of the HTTP Path of your cluster.")})},http_path_field:({required:e,changeMethods:a,getValidation:t,validationErrors:n,db:l,isValidating:i})=>{var o;return(0,r.Y)(F.M,{id:"http_path_field",name:"http_path_field",required:e,isValidating:i,value:null==l||null==(o=l.parameters)?void 0:o.http_path_field,validationMethods:{onBlur:t},errorMessage:null==n?void 0:n.http_path,placeholder:(0,c.t)("e.g. sql/protocolv1/o/12345"),label:"HTTP Path",onChange:a.onParametersChange,helpText:(0,c.t)("Copy the name of the HTTP Path of your cluster.")})},port:({required:e,changeMethods:a,getValidation:t,validationErrors:n,db:l,isValidating:i})=>{var o;return(0,r.Y)(r.FK,{children:(0,r.Y)(F.M,{id:"port",name:"port",type:"number",isValidating:i,required:e,value:null==l||null==(o=l.parameters)?void 0:o.port,validationMethods:{onBlur:t},errorMessage:null==n?void 0:n.port,placeholder:(0,c.t)("e.g. 5432"),className:"form-group-w-50",label:(0,c.t)("Port"),onChange:a.onParametersChange})})},database:({required:e,changeMethods:a,getValidation:t,validationErrors:n,placeholder:l,db:i,isValidating:o})=>{var s;return(0,r.Y)(F.M,{isValidating:o,id:"database",name:"database",required:e,value:null==i||null==(s=i.parameters)?void 0:s.database,validationMethods:{onBlur:t},errorMessage:null==n?void 0:n.database,placeholder:null!=l?l:(0,c.t)("e.g. world_population"),label:(0,c.t)("Database name"),onChange:a.onParametersChange,helpText:(0,c.t)("Copy the name of the database you are trying to connect to.")})},default_catalog:({required:e,changeMethods:a,getValidation:t,validationErrors:n,db:l,isValidating:i})=>{var o;return(0,r.Y)(F.M,{isValidating:i,id:"default_catalog",name:"default_catalog",required:e,value:null==l||null==(o=l.parameters)?void 0:o.default_catalog,validationMethods:{onBlur:t},errorMessage:null==n?void 0:n.default_catalog,placeholder:(0,c.t)("e.g. hive_metastore"),label:(0,c.t)("Default Catalog"),onChange:a.onParametersChange,helpText:(0,c.t)("The default catalog that should be used for the connection.")})},default_schema:({required:e,changeMethods:a,getValidation:t,validationErrors:n,db:l,isValidating:i})=>{var o;return(0,r.Y)(F.M,{id:"default_schema",name:"default_schema",required:e,isValidating:i,value:null==l||null==(o=l.parameters)?void 0:o.default_schema,validationMethods:{onBlur:t},errorMessage:null==n?void 0:n.default_schema,placeholder:(0,c.t)("e.g. default"),label:(0,c.t)("Default Schema"),onChange:a.onParametersChange,helpText:(0,c.t)("The default schema that should be used for the connection.")})},username:({required:e,changeMethods:a,getValidation:t,validationErrors:n,db:l,isValidating:i})=>{var o;return(0,r.Y)(F.M,{id:"username",name:"username",required:e,isValidating:i,value:null==l||null==(o=l.parameters)?void 0:o.username,validationMethods:{onBlur:t},errorMessage:null==n?void 0:n.username,placeholder:(0,c.t)("e.g. Analytics"),label:(0,c.t)("Username"),onChange:a.onParametersChange})},password:({required:e,changeMethods:a,getValidation:t,validationErrors:n,db:l,isEditMode:i,isValidating:o})=>{var s;return(0,r.Y)(F.M,{id:"password",name:"password",required:e,isValidating:o,visibilityToggle:!i,value:null==l||null==(s=l.parameters)?void 0:s.password,validationMethods:{onBlur:t},errorMessage:null==n?void 0:n.password,placeholder:(0,c.t)("e.g. ********"),label:(0,c.t)("Password"),onChange:a.onParametersChange})},oauth2_client_info:({changeMethods:e,db:a,default_value:t})=>{var n,l,i,o,s;const d=JSON.parse((null==a?void 0:a.masked_encrypted_extra)||"{}"),[c,u]=(0,h.useState)({id:(null==(n=d.oauth2_client_info)?void 0:n.id)||"",secret:(null==(l=d.oauth2_client_info)?void 0:l.secret)||"",authorization_request_uri:(null==(i=d.oauth2_client_info)?void 0:i.authorization_request_uri)||(null==t?void 0:t.authorization_request_uri)||"",token_request_uri:(null==(o=d.oauth2_client_info)?void 0:o.token_request_uri)||(null==t?void 0:t.token_request_uri)||"",scope:(null==(s=d.oauth2_client_info)?void 0:s.scope)||(null==t?void 0:t.scope)||""}),p=a=>t=>{const n={...c,[a]:t.target.value};u(n);const l={target:{type:"object",name:"oauth2_client_info",value:n}};e.onParametersChange(l)};return(0,r.Y)(L.S,{items:[{key:"oauth2-client-information",label:"OAuth2 client information",children:(0,r.FD)(r.FK,{children:[(0,r.Y)(Ye.e,{label:"Client ID",children:(0,r.Y)(E.Input,{value:c.id,onChange:p("id")})}),(0,r.Y)(Ye.e,{label:"Client Secret",children:(0,r.Y)(E.Input,{type:"password",value:c.secret,onChange:p("secret")})}),(0,r.Y)(Ye.e,{label:"Authorization Request URI",children:(0,r.Y)(E.Input,{placeholder:"https://",value:c.authorization_request_uri,onChange:p("authorization_request_uri")})}),(0,r.Y)(Ye.e,{label:"Token Request URI",children:(0,r.Y)(E.Input,{placeholder:"https://",value:c.token_request_uri,onChange:p("token_request_uri")})}),(0,r.Y)(Ye.e,{label:"Scope",children:(0,r.Y)(E.Input,{value:c.scope,onChange:p("scope")})})]})}]})},access_token:({required:e,changeMethods:a,getValidation:t,validationErrors:n,db:l,isEditMode:i,default_value:o,description:s})=>{var d;return(0,r.Y)(F.M,{id:"access_token",name:"access_token",required:e,visibilityToggle:!i,value:null==l||null==(d=l.parameters)?void 0:d.access_token,validationMethods:{onBlur:t},errorMessage:null==n?void 0:n.access_token,placeholder:(0,c.t)("Paste your access token here"),get_url:"string"==typeof o&&o.includes("https://")?o:null,description:s,label:(0,c.t)("Access token"),onChange:a.onParametersChange})},database_name:({changeMethods:e,getValidation:a,validationErrors:t,db:n,isValidating:l})=>(0,r.Y)(r.FK,{children:(0,r.Y)(F.M,{id:"database_name",name:"database_name",required:!0,isValidating:l,value:null==n?void 0:n.database_name,validationMethods:{onBlur:a},errorMessage:null==t?void 0:t.database_name,placeholder:"",label:(0,c.t)("Display Name"),onChange:e.onChange,helpText:(0,c.t)("Pick a nickname for how the database will display in Superset.")})}),query:({required:e,changeMethods:a,getValidation:t,validationErrors:n,db:l,isValidating:i})=>(0,r.Y)(F.M,{id:"query_input",name:"query_input",required:e,isValidating:i,value:(null==l?void 0:l.query_input)||"",validationMethods:{onBlur:t},errorMessage:null==n?void 0:n.query,placeholder:(0,c.t)("e.g. param1=value1&param2=value2"),label:(0,c.t)("Additional Parameters"),onChange:a.onQueryChange,helpText:(0,c.t)("Add additional custom parameters")}),encryption:({isEditMode:e,changeMethods:a,db:t,sslForced:n})=>{var l;return(0,r.FD)("div",{css:e=>J(e),children:[(0,r.Y)(E.Switch,{disabled:n&&!e,checked:(null==t||null==(l=t.parameters)?void 0:l.encryption)||n,onChange:e=>{a.onParametersChange({target:{type:"toggle",name:"encryption",checked:!0,value:e}})}}),(0,r.Y)("span",{css:G,children:"SSL"}),(0,r.Y)($.I,{tooltip:(0,c.t)('SSL Mode "require" will be used.'),placement:"right"})]})},credentials_info:ke,service_account_info:ke,catalog:({required:e,changeMethods:a,getValidation:t,validationErrors:n,db:l})=>{const i=(null==l?void 0:l.catalog)||[],o=n||{};return(0,r.FD)(be,{children:[(0,r.Y)(f.o.Title,{level:4,className:"gsheet-title",children:(0,c.t)("Connect Google Sheets as tables to this database")}),(0,r.FD)("div",{children:[null==i?void 0:i.map(((n,l)=>{var s,d;return(0,r.FD)(r.FK,{children:[(0,r.Y)(g.l,{className:"catalog-label",children:(0,c.t)("Google Sheet Name and URL")}),(0,r.FD)("div",{className:"catalog-name",children:[(0,r.Y)(F.M,{className:"catalog-name-input",required:e,validationMethods:{onBlur:t},errorMessage:null==(s=o[l])?void 0:s.name,placeholder:(0,c.t)("Enter a name for this sheet"),onChange:e=>{a.onParametersChange({target:{type:`catalog-${l}`,name:"name",value:e.target.value}})},value:n.name}),(null==i?void 0:i.length)>1&&(0,r.Y)(y.F.CloseOutlined,{css:e=>_.AH`
                    align-self: center;
                    background: ${e.colorFillSecondary};
                    margin: 5px 5px 8px 5px;

                    &.anticon > * {
                      line-height: 0;
                    }
                  `,iconSize:"m",onClick:()=>a.onRemoveTableCatalog(l)})]}),(0,r.Y)(F.M,{className:"catalog-name-url",required:e,validationMethods:{onBlur:t},errorMessage:null==(d=o[l])?void 0:d.url,placeholder:(0,c.t)("Paste the shareable Google Sheet URL here"),onChange:e=>a.onParametersChange({target:{type:`catalog-${l}`,name:"value",value:e.target.value}}),value:n.value})]})})),(0,r.FD)(me,{className:"catalog-add-btn",onClick:()=>{a.onAddTableCatalog()},children:["+ ",(0,c.t)("Add sheet")]})]}),(0,r.Y)("div",{className:"helper",children:(0,r.Y)("div",{children:(0,c.t)("In order to connect to non-public sheets you need to either provide a service account or configure an OAuth2 client.")})})]})},warehouse:we,role:we,account:we,ssh:null!=($e=(0,s.a)().get("ssh_tunnel.form.switch"))?$e:De,project_id:({changeMethods:e,getValidation:a,validationErrors:t,db:n,isValidating:l})=>{var i;return(0,r.Y)(r.FK,{children:(0,r.Y)(F.M,{id:"project_id",name:"project_id",required:!0,isValidating:l,value:null==n||null==(i=n.parameters)?void 0:i.project_id,validationMethods:{onBlur:a},errorMessage:null==t?void 0:t.project_id,placeholder:"your-project-1234-a1",label:(0,c.t)("Project Id"),onChange:e.onParametersChange,helpText:(0,c.t)("Enter the unique project id for your database.")})})}},Ae=({dbModel:e,db:a,editNewDb:t,getPlaceholder:n,getValidation:l,isEditMode:i=!1,onAddTableCatalog:o,onChange:s,onExtraInputChange:d,onEncryptedExtraInputChange:c,onParametersChange:h,onParametersUploadFileChange:u,onQueryChange:p,onRemoveTableCatalog:m,sslForced:g,validationErrors:b,clearValidationErrors:v,isValidating:_})=>{const f=null==e?void 0:e.parameters;return(0,r.Y)(xe.l,{children:(0,r.Y)("div",{css:e=>[Q,te(e)],children:f&&Ee.filter((e=>Object.keys(f.properties).includes(e)||"database_name"===e)).map((e=>{var r,y,x;return Ne[e]({required:null==(r=f.required)?void 0:r.includes(e),changeMethods:{onParametersChange:h,onChange:s,onQueryChange:p,onParametersUploadFileChange:u,onAddTableCatalog:o,onRemoveTableCatalog:m,onExtraInputChange:d,onEncryptedExtraInputChange:c},validationErrors:b,getValidation:l,clearValidationErrors:v,db:a,key:e,field:e,default_value:null==(y=f.properties[e])?void 0:y.default,description:null==(x=f.properties[e])?void 0:x.description,isEditMode:i,sslForced:g,editNewDb:t,isValidating:_,placeholder:n?n(e):void 0})}))})})},Te=(0,I.xK)(),Ie=Te?Te.support:"https://superset.apache.org/docs/configuration/databases#installing-database-drivers",ze={postgresql:"https://superset.apache.org",mssql:"https://superset.apache.org/docs/databases/sql-server",gsheets:"https://superset.apache.org/docs/databases/google-sheets"},Me=({isLoading:e,isEditMode:a,useSqlAlchemyForm:t,hasConnectedDb:n,db:l,dbName:i,dbModel:o,editNewDb:s,fileList:d})=>{const h=d&&(null==d?void 0:d.length)>0,u=(0,r.FD)(j,{children:[(0,r.Y)(ce,{children:null==l?void 0:l.backend}),(0,r.Y)(he,{children:i})]}),p=(0,r.FD)(j,{children:[(0,r.Y)("p",{className:"helper-top",children:(0,c.t)("STEP %(stepCurr)s OF %(stepLast)s",{stepCurr:2,stepLast:2})}),(0,r.Y)(f.o.Title,{level:4,children:(0,c.t)("Enter Primary Credentials")}),(0,r.FD)("p",{className:"helper-bottom",children:[(0,c.t)("Need help? Learn how to connect your database")," ",(0,r.Y)("a",{href:(null==Te?void 0:Te.default)||Ie,target:"_blank",rel:"noopener noreferrer",children:(0,c.t)("here")}),"."]})]}),m=(0,r.Y)(ge,{children:(0,r.FD)(j,{children:[(0,r.Y)("p",{className:"helper-top",children:(0,c.t)("STEP %(stepCurr)s OF %(stepLast)s",{stepCurr:3,stepLast:3})}),(0,r.Y)(f.o.Title,{level:4,className:"step-3-text",children:(0,c.t)("Database connected")}),(0,r.Y)("p",{className:"subheader-text",children:(0,c.t)("Create a dataset to begin visualizing your data as a chart or go to\n          SQL Lab to query your data.")})]})}),g=(0,r.Y)(ge,{children:(0,r.FD)(j,{children:[(0,r.Y)("p",{className:"helper-top",children:(0,c.t)("STEP %(stepCurr)s OF %(stepLast)s",{stepCurr:2,stepLast:3})}),(0,r.Y)(f.o.Title,{level:4,children:(0,c.t)("Enter the required %(dbModelName)s credentials",{dbModelName:o.name})}),(0,r.FD)("p",{className:"helper-bottom",children:[(0,c.t)("Need help? Learn more about")," ",(0,r.FD)("a",{href:(b=null==l?void 0:l.engine,b?Te?Te[b]||Te.default:ze[b]?ze[b]:`https://superset.apache.org/docs/databases/${b}`:null),target:"_blank",rel:"noopener noreferrer",children:[(0,c.t)("connecting to %(dbModelName)s",{dbModelName:o.name}),"."]})]})]})});var b;const v=(0,r.Y)(ge,{children:(0,r.Y)(j,{children:(0,r.FD)("div",{className:"select-db",children:[(0,r.Y)("p",{className:"helper-top",children:(0,c.t)("STEP %(stepCurr)s OF %(stepLast)s",{stepCurr:1,stepLast:3})}),(0,r.Y)(f.o.Title,{level:4,children:(0,c.t)("Select a database to connect")})]})})}),_=(0,r.Y)(ge,{children:(0,r.FD)(j,{children:[(0,r.Y)("p",{className:"helper-top",children:(0,c.t)("STEP %(stepCurr)s OF %(stepLast)s",{stepCurr:2,stepLast:2})}),(0,r.Y)(f.o.Title,{level:4,children:(0,c.t)("Enter the required %(dbModelName)s credentials",{dbModelName:o.name})}),(0,r.Y)("p",{className:"helper-bottom",children:h?d[0].name:""})]})});return h?_:e?(0,r.Y)(r.FK,{}):a?u:t?p:n&&!s?m:l||s?g:v};var Ue=t(22750);const Pe=d.I4.div`
  padding-top: ${({theme:e})=>2*e.sizeUnit}px;
  label {
    color: ${({theme:e})=>e.colorText};
    margin-bottom: ${({theme:e})=>2*e.sizeUnit}px;
  }
`,Oe=(0,d.I4)(E.Row)`
  padding-bottom: ${({theme:e})=>2*e.sizeUnit}px;
`,Le=(0,d.I4)(xe.l.Item)`
  margin-bottom: 0 !important;
`,qe=(0,d.I4)(E.Input.Password)`
  margin: ${({theme:e})=>`${e.sizeUnit}px 0 ${2*e.sizeUnit}px`};
`,Re=({db:e,onSSHTunnelParametersChange:a,setSSHTunnelLoginMethod:t})=>{var n,l,i,o,s,d;const[u,p]=(0,h.useState)(We.Password);return(0,r.FD)(xe.l,{children:[(0,r.FD)(Oe,{gutter:16,children:[(0,r.Y)(E.Col,{xs:24,md:12,children:(0,r.FD)(Pe,{children:[(0,r.Y)(g.l,{htmlFor:"server_address",required:!0,children:(0,c.t)("SSH Host")}),(0,r.Y)(E.Input,{name:"server_address",type:"text",placeholder:(0,c.t)("e.g. 127.0.0.1"),value:(null==e||null==(n=e.ssh_tunnel)?void 0:n.server_address)||"",onChange:a})]})}),(0,r.Y)(E.Col,{xs:24,md:12,children:(0,r.FD)(Pe,{children:[(0,r.Y)(g.l,{htmlFor:"server_port",required:!0,children:(0,c.t)("SSH Port")}),(0,r.Y)(E.Input,{name:"server_port",placeholder:(0,c.t)("22"),type:"number",value:null==e||null==(l=e.ssh_tunnel)?void 0:l.server_port,onChange:a})]})})]}),(0,r.Y)(Oe,{gutter:16,children:(0,r.Y)(E.Col,{xs:24,children:(0,r.FD)(Pe,{children:[(0,r.Y)(g.l,{htmlFor:"username",required:!0,children:(0,c.t)("Username")}),(0,r.Y)(E.Input,{name:"username",type:"text",placeholder:(0,c.t)("e.g. Analytics"),value:(null==e||null==(i=e.ssh_tunnel)?void 0:i.username)||"",onChange:a})]})})}),(0,r.Y)(Oe,{gutter:16,children:(0,r.Y)(E.Col,{xs:24,children:(0,r.FD)(Pe,{children:[(0,r.Y)(g.l,{htmlFor:"use_password",required:!0,children:(0,c.t)("Login with")}),(0,r.Y)(Le,{name:"use_password",initialValue:u,children:(0,r.FD)(Ue.s.Group,{onChange:({target:{value:e}})=>{p(e),t(e)},children:[(0,r.Y)(Ue.s,{value:We.Password,children:(0,c.t)("Password")}),(0,r.Y)(Ue.s,{value:We.PrivateKey,children:(0,c.t)("Private Key & Password")})]})})]})})}),u===We.Password&&(0,r.Y)(Oe,{gutter:16,children:(0,r.Y)(E.Col,{xs:24,children:(0,r.FD)(Pe,{children:[(0,r.Y)(g.l,{htmlFor:"password",required:!0,children:(0,c.t)("SSH Password")}),(0,r.Y)(qe,{name:"password",placeholder:(0,c.t)("e.g. ********"),value:(null==e||null==(o=e.ssh_tunnel)?void 0:o.password)||"",onChange:a,iconRender:e=>e?(0,r.Y)(Y.m,{title:"Hide password.",children:(0,r.Y)(y.F.EyeInvisibleOutlined,{})}):(0,r.Y)(Y.m,{title:"Show password.",children:(0,r.Y)(y.F.EyeOutlined,{})}),role:"textbox"})]})})}),u===We.PrivateKey&&(0,r.FD)(r.FK,{children:[(0,r.Y)(Oe,{gutter:16,children:(0,r.Y)(E.Col,{xs:24,children:(0,r.FD)(Pe,{children:[(0,r.Y)(g.l,{htmlFor:"private_key",required:!0,children:(0,c.t)("Private Key")}),(0,r.Y)(E.Input.TextArea,{name:"private_key",placeholder:(0,c.t)("Paste Private Key here"),value:(null==e||null==(s=e.ssh_tunnel)?void 0:s.private_key)||"",onChange:a,rows:4})]})})}),(0,r.Y)(Oe,{gutter:16,children:(0,r.Y)(E.Col,{xs:24,children:(0,r.FD)(Pe,{children:[(0,r.Y)(g.l,{htmlFor:"private_key_password",required:!0,children:(0,c.t)("Private Key Password")}),(0,r.Y)(qe,{name:"private_key_password",placeholder:(0,c.t)("e.g. ********"),value:(null==e||null==(d=e.ssh_tunnel)?void 0:d.private_key_password)||"",onChange:a,iconRender:e=>e?(0,r.Y)(Y.m,{title:"Hide password.",children:(0,r.Y)(y.F.EyeInvisibleOutlined,{})}):(0,r.Y)(Y.m,{title:"Show password.",children:(0,r.Y)(y.F.EyeOutlined,{})}),role:"textbox"})]})})})]})]})},He=(0,s.a)(),Ve=JSON.stringify({allows_virtual_table_explore:!0}),je="basic",Be={[S.GSheet]:{message:"Why do I need to create a database?",description:"To begin using your Google Sheets, you need to create a database first. Databases are used as a way to identify your data so that it can be queried and visualized. This database will hold all of your individual Google Sheets you choose to connect here."}},Ke=(0,d.I4)(m.Ay)`
  .ant-tabs-content {
    width: 100%;
    overflow: inherit;

    & > .ant-tabs-tabpane {
      position: relative;
    }
  }
`,Je=d.I4.div`
  ${({theme:e})=>`\n    margin: ${8*e.sizeUnit}px ${4*e.sizeUnit}px;\n  `};
`,Ge=d.I4.div`
  ${({theme:e})=>`\n    padding: 0px ${4*e.sizeUnit}px;\n  `};
`;var Qe,We;!function(e){e[e.AddTableCatalogSheet=0]="AddTableCatalogSheet",e[e.ConfigMethodChange=1]="ConfigMethodChange",e[e.DbSelected=2]="DbSelected",e[e.EditorChange=3]="EditorChange",e[e.ExtraEditorChange=4]="ExtraEditorChange",e[e.ExtraInputChange=5]="ExtraInputChange",e[e.EncryptedExtraInputChange=6]="EncryptedExtraInputChange",e[e.Fetched=7]="Fetched",e[e.InputChange=8]="InputChange",e[e.ParametersChange=9]="ParametersChange",e[e.QueryChange=10]="QueryChange",e[e.RemoveTableCatalogSheet=11]="RemoveTableCatalogSheet",e[e.Reset=12]="Reset",e[e.TextChange=13]="TextChange",e[e.ParametersSSHTunnelChange=14]="ParametersSSHTunnelChange",e[e.SetSSHTunnelLoginMethod=15]="SetSSHTunnelLoginMethod",e[e.RemoveSSHTunnelConfig=16]="RemoveSSHTunnelConfig"}(Qe||(Qe={})),function(e){e[e.Password=0]="Password",e[e.PrivateKey=1]="PrivateKey"}(We||(We={}));const Xe=d.I4.div`
  display: flex;
  justify-content: center;
  padding: ${({theme:e})=>5*e.sizeUnit}px;
`;function Ze(e,a){var t,n,i;const o={...e||{}};let r,s,d={},c="";const h=JSON.parse(o.extra||"{}");switch(a.type){case Qe.ExtraEditorChange:try{s=JSON.parse(a.payload.json||"{}")}catch(e){s=a.payload.json}return{...o,extra:JSON.stringify({...h,[a.payload.name]:s})};case Qe.EncryptedExtraInputChange:return{...o,masked_encrypted_extra:JSON.stringify({...JSON.parse(o.masked_encrypted_extra||"{}"),[a.payload.name]:a.payload.value})};case Qe.ExtraInputChange:return"schema_cache_timeout"===a.payload.name||"table_cache_timeout"===a.payload.name?{...o,extra:JSON.stringify({...h,metadata_cache_timeout:{...null==h?void 0:h.metadata_cache_timeout,[a.payload.name]:Number(a.payload.value)}})}:"schemas_allowed_for_file_upload"===a.payload.name?{...o,extra:JSON.stringify({...h,schemas_allowed_for_file_upload:(a.payload.value||"").split(",").filter((e=>""!==e))})}:"http_path"===a.payload.name?{...o,extra:JSON.stringify({...h,engine_params:{connect_args:{[a.payload.name]:null==(u=a.payload.value)?void 0:u.trim()}}})}:"expand_rows"===a.payload.name?{...o,extra:JSON.stringify({...h,schema_options:{...null==h?void 0:h.schema_options,[a.payload.name]:"checked"in a.payload?!!a.payload.checked:!!a.payload.value}})}:{...o,extra:JSON.stringify({...h,[a.payload.name]:"checkbox"===a.payload.type?a.payload.checked:a.payload.value})};var u;case Qe.InputChange:return"checkbox"===a.payload.type?{...o,[a.payload.name]:a.payload.checked}:{...o,[a.payload.name]:a.payload.value};case Qe.ParametersChange:if(null!=(t=a.payload.type)&&t.startsWith("catalog")&&void 0!==o.catalog){var p;const e=[...o.catalog],t=null==(p=a.payload.type)?void 0:p.split("-")[1],n=e[parseInt(t,10)]||{};return void 0!==a.payload.value&&(n[a.payload.name]=a.payload.value),e.splice(parseInt(t,10),1,n),r=e.reduce(((e,a)=>{const t={...e};return t[a.name]=a.value,t}),{}),{...o,catalog:e,parameters:{...o.parameters,catalog:r}}}return{...o,parameters:{...o.parameters,[a.payload.name]:a.payload.value}};case Qe.ParametersSSHTunnelChange:return{...o,ssh_tunnel:{...o.ssh_tunnel,[a.payload.name]:a.payload.value}};case Qe.SetSSHTunnelLoginMethod:{let e={};var m,g,b;return null!=o&&o.ssh_tunnel&&(e=l()(o.ssh_tunnel,["id","server_address","server_port","username"])),a.payload.login_method===We.PrivateKey?{...o,ssh_tunnel:{private_key:null==o||null==(m=o.ssh_tunnel)?void 0:m.private_key,private_key_password:null==o||null==(g=o.ssh_tunnel)?void 0:g.private_key_password,...e}}:a.payload.login_method===We.Password?{...o,ssh_tunnel:{password:null==o||null==(b=o.ssh_tunnel)?void 0:b.password,...e}}:{...o}}case Qe.RemoveSSHTunnelConfig:return{...o,ssh_tunnel:void 0};case Qe.AddTableCatalogSheet:return void 0!==o.catalog?{...o,catalog:[...o.catalog,{name:"",value:""}]}:{...o,catalog:[{name:"",value:""}]};case Qe.RemoveTableCatalogSheet:return null==(n=o.catalog)||n.splice(a.payload.indexToDelete,1),{...o};case Qe.EditorChange:return{...o,[a.payload.name]:a.payload.json};case Qe.QueryChange:return{...o,parameters:{...o.parameters,query:Object.fromEntries(new URLSearchParams(a.payload.value))},query_input:a.payload.value};case Qe.TextChange:return{...o,[a.payload.name]:a.payload.value};case Qe.Fetched:if(d=(null==(i=a.payload)||null==(i=i.parameters)?void 0:i.query)||{},c=Object.entries(d).map((([e,a])=>`${e}=${a}`)).join("&"),a.payload.masked_encrypted_extra&&a.payload.configuration_method===w.DynamicForm){var v;const e=null==(v={...JSON.parse(a.payload.extra||"{}")}.engine_params)?void 0:v.catalog,t=Object.entries(e||{}).map((([e,a])=>({name:e,value:a})));return{...a.payload,engine:a.payload.backend||o.engine,configuration_method:a.payload.configuration_method,catalog:t,parameters:{...a.payload.parameters||o.parameters,catalog:e},query_input:c}}return{...a.payload,masked_encrypted_extra:a.payload.masked_encrypted_extra||"",engine:a.payload.backend||o.engine,configuration_method:a.payload.configuration_method,parameters:a.payload.parameters||o.parameters,ssh_tunnel:a.payload.ssh_tunnel||o.ssh_tunnel,query_input:c};case Qe.DbSelected:return{...a.payload,extra:Ve,expose_in_sqllab:!0};case Qe.ConfigMethodChange:return{...a.payload};case Qe.Reset:default:return null}}const ea=je,aa=(0,T.Ay)((({addDangerToast:e,addSuccessToast:a,onDatabaseAdd:t,onHide:n,show:l,databaseId:i,dbEngine:s})=>{var d,m,f,x;const[Y,T]=(0,h.useReducer)(Ze,null),{state:{loading:U,resource:P,error:O},fetchResource:L,createResource:q,updateResource:R,clearError:H}=(0,I.fn)("database",(0,c.t)("database"),e,"connection"),[V,j]=(0,h.useState)(ea),[G,te]=(0,I.d5)(),[ne,le,ie,ce,he,ue]=(0,I.Y8)(),[be,fe]=(0,h.useState)(!1),[xe,Ye]=(0,h.useState)(!1),[Ce,we]=(0,h.useState)(""),[Se,Fe]=(0,h.useState)(!1),[ke,$e]=(0,h.useState)(!1),[Ee,Ne]=(0,h.useState)(!1),[Te,ze]=(0,h.useState)({}),[Ue,Pe]=(0,h.useState)({}),[Oe,Le]=(0,h.useState)({}),[qe,Ve]=(0,h.useState)({}),[We,aa]=(0,h.useState)(!1),[ta,na]=(0,h.useState)([]),[la,ia]=(0,h.useState)(!1),[oa,ra]=(0,h.useState)(),[sa,da]=(0,h.useState)([]),[ca,ha]=(0,h.useState)([]),[ua,pa]=(0,h.useState)([]),[ma,ga]=(0,h.useState)([]),[ba,va]=(0,h.useState)({}),_a=null!=(d=He.get("ssh_tunnel.form.switch"))?d:De,[fa,ya]=(0,h.useState)(void 0);let xa=He.get("databaseconnection.extraOption");xa&&(xa={...xa,onEdit:e=>{va({...ba,...e})}});const Ya=(0,z.B)(),Ca=(0,I.g9)(),wa=(0,I.Fp)(),Sa=!!i,Fa=wa||!(null==Y||!Y.engine||!Be[Y.engine]),ka=(null==Y?void 0:Y.configuration_method)===w.SqlalchemyUri,Da=Sa||ka,$a=ne||O,Ea=(0,u.W6)(),Na=(null==G||null==(m=G.databases)?void 0:m.find((e=>e.engine===(Sa?null==Y?void 0:Y.backend:null==Y?void 0:Y.engine)&&e.default_driver===(null==Y?void 0:Y.driver))))||(null==G||null==(f=G.databases)?void 0:f.find((e=>e.engine===(Sa?null==Y?void 0:Y.backend:null==Y?void 0:Y.engine))))||{},Aa=e=>{if("database"===e)return(0,c.t)("e.g. world_population")},Ta=(0,h.useCallback)(((e,a)=>{T({type:e,payload:a})}),[]),Ia=(0,h.useCallback)((()=>{ie(null),ue(!1),H()}),[ie,ue]),za=(0,h.useCallback)((({target:e})=>{Ta(Qe.ParametersChange,{type:e.type,name:e.name,checked:e.checked,value:e.value})}),[Ta]),Ma=()=>{T({type:Qe.Reset}),fe(!1),Ia(),H(),Fe(!1),na([]),ia(!1),ra(""),da([]),ha([]),pa([]),ga([]),ze({}),Pe({}),Le({}),Ve({}),aa(!1),ya(void 0),n()},Ua=e=>{Ea.push(e)},{state:{alreadyExists:Pa,passwordsNeeded:Oa,sshPasswordNeeded:La,sshPrivateKeyNeeded:qa,sshPrivateKeyPasswordNeeded:Ra,loading:Ha,failed:Va},importResource:ja}=(0,I.bN)("database",(0,c.t)("database"),(e=>{ra(e)})),Ba=async()=>{var n,l;let i;if($e(!0),ue(!1),null==(n=xa)||n.onSave(ba,Y).then((({error:a})=>{a&&(i=a,e(a))})),i)return void $e(!1);const r={...Y||{}};if(r.configuration_method===w.DynamicForm){var s,d;null!=r&&null!=(s=r.parameters)&&s.catalog&&(r.extra=JSON.stringify({...JSON.parse(r.extra||"{}"),engine_params:{catalog:r.parameters.catalog}}));const a=await le(r,!0);if(!o()(ne)||null!=a&&a.length)return e((0,c.t)("Connection failed, please check your connection settings.")),void $e(!1);const t=Sa?null==(d=r.parameters_schema)?void 0:d.properties:null==Na?void 0:Na.parameters.properties,n=JSON.parse(r.masked_encrypted_extra||"{}");Object.keys(t||{}).forEach((e=>{var a,l,i,o;t[e]["x-encrypted-extra"]&&null!=(a=r.parameters)&&a[e]&&("object"==typeof(null==(l=r.parameters)?void 0:l[e])?(n[e]=null==(i=r.parameters)?void 0:i[e],r.parameters[e]=JSON.stringify(r.parameters[e])):n[e]=JSON.parse((null==(o=r.parameters)?void 0:o[e])||"{}"))})),r.masked_encrypted_extra=JSON.stringify(n),r.engine===S.GSheet&&(r.impersonate_user=!0)}if(null!=r&&null!=(l=r.parameters)&&l.catalog&&(r.extra=JSON.stringify({...JSON.parse(r.extra||"{}"),engine_params:{catalog:r.parameters.catalog}})),!1===fa&&(r.ssh_tunnel=null),null!=Y&&Y.id){if(await R(Y.id,r,r.configuration_method===w.DynamicForm)){var h;if(t&&t(),null==(h=xa)||h.onSave(ba,Y).then((({error:a})=>{a&&(i=a,e(a))})),i)return void $e(!1);Se||(Ma(),a((0,c.t)("Database settings updated")))}}else if(Y){if(await q(r,r.configuration_method===w.DynamicForm)){var u;if(fe(!0),t&&t(),null==(u=xa)||u.onSave(ba,Y).then((({error:a})=>{a&&(i=a,e(a))})),i)return void $e(!1);Da&&(Ma(),a((0,c.t)("Database connected")))}}else{if(ia(!0),!(ta[0].originFileObj instanceof File))return;await ja(ta[0].originFileObj,Te,Ue,Oe,qe,We)&&(t&&t(),Ma(),a((0,c.t)("Database connected")))}Ye(!0),Fe(!1),$e(!1)},Ka=e=>{if("Other"===e)T({type:Qe.DbSelected,payload:{database_name:e,configuration_method:w.SqlalchemyUri,engine:void 0,engine_information:{supports_file_upload:!0}}});else{const a=null==G?void 0:G.databases.filter((a=>a.name===e))[0],{engine:t,parameters:n,engine_information:l,default_driver:i,sqlalchemy_uri_placeholder:o}=a,r=void 0!==n;T({type:Qe.DbSelected,payload:{database_name:e,engine:t,configuration_method:r?w.DynamicForm:w.SqlalchemyUri,engine_information:l,driver:i,sqlalchemy_uri_placeholder:o}}),t===S.GSheet&&T({type:Qe.AddTableCatalogSheet})}},Ja=()=>{P&&L(P.id),Ye(!1),Fe(!0)},Ga=()=>{Ia(),Se&&fe(!1),la&&ia(!1),Va&&(ia(!1),ra(""),da([]),ha([]),pa([]),ga([]),ze({}),Pe({}),Le({}),Ve({})),T({type:Qe.Reset}),na([])},Qa=()=>Y?!be||Se?(0,r.FD)(r.FK,{children:[(0,r.Y)(me,{onClick:Ga,buttonStyle:"secondary",children:(0,c.t)("Back")},"back"),(0,r.Y)(me,{buttonStyle:"primary",onClick:Ba,loading:ke,disabled:!!(!he||ce||ne&&Object.keys(ne).length>0),children:(0,c.t)("Connect")},"submit")]}):(0,r.FD)(r.FK,{children:[(0,r.Y)(me,{onClick:Ja,children:(0,c.t)("Back")},"back"),(0,r.Y)(me,{buttonStyle:"primary",onClick:Ba,loading:ke,children:(0,c.t)("Finish")},"submit")]}):la?(0,r.FD)(r.FK,{children:[(0,r.Y)(me,{onClick:Ga,children:(0,c.t)("Back")},"back"),(0,r.Y)(me,{buttonStyle:"primary",onClick:Ba,disabled:!!(Ha||Pa.length&&!We||Oa.length&&"{}"===JSON.stringify(Te)||La.length&&"{}"===JSON.stringify(Ue)||qa.length&&"{}"===JSON.stringify(Oe)||Ra.length&&"{}"===JSON.stringify(qe)),loading:ke,children:(0,c.t)("Connect")},"submit")]}):(0,r.Y)(r.FK,{}),Wa=(0,h.useRef)(!0);(0,h.useEffect)((()=>{Wa.current?Wa.current=!1:Ha||Pa.length||Oa.length||La.length||qa.length||Ra.length||ke||Va||(Ma(),a((0,c.t)("Database connected")))}),[Pa,Oa,Ha,Va,La,qa,Ra]),(0,h.useEffect)((()=>{l&&(j(ea),$e(!0),te()),i&&l&&Sa&&i&&(U||L(i).catch((a=>e((0,c.t)("Sorry there was an error fetching database information: %s",a.message)))))}),[l,i]),(0,h.useEffect)((()=>{P&&(T({type:Qe.Fetched,payload:P}),we(P.database_name))}),[P]),(0,h.useEffect)((()=>{ke&&$e(!1),G&&s&&Ka(s)}),[G]),(0,h.useEffect)((()=>{var e;la&&(null==(e=document)||e.getElementsByClassName("ant-upload-list-item-name")[0].scrollIntoView())}),[la]),(0,h.useEffect)((()=>{da([...Oa])}),[Oa]),(0,h.useEffect)((()=>{ha([...La])}),[La]),(0,h.useEffect)((()=>{pa([...qa])}),[qa]),(0,h.useEffect)((()=>{ga([...Ra])}),[Ra]),(0,h.useEffect)((()=>{var e;void 0!==(null==Y||null==(e=Y.parameters)?void 0:e.ssh)&&ya(Y.parameters.ssh)}),[null==Y||null==(x=Y.parameters)?void 0:x.ssh]);const Xa=()=>oa?(0,r.Y)(Z,{children:(0,r.Y)(A.$p,{message:oa})}):null,Za=e=>{var a,t;const n=null!=(a=null==(t=e.currentTarget)?void 0:t.value)?a:"";aa(n.toUpperCase()===(0,c.t)("OVERWRITE"))},et=()=>{let e=[];var a;return o()(O)?o()(ne)||"GENERIC_DB_ENGINE_ERROR"!==(null==ne?void 0:ne.error_type)||(e=[(null==ne?void 0:ne.description)||(null==ne?void 0:ne.message)]):e="object"==typeof O?Object.values(O):"string"==typeof O?[O]:[],e.length?(0,r.Y)(Je,{children:(0,r.Y)(A.x6,{title:(0,c.t)("Database Creation Error"),subtitle:(0,c.t)("We are unable to connect to your database."),descriptionDetails:(null==(a=e)?void 0:a[0])||(null==ne?void 0:ne.description),copyText:null==ne?void 0:ne.description})}):(0,r.Y)(r.FK,{})},at=()=>{$e(!0),L(null==P?void 0:P.id).then((e=>{(0,p.SO)(p.Hh.Database,e)}))},tt=()=>(0,r.Y)(Re,{db:Y,onSSHTunnelParametersChange:({target:e})=>{Ta(Qe.ParametersSSHTunnelChange,{type:e.type,name:e.name,value:e.value}),Ia()},setSSHTunnelLoginMethod:e=>T({type:Qe.SetSSHTunnelLoginMethod,payload:{login_method:e}})}),nt=()=>(0,r.FD)(r.FK,{children:[(0,r.Y)(Ae,{isValidating:ce,isEditMode:Sa,db:Y,sslForced:!1,dbModel:Na,onAddTableCatalog:()=>{T({type:Qe.AddTableCatalogSheet})},onQueryChange:({target:e})=>Ta(Qe.QueryChange,{name:e.name,value:e.value}),onExtraInputChange:({target:e})=>Ta(Qe.ExtraInputChange,{name:e.name,value:e.value}),onEncryptedExtraInputChange:({target:e})=>Ta(Qe.EncryptedExtraInputChange,{name:e.name,value:e.value}),onRemoveTableCatalog:e=>{T({type:Qe.RemoveTableCatalogSheet,payload:{indexToDelete:e}})},onParametersChange:za,onChange:({target:e})=>Ta(Qe.TextChange,{name:e.name,value:e.value}),getValidation:()=>le(Y),validationErrors:ne,getPlaceholder:Aa,clearValidationErrors:Ia}),fa&&(0,r.Y)(Ge,{children:tt()})]});if(ta.length>0&&(Pa.length||sa.length||ca.length||ua.length||ma.length))return(0,r.FD)(D.aF,{centered:!0,css:e=>[K,W(e),ee(e),ae(e)],footer:Qa(),maskClosable:!1,name:"database",onHide:Ma,onHandledPrimaryAction:Ba,primaryButtonName:(0,c.t)("Connect"),show:l,title:(0,r.Y)(M.r,{title:(0,c.t)("Connect a database"),icon:(0,r.Y)(y.F.InsertRowAboveOutlined,{})}),width:"500px",children:[(0,r.Y)(Me,{db:Y,dbName:Ce,dbModel:Na,fileList:ta,hasConnectedDb:be,isEditMode:Sa,isLoading:ke,useSqlAlchemyForm:ka}),Pa.length?(0,r.FD)(r.FK,{children:[(0,r.Y)(Z,{children:(0,r.Y)(v.F,{closable:!1,css:e=>(e=>_.AH`
  margin: ${4*e.sizeUnit}px 0;

  .ant-alert-message {
    margin: 0;
  }
`)(e),type:"warning",showIcon:!0,message:"",description:(0,c.t)("You are importing one or more databases that already exist. Overwriting might cause you to lose some of your work. Are you sure you want to overwrite?")})}),(0,r.Y)(F.M,{id:"confirm_overwrite",name:"confirm_overwrite",isValidating:ce,required:!0,validationMethods:{onBlur:()=>{}},errorMessage:null==ne?void 0:ne.confirm_overwrite,label:(0,c.t)('Type "%s" to confirm',(0,c.t)("OVERWRITE")),onChange:Za,css:Q})]}):null,Xa(),sa.length||ca.length||ua.length||ma.length?[...new Set([...sa,...ca,...ua,...ma])].map((e=>(0,r.FD)(r.FK,{children:[(0,r.Y)(Z,{children:(0,r.Y)(v.F,{closable:!1,css:e=>X(e),type:"info",showIcon:!0,message:"Database passwords",description:(0,c.t)('The passwords for the databases below are needed in order to import them. Please note that the "Secure Extra" and "Certificate" sections of the database configuration are not present in explore files and should be added manually after the import if they are needed.')})}),(null==sa?void 0:sa.indexOf(e))>=0&&(0,r.Y)(F.M,{id:"password_needed",name:"password_needed",required:!0,value:Te[e],onChange:a=>ze({...Te,[e]:a.target.value}),isValidating:ce,validationMethods:{onBlur:()=>{}},errorMessage:null==ne?void 0:ne.password_needed,label:(0,c.t)("%s PASSWORD",e.slice(10)),css:Q}),(null==ca?void 0:ca.indexOf(e))>=0&&(0,r.Y)(F.M,{isValidating:ce,id:"ssh_tunnel_password_needed",name:"ssh_tunnel_password_needed",required:!0,value:Ue[e],onChange:a=>Pe({...Ue,[e]:a.target.value}),validationMethods:{onBlur:()=>{}},errorMessage:null==ne?void 0:ne.ssh_tunnel_password_needed,label:(0,c.t)("%s SSH TUNNEL PASSWORD",e.slice(10)),css:Q}),(null==ua?void 0:ua.indexOf(e))>=0&&(0,r.Y)(F.M,{id:"ssh_tunnel_private_key_needed",name:"ssh_tunnel_private_key_needed",isValidating:ce,required:!0,value:Oe[e],onChange:a=>Le({...Oe,[e]:a.target.value}),validationMethods:{onBlur:()=>{}},errorMessage:null==ne?void 0:ne.ssh_tunnel_private_key_needed,label:(0,c.t)("%s SSH TUNNEL PRIVATE KEY",e.slice(10)),css:Q}),(null==ma?void 0:ma.indexOf(e))>=0&&(0,r.Y)(F.M,{id:"ssh_tunnel_private_key_password_needed",name:"ssh_tunnel_private_key_password_needed",isValidating:ce,required:!0,value:qe[e],onChange:a=>Ve({...qe,[e]:a.target.value}),validationMethods:{onBlur:()=>{}},errorMessage:null==ne?void 0:ne.ssh_tunnel_private_key_password_needed,label:(0,c.t)("%s SSH TUNNEL PRIVATE KEY PASSWORD",e.slice(10)),css:Q})]}))):null]});const lt=Sa?(e=>(0,r.FD)(r.FK,{children:[(0,r.Y)(me,{onClick:Ma,buttonStyle:"secondary",children:(0,c.t)("Close")},"close"),(0,r.Y)(me,{buttonStyle:"primary",onClick:Ba,disabled:null==e?void 0:e.is_managed_externally,loading:ke,tooltip:null!=e&&e.is_managed_externally?(0,c.t)("This database is managed externally, and can't be edited in Superset"):"",children:(0,c.t)("Finish")},"submit")]}))(Y):Qa();return Da?(0,r.FD)(D.aF,{css:e=>[B,K,W(e),ee(e),ae(e)],name:"database",onHandledPrimaryAction:Ba,onHide:Ma,primaryButtonName:Sa?(0,c.t)("Save"):(0,c.t)("Connect"),width:"500px",centered:!0,show:l,title:(0,r.Y)(M.r,{isEditMode:Sa,title:Sa?(0,c.t)("Edit database"):(0,c.t)("Connect a database"),icon:Sa?(0,r.Y)(y.F.EditOutlined,{iconSize:"l"}):(0,r.Y)(y.F.InsertRowAboveOutlined,{iconSize:"l"})}),footer:lt,maskClosable:!1,children:[(0,r.Y)(ge,{children:(0,r.Y)(de,{children:(0,r.Y)(Me,{isLoading:ke,isEditMode:Sa,useSqlAlchemyForm:ka,hasConnectedDb:be,db:Y,dbName:Ce,dbModel:Na})})}),(0,r.Y)(Ke,{defaultActiveKey:ea,activeKey:V,onTabClick:e=>j(e),animated:{inkBar:!0,tabPane:!0},items:[{key:je,label:(0,r.Y)("span",{children:(0,c.t)("Basic")}),children:(0,r.FD)(r.FK,{children:[ka?(0,r.FD)(oe,{children:[(0,r.FD)(ye,{db:Y,onInputChange:({target:e})=>{ue(!1),Ta(Qe.InputChange,{type:e.type,name:e.name,checked:e.checked,value:e.value})},conf:Ya,testConnection:()=>{var t;if(Ia(),null==Y||!Y.sqlalchemy_uri)return void e((0,c.t)("Please enter a SQLAlchemy URI to test"));const n={sqlalchemy_uri:(null==Y?void 0:Y.sqlalchemy_uri)||"",database_name:(null==Y||null==(t=Y.database_name)?void 0:t.trim())||void 0,impersonate_user:(null==Y?void 0:Y.impersonate_user)||void 0,extra:null==Y?void 0:Y.extra,masked_encrypted_extra:(null==Y?void 0:Y.masked_encrypted_extra)||"",server_cert:(null==Y?void 0:Y.server_cert)||void 0,ssh_tunnel:!o()(null==Y?void 0:Y.ssh_tunnel)&&fa?{...Y.ssh_tunnel,server_port:Number(Y.ssh_tunnel.server_port)}:void 0};Ne(!0),(0,I.ym)(n,(a=>{Ne(!1),e(a),ue(!1)}),(e=>{Ne(!1),a(e),ue(!0)}))},testInProgress:Ee,children:[(0,r.Y)(_a,{dbModel:Na,db:Y,changeMethods:{onParametersChange:za},clearValidationErrors:Ia}),fa&&tt()]}),(rt=(null==Y?void 0:Y.backend)||(null==Y?void 0:Y.engine),void 0!==(null==G||null==(st=G.databases)||null==(st=st.find((e=>e.backend===rt||e.engine===rt)))?void 0:st.parameters)&&!Sa&&(0,r.FD)("div",{css:e=>J(e),children:[(0,r.Y)(k.$,{buttonStyle:"link",onClick:()=>T({type:Qe.ConfigMethodChange,payload:{database_name:null==Y?void 0:Y.database_name,configuration_method:w.DynamicForm,engine:null==Y?void 0:Y.engine}}),css:e=>(e=>_.AH`
  text-transform: initial;
  padding: ${8*e.sizeUnit}px 0 0;
  margin-left: 0px;
`)(e),children:(0,c.t)("Connect this database using the dynamic form instead")}),(0,r.Y)($.I,{tooltip:(0,c.t)("Click this link to switch to an alternate form that exposes only the required fields needed to connect this database.")})]}))]}):nt(),!Sa&&(0,r.Y)(Z,{children:(0,r.Y)(v.F,{closable:!1,css:e=>X(e),message:(0,c.t)("Additional fields may be required"),showIcon:!0,description:(0,r.FD)(r.FK,{children:[(0,c.t)("Select databases require additional fields to be completed in the Advanced tab to successfully connect the database. Learn what requirements your databases has "),(0,r.Y)("a",{href:Ie,target:"_blank",rel:"noopener noreferrer",className:"additional-fields-alert-description",children:(0,c.t)("here")}),"."]}),type:"info"})}),$a&&et()]})},{key:"advanced",label:(0,r.Y)("span",{children:(0,c.t)("Advanced")}),children:(0,r.Y)(_e,{extraExtension:xa,db:Y,onInputChange:e=>{const{target:a}=e;Ta(Qe.InputChange,{type:a.type,name:a.name,checked:a.checked,value:a.value})},onTextChange:({target:e})=>{Ta(Qe.TextChange,{name:e.name,value:e.value})},onEditorChange:e=>{Ta(Qe.EditorChange,e)},onExtraInputChange:e=>{const{target:a}=e;Ta(Qe.ExtraInputChange,{type:a.type,name:a.name,checked:a.checked,value:a.value})},onExtraEditorChange:e=>{Ta(Qe.ExtraEditorChange,e)}})}]})]}):(0,r.FD)(D.aF,{css:e=>[K,W(e),ee(e),ae(e)],name:"database",onHandledPrimaryAction:Ba,onHide:Ma,primaryButtonName:be?(0,c.t)("Finish"):(0,c.t)("Connect"),width:"500px",centered:!0,show:l,title:(0,r.Y)(M.r,{title:(0,c.t)("Connect a database"),icon:(0,r.Y)(y.F.InsertRowAboveOutlined,{})}),footer:Qa(),maskClosable:!1,children:[!ke&&be?(0,r.FD)(r.FK,{children:[(0,r.Y)(Me,{isLoading:ke,isEditMode:Sa,useSqlAlchemyForm:ka,hasConnectedDb:be,db:Y,dbName:Ce,dbModel:Na,editNewDb:Se}),xe&&(0,r.FD)(Xe,{children:[(0,r.Y)(k.$,{buttonStyle:"secondary",onClick:()=>{$e(!0),at(),Ua("/dataset/add/")},children:(0,c.t)("Create dataset")}),(0,r.Y)(k.$,{buttonStyle:"secondary",onClick:()=>{$e(!0),at(),Ua("/sqllab?db=true")},children:(0,c.t)("Query data in SQL Lab")})]}),Se?nt():(0,r.Y)(_e,{extraExtension:xa,db:Y,onInputChange:e=>{const{target:a}=e;Ta(Qe.InputChange,{type:a.type,name:a.name,checked:"checked"in a&&a.checked,value:a.value})},onTextChange:({target:e})=>Ta(Qe.TextChange,{name:e.name,value:e.value}),onEditorChange:e=>Ta(Qe.EditorChange,e),onExtraInputChange:e=>{const{target:a}=e;Ta(Qe.ExtraInputChange,{type:a.type,name:a.name,checked:"checked"in a&&a.checked,value:a.value})},onExtraEditorChange:e=>Ta(Qe.ExtraEditorChange,e)})]}):(0,r.Y)(r.FK,{children:!ke&&(Y?(0,r.FD)(r.FK,{children:[(0,r.Y)(Me,{isLoading:ke,isEditMode:Sa,useSqlAlchemyForm:ka,hasConnectedDb:be,db:Y,dbName:Ce,dbModel:Na}),Fa&&(()=>{var e,a,t,n,l;const{hostname:i}=window.location;let o=(null==wa||null==(e=wa.REGIONAL_IPS)?void 0:e.default)||"";const s=(null==wa?void 0:wa.REGIONAL_IPS)||{};return Object.entries(s).forEach((([e,a])=>{const t=new RegExp(e);i.match(t)&&(o=a)})),(null==Y?void 0:Y.engine)&&(0,r.Y)(Z,{children:(0,r.Y)(v.F,{closable:!1,css:e=>X(e),type:"info",showIcon:!0,message:(null==(a=Be[Y.engine])?void 0:a.message)||(null==wa||null==(t=wa.DEFAULT)?void 0:t.message),description:(null==(n=Be[Y.engine])?void 0:n.description)||(null==wa||null==(l=wa.DEFAULT)?void 0:l.description)+o})})})(),nt(),(0,r.Y)("div",{css:e=>J(e),children:Na.engine!==S.GSheet&&(0,r.FD)(r.FK,{children:[(0,r.Y)(k.$,{buttonStyle:"link",onClick:()=>{Ia(),T({type:Qe.ConfigMethodChange,payload:{engine:Y.engine,configuration_method:w.SqlalchemyUri,database_name:Y.database_name}})},css:re,children:(0,c.t)("Connect this database with a SQLAlchemy URI string instead")}),(0,r.Y)($.I,{tooltip:(0,c.t)("Click this link to switch to an alternate form that allows you to input the SQLAlchemy URL for this database manually.")})]})}),$a&&et()]}):(0,r.FD)(pe,{children:[(0,r.Y)(Me,{isLoading:ke,isEditMode:Sa,useSqlAlchemyForm:ka,hasConnectedDb:be,db:Y,dbName:Ce,dbModel:Na}),(0,r.Y)("div",{className:"preferred",children:null==G||null==(ot=G.databases)?void 0:ot.filter((e=>e.preferred)).map((e=>(0,r.Y)(C,{className:"preferred-item",onClick:()=>Ka(e.name),buttonText:e.name,icon:null==Ca?void 0:Ca[e.engine]},`${e.name}`)))}),(0,r.FD)("div",{className:"available",children:[(0,r.Y)("h4",{className:"available-label",children:(0,c.t)("Or choose from a list of other databases we support:")}),(0,r.Y)(g.l,{className:"control-label",children:(0,c.t)("Supported databases")}),(0,r.Y)(b.A,{className:"available-select",onChange:Ka,placeholder:(0,c.t)("Choose a database..."),options:[...((null==G?void 0:G.databases)||[]).map(((e,a)=>({value:e.name,label:e.name,key:`database-${a}`}))),{value:"Other",label:(0,c.t)("Other"),key:"Other"}],showSearch:!0,sortComparator:(e,a)=>"Other"===e.value?1:"Other"===a.value?-1:String(e.label).localeCompare(String(a.label)),getPopupContainer:e=>e.parentElement||document.body,dropdownStyle:{maxHeight:400,overflow:"auto"}}),(0,r.Y)(v.F,{showIcon:!0,closable:!1,css:e=>X(e),type:"info",message:(null==wa||null==(it=wa.ADD_DATABASE)?void 0:it.message)||(0,c.t)("Want to add a new database?"),description:null!=wa&&wa.ADD_DATABASE?(0,r.FD)(r.FK,{children:[(0,c.t)("Any databases that allow connections via SQL Alchemy URIs can be added. "),(0,r.Y)("a",{href:null==wa?void 0:wa.ADD_DATABASE.contact_link,target:"_blank",rel:"noopener noreferrer",children:null==wa?void 0:wa.ADD_DATABASE.contact_description_link})," ",null==wa?void 0:wa.ADD_DATABASE.description]}):(0,r.FD)(r.FK,{children:[(0,c.t)("Any databases that allow connections via SQL Alchemy URIs can be added. Learn about how to connect a database driver "),(0,r.Y)("a",{href:Ie,target:"_blank",rel:"noopener noreferrer",children:(0,c.t)("here")}),"."]})})]}),(0,r.Y)(ve,{children:(0,r.Y)(E.Upload,{name:"databaseFile",id:"databaseFile",accept:".yaml,.json,.yml,.zip",customRequest:()=>{},onChange:async e=>{ra(""),da([]),ha([]),pa([]),ga([]),ze({}),Pe({}),Le({}),Ve({}),ia(!0),na([{...e.file,status:"done"}]),e.file.originFileObj instanceof File&&await ja(e.file.originFileObj,Te,Ue,Oe,qe,We)&&(null==t||t())},onRemove:e=>(na(ta.filter((a=>a.uid!==e.uid))),!1),children:(0,r.Y)(k.$,{buttonStyle:"link",css:se,children:(0,c.t)("Import database from file")})})}),Xa()]}))}),ke&&(0,r.Y)(N.R,{})]});var it,ot,rt,st}))},14180:(e,a,t)=>{t.d(a,{A:()=>j});var n=t(2445),l=t(24002),i=t(79378),o=t(59744),r=t(74098),s=t(65729),d=t(97163),c=t(43303),h=t(42566),u=t(29645),p=t(88217),m=t(49965),g=t(2801),b=t(8558),v=t(58561),_=t.n(v),f=t(64457),y=t(51692),x=t(82384),Y=t(81465),C=t(17437);const w=(0,Y.I4)(x.e)`
  ${({theme:e})=>C.AH`
    flex: 1;
    margin-top: 0;
    margin-bottom: ${2.5*e.sizeUnit}px;
  }
  `}
`,S=Y.I4.div`
  display: flex;
  align-items: center;
  margin-top: 0;
`,F=C.AH`
  .ant-modal-body {
    padding-left: 0;
    padding-right: 0;
    padding-top: 0;
  }
`,k=e=>C.AH`
  .switch-label {
    color: ${e.colorTextSecondary};
    margin-left: ${4*e.sizeUnit}px;
  }
`,D=e=>C.AH`
  .ant-modal-header {
    padding: ${4.5*e.sizeUnit}px ${4*e.sizeUnit}px
      ${4*e.sizeUnit}px;
  }

  .ant-modal-close-x .close {
    opacity: 1;
  }

  .ant-modal-body {
    height: ${180.5*e.sizeUnit}px;
  }

  .ant-modal-footer {
    height: ${16.25*e.sizeUnit}px;
  }

  .info-solid-small {
    vertical-align: bottom;
  }
`;var $=t(9876);const E=Y.I4.div`
  //margin-top: 10px;
  //margin-bottom: 10px;
`,N=({columns:e,maxColumnsToShow:a=4})=>{const t=e.map((e=>({name:e})));return(0,n.FD)(E,{children:[(0,n.Y)(h.o.Text,{type:"secondary",children:"Columns:"}),0===e.length?(0,n.Y)("p",{className:"help-block",children:(0,r.t)("Upload file to preview columns")}):(0,n.Y)($.Sk,{tags:t,maxTags:a})]})};var A=t(5250);const T=({label:e,tip:a,children:t,name:l,rules:i})=>(0,n.Y)(w,{label:(0,n.FD)("div",{children:[e,(0,n.Y)(A.I,{tooltip:a})]}),name:l,rules:i,children:t}),I=["delimiter","skip_initial_space","skip_blank_lines","day_first","column_data_types","column_dates","decimal_character","null_values","index_column","header_row","rows_to_read","skip_rows"],z=["sheet_name","column_dates","decimal_character","null_values","index_column","header_row","rows_to_read","skip_rows"],M=[],U=["rows_to_read","index_column"],P=[...I,...z,...M],O={csv:I,excel:z,columnar:M},L=(e,a)=>O[a].includes(e),q={table_name:"",schema:"",sheet_name:void 0,delimiter:",",already_exists:"fail",skip_initial_space:!1,skip_blank_lines:!1,day_first:!1,decimal_character:".",null_values:[],header_row:"0",rows_to_read:null,skip_rows:"0",column_dates:[],index_column:null,dataframe_index:!1,index_label:"",columns_read:[],column_data_types:""},R={csv:".csv, .tsv",excel:".xls, .xlsx",columnar:".parquet, .zip"},H={csv:"CSV",excel:"Excel",columnar:"Columnar"},V=({label:e,dataTest:a,children:t,...l})=>(0,n.FD)(S,{children:[(0,n.Y)(u.Switch,{...l}),(0,n.Y)("div",{className:"switch-label",children:e}),t]}),j=(0,f.Ay)((({addDangerToast:e,addSuccessToast:a,onHide:t,show:v,allowedExtensions:f,type:x="csv"})=>{const[Y]=s.l.useForm(),[C,S]=(0,l.useState)(0),[$,E]=(0,l.useState)([]),[A,I]=(0,l.useState)([]),[z,M]=(0,l.useState)([]),[j,B]=(0,l.useState)({}),[K,J]=(0,l.useState)(","),[G,Q]=(0,l.useState)(!1),[W,X]=(0,l.useState)(),[Z,ee]=(0,l.useState)(!1),[ae,te]=(0,l.useState)(!0),[ne,le]=(0,l.useState)(!1),[ie,oe]=(0,l.useState)("general"),re=(0,l.useMemo)((()=>(e="",a,t)=>{const n=_().encode_uri({filters:[{col:"allow_file_upload",opr:"eq",value:!0}],page:a,page_size:t});return i.A.get({endpoint:`/api/v1/database/?q=${n}`}).then((e=>({data:e.json.result.map((e=>({value:e.id,label:e.database_name}))),totalCount:e.json.count})))}),[]),se=(0,l.useMemo)((()=>(e="",a,t)=>C?i.A.get({endpoint:`/api/v1/database/${C}/schemas/?q=(upload_allowed:!t)`}).then((e=>({data:e.json.result.map((e=>({value:e,label:e}))),totalCount:e.json.count}))):Promise.resolve({data:[],totalCount:0})),[C]),de=a=>{const t=Y.getFieldsValue(),n={...q,...t},l=new FormData;return l.append("file",a),"csv"===x&&l.append("delimiter",n.delimiter),l.append("type",x),le(!0),i.A.post({endpoint:"/api/v1/database/upload_metadata/",body:l,headers:{Accept:"application/json"}}).then((e=>{const{items:a}=e.json.result;if(a&&"excel"!==x)I(a[0].column_names);else{const{allSheetNames:e,sheetColumnNamesMap:t}=a.reduce(((e,a)=>(e.allSheetNames.push(a.sheet_name),e.sheetColumnNamesMap[a.sheet_name]=a.column_names,e)),{allSheetNames:[],sheetColumnNamesMap:{}});I(a[0].column_names),M(e),Y.setFieldsValue({sheet_name:e[0]}),B(t)}})).catch((a=>(0,o.h4)(a).then((a=>{e(a.error||"Error"),I([]),Y.setFieldsValue({sheet_name:void 0}),M([])})))).finally((()=>{le(!1)}))},ce=()=>{E([]),I([]),X(""),S(0),M([]),Q(!1),J(","),te(!0),le(!1),B({}),Y.resetFields(),t()},he=()=>A.map((e=>({value:e,label:e})));(0,l.useEffect)((()=>{if(A.length>0&&$[0].originFileObj&&$[0].originFileObj instanceof File){if(!ae)return;de($[0].originFileObj).then((e=>e))}}),[K]),(0,l.useEffect)((()=>{v&&oe("general")}),[v]);const ue={csv:(0,r.t)("CSV upload"),excel:(0,r.t)("Excel upload"),columnar:(0,r.t)("Columnar upload")};return(0,n.Y)(d.aF,{css:e=>[F,D(e),k(e)],primaryButtonLoading:G,name:"database",onHandledPrimaryAction:Y.submit,onHide:ce,width:"500px",primaryButtonName:(0,r.t)("Upload"),centered:!0,show:v,title:(0,n.Y)((()=>{const e=ue[x]||(0,r.t)("Upload");return(0,n.Y)(y.r,{title:e})}),{}),children:(0,n.Y)(s.l,{form:Y,onFinish:()=>{var t;const n=Y.getFieldsValue();delete n.database,n.schema=W;const l={...q,...n},s=new FormData,d=null==(t=$[0])?void 0:t.originFileObj;d&&s.append("file",d),((e,a)=>{const t=(()=>{const e=O[x]||[];return[...P].filter((a=>!e.includes(a)))})();Object.entries(a).forEach((([a,n])=>{t.includes(a)||U.includes(a)&&null==n||e.append(a,n)}))})(s,l),Q(!0);const c=`/api/v1/database/${C}/upload/`;return s.append("type",x),i.A.post({endpoint:c,body:s,headers:{Accept:"application/json"}}).then((()=>{a((0,r.t)("Data imported")),Q(!1),ce()})).catch((a=>(0,o.h4)(a).then((a=>{e(a.error||"Error")})))).finally((()=>{Q(!1)}))},layout:"vertical",initialValues:q,children:(0,n.Y)(c.S,{expandIconPosition:"end",accordion:!0,activeKey:ie,onChange:e=>oe(e),defaultActiveKey:"general",modalMode:!0,items:[{key:"general",label:(0,n.Y)(h.o.Text,{strong:!0,children:(0,r.t)("General information")}),children:(0,n.FD)(n.FK,{children:[(0,n.Y)(u.Row,{children:(0,n.Y)(u.Col,{span:24,children:(0,n.Y)(w,{label:(0,r.t)("%(label)s file",{label:H[x]}),name:"file",required:!0,rules:[{validator:(e,a)=>0===$.length?Promise.reject((0,r.t)("Uploading a file is required")):((e,a)=>{const t=e.name.match(/.+\.([^.]+)$/);if(!t)return!1;const n=t[1].toLowerCase();return a.map((e=>e.toLowerCase())).includes(n)})($[0],f)?Promise.resolve():Promise.reject((0,r.t)("Upload a file with a valid extension. Valid: [%s]",f.join(",")))}],children:(0,n.Y)(u.Upload,{name:"modelFile",id:"modelFile",accept:R[x],fileList:$,onChange:async e=>{E([{...e.file,status:"done"}]),ae&&await de(e.file.originFileObj)},onRemove:e=>(E($.filter((a=>a.uid!==e.uid))),I([]),M([]),Y.setFieldsValue({sheet_name:void 0}),!1),customRequest:()=>{},children:(0,n.Y)(p.$,{"aria-label":(0,r.t)("Select"),icon:(0,n.Y)(b.F.UploadOutlined,{}),loading:ne,children:(0,r.t)("Select")})})})})}),(0,n.Y)(u.Row,{children:(0,n.Y)(u.Col,{span:24,children:(0,n.Y)(w,{children:(0,n.Y)(V,{label:(0,r.t)("Preview uploaded file"),dataTest:"previewUploadedFile",onChange:e=>{te(e)},checked:ae})})})}),ae&&(0,n.Y)(u.Row,{children:(0,n.Y)(u.Col,{span:24,children:(0,n.Y)(N,{columns:A})})}),(0,n.Y)(u.Row,{children:(0,n.Y)(u.Col,{span:24,children:(0,n.Y)(w,{label:(0,r.t)("Database"),required:!0,name:"database",rules:[{validator:(e,a)=>C?Promise.resolve():Promise.reject((0,r.t)("Selecting a database is required"))}],children:(0,n.Y)(m.A,{ariaLabel:(0,r.t)("Select a database"),options:re,onChange:e=>{S(null==e?void 0:e.value),X(void 0),Y.setFieldsValue({schema:void 0})},allowClear:!0,placeholder:(0,r.t)("Select a database to upload the file to")})})})}),(0,n.Y)(u.Row,{children:(0,n.Y)(u.Col,{span:24,children:(0,n.Y)(w,{label:(0,r.t)("Schema"),name:"schema",children:(0,n.Y)(m.A,{ariaLabel:(0,r.t)("Select a schema"),options:se,onChange:e=>{X(null==e?void 0:e.value)},allowClear:!0,placeholder:(0,r.t)("Select a schema if the database supports this")})})})}),(0,n.Y)(u.Row,{children:(0,n.Y)(u.Col,{span:24,children:(0,n.Y)(w,{label:(0,r.t)("Table name"),name:"table_name",required:!0,rules:[{required:!0,message:"Table name is required"}],children:(0,n.Y)(u.Input,{"aria-label":(0,r.t)("Table Name"),name:"table_name",type:"text",placeholder:(0,r.t)("Name of table to be created")})})})}),L("delimiter",x)&&(0,n.Y)(u.Row,{children:(0,n.Y)(u.Col,{span:24,children:(0,n.Y)(T,{label:(0,r.t)("Delimiter"),tip:(0,r.t)("Select a delimiter for this data"),name:"delimiter",children:(0,n.Y)(g.A,{ariaLabel:(0,r.t)("Choose a delimiter"),options:[{value:",",label:'Comma ","'},{value:";",label:'Semicolon ";"'},{value:"\t",label:'Tab "\\t"'},{value:"|",label:"Pipe"}],onChange:e=>{J(e)},allowNewOptions:!0})})})}),L("sheet_name",x)&&(0,n.Y)(u.Row,{children:(0,n.Y)(u.Col,{span:24,children:(0,n.Y)(w,{label:(0,r.t)("Sheet name"),name:"sheet_name",children:(0,n.Y)(g.A,{ariaLabel:(0,r.t)("Choose sheet name"),options:z.map((e=>({value:e,label:e}))),onChange:e=>{var a;I(null!=(a=j[e])?a:[])},allowNewOptions:!0,placeholder:(0,r.t)("Select a sheet name from the uploaded file")})})})})]})},{key:"file-settings",label:(0,n.Y)(h.o.Text,{strong:!0,children:(0,r.t)("File settings")}),children:(0,n.FD)(n.FK,{children:[(0,n.Y)(u.Row,{children:(0,n.Y)(u.Col,{span:24,children:(0,n.Y)(T,{label:(0,r.t)("If table already exists"),tip:(0,r.t)("What should happen if the table already exists"),name:"already_exists",children:(0,n.Y)(g.A,{ariaLabel:(0,r.t)("Choose already exists"),options:[{value:"fail",label:"Fail"},{value:"replace",label:"Replace"},{value:"append",label:"Append"}],onChange:()=>{}})})})}),L("column_dates",x)&&(0,n.Y)(u.Row,{children:(0,n.Y)(u.Col,{span:24,children:(0,n.Y)(w,{label:(0,r.t)("Columns to be parsed as dates"),name:"column_dates",children:(0,n.Y)(g.A,{ariaLabel:(0,r.t)("Choose columns to be parsed as dates"),mode:"multiple",options:he(),allowClear:!0,allowNewOptions:!0,placeholder:(0,r.t)("A comma separated list of columns that should be parsed as dates")})})})}),L("decimal_character",x)&&(0,n.Y)(u.Row,{children:(0,n.Y)(u.Col,{span:24,children:(0,n.Y)(T,{label:(0,r.t)("Decimal character"),tip:(0,r.t)("Character to interpret as decimal point"),name:"decimal_character",children:(0,n.Y)(u.Input,{type:"text"})})})}),L("null_values",x)&&(0,n.Y)(u.Row,{children:(0,n.Y)(u.Col,{span:24,children:(0,n.Y)(T,{label:(0,r.t)("Null Values"),tip:(0,r.t)("Choose values that should be treated as null. Warning: Hive database supports only a single value"),name:"null_values",children:(0,n.Y)(g.A,{mode:"multiple",options:[{value:'""',label:'Empty Strings ""'},{value:"None",label:"None"},{value:"nan",label:"nan"},{value:"null",label:"null"},{value:"N/A",label:"N/A"}],allowClear:!0,allowNewOptions:!0})})})}),L("skip_initial_space",x)&&(0,n.Y)(u.Row,{children:(0,n.Y)(u.Col,{span:24,children:(0,n.Y)(w,{name:"skip_initial_space",children:(0,n.Y)(V,{label:(0,r.t)("Skip spaces after delimiter"),dataTest:"skipInitialSpace"})})})}),L("skip_blank_lines",x)&&(0,n.Y)(u.Row,{children:(0,n.Y)(u.Col,{span:24,children:(0,n.Y)(w,{name:"skip_blank_lines",children:(0,n.Y)(V,{label:(0,r.t)("Skip blank lines rather than interpreting them as Not A Number values"),dataTest:"skipBlankLines"})})})}),L("day_first",x)&&(0,n.Y)(u.Row,{children:(0,n.Y)(u.Col,{span:24,children:(0,n.Y)(w,{name:"day_first",children:(0,n.Y)(V,{label:(0,r.t)("DD/MM format dates, international and European format"),dataTest:"dayFirst"})})})})]})},{key:"columns",label:(0,n.Y)(h.o.Text,{strong:!0,children:(0,r.t)("Columns")}),children:(0,n.FD)(n.FK,{children:[(0,n.Y)(u.Row,{children:(0,n.Y)(u.Col,{span:24,children:(0,n.Y)(w,{label:(0,r.t)("Columns to read"),name:"columns_read",children:(0,n.Y)(g.A,{ariaLabel:(0,r.t)("Choose columns to read"),mode:"multiple",options:he(),allowClear:!0,allowNewOptions:!0,placeholder:(0,r.t)("List of the column names that should be read")})})})}),L("column_data_types",x)&&(0,n.Y)(u.Row,{children:(0,n.Y)(u.Col,{span:24,children:(0,n.Y)(T,{label:(0,r.t)("Column data types"),tip:(0,r.t)('A dictionary with column names and their data types if you need to change the defaults. Example: {"user_id":"int"}. Check Python\'s Pandas library for supported data types.'),name:"column_data_types",children:(0,n.Y)(u.Input,{"aria-label":(0,r.t)("Column data types"),type:"text"})})})}),(0,n.Y)(u.Row,{children:(0,n.Y)(u.Col,{span:24,children:(0,n.Y)(w,{name:"dataframe_index",children:(0,n.Y)(V,{label:(0,r.t)("Create dataframe index"),dataTest:"dataFrameIndex",onChange:ee})})})}),Z&&L("index_column",x)&&(0,n.Y)(u.Row,{children:(0,n.Y)(u.Col,{span:24,children:(0,n.Y)(T,{label:(0,r.t)("Index column"),tip:(0,r.t)("Column to use as the index of the dataframe. If None is given, Index label is used."),name:"index_column",children:(0,n.Y)(g.A,{ariaLabel:(0,r.t)("Choose index column"),options:A.map((e=>({value:e,label:e}))),allowClear:!0,allowNewOptions:!0})})})}),Z&&(0,n.Y)(u.Row,{children:(0,n.Y)(u.Col,{span:24,children:(0,n.Y)(T,{label:(0,r.t)("Index label"),tip:(0,r.t)("Label for the index column. Don't use an existing column name."),name:"index_label",children:(0,n.Y)(u.Input,{"aria-label":(0,r.t)("Index label"),type:"text"})})})})]})},...L("header_row",x)&&L("rows_to_read",x)&&L("skip_rows",x)?[{key:"rows",label:(0,n.Y)(h.o.Text,{strong:!0,children:(0,r.t)("Rows")}),children:(0,n.FD)(u.Row,{children:[(0,n.Y)(u.Col,{span:8,children:(0,n.Y)(T,{label:(0,r.t)("Header row"),tip:(0,r.t)("Row containing the headers to use as column names (0 is first line of data)."),name:"header_row",rules:[{required:!0,message:"Header row is required"}],children:(0,n.Y)(u.InputNumber,{"aria-label":(0,r.t)("Header row"),type:"text",min:0})})}),(0,n.Y)(u.Col,{span:8,children:(0,n.Y)(T,{label:(0,r.t)("Rows to read"),tip:(0,r.t)("Number of rows of file to read. Leave empty (default) to read all rows"),name:"rows_to_read",children:(0,n.Y)(u.InputNumber,{"aria-label":(0,r.t)("Rows to read"),min:1})})}),(0,n.Y)(u.Col,{span:8,children:(0,n.Y)(T,{label:(0,r.t)("Skip rows"),tip:(0,r.t)("Number of rows to skip at start of file."),name:"skip_rows",rules:[{required:!0,message:"Skip rows is required"}],children:(0,n.Y)(u.InputNumber,{"aria-label":(0,r.t)("Skip rows"),min:0})})})]})}]:[]]})})})}))},21325:(e,a,t)=>{t.d(a,{Ay:()=>b,fn:()=>p,pX:()=>g});var n=t(2445),l=t(17437),i=t(81465),o=t(29645),r=t(8558);const s=({animated:e=!1,allowOverflow:a=!0,tabBarStyle:t,...r})=>{const s={paddingLeft:4*(0,i.DP)().sizeUnit,...t};return(0,n.Y)(o.Tabs,{animated:e,...r,tabBarStyle:s,css:e=>l.AH`
        overflow: ${a?"visible":"hidden"};

        .ant-tabs-content-holder {
          overflow: ${a?"visible":"auto"};
        }
        .ant-tabs-tab {
          flex: 1 1 auto;

          .short-link-trigger.btn {
            padding: 0 ${e.sizeUnit}px;
            & > .fa.fa-link {
              top: 0;
            }
          }
        }
        .ant-tabs-tab-btn {
          display: flex;
          flex: 1 1 auto;
          align-items: center;
          justify-content: center;
          font-size: ${e.fontSizeSM}px;
          text-align: center;
          user-select: none;
          .required {
            margin-left: ${e.sizeUnit/2}px;
            color: ${e.colorError};
          }
          &:focus-visible {
            box-shadow: none;
          }
        }
      `})},d=(0,i.I4)(o.Tabs.TabPane)``,c=Object.assign(s,{TabPane:d}),h=(0,i.I4)(s)`
  ${({theme:e})=>`\n    .ant-tabs-content-holder {\n      background: ${e.colorBgContainer};\n    }\n\n    & > .ant-tabs-nav {\n      margin-bottom: 0;\n    }\n\n    .ant-tabs-tab-remove {\n      padding-top: 0;\n      padding-bottom: 0;\n      height: ${6*e.sizeUnit}px;\n    }\n  `}
`,u=(0,i.I4)(r.F.CloseOutlined)`
  color: ${({theme:e})=>e.colorIcon};
`,p=Object.assign(h,{TabPane:d});p.defaultProps={type:"editable-card",animated:{inkBar:!0,tabPane:!1}},p.TabPane.defaultProps={closeIcon:(0,n.Y)(u,{iconSize:"s",role:"button",tabIndex:0})};const m=(0,i.I4)(p)`
  &.ant-tabs-card > .ant-tabs-nav .ant-tabs-tab {
    margin: 0 ${({theme:e})=>4*e.sizeUnit}px;
    padding: ${({theme:e})=>`${3*e.sizeUnit}px ${e.sizeUnit}px`};
    background: transparent;
    border: none;
  }

  &.ant-tabs-card > .ant-tabs-nav .ant-tabs-ink-bar {
    visibility: visible;
  }

  .ant-tabs-tab-btn {
    font-size: ${({theme:e})=>e.fontSize}px;
  }

  .ant-tabs-tab-remove {
    margin-left: 0;
    padding-right: 0;
  }

  .ant-tabs-nav-add {
    min-width: unset !important;
    background: transparent !important;
    border: none !important;
  }
`,g=Object.assign(m,{TabPane:d}),b=c},24777:(e,a,t)=>{var n;function l(e,a){try{const t=localStorage.getItem(e);return null===t?a:JSON.parse(t)}catch{return a}}function i(e,a){try{localStorage.setItem(e,JSON.stringify(a))}catch{}}function o(e,a){return l(e,a)}function r(e,a){i(e,a)}t.d(a,{Gq:()=>o,Hh:()=>n,SO:()=>r,SX:()=>l,Wr:()=>i}),function(e){e.Database="db",e.ChartSplitSizes="chart_split_sizes",e.ControlsWidth="controls_width",e.DatasourceWidth="datasource_width",e.IsDatapanelOpen="is_datapanel_open",e.HomepageChartFilter="homepage_chart_filter",e.HomepageDashboardFilter="homepage_dashboard_filter",e.HomepageCollapseState="homepage_collapse_state",e.HomepageActivityFilter="homepage_activity_filter",e.DatasetnameSetSuccessful="datasetname_set_successful",e.SqllabIsAutocompleteEnabled="sqllab__is_autocomplete_enabled",e.SqllabIsRenderHtmlEnabled="sqllab__is_render_html_enabled",e.ExploreDataTableOriginalFormattedTimeColumns="explore__data_table_original_formatted_time_columns",e.DashboardCustomFilterBarWidths="dashboard__custom_filter_bar_widths",e.DashboardExploreContext="dashboard__explore_context",e.DashboardEditorShowOnlyMyCharts="dashboard__editor_show_only_my_charts",e.CommonResizableSidebarWidths="common__resizable_sidebar_widths"}(n||(n={}))},32202:(e,a,t)=>{t.d(a,{M:()=>_});var n=t(2445),l=t(74098),i=t(81465),o=t(8558),r=t(88217),s=t(76576),d=t(95018),c=t(5250),h=t(29645),u=t(23195),p=t(82384);const m=(0,i.I4)(h.Input)`
  margin: ${({theme:e})=>`${e.sizeUnit}px 0 ${2*e.sizeUnit}px`};
`,g=(0,i.I4)(h.Input.Password)`
  margin: ${({theme:e})=>`${e.sizeUnit}px 0 ${2*e.sizeUnit}px`};
`,b=(0,i.I4)("div")`
  input::-webkit-outer-spin-button,
  input::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
  margin-bottom: ${({theme:e})=>3*e.sizeUnit}px;
  .ant-form-item {
    margin-bottom: 0;
  }
`,v=(0,i.I4)(u.l)`
  margin-bottom: 0;
`,_=({label:e,validationMethods:a,errorMessage:t,helpText:i,required:h=!1,hasTooltip:u=!1,tooltipText:_,id:f,className:y,visibilityToggle:x,get_url:Y,description:C,isValidating:w=!1,...S})=>{const F=!!t;return(0,n.FD)(b,{className:y,children:[(0,n.FD)(s.s,{align:"center",children:[(0,n.Y)(v,{htmlFor:f,required:h,children:e}),u&&(0,n.Y)(c.I,{tooltip:`${_}`})]}),(0,n.FD)(p.e,{validateTrigger:Object.keys(a),validateStatus:w?"validating":F?"error":"success",help:t||i,hasFeedback:!!F,children:[x||"password"===S.name?(0,n.Y)(g,{...S,...a,iconRender:e=>e?(0,n.Y)(d.m,{title:(0,l.t)("Hide password."),children:(0,n.Y)(o.F.EyeInvisibleOutlined,{iconSize:"m"})}):(0,n.Y)(d.m,{title:(0,l.t)("Show password."),children:(0,n.Y)(o.F.EyeOutlined,{iconSize:"m"})}),role:"textbox"}):(0,n.Y)(m,{...S,...a}),Y&&C?(0,n.FD)(r.$,{type:"link",htmlType:"button",onClick:()=>(window.open(Y),!0),children:["Get ",C]}):(0,n.Y)("br",{})]})]})}},45207:(e,a,t)=>{t.d(a,{p:()=>l});var n=t(24002);function l(e,a={}){const{enabled:t=!0,errorPrefix:l="Invalid JSON"}=a;return(0,n.useMemo)((()=>{if(!t||null==e||!e.trim())return[];try{return JSON.parse(e),[]}catch(e){const a=e.message||"syntax error";let t=0,n=0;const i=a.match(/\(line (\d+) column (\d+)\)/);return i&&(t=parseInt(i[1],10)-1,n=parseInt(i[2],10)-1),[{type:"error",row:t,column:n,text:`${l}: ${a}`}]}}),[t,e,l])}},46720:(e,a,t)=>{t.d(a,{B:()=>l});var n=t(61225);function l(){return(0,n.d4)((e=>{var a;return null==e||null==(a=e.common)?void 0:a.conf}))}},64917:(e,a,t)=>{t.d(a,{s:()=>s});var n=t(2445),l=t(17437),i=t(81465),o=t(42566),r=t(8558);const s=({title:e,subtitle:a,validateCheckStatus:t,testId:s})=>{const d=(0,i.DP)();return(0,n.FD)("div",{children:[(0,n.FD)(o.o.Title,{css:l.AH`
          && {
            margin-top: 0;
            margin-bottom: ${d.sizeUnit/2}px;
            font-size: ${d.fontSizeLG}px;
          }
        `,children:[e," ",void 0!==t&&(t?(0,n.Y)(r.F.CheckCircleOutlined,{iconColor:d.colorSuccess}):(0,n.Y)(r.F.ExclamationCircleOutlined,{iconColor:d.colorError}))]}),(0,n.Y)(o.o.Paragraph,{css:l.AH`
          margin: 0;
          font-size: ${d.fontSizeSM}px;
          color: ${d.colorTextDescription};
        `,children:a})]})}},65729:(e,a,t)=>{t.d(a,{l:()=>i});var n=t(2445),l=t(29645);const i=Object.assign((function(e){return(0,n.Y)(l.Form,{...e})}),{useForm:l.Form.useForm,Item:l.Form.Item,List:l.Form.List,ErrorList:l.Form.ErrorList,Provider:l.Form.Provider})},82384:(e,a,t)=>{t.d(a,{e:()=>l});var n=t(29645);const l=(0,t(81465).I4)(n.Form.Item)`
  ${({theme:e})=>`\n    &.ant-form-item > .ant-row > .ant-form-item-label {\n      padding-bottom: ${e.paddingXXS}px;\n    }\n    .ant-form-item-label {\n      & > label {\n        font-size: ${e.fontSizeSM}px;\n        &.ant-form-item-required:not(.ant-form-item-required-mark-optional) {\n          &::before {\n            display: none;\n          }\n          &::after {\n            display: inline-block;\n            visibility: visible;\n            color: ${e.colorError};\n            font-size: ${e.fontSizeSM}px;\n            content: '*';\n          }\n        }\n      }\n    }\n    .ant-form-item-extra {\n      margin-top: ${e.sizeUnit}px;\n      font-size: ${e.fontSizeSM}px;\n    }\n  `}
`}}]);