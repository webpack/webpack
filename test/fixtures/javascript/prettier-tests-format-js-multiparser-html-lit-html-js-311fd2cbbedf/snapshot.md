## tokenizes: tokens

```
import[0,6] {[7,8] name[9,19] ,[19,20] name[21,25] }[26,27] name[28,32] string[33,55|34,54]="@polymer/lit-element" ;[55,56] class[58,63] name[64,73] extends[74,81] name[82,92] {[93,94] name[97,103] name[104,107] name[108,118] ([118,119] )[119,120] {[121,122] return[127,133] {[134,135] name[142,146] :[146,147] {[148,149] name[150,154] :[154,155] name[156,162] }[163,164] }[169,170] ;[170,171] }[174,175] name[179,190] ([190,191] )[191,192] {[193,194] super[199,204] ([204,205] )[205,206] ;[206,207] this[212,216] .[216,217] name[217,221] =[222,223] string[224,231|225,230]="happy" ;[231,232] }[235,236] name[240,246] ([246,247] )[247,248] {[249,250] return[255,261] name[262,266] `[266,267] template[267,486] ${[486,488] this[497,501] .[501,502] name[502,506] }[520,521] template[521,553] `[553,554] ;[554,555] }[558,559] }[560,561] name[563,577] .[577,578] name[578,584] ([584,585] string[585,597|586,596]="my-element" ,[597,598] name[599,608] )[608,609] ;[609,610] const[612,617] name[618,627] =[628,629] name[630,634] `[634,635] template[635,654] ${[654,656] name[656,661] }[661,662] template[662,674] `[674,675] ;[675,676] const[677,682] name[683,692] =[693,694] comment[695,705|697,703|695,697]/* `[706,707] template[707,725] ${[725,727] name[727,732] }[732,733] template[733,745] `[745,746] ;[746,747] name[749,753] `[753,754] template[754,754] `[754,755] name[757,761] `[761,762] template[762,778] ${[778,780] name[780,783] }[783,784] template[784,798] `[798,799] ;[799,800] name[802,806] `[806,807] template[807,810] ${[810,812] name[812,818] }[818,819] template[819,852] `[852,853] name[855,859] `[859,860] template[860,871] `[871,872] name[874,878] `[878,879] template[879,890] `[890,891] name[893,897] `[897,898] template[898,948] `[948,949] ;[949,950] function[952,960] name[961,971] ([971,972] )[972,973] {[974,975] return[978,984] name[985,989] `[989,990] template[990,1017] ${[1017,1019] name[1019,1023] .[1023,1024] name[1024,1027] ([1027,1028] name[1028,1031] =>[1032,1034] name[1035,1039] `[1039,1040] template[1040,1051] ${[1051,1053] name[1053,1056] }[1056,1057] template[1057,1066] `[1066,1067] )[1067,1068] }[1068,1069] template[1069,1072] `[1072,1073] ;[1073,1074] }[1075,1076] const[1078,1083] name[1084,1096] =[1097,1098] name[1099,1103] `[1103,1104] template[1104,1116] ${[1116,1118] name[1118,1122] }[1122,1123] template[1123,1140] `[1140,1141] ;[1141,1142] const[1143,1148] name[1149,1158] =[1159,1160] comment[1161,1171|1163,1169|1161,1163]/* `[1172,1173] template[1173,1173] ${[1173,1175] name[1175,1184] ([1184,1185] num[1186,1187] )[1188,1189] }[1189,1190] template[1190,1241]=" <script>const tpl = html`<div>${innerExpr( 1 )} " ${[1241,1243] name[1243,1252] ([1252,1253] num[1254,1255] )[1256,1257] }[1257,1258] template[1258,1275]="</div>`</script>" `[1275,1276] ;[1276,1277] const[1279,1284] name[1285,1324] =[1325,1326] comment[1327,1337|1329,1335|1327,1329]/* `[1338,1339] template[1339,1416]="\n  <script>\n    const html = /* HTML */ `<script><\\/script>`;\n  </script>\n" `[1416,1417] ;[1417,1418] const[1420,1425] name[1426,1443] =[1444,1445] comment[1446,1456|1448,1454|1446,1448]/* `[1457,1458] template[1458,1508]="<script>const  scriptTag='<\\/script>'; </script>" `[1508,1509] ;[1509,1510] name[1512,1516] `[1516,1517] template[1517,1533] ${[1533,1535] name[1536,1539] }[1539,1540] template[1540,1550] `[1550,1551] name[1552,1556] `[1556,1557] template[1557,1570] ${[1570,1572] name[1576,1579] }[1581,1582] template[1582,1590] `[1590,1591] name[1593,1597] `[1597,1598] template[1598,1668] `[1668,1669] name[1671,1675] `[1675,1676] template[1676,1704] ${[1704,1706] name[1707,1710] }[1710,1711] template[1711,1754] `[1754,1755] name[1756,1760] `[1760,1761] template[1761,1789] ${[1789,1791] name[1792,1795] }[1795,1796] template[1796,1797] ${[1797,1799] name[1799,1802] }[1802,1803] template[1803,1847] `[1847,1848] end=1849
```

