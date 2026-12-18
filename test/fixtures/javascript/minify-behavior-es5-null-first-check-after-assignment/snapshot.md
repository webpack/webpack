## tokenizes: tokens

```
comment[0,68|2,68|0,2]// function[69,77] name[78,82] ([82,83] name[83,89] ,[89,90] name[91,96] )[96,97] {[98,99] if[101,103] ([104,105] null[105,109] ==/!=/===/!==[110,112] name[113,118] )[118,119] {[120,121] name[124,129] =[130,131] name[132,137] .[137,138] name[138,142] ;[142,143] null[146,150] ==/!=/===/!==[151,154] name[155,160] &&[161,163] void[164,168] num[169,170] ==/!=/===/!==[171,174] name[175,180] &&[181,183] name[184,190] .[190,191] name[191,195] ([195,196] string[196,198|197,197]="" +/-[199,200] name[201,206] )[206,207] ;[207,208] }[210,211] }[212,213] function[214,222] name[223,232] ([232,233] name[233,238] )[238,239] {[240,241] name[243,248] =[249,250] name[251,256] .[256,257] name[257,261] ;[261,262] return[264,270] null[271,275] ==/!=/===/!==[276,279] name[280,285] ||[286,288] void[289,293] num[294,295] ==/!=/===/!==[296,299] name[300,305] ;[305,306] }[307,308] function[309,317] name[318,327] ([327,328] name[328,333] )[333,334] {[335,336] name[338,343] =[344,345] name[346,351] .[351,352] name[352,356] ;[356,357] return[359,365] void[366,370] num[371,372] ==/!=/===/!==[373,376] name[377,382] &&[383,385] null[386,390] ==/!=/===/!==[391,394] name[395,400] ;[400,401] }[402,403] function[404,412] name[413,417] ([417,418] name[418,423] )[423,424] {[425,426] var[428,431] name[432,436] =[437,438] name[439,444] .[444,445] name[445,449] ;[449,450] return[452,458] null[459,463] ==/!=/===/!==[464,467] name[468,472] &&[473,475] void[476,480] num[481,482] ==/!=/===/!==[483,486] name[487,491] ;[491,492] }[493,494] var[495,498] name[499,505] =[506,507] [[508,509] ][509,510] ;[510,511] name[512,516] ([516,517] name[517,523] ,[523,524] {[525,526] name[527,531] :[531,532] string[533,549|534,548]="{\"data\":123}" }[550,551] )[551,552] ;[552,553] name[554,558] ([558,559] name[559,565] ,[565,566] {[567,568] name[569,573] :[573,574] null[575,579] }[580,581] )[581,582] ;[582,583] name[584,588] ([588,589] name[589,595] ,[595,596] null[597,601] )[601,602] ;[602,603] name[604,611] .[611,612] name[612,615] ([615,616] name[616,622] .[622,623] name[623,627] ([627,628] string[628,631|629,630]="|" )[631,632] )[632,633] ;[633,634] name[635,642] .[642,643] name[643,646] ([646,647] name[647,656] ([656,657] {[657,658] name[659,663] :[663,664] string[665,668|666,667]="x" }[669,670] )[670,671] ,[671,672] name[673,682] ([682,683] {[683,684] }[684,685] )[685,686] ,[686,687] name[688,697] ([697,698] {[698,699] name[700,704] :[704,705] null[706,710] }[711,712] )[712,713] )[713,714] ;[714,715] name[716,723] .[723,724] name[724,727] ([727,728] name[728,737] ([737,738] {[738,739] name[740,744] :[744,745] string[746,749|747,748]="x" }[750,751] )[751,752] ,[752,753] name[754,763] ([763,764] {[764,765] }[765,766] )[766,767] ,[767,768] name[769,778] ([778,779] {[779,780] name[781,785] :[785,786] null[787,791] }[792,793] )[793,794] )[794,795] ;[795,796] name[797,804] .[804,805] name[805,808] ([808,809] name[809,813] ([813,814] {[814,815] name[816,820] :[820,821] string[822,825|823,824]="x" }[826,827] )[827,828] ,[828,829] name[830,834] ([834,835] {[835,836] }[836,837] )[837,838] ,[838,839] name[840,844] ([844,845] {[845,846] name[847,851] :[851,852] null[853,857] }[858,859] )[859,860] )[860,861] ;[861,862] end=863
```

## parses: tree

