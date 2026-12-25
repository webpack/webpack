## tokenizes: tokens

```
comment[0,70|2,70|0,2]// comment[71,137|73,137|71,73]// var[138,141] name[142,145] =[146,147] [[148,149] ][149,150] ;[150,151] function[152,160] name[161,166] ([166,167] name[167,172] )[172,173] {[174,175] name[177,180] .[180,181] name[181,185] ([185,186] name[186,191] )[191,192] ;[192,193] return[195,201] name[202,207] ;[207,208] }[209,210] function[211,219] name[220,225] ([225,226] )[226,227] {[228,229] return[231,237] name[238,247] .[247,248] name[248,254] ;[254,255] }[256,257] name[258,265] .[265,266] name[266,269] ([269,270] name[270,275] ([275,276] ([276,277] string[277,280|278,279]="a" ,[280,281] [[282,283] name[283,288] ([288,289] num[289,290] )[290,291] ,[291,292] name[293,298] ([298,299] num[299,300] )[300,301] ][301,302] [[302,303] num[303,306] ][306,307] )[307,308] )[308,309] )[309,310] ;[310,311] name[312,319] .[319,320] name[320,323] ([323,324] [[324,325] name[325,330] ([330,331] num[331,332] )[332,333] ,[333,334] num[335,336] ][336,337] [[337,338] num[338,339] ][339,340] ,[340,341] ([342,343] {[343,344] name[345,346] :[346,347] name[348,353] ([353,354] num[354,355] )[355,356] }[357,358] )[358,359] .[359,360] name[360,367] )[367,368] ;[368,369] var[370,373] name[374,380] =[381,382] {[383,384] name[385,392] :[392,393] {[394,395] name[396,400] :[400,401] string[402,411|403,410]="boolean" ,[411,412] name[413,418] :[418,419] true[420,424] }[425,426] }[427,428] ;[428,429] var[430,433] name[434,441] =[442,443] {[444,445] name[446,453] :[453,454] name[455,461] .[461,462] name[462,469] }[470,471] ;[471,472] name[473,480] .[480,481] name[481,484] ([484,485] name[485,492] .[492,493] name[493,500] .[500,501] name[501,505] ,[505,506] name[507,511] .[511,512] name[512,521] ([521,522] name[522,529] )[529,530] )[530,531] ;[531,532] name[533,540] .[540,541] name[541,544] ([544,545] ([545,546] ([546,547] num[547,548] ,[548,549] {[550,551] name[552,557] :[557,558] {[559,560] name[561,566] :[566,567] num[568,569] }[570,571] }[572,573] )[573,574] .[574,575] name[575,580] )[580,581] .[581,582] name[582,587] )[587,588] ;[588,589] name[590,597] .[597,598] name[598,601] ([601,602] {[602,603] name[604,605] :[605,606] name[607,612] ([612,613] num[613,614] )[614,615] ,[615,616] name[617,620] :[620,621] ([622,623] )[623,624] =>[625,627] num[628,629] }[630,631] .[631,632] name[632,635] ([635,636] )[636,637] )[637,638] ;[638,639] name[640,647] .[647,648] name[648,651] ([651,652] typeof[652,658] [[659,660] function[660,668] ([669,670] )[670,671] {[672,673] }[673,674] ][674,675] [[675,676] num[676,677] ][677,678] ,[678,679] [[680,681] ...[681,684] [[684,685] ,[685,686] num[687,688] ][688,689] ][689,690] .[690,691] name[691,697] ,[697,698] name[699,704] ([704,705] ...[705,708] [[708,709] ,[709,710] num[711,713] ][713,714] ,[714,715] num[716,718] )[718,719] )[719,720] ;[720,721] name[722,729] .[729,730] name[730,733] ([733,734] typeof[734,740] [[741,742] name[742,752] =>[753,755] name[756,766] ][766,767] [[767,768] num[768,769] ][769,770] ,[770,771] name[772,778] .[778,779] name[779,786] </>/<=/>=[787,788] num[789,790] ,[790,791] +/-[792,793] name[793,799] .[799,800] name[800,816] )[816,817] ;[817,818] try[819,822] {[823,824] name[826,833] .[833,834] name[834,837] ([837,838] typeof[838,844] [[845,846] name[846,853] ][853,854] [[854,855] num[855,856] ][856,857] )[857,858] ;[858,859] }[860,861] catch[862,867] ([868,869] name[869,874] )[874,875] {[876,877] name[879,886] .[886,887] name[887,890] ([890,891] name[891,896] .[896,897] name[897,901] )[901,902] ;[902,903] }[904,905] name[906,913] .[913,914] name[914,917] ([917,918] name[918,921] .[921,922] name[922,926] ([926,927] )[927,928] )[928,929] ;[929,930] end=931
```