## parses: tree

```
Program[0,1849] sourceType="module"
  body[0]: ImportDeclaration[0,56]
    specifiers[0]: ImportSpecifier[9,19]
      imported: Identifier[9,19] name="LitElement"
      local: Identifier[9,19] name="LitElement"
    specifiers[1]: ImportSpecifier[21,25]
      imported: Identifier[21,25] name="html"
      local: Identifier[21,25] name="html"
    source: Literal[33,55] value="@polymer/lit-element" raw="'@polymer/lit-element'"
  body[1]: ClassDeclaration[58,561]
    id: Identifier[64,73] name="MyElement"
    superClass: Identifier[82,92] name="LitElement"
    body: ClassBody[93,561]
      body[0]: MethodDefinition[97,175] static kind="get"
        key: Identifier[108,118] name="properties"
        value: FunctionExpression[118,175]
          body: BlockStatement[121,175]
            body: ReturnStatement[127,171]
              argument: ObjectExpression[134,170]
                properties: Property[142,164] kind="init"
                  key: Identifier[142,146] name="mood"
                  value: ObjectExpression[148,164]
                    properties: Property[150,162] kind="init"
                      key: Identifier[150,154] name="type"
                      value: Identifier[156,162] name="String"
      body[1]: MethodDefinition[179,236] kind="constructor"
        key: Identifier[179,190] name="constructor"
        value: FunctionExpression[190,236]
          body: BlockStatement[193,236]
            body[0]: ExpressionStatement[199,207]
              expression: CallExpression[199,206]
                callee: Super[199,204]
            body[1]: ExpressionStatement[212,232]
              expression: AssignmentExpression[212,231] operator="="
                left: MemberExpression[212,221]
                  object: ThisExpression[212,216]
                  property: Identifier[217,221] name="mood"
                right: Literal[224,231] value="happy" raw="'happy'"
      body[2]: MethodDefinition[240,559] kind="method"
        key: Identifier[240,246] name="render"
        value: FunctionExpression[246,559]
          body: BlockStatement[249,559]
            body: ReturnStatement[255,555]
              argument: TaggedTemplateExpression[262,554]
                tag: Identifier[262,266] name="html"
                quasi: TemplateLiteral[266,554]
                  quasis[0]: TemplateElement[267,486] value={"raw":"\n      <style\n      \n      \n      >\n                  .mood { color: green; }\n      </style\n      \n      \n      \n      >\n\n         Web            Components         are     <span \n      \n      \n      class=\"mood\"      >","cooked":"\n      <style\n      \n      \n      >\n                  .mood { color: green; }\n      </style\n      \n      \n      \n      >\n\n         Web            Components         are     <span \n      \n      \n      class=\"mood\"      >"}
                  quasis[1]: TemplateElement[521,553] value={"raw":"</span\n      \n           >!\n    ","cooked":"</span\n      \n           >!\n    "} tail
                  expressions: MemberExpression[497,506]
                    object: ThisExpression[497,501]
                    property: Identifier[502,506] name="mood"
  body[2]: ExpressionStatement[563,610]
    expression: CallExpression[563,609]
      callee: MemberExpression[563,584]
        object: Identifier[563,577] name="customElements"
        property: Identifier[578,584] name="define"
      arguments[0]: Literal[585,597] value="my-element" raw="'my-element'"
      arguments[1]: Identifier[599,608] name="MyElement"
  body[3]: VariableDeclaration[612,676] kind="const"
    declarations: VariableDeclarator[618,675]
      id: Identifier[618,627] name="someHtml1"
      init: TaggedTemplateExpression[630,675]
        tag: Identifier[630,634] name="html"
        quasi: TemplateLiteral[634,675]
          quasis[0]: TemplateElement[635,654] value={"raw":"<div       > hello ","cooked":"<div       > hello "}
          quasis[1]: TemplateElement[662,674] value={"raw":" </div     >","cooked":" </div     >"} tail
          expressions: Identifier[656,661] name="world"
  body[4]: VariableDeclaration[677,747] kind="const"
    declarations: VariableDeclarator[683,746]
      id: Identifier[683,692] name="someHtml2"
      init: TemplateLiteral[706,746]
        quasis[0]: TemplateElement[707,725] value={"raw":"<div      > hello ","cooked":"<div      > hello "}
        quasis[1]: TemplateElement[733,745] value={"raw":" </div     >","cooked":" </div     >"} tail
        expressions: Identifier[727,732] name="world"
  body[5]: ExpressionStatement[749,755]
    expression: TaggedTemplateExpression[749,755]
      tag: Identifier[749,753] name="html"
      quasi: TemplateLiteral[753,755]
        quasis: TemplateElement[754,754] value={"raw":"","cooked":""} tail
  body[6]: ExpressionStatement[757,800]
    expression: TaggedTemplateExpression[757,799]
      tag: Identifier[757,761] name="html"
      quasi: TemplateLiteral[761,799]
        quasis[0]: TemplateElement[762,778] value={"raw":"<my-element obj=","cooked":"<my-element obj="}
        quasis[1]: TemplateElement[784,798] value={"raw":"></my-element>","cooked":"></my-element>"} tail
        expressions: Identifier[780,783] name="obj"
  body[7]: ExpressionStatement[802,853]
    expression: TaggedTemplateExpression[802,853]
      tag: Identifier[802,806] name="html"
      quasi: TemplateLiteral[806,853]
        quasis[0]: TemplateElement[807,810] value={"raw":"  <","cooked":"  <"}
        quasis[1]: TemplateElement[819,852] value={"raw":"  >footer      content<//     >  ","cooked":"  >footer      content<//     >  "} tail
        expressions: Identifier[812,818] name="Footer"
  body[8]: ExpressionStatement[855,872]
    expression: TaggedTemplateExpression[855,872]
      tag: Identifier[855,859] name="html"
      quasi: TemplateLiteral[859,872]
        quasis: TemplateElement[860,871] value={"raw":"  <div />  ","cooked":"  <div />  "} tail
  body[9]: ExpressionStatement[874,891]
    expression: TaggedTemplateExpression[874,891]
      tag: Identifier[874,878] name="html"
      quasi: TemplateLiteral[878,891]
        quasis: TemplateElement[879,890] value={"raw":"\n  <div />\n","cooked":"\n  <div />\n"} tail
  body[10]: ExpressionStatement[893,950]
    expression: TaggedTemplateExpression[893,949]
      tag: Identifier[893,897] name="html"
      quasi: TemplateLiteral[897,949]
        quasis: TemplateElement[898,948] value={"raw":"<span>one</span><span>two</span><span>three</span>","cooked":"<span>one</span><span>two</span><span>three</span>"} tail
  body[11]: FunctionDeclaration[952,1076]
    id: Identifier[961,971] name="HelloWorld"
    body: BlockStatement[974,1076]
      body: ReturnStatement[978,1074]
        argument: TaggedTemplateExpression[985,1073]
          tag: Identifier[985,989] name="html"
          quasi: TemplateLiteral[989,1073]
            quasis[0]: TemplateElement[990,1017] value={"raw":"\n    <h3>Bar List</h3>\n    ","cooked":"\n    <h3>Bar List</h3>\n    "}
            quasis[1]: TemplateElement[1069,1072] value={"raw":"\n  ","cooked":"\n  "} tail
            expressions: CallExpression[1019,1068]
              callee: MemberExpression[1019,1027]
                object: Identifier[1019,1023] name="bars"
                property: Identifier[1024,1027] name="map"
              arguments: ArrowFunctionExpression[1028,1067] expression
                params: Identifier[1028,1031] name="bar"
                body: TaggedTemplateExpression[1035,1067]
                  tag: Identifier[1035,1039] name="html"
                  quasi: TemplateLiteral[1039,1067]
                    quasis[0]: TemplateElement[1040,1051] value={"raw":"\n       <p>","cooked":"\n       <p>"}
                    quasis[1]: TemplateElement[1057,1066] value={"raw":"</p>\n    ","cooked":"</p>\n    "} tail
                    expressions: Identifier[1053,1056] name="bar"
  body[12]: VariableDeclaration[1078,1142] kind="const"
    declarations: VariableDeclarator[1084,1141]
      id: Identifier[1084,1096] name="trickyParens"
      init: TaggedTemplateExpression[1099,1141]
        tag: Identifier[1099,1103] name="html"
        quasi: TemplateLiteral[1103,1141]
          quasis[0]: TemplateElement[1104,1116] value={"raw":"<script> f((","cooked":"<script> f(("}
          quasis[1]: TemplateElement[1123,1140] value={"raw":") / 2); </script>","cooked":") / 2); </script>"} tail
          expressions: Identifier[1118,1122] name="expr"
  body[13]: VariableDeclaration[1143,1277] kind="const"
    declarations: VariableDeclarator[1149,1276]
      id: Identifier[1149,1158] name="nestedFun"
      init: TemplateLiteral[1172,1276]
        quasis[0]: TemplateElement[1173,1173] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[1190,1241] value={"raw":" <script>const tpl = html\\`<div>\\${innerExpr( 1 )} ","cooked":" <script>const tpl = html`<div>${innerExpr( 1 )} "}
        quasis[2]: TemplateElement[1258,1275] value={"raw":"</div>\\`</script>","cooked":"</div>`</script>"} tail
        expressions[0]: CallExpression[1175,1189]
          callee: Identifier[1175,1184] name="outerExpr"
          arguments: Literal[1186,1187] value=1 raw="1"
        expressions[1]: CallExpression[1243,1257]
          callee: Identifier[1243,1252] name="outerExpr"
          arguments: Literal[1254,1255] value=2 raw="2"
  body[14]: VariableDeclaration[1279,1418] kind="const"
    declarations: VariableDeclarator[1285,1417]
      id: Identifier[1285,1324] name="closingScriptTagShouldBeEscapedProperly"
      init: TemplateLiteral[1338,1417]
        quasis: TemplateElement[1339,1416] value={"raw":"\n  <script>\n    const html = /* HTML */ \\`<script><\\\\/script>\\`;\n  </script>\n","cooked":"\n  <script>\n    const html = /* HTML */ `<script><\\/script>`;\n  </script>\n"} tail
  body[15]: VariableDeclaration[1420,1510] kind="const"
    declarations: VariableDeclarator[1426,1509]
      id: Identifier[1426,1443] name="closingScriptTag2"
      init: TemplateLiteral[1457,1509]
        quasis: TemplateElement[1458,1508] value={"raw":"<script>const  scriptTag='<\\\\/script>'; <\\/script>","cooked":"<script>const  scriptTag='<\\/script>'; </script>"} tail
  body[16]: ExpressionStatement[1512,1551]
    expression: TaggedTemplateExpression[1512,1551]
      tag: Identifier[1512,1516] name="html"
      quasi: TemplateLiteral[1516,1551]
        quasis[0]: TemplateElement[1517,1533] value={"raw":"\n <div style=\"\n ","cooked":"\n <div style=\"\n "}
        quasis[1]: TemplateElement[1540,1550] value={"raw":"\n\"></div>\n","cooked":"\n\"></div>\n"} tail
        expressions: Identifier[1536,1539] name="foo"
  body[17]: ExpressionStatement[1552,1591]
    expression: TaggedTemplateExpression[1552,1591]
      tag: Identifier[1552,1556] name="html"
      quasi: TemplateLiteral[1556,1591]
        quasis[0]: TemplateElement[1557,1570] value={"raw":"\n <div style=","cooked":"\n <div style="}
        quasis[1]: TemplateElement[1582,1590] value={"raw":"></div>\n","cooked":"></div>\n"} tail
        expressions: Identifier[1576,1579] name="foo"
  body[18]: ExpressionStatement[1593,1669]
    expression: TaggedTemplateExpression[1593,1669]
      tag: Identifier[1593,1597] name="html"
      quasi: TemplateLiteral[1597,1669]
        quasis: TemplateElement[1598,1668] value={"raw":"<div style=\"   color : red;\n            display    :inline \">\n  </div>","cooked":"<div style=\"   color : red;\n            display    :inline \">\n  </div>"} tail
  body[19]: ExpressionStatement[1671,1755]
    expression: TaggedTemplateExpression[1671,1755]
      tag: Identifier[1671,1675] name="html"
      quasi: TemplateLiteral[1675,1755]
        quasis[0]: TemplateElement[1676,1704] value={"raw":"<div style=\"   color : red;\n","cooked":"<div style=\"   color : red;\n"}
        quasis[1]: TemplateElement[1711,1754] value={"raw":"\n            display    :inline \">\n  </div>","cooked":"\n            display    :inline \">\n  </div>"} tail
        expressions: Identifier[1707,1710] name="foo"
  body[20]: ExpressionStatement[1756,1848]
    expression: TaggedTemplateExpression[1756,1848]
      tag: Identifier[1756,1760] name="html"
      quasi: TemplateLiteral[1760,1848]
        quasis[0]: TemplateElement[1761,1789] value={"raw":"<div style=\"   color : red;\n","cooked":"<div style=\"   color : red;\n"}
        quasis[1]: TemplateElement[1796,1797] value={"raw":":","cooked":":"}
        quasis[2]: TemplateElement[1803,1847] value={"raw":";\n            display    :inline \">\n  </div>","cooked":";\n            display    :inline \">\n  </div>"} tail
        expressions[0]: Identifier[1792,1795] name="foo"
        expressions[1]: Identifier[1799,1802] name="bar"
```