```
Program[0,863] sourceType="module"
  body[0]: FunctionDeclaration[69,213]
    id: Identifier[78,82] name="push"
    params[0]: Identifier[83,89] name="target"
    params[1]: Identifier[91,96] name="value"
    body: BlockStatement[98,213]
      body: IfStatement[101,211]
        test: BinaryExpression[105,118] operator="!="
          left: Literal[105,109] raw="null"
          right: Identifier[113,118] name="value"
        consequent: BlockStatement[120,211]
          body[0]: ExpressionStatement[124,143]
            expression: AssignmentExpression[124,142] operator="="
              left: Identifier[124,129] name="value"
              right: MemberExpression[132,142]
                object: Identifier[132,137] name="value"
                property: Identifier[138,142] name="html"
          body[1]: ExpressionStatement[146,208]
            expression: LogicalExpression[146,207] operator="&&"
              left: LogicalExpression[146,180] operator="&&"
                left: BinaryExpression[146,160] operator="!=="
                  left: Literal[146,150] raw="null"
                  right: Identifier[155,160] name="value"
                right: BinaryExpression[164,180] operator="!=="
                  left: UnaryExpression[164,170] prefix operator="void"
                    argument: Literal[169,170] value=0 raw="0"
                  right: Identifier[175,180] name="value"
              right: CallExpression[184,207]
                callee: MemberExpression[184,195]
                  object: Identifier[184,190] name="target"
                  property: Identifier[191,195] name="push"
                arguments: BinaryExpression[196,206] operator="+"
                  left: Literal[196,198] raw="\"\""
                  right: Identifier[201,206] name="value"
  body[1]: FunctionDeclaration[214,308]
    id: Identifier[223,232] name="isMissing"
    params: Identifier[233,238] name="value"
    body: BlockStatement[240,308]
      body[0]: ExpressionStatement[243,262]
        expression: AssignmentExpression[243,261] operator="="
          left: Identifier[243,248] name="value"
          right: MemberExpression[251,261]
            object: Identifier[251,256] name="value"
            property: Identifier[257,261] name="html"
      body[1]: ReturnStatement[264,306]
        argument: LogicalExpression[271,305] operator="||"
          left: BinaryExpression[271,285] operator="==="
            left: Literal[271,275] raw="null"
            right: Identifier[280,285] name="value"
          right: BinaryExpression[289,305] operator="==="
            left: UnaryExpression[289,295] prefix operator="void"
              argument: Literal[294,295] value=0 raw="0"
            right: Identifier[300,305] name="value"
  body[2]: FunctionDeclaration[309,403]
    id: Identifier[318,327] name="isPresent"
    params: Identifier[328,333] name="value"
    body: BlockStatement[335,403]
      body[0]: ExpressionStatement[338,357]
        expression: AssignmentExpression[338,356] operator="="
          left: Identifier[338,343] name="value"
          right: MemberExpression[346,356]
            object: Identifier[346,351] name="value"
            property: Identifier[352,356] name="html"
      body[1]: ReturnStatement[359,401]
        argument: LogicalExpression[366,400] operator="&&"
          left: BinaryExpression[366,382] operator="!=="
            left: UnaryExpression[366,372] prefix operator="void"
              argument: Literal[371,372] value=0 raw="0"
            right: Identifier[377,382] name="value"
          right: BinaryExpression[386,400] operator="!=="
            left: Literal[386,390] raw="null"
            right: Identifier[395,400] name="value"
  body[3]: FunctionDeclaration[404,494]
    id: Identifier[413,417] name="read"
    params: Identifier[418,423] name="value"
    body: BlockStatement[425,494]
      body[0]: VariableDeclaration[428,450] kind="var"
        declarations: VariableDeclarator[432,449]
          id: Identifier[432,436] name="html"
          init: MemberExpression[439,449]
            object: Identifier[439,444] name="value"
            property: Identifier[445,449] name="html"
      body[1]: ReturnStatement[452,492]
        argument: LogicalExpression[459,491] operator="&&"
          left: BinaryExpression[459,472] operator="!=="
            left: Literal[459,463] raw="null"
            right: Identifier[468,472] name="html"
          right: BinaryExpression[476,491] operator="!=="
            left: UnaryExpression[476,482] prefix operator="void"
              argument: Literal[481,482] value=0 raw="0"
            right: Identifier[487,491] name="html"
  body[4]: VariableDeclaration[495,511] kind="var"
    declarations: VariableDeclarator[499,510]
      id: Identifier[499,505] name="target"
      init: ArrayExpression[508,510]
  body[5]: ExpressionStatement[512,553]
    expression: CallExpression[512,552]
      callee: Identifier[512,516] name="push"
      arguments[0]: Identifier[517,523] name="target"
      arguments[1]: ObjectExpression[525,551]
        properties: Property[527,549] kind="init"
          key: Identifier[527,531] name="html"
          value: Literal[533,549] value="{\"data\":123}" raw="\"{\\\"data\\\":123}\""
  body[6]: ExpressionStatement[554,583]
    expression: CallExpression[554,582]
      callee: Identifier[554,558] name="push"
      arguments[0]: Identifier[559,565] name="target"
      arguments[1]: ObjectExpression[567,581]
        properties: Property[569,579] kind="init"
          key: Identifier[569,573] name="html"
          value: Literal[575,579] raw="null"
  body[7]: ExpressionStatement[584,603]
    expression: CallExpression[584,602]
      callee: Identifier[584,588] name="push"
      arguments[0]: Identifier[589,595] name="target"
      arguments[1]: Literal[597,601] raw="null"
  body[8]: ExpressionStatement[604,634]
    expression: CallExpression[604,633]
      callee: MemberExpression[604,615]
        object: Identifier[604,611] name="console"
        property: Identifier[612,615] name="log"
      arguments: CallExpression[616,632]
        callee: MemberExpression[616,627]
          object: Identifier[616,622] name="target"
          property: Identifier[623,627] name="join"
        arguments: Literal[628,631] value="|" raw="\"|\""
  body[9]: ExpressionStatement[635,715]
    expression: CallExpression[635,714]
      callee: MemberExpression[635,646]
        object: Identifier[635,642] name="console"
        property: Identifier[643,646] name="log"
      arguments[0]: CallExpression[647,671]
        callee: Identifier[647,656] name="isMissing"
        arguments: ObjectExpression[657,670]
          properties: Property[659,668] kind="init"
            key: Identifier[659,663] name="html"
            value: Literal[665,668] value="x" raw="\"x\""
      arguments[1]: CallExpression[673,686]
        callee: Identifier[673,682] name="isMissing"
        arguments: ObjectExpression[683,685]
      arguments[2]: CallExpression[688,713]
        callee: Identifier[688,697] name="isMissing"
        arguments: ObjectExpression[698,712]
          properties: Property[700,710] kind="init"
            key: Identifier[700,704] name="html"
            value: Literal[706,710] raw="null"
  body[10]: ExpressionStatement[716,796]
    expression: CallExpression[716,795]
      callee: MemberExpression[716,727]
        object: Identifier[716,723] name="console"
        property: Identifier[724,727] name="log"
      arguments[0]: CallExpression[728,752]
        callee: Identifier[728,737] name="isPresent"
        arguments: ObjectExpression[738,751]
          properties: Property[740,749] kind="init"
            key: Identifier[740,744] name="html"
            value: Literal[746,749] value="x" raw="\"x\""
      arguments[1]: CallExpression[754,767]
        callee: Identifier[754,763] name="isPresent"
        arguments: ObjectExpression[764,766]
      arguments[2]: CallExpression[769,794]
        callee: Identifier[769,778] name="isPresent"
        arguments: ObjectExpression[779,793]
          properties: Property[781,791] kind="init"
            key: Identifier[781,785] name="html"
            value: Literal[787,791] raw="null"
  body[11]: ExpressionStatement[797,862]
    expression: CallExpression[797,861]
      callee: MemberExpression[797,808]
        object: Identifier[797,804] name="console"
        property: Identifier[805,808] name="log"
      arguments[0]: CallExpression[809,828]
        callee: Identifier[809,813] name="read"
        arguments: ObjectExpression[814,827]
          properties: Property[816,825] kind="init"
            key: Identifier[816,820] name="html"
            value: Literal[822,825] value="x" raw="\"x\""
      arguments[1]: CallExpression[830,838]
        callee: Identifier[830,834] name="read"
        arguments: ObjectExpression[835,837]
      arguments[2]: CallExpression[840,860]
        callee: Identifier[840,844] name="read"
        arguments: ObjectExpression[845,859]
          properties: Property[847,857] kind="init"
            key: Identifier[847,851] name="html"
            value: Literal[853,857] raw="null"
```

