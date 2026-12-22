## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] string[12,22|13,21]="fraction" ,[22,23] ([24,25] num[25,29] )[29,30] .[30,31] name[31,38] ([38,39] +/-[39,40] num[40,43] )[43,44] )[44,45] ;[45,46] name[47,54] .[54,55] name[55,58] ([58,59] string[59,74|60,73]="negative-zero" ,[74,75] ([76,77] num[77,81] )[81,82] .[82,83] name[83,90] ([90,91] +/-[91,92] num[92,93] )[93,94] )[94,95] ;[95,96] name[97,104] .[104,105] name[105,108] ([108,109] string[109,121|110,120]="non-finite" ,[121,122] name[123,131] .[131,132] name[132,145] ([145,146] +/-[146,147] num[147,148] )[148,149] ,[149,150] name[151,154] .[154,155] name[155,166] ([166,167] +/-[167,168] num[168,169] )[169,170] )[170,171] ;[171,172] var[173,176] name[177,183] =[184,185] null[186,190] ;[190,191] name[192,198] ?.[198,200] name[200,203] ([203,204] ([204,205] num[205,209] )[209,210] .[210,211] name[211,218] ([218,219] +/-[219,220] num[220,221] )[221,222] )[222,223] ;[223,224] name[225,232] .[232,233] name[233,236] ([236,237] string[237,253|238,252]="after-optional" )[253,254] ;[254,255] false[256,261] &&[262,264] ([265,266] num[266,270] )[270,271] .[271,272] name[272,279] ([279,280] +/-[280,281] num[281,282] )[282,283] ;[283,284] name[285,292] .[292,293] name[293,296] ([296,297] string[297,312|298,311]="after-logical" )[312,313] ;[313,314] var[315,318] name[319,323] =[324,325] function[326,334] ([335,336] )[336,337] {[338,339] return[340,346] ([347,348] num[348,352] )[352,353] .[353,354] name[354,361] ([361,362] +/-[362,363] num[363,364] )[364,365] ;[365,366] }[367,368] ;[368,369] name[370,377] .[377,378] name[378,381] ([381,382] string[382,397|383,396]="after-delayed" ,[397,398] typeof[399,405] name[406,410] )[410,411] ;[411,412] var[413,416] name[417,423] =[424,425] {[426,427] name[428,435] :[435,436] function[437,445] ([446,447] )[447,448] {[449,450] return[451,457] string[458,466|459,465]="custom" ;[466,467] }[468,469] }[470,471] ;[471,472] name[473,480] .[480,481] name[481,484] ([484,485] string[485,495|486,494]="receiver" ,[495,496] name[497,503] .[503,504] name[504,511] ([511,512] +/-[512,513] num[513,514] )[514,515] )[515,516] ;[516,517] var[518,521] name[522,527] =[528,529] [[530,531] ][531,532] ;[532,533] var[534,537] name[538,544] =[545,546] {[547,548] name[549,556] :[556,557] function[558,566] ([567,568] )[568,569] {[570,571] name[572,577] .[577,578] name[578,582] ([582,583] string[583,591|584,590]="digits" )[591,592] ;[592,593] return[594,600] num[601,602] ;[602,603] }[604,605] }[606,607] ;[607,608] name[609,616] .[616,617] name[617,620] ([620,621] string[621,632|622,631]="converted" ,[632,633] ([634,635] num[635,639] )[639,640] .[640,641] name[641,648] ([648,649] name[649,655] )[655,656] )[656,657] ;[657,658] try[659,662] {[663,664] ([666,667] num[667,671] )[671,672] .[672,673] name[673,680] ([680,681] +/-[681,682] num[682,683] ,[683,684] name[685,690] .[690,691] name[691,695] ([695,696] string[696,703|697,702]="extra" )[703,704] )[704,705] ;[705,706] name[708,713] .[713,714] name[714,718] ([718,719] string[719,736|720,735]="unreached-extra" )[736,737] ;[737,738] }[739,740] catch[741,746] ([747,748] name[748,753] )[753,754] {[755,756] name[757,762] .[762,763] name[763,767] ([767,768] name[768,773] .[773,774] name[774,778] )[778,779] ;[779,780] }[781,782] name[783,790] .[790,791] name[791,794] ([794,795] name[795,800] .[800,801] name[801,805] ([805,806] string[806,809|807,808]="," )[809,810] )[810,811] ;[811,812] try[813,816] {[817,818] ([820,821] num[821,824] )[824,825] .[825,826] name[826,839] ([839,840] +/-[840,841] num[841,842] )[842,843] ;[843,844] name[846,853] .[853,854] name[854,857] ([857,858] string[858,877|859,876]="unreached-unknown" )[877,878] ;[878,879] }[880,881] catch[882,887] ([888,889] name[889,894] )[894,895] {[896,897] name[898,905] .[905,906] name[906,909] ([909,910] string[910,919|911,918]="unknown" ,[919,920] name[921,926] .[926,927] name[927,931] )[931,932] ;[932,933] }[934,935] try[936,939] {[940,941] name[943,950] .[950,951] name[951,954] ([954,955] ([955,956] num[956,958] )[958,959] .[959,960] name[960,968] ([968,969] +/-[969,970] num[970,971] )[971,972] )[972,973] ;[973,974] }[975,976] catch[977,982] ([983,984] name[984,989] )[989,990] {[991,992] name[993,1000] .[1000,1001] name[1001,1004] ([1004,1005] string[1005,1012|1006,1011]="radix" ,[1012,1013] name[1014,1019] .[1019,1020] name[1020,1024] )[1024,1025] ;[1025,1026] }[1027,1028] end=1029
```

## parses: tree

```
Program[0,1029] sourceType="module"
  body[0]: ExpressionStatement[0,46]
    expression: CallExpression[0,45]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: Literal[12,22] value="fraction" raw="\"fraction\""
      arguments[1]: CallExpression[24,44]
        callee: MemberExpression[24,38]
          object: Literal[25,29] value=1.23 raw="1.23"
          property: Identifier[31,38] name="toFixed"
        arguments: UnaryExpression[39,43] prefix operator="-"
          argument: Literal[40,43] value=0.9 raw="0.9"
  body[1]: ExpressionStatement[47,96]
    expression: CallExpression[47,95]
      callee: MemberExpression[47,58]
        object: Identifier[47,54] name="console"
        property: Identifier[55,58] name="log"
      arguments[0]: Literal[59,74] value="negative-zero" raw="\"negative-zero\""
      arguments[1]: CallExpression[76,94]
        callee: MemberExpression[76,90]
          object: Literal[77,81] value=1.23 raw="1.23"
          property: Identifier[83,90] name="toFixed"
        arguments: UnaryExpression[91,93] prefix operator="-"
          argument: Literal[92,93] value=0 raw="0"
  body[2]: ExpressionStatement[97,172]
    expression: CallExpression[97,171]
      callee: MemberExpression[97,108]
        object: Identifier[97,104] name="console"
        property: Identifier[105,108] name="log"
      arguments[0]: Literal[109,121] value="non-finite" raw="\"non-finite\""
      arguments[1]: CallExpression[123,149]
        callee: MemberExpression[123,145]
          object: Identifier[123,131] name="Infinity"
          property: Identifier[132,145] name="toExponential"
        arguments: UnaryExpression[146,148] prefix operator="-"
          argument: Literal[147,148] value=1 raw="1"
      arguments[2]: CallExpression[151,170]
        callee: MemberExpression[151,166]
          object: Identifier[151,154] name="NaN"
          property: Identifier[155,166] name="toPrecision"
        arguments: UnaryExpression[167,169] prefix operator="-"
          argument: Literal[168,169] value=1 raw="1"
  body[3]: VariableDeclaration[173,191] kind="var"
    declarations: VariableDeclarator[177,190]
      id: Identifier[177,183] name="absent"
      init: Literal[186,190] raw="null"
  body[4]: ExpressionStatement[192,224]
    expression: ChainExpression[192,223]
      expression: CallExpression[192,223]
        callee: MemberExpression[192,203] optional
          object: Identifier[192,198] name="absent"
          property: Identifier[200,203] name="log"
        arguments: CallExpression[204,222]
          callee: MemberExpression[204,218]
            object: Literal[205,209] value=1.23 raw="1.23"
            property: Identifier[211,218] name="toFixed"
          arguments: UnaryExpression[219,221] prefix operator="-"
            argument: Literal[220,221] value=1 raw="1"
  body[5]: ExpressionStatement[225,255]
    expression: CallExpression[225,254]
      callee: MemberExpression[225,236]
        object: Identifier[225,232] name="console"
        property: Identifier[233,236] name="log"
      arguments: Literal[237,253] value="after-optional" raw="\"after-optional\""
  body[6]: ExpressionStatement[256,284]
    expression: LogicalExpression[256,283] operator="&&"
      left: Literal[256,261] value=false raw="false"
      right: CallExpression[265,283]
        callee: MemberExpression[265,279]
          object: Literal[266,270] value=1.23 raw="1.23"
          property: Identifier[272,279] name="toFixed"
        arguments: UnaryExpression[280,282] prefix operator="-"
          argument: Literal[281,282] value=1 raw="1"
  body[7]: ExpressionStatement[285,314]
    expression: CallExpression[285,313]
      callee: MemberExpression[285,296]
        object: Identifier[285,292] name="console"
        property: Identifier[293,296] name="log"
      arguments: Literal[297,312] value="after-logical" raw="\"after-logical\""
  body[8]: VariableDeclaration[315,369] kind="var"
    declarations: VariableDeclarator[319,368]
      id: Identifier[319,323] name="lazy"
      init: FunctionExpression[326,368]
        body: BlockStatement[338,368]
          body: ReturnStatement[340,366]
            argument: CallExpression[347,365]
              callee: MemberExpression[347,361]
                object: Literal[348,352] value=1.23 raw="1.23"
                property: Identifier[354,361] name="toFixed"
              arguments: UnaryExpression[362,364] prefix operator="-"
                argument: Literal[363,364] value=1 raw="1"
  body[9]: ExpressionStatement[370,412]
    expression: CallExpression[370,411]
      callee: MemberExpression[370,381]
        object: Identifier[370,377] name="console"
        property: Identifier[378,381] name="log"
      arguments[0]: Literal[382,397] value="after-delayed" raw="\"after-delayed\""
      arguments[1]: UnaryExpression[399,410] prefix operator="typeof"
        argument: Identifier[406,410] name="lazy"
  body[10]: VariableDeclaration[413,472] kind="var"
    declarations: VariableDeclarator[417,471]
      id: Identifier[417,423] name="object"
      init: ObjectExpression[426,471]
        properties: Property[428,469] kind="init"
          key: Identifier[428,435] name="toFixed"
          value: FunctionExpression[437,469]
            body: BlockStatement[449,469]
              body: ReturnStatement[451,467]
                argument: Literal[458,466] value="custom" raw="\"custom\""
  body[11]: ExpressionStatement[473,517]
    expression: CallExpression[473,516]
      callee: MemberExpression[473,484]
        object: Identifier[473,480] name="console"
        property: Identifier[481,484] name="log"
      arguments[0]: Literal[485,495] value="receiver" raw="\"receiver\""
      arguments[1]: CallExpression[497,515]
        callee: MemberExpression[497,511]
          object: Identifier[497,503] name="object"
          property: Identifier[504,511] name="toFixed"
        arguments: UnaryExpression[512,514] prefix operator="-"
          argument: Literal[513,514] value=1 raw="1"
  body[12]: VariableDeclaration[518,533] kind="var"
    declarations: VariableDeclarator[522,532]
      id: Identifier[522,527] name="trace"
      init: ArrayExpression[530,532]
  body[13]: VariableDeclaration[534,608] kind="var"
    declarations: VariableDeclarator[538,607]
      id: Identifier[538,544] name="digits"
      init: ObjectExpression[547,607]
        properties: Property[549,605] kind="init"
          key: Identifier[549,556] name="valueOf"
          value: FunctionExpression[558,605]
            body: BlockStatement[570,605]
              body[0]: ExpressionStatement[572,593]
                expression: CallExpression[572,592]
                  callee: MemberExpression[572,582]
                    object: Identifier[572,577] name="trace"
                    property: Identifier[578,582] name="push"
                  arguments: Literal[583,591] value="digits" raw="\"digits\""
              body[1]: ReturnStatement[594,603]
                argument: Literal[601,602] value=0 raw="0"
  body[14]: ExpressionStatement[609,658]
    expression: CallExpression[609,657]
      callee: MemberExpression[609,620]
        object: Identifier[609,616] name="console"
        property: Identifier[617,620] name="log"
      arguments[0]: Literal[621,632] value="converted" raw="\"converted\""
      arguments[1]: CallExpression[634,656]
        callee: MemberExpression[634,648]
          object: Literal[635,639] value=1.23 raw="1.23"
          property: Identifier[641,648] name="toFixed"
        arguments: Identifier[649,655] name="digits"
  body[15]: TryStatement[659,782]
    block: BlockStatement[663,740]
      body[0]: ExpressionStatement[666,706]
        expression: CallExpression[666,705]
          callee: MemberExpression[666,680]
            object: Literal[667,671] value=1.23 raw="1.23"
            property: Identifier[673,680] name="toFixed"
          arguments[0]: UnaryExpression[681,683] prefix operator="-"
            argument: Literal[682,683] value=1 raw="1"
          arguments[1]: CallExpression[685,704]
            callee: MemberExpression[685,695]
              object: Identifier[685,690] name="trace"
              property: Identifier[691,695] name="push"
            arguments: Literal[696,703] value="extra" raw="\"extra\""
      body[1]: ExpressionStatement[708,738]
        expression: CallExpression[708,737]
          callee: MemberExpression[708,718]
            object: Identifier[708,713] name="trace"
            property: Identifier[714,718] name="push"
          arguments: Literal[719,736] value="unreached-extra" raw="\"unreached-extra\""
    handler: CatchClause[741,782]
      param: Identifier[748,753] name="error"
      body: BlockStatement[755,782]
        body: ExpressionStatement[757,780]
          expression: CallExpression[757,779]
            callee: MemberExpression[757,767]
              object: Identifier[757,762] name="trace"
              property: Identifier[763,767] name="push"
            arguments: MemberExpression[768,778]
              object: Identifier[768,773] name="error"
              property: Identifier[774,778] name="name"
  body[16]: ExpressionStatement[783,812]
    expression: CallExpression[783,811]
      callee: MemberExpression[783,794]
        object: Identifier[783,790] name="console"
        property: Identifier[791,794] name="log"
      arguments: CallExpression[795,810]
        callee: MemberExpression[795,805]
          object: Identifier[795,800] name="trace"
          property: Identifier[801,805] name="join"
        arguments: Literal[806,809] value="," raw="\",\""
  body[17]: TryStatement[813,935]
    block: BlockStatement[817,881]
      body[0]: ExpressionStatement[820,844]
        expression: CallExpression[820,843]
          callee: MemberExpression[820,839]
            object: Literal[821,824] value=1.5 raw="1.5"
            property: Identifier[826,839] name="unknownMethod"
          arguments: UnaryExpression[840,842] prefix operator="-"
            argument: Literal[841,842] value=1 raw="1"
      body[1]: ExpressionStatement[846,879]
        expression: CallExpression[846,878]
          callee: MemberExpression[846,857]
            object: Identifier[846,853] name="console"
            property: Identifier[854,857] name="log"
          arguments: Literal[858,877] value="unreached-unknown" raw="\"unreached-unknown\""
    handler: CatchClause[882,935]
      param: Identifier[889,894] name="error"
      body: BlockStatement[896,935]
        body: ExpressionStatement[898,933]
          expression: CallExpression[898,932]
            callee: MemberExpression[898,909]
              object: Identifier[898,905] name="console"
              property: Identifier[906,909] name="log"
            arguments[0]: Literal[910,919] value="unknown" raw="\"unknown\""
            arguments[1]: MemberExpression[921,931]
              object: Identifier[921,926] name="error"
              property: Identifier[927,931] name="name"
  body[18]: TryStatement[936,1028]
    block: BlockStatement[940,976]
      body: ExpressionStatement[943,974]
        expression: CallExpression[943,973]
          callee: MemberExpression[943,954]
            object: Identifier[943,950] name="console"
            property: Identifier[951,954] name="log"
          arguments: CallExpression[955,972]
            callee: MemberExpression[955,968]
              object: Literal[956,958] value=15 raw="15"
              property: Identifier[960,968] name="toString"
            arguments: UnaryExpression[969,971] prefix operator="-"
              argument: Literal[970,971] value=2 raw="2"
    handler: CatchClause[977,1028]
      param: Identifier[984,989] name="error"
      body: BlockStatement[991,1028]
        body: ExpressionStatement[993,1026]
          expression: CallExpression[993,1025]
            callee: MemberExpression[993,1004]
              object: Identifier[993,1000] name="console"
              property: Identifier[1001,1004] name="log"
            arguments[0]: Literal[1005,1012] value="radix" raw="\"radix\""
            arguments[1]: MemberExpression[1014,1024]
              object: Identifier[1014,1019] name="error"
              property: Identifier[1020,1024] name="name"