## prints {"mode":"beautify"}: code

```
import { LitElement, html } from "@polymer/lit-element";

class MyElement extends LitElement {
  static get properties() {
    return {
      mood: { type: String },
    };
  }
  constructor() {
    super();
    this.mood = "happy";
  }
  render() {
    return html`
      <style
      
      
      >
                  .mood { color: green; }
      </style
      
      
      
      >

         Web            Components         are     <span 
      
      
      class="mood"      >${this.mood}</span
      
           >!
    `;
  }
}

customElements.define("my-element", MyElement);

const someHtml1 = html`<div       > hello ${world} </div     >`;
const someHtml2 = `<div      > hello ${world} </div     >`;

html``;

html`<my-element obj=${obj}></my-element>`;

html`  <${Footer}  >footer      content<//     >  `;

html`  <div />  `;

html`
  <div />
`;

html`<span>one</span><span>two</span><span>three</span>`;

function HelloWorld() {
  return html`
    <h3>Bar List</h3>
    ${bars.map((bar) => html`
       <p>${bar}</p>
    `)}
  `;
}

const trickyParens = html`<script> f((${expr}) / 2); </script>`;
const nestedFun =
  `${outerExpr(
    1
  )} <script>const tpl = html\`<div>\${innerExpr( 1 )} ${outerExpr(
    2
  )}</div>\`<\/script>`;