## prints {"mode":"beautify"}: code

```
function push(target, value) {
  if (null != value) {
    value = value.html;
    null !== value && void 0 !== value && target.push("" + value);
  }
}
function isMissing(value) {
  value = value.html;
  return null === value || void 0 === value;
}
function isPresent(value) {
  value = value.html;
  return void 0 !== value && null !== value;
}
function read(value) {
  var html = value.html;
  return null !== html && void 0 !== html;
}
var target = [];
push(target, { html: '{"data":123}' });
push(target, { html: null });
push(target, null);
console.log(target.join("|"));
console.log(isMissing({ html: "x" }), isMissing({}), isMissing({ html: null }));
console.log(isPresent({ html: "x" }), isPresent({}), isPresent({ html: null }));
console.log(read({ html: "x" }), read({}), read({ html: null }));
```

## prints {"mode":"minify"}: code

```
function push(target,value){if(null!=value){value=value.html;null!==value&&void 0!==value&&target.push(""+value)}}function isMissing(value){value=value.html;return null===value||void 0===value}function isPresent(value){value=value.html;return void 0!==value&&null!==value}function read(value){var html=value.html;return null!==html&&void 0!==html}var target=[];push(target,{html:'{"data":123}'});push(target,{html:null});push(target,null);console.log(target.join("|"));console.log(isMissing({html:"x"}),isMissing({}),isMissing({html:null}));console.log(isPresent({html:"x"}),isPresent({}),isPresent({html:null}));console.log(read({html:"x"}),read({}),read({html:null}));
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
function push(target,value){if(null!=value){value=value.html;null!==value&&void 0!==value&&target.push(""+value)}}function isMissing(value){value=value.html;return null===value||void 0===value}function isPresent(value){value=value.html;return void 0!==value&&null!==value}function read(value){var html=value.html;return null!==html&&void 0!==html}var target=[];push(target,{html:'{"data":123}'});push(target,{html:null});push(target,null);console.log(target.join("|"));console.log(isMissing({html:"x"}),isMissing({}),isMissing({html:null}));console.log(isPresent({html:"x"}),isPresent({}),isPresent({html:null}));console.log(read({html:"x"}),read({}),read({html:null}));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false,"module":false}: code

```
function push(target,value){value!=null&&(value=value.html)!=null&&target.push(""+value)}function isMissing(value){return(value=value.html)==null}function isPresent(value){return(value=value.html)!=null}function read(value){return value.html!=null}var target=[];push(target,{html:'{"data":123}'}),push(target,{html:null}),push(target,null),console.log(target.join("|")),console.log(isMissing({html:"x"}),isMissing({}),isMissing({html:null})),console.log(isPresent({html:"x"}),isPresent({}),isPresent({html:null})),console.log(read({html:"x"}),read({}),read({html:null}));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true,"module":false}: code