```

## prints {"mode":"beautify"}: code

```
console.log("fraction", 1.23.toFixed(-.9));
console.log("negative-zero", 1.23.toFixed(-0));
console.log("non-finite", Infinity.toExponential(-1), NaN.toPrecision(-1));
var absent = null;
absent?.log(1.23.toFixed(-1));
console.log("after-optional");
false && 1.23.toFixed(-1);
console.log("after-logical");
var lazy = function () {
  return 1.23.toFixed(-1);
};
console.log("after-delayed", typeof lazy);
var object = {
  toFixed: function () {
    return "custom";
  },
};
console.log("receiver", object.toFixed(-1));
var trace = [];
var digits = {
  valueOf: function () {
    trace.push("digits");
    return 0;
  },
};
console.log("converted", 1.23.toFixed(digits));
try {
  1.23.toFixed(-1, trace.push("extra"));
  trace.push("unreached-extra");
} catch (error) {
  trace.push(error.name);
}
console.log(trace.join(","));
try {
  1.5.unknownMethod(-1);
  console.log("unreached-unknown");
} catch (error) {
  console.log("unknown", error.name);
}
try {
  console.log(15..toString(-2));
} catch (error) {
  console.log("radix", error.name);
}
```

## prints {"mode":"minify"}: code

```
console.log("fraction",1.23.toFixed(-.9));console.log("negative-zero",1.23.toFixed(-0));console.log("non-finite",Infinity.toExponential(-1),NaN.toPrecision(-1));var absent=null;absent?.log(1.23.toFixed(-1));console.log("after-optional");false&&1.23.toFixed(-1);console.log("after-logical");var lazy=function(){return 1.23.toFixed(-1)};console.log("after-delayed",typeof lazy);var object={toFixed:function(){return"custom"}};console.log("receiver",object.toFixed(-1));var trace=[];var digits={valueOf:function(){trace.push("digits");return 0}};console.log("converted",1.23.toFixed(digits));try{1.23.toFixed(-1,trace.push("extra"));trace.push("unreached-extra")}catch(error){trace.push(error.name)}console.log(trace.join(","));try{1.5.unknownMethod(-1);console.log("unreached-unknown")}catch(error){console.log("unknown",error.name)}try{console.log(15..toString(-2))}catch(error){console.log("radix",error.name)}
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"ecma":2020}: code