const closingScriptTagShouldBeEscapedProperly = `
  <script>
    const html = /* HTML */ \`<script><\\/script>\`;
  <\/script>
`;

const closingScriptTag2 = `<script>const  scriptTag='<\\/script>'; <\/script>`;

html`
 <div style="
 ${foo}
"></div>
`;
html`
 <div style=${foo}></div>
`;

html`<div style="   color : red;
            display    :inline ">
  </div>`;

html`<div style="   color : red;
${foo}
            display    :inline ">
  </div>`;
html`<div style="   color : red;
${foo}:${bar};
            display    :inline ">
  </div>`;
```

## prints {"mode":"minify"}: code

```
import{LitElement,html}from"@polymer/lit-element";class MyElement extends LitElement{static get properties(){return{mood:{type:String}}}constructor(){super();this.mood="happy"}render(){return html`
      <style
      
      
      >
                  .mood { color: green; }
      </style
      
      
      
      >

         Web            Components         are     <span 
      
      
      class="mood"      >${this.mood}</span
      
           >!
    `}}customElements.define("my-element",MyElement);const someHtml1=html`<div       > hello ${world} </div     >`;const someHtml2=`<div      > hello ${world} </div     >`;html``;html`<my-element obj=${obj}></my-element>`;html`  <${Footer}  >footer      content<//     >  `;html`  <div />  `;html`
  <div />
`;html`<span>one</span><span>two</span><span>three</span>`;function HelloWorld(){return html`
    <h3>Bar List</h3>
    ${bars.map(bar=>html`
       <p>${bar}</p>
    `)}
  `}const trickyParens=html`<script> f((${expr}) / 2); </script>`;const nestedFun=`${outerExpr(1)} <script>const tpl = html\`<div>\${innerExpr( 1 )} ${outerExpr(2)}</div>\`<\/script>`;const closingScriptTagShouldBeEscapedProperly=`\n  <script>\n    const html = /* HTML */ \`<script><\\/script>\`;\n  <\/script>\n`;const closingScriptTag2=`<script>const  scriptTag='<\\/script>'; <\/script>`;html`
 <div style="
 ${foo}
"></div>
`;html`
 <div style=${foo}></div>
`;html`<div style="   color : red;
            display    :inline ">
  </div>`;html`<div style="   color : red;
${foo}
            display    :inline ">
  </div>`;html`<div style="   color : red;
${foo}:${bar};
            display    :inline ">
  </div>`;