```
function l(l,e){e!=null&&(e=e.html)!=null&&l.push(""+e)}function e(l){return(l=l.html)==null}function t(l){return(l=l.html)!=null}function u(l){return l.html!=null}var a=[];l(a,{html:'{"data":123}'}),l(a,{html:null}),l(a,null),console.log(a.join("|")),console.log(e({html:"x"}),e({}),e({html:null})),console.log(t({html:"x"}),t({}),t({html:null})),console.log(u({html:"x"}),u({}),u({html:null}));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"side_effects":false,"directives":false},"mangle":false,"module":false}: code

```
function push(target,value){value!=null&&(value=value.html)!=null&&target.push(""+value)}function isMissing(value){return(value=value.html)==null}function isPresent(value){return(value=value.html)!=null}function read(value){return value.html!=null}var target=[];push(target,{html:'{"data":123}'}),push(target,{html:null}),push(target,null),console.log(target.join("|")),console.log(isMissing({html:"x"}),isMissing({}),isMissing({html:null})),console.log(isPresent({html:"x"}),isPresent({}),isPresent({html:null})),console.log(read({html:"x"}),read({}),read({html:null}));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"sequences":false},"mangle":true,"ecma":2020,"format":{"semicolons":false},"module":false}: code

```
function push(l,n){n!=null&&(n=n.html)!=null&&l.push(""+n)}function isMissing(l){return(l=l.html)==null}function isPresent(l){return(l=l.html)!=null}function read(l){return l.html!=null}var target=[]
push(target,{html:'{"data":123}'})
push(target,{html:null})
push(target,null)
console.log(target.join("|"))
console.log(isMissing({html:"x"}),isMissing({}),isMissing({html:null}))
console.log(isPresent({html:"x"}),isPresent({}),isPresent({html:null}))
console.log(read({html:"x"}),read({}),read({html:null}))

```

## prints {"mode":"copy"}: code

```
// React's `pushInnerHTML` writes the `null` first, as esbuild does.
function push(target, value) {
	if (null != value) {
		value = value.html;
		null !== value && void 0 !== value && target.push("" + value);
	}
}
function isMissing(value) {
	value = value.html;
	return null === value || void 0 === value;
}
function isPresent(value) {
	value = value.html;
	return void 0 !== value && null !== value;
}
function read(value) {
	var html = value.html;
	return null !== html && void 0 !== html;
}
var target = [];
push(target, { html: "{\"data\":123}" });
push(target, { html: null });
push(target, null);
console.log(target.join("|"));
console.log(isMissing({ html: "x" }), isMissing({}), isMissing({ html: null }));
console.log(isPresent({ html: "x" }), isPresent({}), isPresent({ html: null }));
console.log(read({ html: "x" }), read({}), read({ html: null }));

```