## parses: tree

```
Program[0,931] sourceType="module"
  body[0]: VariableDeclaration[138,151] kind="var"
    declarations: VariableDeclarator[142,150]
      id: Identifier[142,145] name="log"
      init: ArrayExpression[148,150]
  body[1]: FunctionDeclaration[152,210]
    id: Identifier[161,166] name="track"
    params: Identifier[167,172] name="value"
    body: BlockStatement[174,210]
      body[0]: ExpressionStatement[177,193]
        expression: CallExpression[177,192]
          callee: MemberExpression[177,185]
            object: Identifier[177,180] name="log"
            property: Identifier[181,185] name="push"
          arguments: Identifier[186,191] name="value"
      body[1]: ReturnStatement[195,208]
        argument: Identifier[202,207] name="value"
  body[2]: FunctionDeclaration[211,257]
    id: Identifier[220,225] name="count"
    body: BlockStatement[228,257]
      body: ReturnStatement[231,255]
        argument: MemberExpression[238,254]
          object: Identifier[238,247] name="arguments"
          property: Identifier[248,254] name="length"
  body[3]: ExpressionStatement[258,311]
    expression: CallExpression[258,310]
      callee: MemberExpression[258,269]
        object: Identifier[258,265] name="console"
        property: Identifier[266,269] name="log"
      arguments: CallExpression[270,309]
        callee: Identifier[270,275] name="count"
        arguments: SequenceExpression[277,307]
          expressions[0]: Literal[277,280] value="a" raw="\"a\""
          expressions[1]: MemberExpression[282,307] computed
            object: ArrayExpression[282,302]
              elements[0]: CallExpression[283,291]
                callee: Identifier[283,288] name="track"
                arguments: Literal[289,290] value=1 raw="1"
              elements[1]: CallExpression[293,301]
                callee: Identifier[293,298] name="track"
                arguments: Literal[299,300] value=2 raw="2"
            property: Literal[303,306] value=0.5 raw="0.5"
  body[4]: ExpressionStatement[312,369]
    expression: CallExpression[312,368]
      callee: MemberExpression[312,323]
        object: Identifier[312,319] name="console"
        property: Identifier[320,323] name="log"
      arguments[0]: MemberExpression[324,340] computed
        object: ArrayExpression[324,337]
          elements[0]: CallExpression[325,333]
            callee: Identifier[325,330] name="track"
            arguments: Literal[331,332] value=3 raw="3"
          elements[1]: Literal[335,336] value=4 raw="4"
        property: Literal[338,339] value=5 raw="5"
      arguments[1]: MemberExpression[342,367]
        object: ObjectExpression[343,358]
          properties: Property[345,356] kind="init"
            key: Identifier[345,346] name="a"
            value: CallExpression[348,356]
              callee: Identifier[348,353] name="track"
              arguments: Literal[354,355] value=5 raw="5"
        property: Identifier[360,367] name="missing"
  body[5]: VariableDeclaration[370,429] kind="var"
    declarations: VariableDeclarator[374,428]
      id: Identifier[374,380] name="shared"
      init: ObjectExpression[383,428]
        properties: Property[385,426] kind="init"
          key: Identifier[385,392] name="spacing"
          value: ObjectExpression[394,426]
            properties[0]: Property[396,411] kind="init"
              key: Identifier[396,400] name="type"
              value: Literal[402,411] value="boolean" raw="\"boolean\""
            properties[1]: Property[413,424] kind="init"
              key: Identifier[413,418] name="value"
              value: Literal[420,424] value=true raw="true"
  body[6]: VariableDeclaration[430,472] kind="var"
    declarations: VariableDeclarator[434,471]
      id: Identifier[434,441] name="options"
      init: ObjectExpression[444,471]
        properties: Property[446,469] kind="init"
          key: Identifier[446,453] name="spacing"
          value: MemberExpression[455,469]
            object: Identifier[455,461] name="shared"
            property: Identifier[462,469] name="spacing"
  body[7]: ExpressionStatement[473,532]
    expression: CallExpression[473,531]
      callee: MemberExpression[473,484]
        object: Identifier[473,480] name="console"
        property: Identifier[481,484] name="log"
      arguments[0]: MemberExpression[485,505]
        object: MemberExpression[485,500]
          object: Identifier[485,492] name="options"
          property: Identifier[493,500] name="spacing"
        property: Identifier[501,505] name="type"
      arguments[1]: CallExpression[507,530]
        callee: MemberExpression[507,521]
          object: Identifier[507,511] name="JSON"
          property: Identifier[512,521] name="stringify"
        arguments: Identifier[522,529] name="options"
  body[8]: ExpressionStatement[533,589]
    expression: CallExpression[533,588]
      callee: MemberExpression[533,544]
        object: Identifier[533,540] name="console"
        property: Identifier[541,544] name="log"
      arguments: MemberExpression[545,587]
        object: MemberExpression[546,580]
          object: SequenceExpression[547,573]
            expressions[0]: Literal[547,548] value=1 raw="1"
            expressions[1]: ObjectExpression[550,573]
              properties: Property[552,571] kind="init"
                key: Identifier[552,557] name="quote"
                value: ObjectExpression[559,571]
                  properties: Property[561,569] kind="init"
                    key: Identifier[561,566] name="value"
                    value: Literal[568,569] value=6 raw="6"
          property: Identifier[575,580] name="quote"
        property: Identifier[582,587] name="value"
  body[9]: ExpressionStatement[590,639]
    expression: CallExpression[590,638]
      callee: MemberExpression[590,601]
        object: Identifier[590,597] name="console"
        property: Identifier[598,601] name="log"
      arguments: CallExpression[602,637]
        callee: MemberExpression[602,635]
          object: ObjectExpression[602,631]
            properties[0]: Property[604,615] kind="init"
              key: Identifier[604,605] name="a"
              value: CallExpression[607,615]
                callee: Identifier[607,612] name="track"
                arguments: Literal[613,614] value=7 raw="7"
            properties[1]: Property[617,629] kind="init"
              key: Identifier[617,620] name="run"
              value: ArrowFunctionExpression[622,629] expression
                body: Literal[628,629] value=8 raw="8"
          property: Identifier[632,635] name="run"
  body[10]: ExpressionStatement[640,721]
    expression: CallExpression[640,720]
      callee: MemberExpression[640,651]
        object: Identifier[640,647] name="console"
        property: Identifier[648,651] name="log"
      arguments[0]: UnaryExpression[652,678] prefix operator="typeof"
        argument: MemberExpression[659,678] computed
          object: ArrayExpression[659,675]
            elements: FunctionExpression[660,674]
              body: BlockStatement[672,674]
          property: Literal[676,677] value=0 raw="0"
      arguments[1]: MemberExpression[680,697]
        object: ArrayExpression[680,690]
          elements: SpreadElement[681,689]
            argument: ArrayExpression[684,689]
              elements[0]: null
              elements[1]: Literal[687,688] value=9 raw="9"
        property: Identifier[691,697] name="length"
      arguments[2]: CallExpression[699,719]
        callee: Identifier[699,704] name="count"
        arguments[0]: SpreadElement[705,714]
          argument: ArrayExpression[708,714]
            elements[0]: null
            elements[1]: Literal[711,713] value=10 raw="10"
        arguments[1]: Literal[716,718] value=11 raw="11"
  body[11]: ExpressionStatement[722,818]
    expression: CallExpression[722,817]
      callee: MemberExpression[722,733]
        object: Identifier[722,729] name="console"
        property: Identifier[730,733] name="log"
      arguments[0]: UnaryExpression[734,770] prefix operator="typeof"
        argument: MemberExpression[741,770] computed
          object: ArrayExpression[741,767]
            elements: ArrowFunctionExpression[742,766] expression
              params: Identifier[742,752] name="undeclared"
              body: Identifier[756,766] name="undeclared"
          property: Literal[768,769] value=0 raw="0"
      arguments[1]: BinaryExpression[772,790] operator=">"
        left: MemberExpression[772,786]
          object: Identifier[772,778] name="Number"
          property: Identifier[779,786] name="EPSILON"
        right: Literal[789,790] value=0 raw="0"
      arguments[2]: UnaryExpression[792,816] prefix operator="-"
        argument: MemberExpression[793,816]
          object: Identifier[793,799] name="Number"
          property: Identifier[800,816] name="MAX_SAFE_INTEGER"
  body[12]: TryStatement[819,905]
    block: BlockStatement[823,861]
      body: ExpressionStatement[826,859]
        expression: CallExpression[826,858]
          callee: MemberExpression[826,837]
            object: Identifier[826,833] name="console"
            property: Identifier[834,837] name="log"
          arguments: UnaryExpression[838,857] prefix operator="typeof"
            argument: MemberExpression[845,857] computed
              object: ArrayExpression[845,854]
                elements: Identifier[846,853] name="missing"
              property: Literal[855,856] value=0 raw="0"
    handler: CatchClause[862,905]
      param: Identifier[869,874] name="error"
      body: BlockStatement[876,905]
        body: ExpressionStatement[879,903]
          expression: CallExpression[879,902]
            callee: MemberExpression[879,890]
              object: Identifier[879,886] name="console"
              property: Identifier[887,890] name="log"
            arguments: MemberExpression[891,901]
              object: Identifier[891,896] name="error"
              property: Identifier[897,901] name="name"
  body[13]: ExpressionStatement[906,930]
    expression: CallExpression[906,929]
      callee: MemberExpression[906,917]
        object: Identifier[906,913] name="console"
        property: Identifier[914,917] name="log"
      arguments: CallExpression[918,928]
        callee: MemberExpression[918,926]
          object: Identifier[918,921] name="log"
          property: Identifier[922,926] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function track(value) {
  log.push(value);
  return value;
}
function count() {
  return arguments.length;
}
console.log(count(("a", [track(1), track(2)][.5])));
console.log([track(3), 4][5], { a: track(5) }.missing);
var shared = { spacing: { type: "boolean", value: true } };
var options = { spacing: shared.spacing };
console.log(options.spacing.type, JSON.stringify(options));
console.log((1, { quote: { value: 6 } }).quote.value);
console.log({ a: track(7), run: () => 8 }.run());
console.log(
  typeof [function () {}][0],
  [...[, 9]].length,
  count(...[, 10], 11)
);
console.log(
  typeof [(undeclared) => undeclared][0],
  Number.EPSILON > 0,
  -Number.MAX_SAFE_INTEGER
);
try {
  console.log(typeof [missing][0]);
} catch (error) {
  console.log(error.name);
}
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function track(value){log.push(value);return value}function count(){return arguments.length}console.log(count(("a",[track(1),track(2)][.5])));console.log([track(3),4][5],{a:track(5)}.missing);var shared={spacing:{type:"boolean",value:true}};var options={spacing:shared.spacing};console.log(options.spacing.type,JSON.stringify(options));console.log((1,{quote:{value:6}}).quote.value);console.log({a:track(7),run:()=>8}.run());console.log(typeof[function(){}][0],[...[,9]].length,count(...[,10],11));console.log(typeof[undeclared=>undeclared][0],Number.EPSILON>0,-Number.MAX_SAFE_INTEGER);try{console.log(typeof[missing][0])}catch(error){console.log(error.name)}console.log(log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[];function track(value){return log.push(value),value}function count(){return arguments.length}console.log(count((track(1),void track(2)))),console.log(void track(3),void track(5));var options={spacing:{type:"boolean",value:!0}};console.log(options.spacing.type,JSON.stringify(options)),console.log({quote:{value:6}}.quote.value),console.log((track(7),()=>8)()),console.log("function",[...[,9]].length,count(void 0,10,11)),console.log("function",Number.EPSILON>0,-Number.MAX_SAFE_INTEGER);try{console.log(typeof[missing][0])}catch(error){console.log(error.name)}console.log(log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true,"ecma":2020},"mangle":true,"ecma":2020}: code

```
var log=[];function track(o){return log.push(o),o}function count(){return arguments.length}console.log(count((track(1),void track(2)))),console.log(void track(3),void track(5));var options={spacing:{type:`boolean`,value:!0}};console.log(options.spacing.type,JSON.stringify(options)),console.log({quote:{value:6}}.quote.value),console.log((track(7),()=>8)()),console.log(`function`,[...[,9]].length,count(void 0,10,11)),console.log(`function`,2**-52>0,-(2**53-1));try{console.log(typeof[missing][0])}catch(o){console.log(o.name)}console.log(log.join());
```

## prints {"mode":"copy"}: code

```
// What a read off a literal gives stands in its place, once, and what
// building the literal runs keeps its parentheses as an argument.
var log = [];
function track(value) {
	log.push(value);
	return value;
}
function count() {
	return arguments.length;
}
console.log(count(("a", [track(1), track(2)][0.5])));
console.log([track(3), 4][5], ({ a: track(5) }).missing);
var shared = { spacing: { type: "boolean", value: true } };
var options = { spacing: shared.spacing };
console.log(options.spacing.type, JSON.stringify(options));
console.log(((1, { quote: { value: 6 } }).quote).value);
console.log({ a: track(7), run: () => 8 }.run());
console.log(typeof [function () {}][0], [...[, 9]].length, count(...[, 10], 11));
console.log(typeof [undeclared => undeclared][0], Number.EPSILON > 0, -Number.MAX_SAFE_INTEGER);
try {
	console.log(typeof [missing][0]);
} catch (error) {
	console.log(error.name);
}
console.log(log.join());

```