```
console.log(`fraction`,`1`),console.log(`negative-zero`,`1`),console.log(`non-finite`,`Infinity`,`NaN`),console.log(`after-optional`),console.log(`after-logical`),console.log(`after-delayed`,`function`),console.log(`receiver`,function(){return`custom`}(-1));var trace=[];console.log(`converted`,1.23.toFixed({valueOf:function(){return trace.push(`digits`),0}}));try{1.23.toFixed(-1,trace.push(`extra`)),trace.push(`unreached-extra`)}catch(error){trace.push(error.name)}console.log(trace.join(`,`));try{1.5.unknownMethod(-1),console.log(`unreached-unknown`)}catch(error){console.log(`unknown`,error.name)}try{console.log(15..toString(-2))}catch(error){console.log(`radix`,error.name)}
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"ecma":2020}: code

```
console.log(`fraction`,`1`),console.log(`negative-zero`,`1`),console.log(`non-finite`,`Infinity`,`NaN`),console.log(`after-optional`),console.log(`after-logical`),console.log(`after-delayed`,`function`),console.log(`receiver`,function(){return`custom`}(-1));var trace=[];console.log(`converted`,1.23.toFixed({valueOf:function(){return trace.push(`digits`),0}}));try{1.23.toFixed(-1,trace.push(`extra`)),trace.push(`unreached-extra`)}catch(o){trace.push(o.name)}console.log(trace.join(`,`));try{1.5.unknownMethod(-1),console.log(`unreached-unknown`)}catch(o){console.log(`unknown`,o.name)}try{console.log(15..toString(-2))}catch(o){console.log(`radix`,o.name)}
```

## prints {"mode":"copy"}: code

```
console.log("fraction", (1.23).toFixed(-0.9));
console.log("negative-zero", (1.23).toFixed(-0));
console.log("non-finite", Infinity.toExponential(-1), NaN.toPrecision(-1));
var absent = null;
absent?.log((1.23).toFixed(-1));
console.log("after-optional");
false && (1.23).toFixed(-1);
console.log("after-logical");
var lazy = function () { return (1.23).toFixed(-1); };
console.log("after-delayed", typeof lazy);
var object = { toFixed: function () { return "custom"; } };
console.log("receiver", object.toFixed(-1));
var trace = [];
var digits = { valueOf: function () { trace.push("digits"); return 0; } };
console.log("converted", (1.23).toFixed(digits));
try {
 (1.23).toFixed(-1, trace.push("extra"));
 trace.push("unreached-extra");
} catch (error) { trace.push(error.name); }
console.log(trace.join(","));
try {
 (1.5).unknownMethod(-1);
 console.log("unreached-unknown");
} catch (error) { console.log("unknown", error.name); }
try {
 console.log((15).toString(-2));
} catch (error) { console.log("radix", error.name); }