```

## prints {"mode":"copy"}: code

```
import { LitElement, html } from '@polymer/lit-element';

class MyElement extends LitElement {
  static get properties() {
    return {
      mood: { type: String }
    };
  }

  constructor() {
    super();
    this.mood = 'happy';
  }

  render() {
    return html`
      <style
      
      
      >
                  .mood { color: green; }
      </style
      
      
      
      >

         Web            Components         are     <span 
      
      
      class="mood"      >${
        this.mood
      
      }</span
      
           >!
    `;
  }
}

customElements.define('my-element', MyElement);

const someHtml1 = html`<div       > hello ${world} </div     >`;
const someHtml2 = /* HTML */ `<div      > hello ${world} </div     >`;

html``

html`<my-element obj=${obj}></my-element>`;

html`  <${Footer}  >footer      content<//     >  `

html`  <div />  `

html`
  <div />
`

html`<span>one</span><span>two</span><span>three</span>`;

function HelloWorld() {
  return html`
    <h3>Bar List</h3>
    ${bars.map(bar => html`
       <p>${bar}</p>
    `)}
  `;
}

const trickyParens = html`<script> f((${expr}) / 2); </script>`;
const nestedFun = /* HTML */ `${outerExpr( 1 )} <script>const tpl = html\`<div>\${innerExpr( 1 )} ${outerExpr( 2 )}</div>\`</script>`;

const closingScriptTagShouldBeEscapedProperly = /* HTML */ `
  <script>
    const html = /* HTML */ \`<script><\\/script>\`;
  </script>
`;

const closingScriptTag2 = /* HTML */ `<script>const  scriptTag='<\\/script>'; <\/script>`;

html`
 <div style="
 ${ foo}
"></div>
`
html`
 <div style=${ 
  foo
 }></div>
`

html`<div style="   color : red;
            display    :inline ">
  </div>`

html`<div style="   color : red;
${ foo}
            display    :inline ">
  </div>`
html`<div style="   color : red;
${ foo}:${bar};
            display    :inline ">
  </div>`

```
