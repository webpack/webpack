## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,25] ([25,26] name[26,31] )[31,32] {[33,34] name[36,39] .[39,40] name[40,44] ([44,45] name[45,50] )[50,51] ;[51,52] return[54,60] name[61,66] ;[66,67] }[68,69] comment[70,126|72,126|70,72]// function[127,135] name[136,141] ([141,142] name[142,143] ,[143,144] name[145,146] )[146,147] {[148,149] return[151,157] name[158,159] ==/!=/===/!==[160,163] num[164,165] ?[166,167] `[168,169] template[169,175] `[175,176] :[177,178] name[179,181] ([181,182] name[182,183] )[183,184] &&[185,187] name[188,189] ?[190,191] `[192,193] template[193,200] `[200,201] :[202,203] `[204,205] template[205,205] `[205,206] ;[206,207] }[208,209] name[210,213] .[213,214] name[214,218] ([218,219] name[219,224] ([224,225] num[225,226] )[226,227] ,[227,228] name[229,234] ([234,235] num[235,236] ,[236,237] num[238,239] )[239,240] ,[240,241] name[242,247] ([247,248] num[248,249] ,[249,250] num[251,252] )[252,253] )[253,254] ;[254,255] comment[256,318|258,318|256,258]// function[319,327] name[328,335] ([335,336] )[336,337] {[338,339] name[341,344] name[345,346] =[347,348] ([349,350] ([350,351] )[351,352] =>[353,355] num[356,357] )[357,358] ([358,359] )[359,360] ;[360,361] return[363,369] name[370,371] ==/!=/===/!==[372,374] null[375,379] ?[380,381] name[382,383] .[383,384] name[384,385] :[386,387] void[388,392] num[393,394] ;[394,395] }[396,397] name[398,401] .[401,402] name[402,406] ([406,407] name[407,414] ([414,415] )[415,416] )[416,417] ;[417,418] comment[419,466|421,466|419,421]// function[467,475] name[476,481] ([481,482] name[482,483] )[483,484] {[485,486] var[488,491] name[492,497] =[498,499] !/~[500,501] !/~[501,502] string[502,505|503,504]="a" ;[505,506] return[508,514] [[515,516] name[516,521] **[522,524] name[525,526] ][526,527] ;[527,528] }[529,530] name[531,534] .[534,535] name[535,539] ([539,540] name[540,545] ([545,546] num[546,547] )[547,548] [[548,549] num[549,550] ][550,551] ,[551,552] name[553,558] ([558,559] num[559,560] )[560,561] [[561,562] num[562,563] ][563,564] )[564,565] ;[565,566] comment[567,608|569,608|567,569]// name[609,612] .[612,613] name[613,617] ([617,618] !/~[618,619] {[619,620] name[621,622] :[622,623] +/-[624,625] name[625,633] }[634,635] ?.[635,637] name[637,638] ,[638,639] +/-[640,641] ([641,642] num[642,643] /[644,645] num[646,647] )[647,648] ,[648,649] num[650,651] *[652,653] name[654,662] ,[662,663] num[664,665] /[666,667] +/-[668,669] num[669,670] ,[670,671] string[672,675|673,674]="a" +/-[676,677] void[678,682] num[683,684] )[684,685] ;[685,686] comment[687,731|689,731|687,689]// var[732,735] name[736,740] =[741,742] num[743,744] ;[744,745] name[746,749] .[749,750] name[750,754] ([754,755] {[755,756] name[757,758] :[758,759] string[760,763|761,762]="b" }[764,765] ?.[765,767] name[767,768] .[768,769] name[769,775] ,[775,776] [[777,778] num[778,779] ,[779,780] num[781,782] ][782,783] [[783,784] num[784,785] ][785,786] ,[786,787] string[788,792|789,791]="xy" [[792,793] num[793,794] ][794,795] ,[795,796] delete[797,803] {[804,805] name[806,807] :[807,808] num[809,810] }[811,812] .[812,813] name[813,814] )[814,815] ;[815,816] name[817,824] .[824,825] name[825,828] ([828,829] name[829,832] .[832,833] name[833,836] ([836,837] name[837,843] )[843,844] .[844,845] name[845,849] ([849,850] )[850,851] )[851,852] ;[852,853] end=854
```

## parses: tree

```
Program[0,854] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,69]
    id: Identifier[23,25] name="id"
    params: Identifier[26,31] name="value"
    body: BlockStatement[33,69]
      body[0]: ExpressionStatement[36,52]
        expression: CallExpression[36,51]
          callee: MemberExpression[36,44]
            object: Identifier[36,39] name="log"
            property: Identifier[40,44] name="push"
          arguments: Identifier[45,50] name="value"
      body[1]: ReturnStatement[54,67]
        argument: Identifier[61,66] name="value"
  body[2]: FunctionDeclaration[127,209]
    id: Identifier[136,141] name="alike"
    params[0]: Identifier[142,143] name="q"
    params[1]: Identifier[145,146] name="h"
    body: BlockStatement[148,209]
      body: ReturnStatement[151,207]
        argument: ConditionalExpression[158,206]
          test: BinaryExpression[158,165] operator="==="
            left: Identifier[158,159] name="q"
            right: Literal[164,165] value=3 raw="3"
          consequent: TemplateLiteral[168,176]
            quasis: TemplateElement[169,175] value={"raw":"(text)","cooked":"(text)"} tail
          alternate: ConditionalExpression[179,206]
            test: LogicalExpression[179,189] operator="&&"
              left: CallExpression[179,184]
                callee: Identifier[179,181] name="id"
                arguments: Identifier[182,183] name="q"
              right: Identifier[188,189] name="h"
            consequent: TemplateLiteral[192,201]
              quasis: TemplateElement[193,200] value={"raw":"(start)","cooked":"(start)"} tail
            alternate: TemplateLiteral[204,206]
              quasis: TemplateElement[205,205] value={"raw":"","cooked":""} tail
  body[3]: ExpressionStatement[210,255]
    expression: CallExpression[210,254]
      callee: MemberExpression[210,218]
        object: Identifier[210,213] name="log"
        property: Identifier[214,218] name="push"
      arguments[0]: CallExpression[219,227]
        callee: Identifier[219,224] name="alike"
        arguments: Literal[225,226] value=3 raw="3"
      arguments[1]: CallExpression[229,240]
        callee: Identifier[229,234] name="alike"
        arguments[0]: Literal[235,236] value=1 raw="1"
        arguments[1]: Literal[238,239] value=1 raw="1"
      arguments[2]: CallExpression[242,253]
        callee: Identifier[242,247] name="alike"
        arguments[0]: Literal[248,249] value=0 raw="0"
        arguments[1]: Literal[251,252] value=1 raw="1"
  body[4]: FunctionDeclaration[319,397]
    id: Identifier[328,335] name="chained"
    body: BlockStatement[338,397]
      body[0]: VariableDeclaration[341,361] kind="let"
        declarations: VariableDeclarator[345,360]
          id: Identifier[345,346] name="x"
          init: CallExpression[349,360]
            callee: ArrowFunctionExpression[350,357] expression
              body: Literal[356,357] value=7 raw="7"
      body[1]: ReturnStatement[363,395]
        argument: ConditionalExpression[370,394]
          test: BinaryExpression[370,379] operator="!="
            left: Identifier[370,371] name="x"
            right: Literal[375,379] raw="null"
          consequent: MemberExpression[382,385]
            object: Identifier[382,383] name="x"
            property: Identifier[384,385] name="y"
          alternate: UnaryExpression[388,394] prefix operator="void"
            argument: Literal[393,394] value=0 raw="0"
  body[5]: ExpressionStatement[398,418]
    expression: CallExpression[398,417]
      callee: MemberExpression[398,406]
        object: Identifier[398,401] name="log"
        property: Identifier[402,406] name="push"
      arguments: CallExpression[407,416]
        callee: Identifier[407,414] name="chained"
  body[6]: FunctionDeclaration[467,530]
    id: Identifier[476,481] name="power"
    params: Identifier[482,483] name="n"
    body: BlockStatement[485,530]
      body[0]: VariableDeclaration[488,506] kind="var"
        declarations: VariableDeclarator[492,505]
          id: Identifier[492,497] name="truth"
          init: UnaryExpression[500,505] prefix operator="!"
            argument: UnaryExpression[501,505] prefix operator="!"
              argument: Literal[502,505] value="a" raw="\"a\""
      body[1]: ReturnStatement[508,528]
        argument: ArrayExpression[515,527]
          elements: BinaryExpression[516,526] operator="**"
            left: Identifier[516,521] name="truth"
            right: Identifier[525,526] name="n"
  body[7]: ExpressionStatement[531,566]
    expression: CallExpression[531,565]
      callee: MemberExpression[531,539]
        object: Identifier[531,534] name="log"
        property: Identifier[535,539] name="push"
      arguments[0]: MemberExpression[540,551] computed
        object: CallExpression[540,548]
          callee: Identifier[540,545] name="power"
          arguments: Literal[546,547] value=2 raw="2"
        property: Literal[549,550] value=0 raw="0"
      arguments[1]: MemberExpression[553,564] computed
        object: CallExpression[553,561]
          callee: Identifier[553,558] name="power"
          arguments: Literal[559,560] value=0 raw="0"
        property: Literal[562,563] value=0 raw="0"
  body[8]: ExpressionStatement[609,686]
    expression: CallExpression[609,685]
      callee: MemberExpression[609,617]
        object: Identifier[609,612] name="log"
        property: Identifier[613,617] name="push"
      arguments[0]: UnaryExpression[618,638] prefix operator="~"
        argument: ChainExpression[619,638]
          expression: MemberExpression[619,638] optional
            object: ObjectExpression[619,635]
              properties: Property[621,633] kind="init"
                key: Identifier[621,622] name="a"
                value: UnaryExpression[624,633] prefix operator="-"
                  argument: Identifier[625,633] name="Infinity"
            property: Identifier[637,638] name="a"
      arguments[1]: UnaryExpression[640,648] prefix operator="-"
        argument: BinaryExpression[642,647] operator="/"
          left: Literal[642,643] value=1 raw="1"
          right: Literal[646,647] value=0 raw="0"
      arguments[2]: BinaryExpression[650,662] operator="*"
        left: Literal[650,651] value=2 raw="2"
        right: Identifier[654,662] name="Infinity"
      arguments[3]: BinaryExpression[664,670] operator="/"
        left: Literal[664,665] value=1 raw="1"
        right: UnaryExpression[668,670] prefix operator="-"
          argument: Literal[669,670] value=0 raw="0"
      arguments[4]: BinaryExpression[672,684] operator="+"
        left: Literal[672,675] value="a" raw="\"a\""
        right: UnaryExpression[678,684] prefix operator="void"
          argument: Literal[683,684] value=0 raw="0"
  body[9]: VariableDeclaration[732,745] kind="var"
    declarations: VariableDeclarator[736,744]
      id: Identifier[736,740] name="gone"
      init: Literal[743,744] value=1 raw="1"
  body[10]: ExpressionStatement[746,816]
    expression: CallExpression[746,815]
      callee: MemberExpression[746,754]
        object: Identifier[746,749] name="log"
        property: Identifier[750,754] name="push"
      arguments[0]: ChainExpression[755,775]
        expression: MemberExpression[755,775]
          object: MemberExpression[755,768] optional
            object: ObjectExpression[755,765]
              properties: Property[757,763] kind="init"
                key: Identifier[757,758] name="a"
                value: Literal[760,763] value="b" raw="\"b\""
            property: Identifier[767,768] name="a"
          property: Identifier[769,775] name="length"
      arguments[1]: MemberExpression[777,786] computed
        object: ArrayExpression[777,783]
          elements[0]: Literal[778,779] value=1 raw="1"
          elements[1]: Literal[781,782] value=2 raw="2"
        property: Literal[784,785] value=1 raw="1"
      arguments[2]: MemberExpression[788,795] computed
        object: Literal[788,792] value="xy" raw="\"xy\""
        property: Literal[793,794] value=0 raw="0"
      arguments[3]: UnaryExpression[797,814] prefix operator="delete"
        argument: MemberExpression[804,814]
          object: ObjectExpression[804,812]
            properties: Property[806,810] kind="init"
              key: Identifier[806,807] name="a"
              value: Literal[809,810] value=1 raw="1"
          property: Identifier[813,814] name="a"
  body[11]: ExpressionStatement[817,853]
    expression: CallExpression[817,852]
      callee: MemberExpression[817,828]
        object: Identifier[817,824] name="console"
        property: Identifier[825,828] name="log"
      arguments: CallExpression[829,851]
        callee: MemberExpression[829,849]
          object: CallExpression[829,844]
            callee: MemberExpression[829,836]
              object: Identifier[829,832] name="log"
              property: Identifier[833,836] name="map"
            arguments: Identifier[837,843] name="String"
          property: Identifier[845,849] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function id(value) {
  log.push(value);
  return value;
}
function alike(q, h) {
  return q === 3 ? `(text)` : id(q) && h ? `(start)` : ``;
}
log.push(alike(3), alike(1, 1), alike(0, 1));
function chained() {
  let x = (() => 7)();
  return x != null ? x.y : void 0;
}
log.push(chained());
function power(n) {
  var truth = !!"a";
  return [truth ** n];
}
log.push(power(2)[0], power(0)[0]);
log.push(~{ a: -Infinity }?.a, -(1 / 0), 2 * Infinity, 1 / -0, "a" + void 0);
var gone = 1;
log.push({ a: "b" }?.a.length, [1, 2][1], "xy"[0], delete { a: 1 }.a);
console.log(log.map(String).join());
```

## prints {"mode":"minify"}: code

```
var log=[];function id(value){log.push(value);return value}function alike(q,h){return q===3?`(text)`:id(q)&&h?`(start)`:``}log.push(alike(3),alike(1,1),alike(0,1));function chained(){let x=(()=>7)();return x!=null?x.y:void 0}log.push(chained());function power(n){var truth=!!"a";return[truth**n]}log.push(power(2)[0],power(0)[0]);log.push(~{a:-Infinity}?.a,-(1/0),2*Infinity,1/-0,"a"+void 0);var gone=1;log.push({a:"b"}?.a.length,[1,2][1],"xy"[0],delete{a:1}.a);console.log(log.map(String).join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function id(value) {
	log.push(value);
	return value;
}
// Two templates of text alone are two strings, not one.
function alike(q, h) {
	return q === 3 ? `(text)` : id(q) && h ? `(start)` : ``;
}
log.push(alike(3), alike(1, 1), alike(0, 1));
// A comparison with `null` stays one where its value goes on.
function chained() {
	let x = (() => 7)();
	return x != null ? x.y : void 0;
}
log.push(chained());
// A boolean moved into `**` takes parentheses.
function power(n) {
	var truth = !!"a";
	return [truth ** n];
}
log.push(power(2)[0], power(0)[0]);
// An infinity divided out keeps its own.
log.push(~{ a: -Infinity }?.a, -(1 / 0), 2 * Infinity, 1 / -0, "a" + void 0);
// A mapped, an optional and a deleted read.
var gone = 1;
log.push({ a: "b" }?.a.length, [1, 2][1], "xy"[0], delete { a: 1 }.a);
console.log(log.map(String).join());

```