```

## prints {"mode":"minify","compress":{"toplevel":true,"pure_getters":false},"mangle":false,"module":false,"sourceType":"script"}: code

```
console.log("fraction","1"),console.log("negative-zero","1"),console.log("non-finite","Infinity","NaN"),console.log("after-optional"),console.log("after-logical"),console.log("after-delayed","function"),console.log("receiver",function(){return"custom"}(-1));var trace=[];console.log("converted",1.23.toFixed({valueOf:function(){return trace.push("digits"),0}}));try{1.23.toFixed(-1,trace.push("extra")),trace.push("unreached-extra")}catch(error){trace.push(error.name)}console.log(trace.join(","));try{1.5.unknownMethod(-1),console.log("unreached-unknown")}catch(error){console.log("unknown",error.name)}try{console.log(15..toString(-2))}catch(error){console.log("radix",error.name)}
```

## prints {"mode":"minify","compress":{"toplevel":true,"pure_getters":false},"mangle":true,"module":false,"sourceType":"script"}: code

```
console.log("fraction","1"),console.log("negative-zero","1"),console.log("non-finite","Infinity","NaN"),console.log("after-optional"),console.log("after-logical"),console.log("after-delayed","function"),console.log("receiver",function(){return"custom"}(-1));var trace=[];console.log("converted",1.23.toFixed({valueOf:function(){return trace.push("digits"),0}}));try{1.23.toFixed(-1,trace.push("extra")),trace.push("unreached-extra")}catch(o){trace.push(o.name)}console.log(trace.join(","));try{1.5.unknownMethod(-1),console.log("unreached-unknown")}catch(o){console.log("unknown",o.name)}try{console.log(15..toString(-2))}catch(o){console.log("radix",o.name)}
```

## prints {"mode":"minify","compress":{"toplevel":true,"pure_getters":false},"mangle":true,"module":true,"sourceType":"module"}: code

```
console.log("fraction","1"),console.log("negative-zero","1"),console.log("non-finite","Infinity","NaN"),console.log("after-optional"),console.log("after-logical"),console.log("after-delayed","function"),console.log("receiver",function(){return"custom"}(-1));var o=[];console.log("converted",1.23.toFixed({valueOf:function(){return o.push("digits"),0}}));try{1.23.toFixed(-1,o.push("extra")),o.push("unreached-extra")}catch(e){o.push(e.name)}console.log(o.join(","));try{1.5.unknownMethod(-1),console.log("unreached-unknown")}catch(o){console.log("unknown",o.name)}try{console.log(15..toString(-2))}catch(o){console.log("radix",o.name)}
```
