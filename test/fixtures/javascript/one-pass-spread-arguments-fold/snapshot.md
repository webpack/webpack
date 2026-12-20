## tokenizes: tokens

```
comment[0,86|2,86|0,2]// name[87,94] .[94,95] name[95,98] ([98,99] ([99,100] num[100,104] )[104,105] .[105,106] name[106,119] ([119,120] ...[120,123] [[123,124] ][124,125] )[125,126] )[126,127] ;[127,128] name[129,136] .[136,137] name[137,140] ([140,141] ([141,142] num[142,146] )[146,147] .[147,148] name[148,161] ([161,162] ...[162,165] [[165,166] name[166,175] ][175,176] )[176,177] )[177,178] ;[178,179] name[180,187] .[187,188] name[188,191] ([191,192] ([192,193] num[193,197] )[197,198] .[198,199] name[199,210] ([210,211] ...[211,214] [[214,215] ...[215,218] [[218,219] name[219,228] ][228,229] ][229,230] )[230,231] )[231,232] ;[232,233] name[234,241] .[241,242] name[242,245] ([245,246] ([246,247] num[247,250] )[250,251] .[251,252] name[252,260] ([260,261] ...[261,264] [[264,265] num[265,267] ][267,268] )[268,269] )[269,270] ;[270,271] name[272,279] .[279,280] name[280,283] ([283,284] ([284,285] num[285,288] )[288,289] .[289,290] name[290,298] ([298,299] name[299,308] )[308,309] ,[309,310] ([311,312] num[312,315] )[315,316] .[316,317] name[317,325] ([325,326] ...[326,329] [[329,330] void[330,334] num[335,336] ][336,337] )[337,338] )[338,339] ;[339,340] name[341,348] .[348,349] name[349,352] ([352,353] string[353,358|354,357]="abc" .[358,359] name[359,366] ([366,367] ...[367,370] [[370,371] string[371,374|372,373]="c" ][374,375] ,[375,376] ...[377,380] [[380,381] ][381,382] )[382,383] )[383,384] ;[384,385] name[386,393] .[393,394] name[394,397] ([397,398] name[398,402] .[402,403] name[403,406] ([406,407] ...[407,410] [[410,411] num[411,412] ,[412,413] num[414,415] ][415,416] ,[416,417] num[418,419] )[419,420] )[420,421] ;[421,422] comment[423,480|425,480|423,425]// name[481,488] .[488,489] name[489,492] ([492,493] name[493,497] .[497,498] name[498,501] ([501,502] ...[502,505] [[505,506] num[506,507] ,[507,508] ,[509,510] num[511,512] ][512,513] )[513,514] )[514,515] ;[515,516] var[517,520] name[521,525] =[526,527] [[528,529] num[529,530] ,[530,531] num[532,533] ][533,534] ;[534,535] name[536,543] .[543,544] name[544,547] ([547,548] name[548,552] .[552,553] name[553,556] ([556,557] ...[557,560] name[560,564] )[564,565] )[565,566] ;[566,567] name[568,575] .[575,576] name[576,579] ([579,580] name[580,584] .[584,585] name[585,588] ([588,589] ...[589,592] ([592,593] [[593,594] num[594,595] ,[595,596] num[597,598] ][598,599] )[599,600] )[600,601] )[601,602] ;[602,603] end=604
```

## parses: tree

```
Program[0,604] sourceType="module"
  body[0]: ExpressionStatement[87,128]
    expression: CallExpression[87,127]
      callee: MemberExpression[87,98]
        object: Identifier[87,94] name="console"
        property: Identifier[95,98] name="log"
      arguments: CallExpression[99,126]
        callee: MemberExpression[99,119]
          object: Literal[100,104] value=1.23 raw="1.23"
          property: Identifier[106,119] name="toExponential"
        arguments: SpreadElement[120,125]
          argument: ArrayExpression[123,125]
  body[1]: ExpressionStatement[129,179]
    expression: CallExpression[129,178]
      callee: MemberExpression[129,140]
        object: Identifier[129,136] name="console"
        property: Identifier[137,140] name="log"
      arguments: CallExpression[141,177]
        callee: MemberExpression[141,161]
          object: Literal[142,146] value=1.23 raw="1.23"
          property: Identifier[148,161] name="toExponential"
        arguments: SpreadElement[162,176]
          argument: ArrayExpression[165,176]
            elements: Identifier[166,175] name="undefined"
  body[2]: ExpressionStatement[180,233]
    expression: CallExpression[180,232]
      callee: MemberExpression[180,191]
        object: Identifier[180,187] name="console"
        property: Identifier[188,191] name="log"
      arguments: CallExpression[192,231]
        callee: MemberExpression[192,210]
          object: Literal[193,197] value=1.23 raw="1.23"
          property: Identifier[199,210] name="toPrecision"
        arguments: SpreadElement[211,230]
          argument: ArrayExpression[214,230]
            elements: SpreadElement[215,229]
              argument: ArrayExpression[218,229]
                elements: Identifier[219,228] name="undefined"
  body[3]: ExpressionStatement[234,271]
    expression: CallExpression[234,270]
      callee: MemberExpression[234,245]
        object: Identifier[234,241] name="console"
        property: Identifier[242,245] name="log"
      arguments: CallExpression[246,269]
        callee: MemberExpression[246,260]
          object: Literal[247,250] value=255 raw="255"
          property: Identifier[252,260] name="toString"
        arguments: SpreadElement[261,268]
          argument: ArrayExpression[264,268]
            elements: Literal[265,267] value=16 raw="16"
  body[4]: ExpressionStatement[272,340]
    expression: CallExpression[272,339]
      callee: MemberExpression[272,283]
        object: Identifier[272,279] name="console"
        property: Identifier[280,283] name="log"
      arguments[0]: CallExpression[284,309]
        callee: MemberExpression[284,298]
          object: Literal[285,288] value=1.5 raw="1.5"
          property: Identifier[290,298] name="toString"
        arguments: Identifier[299,308] name="undefined"
      arguments[1]: CallExpression[311,338]
        callee: MemberExpression[311,325]
          object: Literal[312,315] value=1.5 raw="1.5"
          property: Identifier[317,325] name="toString"
        arguments: SpreadElement[326,337]
          argument: ArrayExpression[329,337]
            elements: UnaryExpression[330,336] prefix operator="void"
              argument: Literal[335,336] value=0 raw="0"
  body[5]: ExpressionStatement[341,385]
    expression: CallExpression[341,384]
      callee: MemberExpression[341,352]
        object: Identifier[341,348] name="console"
        property: Identifier[349,352] name="log"
      arguments: CallExpression[353,383]
        callee: MemberExpression[353,366]
          object: Literal[353,358] value="abc" raw="\"abc\""
          property: Identifier[359,366] name="indexOf"
        arguments[0]: SpreadElement[367,375]
          argument: ArrayExpression[370,375]
            elements: Literal[371,374] value="c" raw="\"c\""
        arguments[1]: SpreadElement[377,382]
          argument: ArrayExpression[380,382]
  body[6]: ExpressionStatement[386,422]
    expression: CallExpression[386,421]
      callee: MemberExpression[386,397]
        object: Identifier[386,393] name="console"
        property: Identifier[394,397] name="log"
      arguments: CallExpression[398,420]
        callee: MemberExpression[398,406]
          object: Identifier[398,402] name="Math"
          property: Identifier[403,406] name="max"
        arguments[0]: SpreadElement[407,416]
          argument: ArrayExpression[410,416]
            elements[0]: Literal[411,412] value=1 raw="1"
            elements[1]: Literal[414,415] value=2 raw="2"
        arguments[1]: Literal[418,419] value=3 raw="3"
  body[7]: ExpressionStatement[481,516]
    expression: CallExpression[481,515]
      callee: MemberExpression[481,492]
        object: Identifier[481,488] name="console"
        property: Identifier[489,492] name="log"
      arguments: CallExpression[493,514]
        callee: MemberExpression[493,501]
          object: Identifier[493,497] name="Math"
          property: Identifier[498,501] name="max"
        arguments: SpreadElement[502,513]
          argument: ArrayExpression[505,513]
            elements[0]: Literal[506,507] value=1 raw="1"
            elements[1]: null
            elements[2]: Literal[511,512] value=2 raw="2"
  body[8]: VariableDeclaration[517,535] kind="var"
    declarations: VariableDeclarator[521,534]
      id: Identifier[521,525] name="list"
      init: ArrayExpression[528,534]
        elements[0]: Literal[529,530] value=4 raw="4"
        elements[1]: Literal[532,533] value=5 raw="5"
  body[9]: ExpressionStatement[536,567]
    expression: CallExpression[536,566]
      callee: MemberExpression[536,547]
        object: Identifier[536,543] name="console"
        property: Identifier[544,547] name="log"
      arguments: CallExpression[548,565]
        callee: MemberExpression[548,556]
          object: Identifier[548,552] name="Math"
          property: Identifier[553,556] name="max"
        arguments: SpreadElement[557,564]
          argument: Identifier[560,564] name="list"
  body[10]: ExpressionStatement[568,603]
    expression: CallExpression[568,602]
      callee: MemberExpression[568,579]
        object: Identifier[568,575] name="console"
        property: Identifier[576,579] name="log"
      arguments: CallExpression[580,601]
        callee: MemberExpression[580,588]
          object: Identifier[580,584] name="Math"
          property: Identifier[585,588] name="max"
        arguments: SpreadElement[589,600]
          argument: ArrayExpression[593,599]
            elements[0]: Literal[594,595] value=6 raw="6"
            elements[1]: Literal[597,598] value=7 raw="7"
```

## prints {"mode":"beautify"}: code

```
console.log(1.23.toExponential(...[]));
console.log(1.23.toExponential(...[undefined]));
console.log(1.23.toPrecision(...[...[undefined]]));
console.log(255..toString(...[16]));
console.log(1.5.toString(undefined), 1.5.toString(...[void 0]));
console.log("abc".indexOf(...["c"], ...[]));
console.log(Math.max(...[1, 2], 3));
console.log(Math.max(...[1, , 2]));
var list = [4, 5];
console.log(Math.max(...list));
console.log(Math.max(...[6, 7]));
```

## prints {"mode":"minify"}: code

```
console.log(1.23.toExponential(...[]));console.log(1.23.toExponential(...[undefined]));console.log(1.23.toPrecision(...[...[undefined]]));console.log(255..toString(...[16]));console.log(1.5.toString(undefined),1.5.toString(...[void 0]));console.log("abc".indexOf(...["c"],...[]));console.log(Math.max(...[1,2],3));console.log(Math.max(...[1,,2]));var list=[4,5];console.log(Math.max(...list));console.log(Math.max(...[6,7]));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log("1.23e+0"),console.log("1.23e+0"),console.log("1.23"),console.log("ff"),console.log("1.5","1.5"),console.log(2),console.log(3),console.log(Math.max(1,void 0,2));var list=[4,5];console.log(Math.max(...list)),console.log(Math.max(...[6,7]));
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":true}: code

```
console.log("1.23e+0"),console.log("1.23e+0"),console.log("1.23"),console.log("ff"),console.log("1.5","1.5"),console.log(2),console.log(3),console.log(Math.max(1,void 0,2)),console.log(Math.max(4,5)),console.log(Math.max(...[6,7]));
```

## prints {"mode":"copy"}: code

```
// A built-in call folds where its arguments spread an array literal written in place.
console.log((1.23).toExponential(...[]));
console.log((1.23).toExponential(...[undefined]));
console.log((1.23).toPrecision(...[...[undefined]]));
console.log((255).toString(...[16]));
console.log((1.5).toString(undefined), (1.5).toString(...[void 0]));
console.log("abc".indexOf(...["c"], ...[]));
console.log(Math.max(...[1, 2], 3));
// A hole, a name or parentheses still spread as written.
console.log(Math.max(...[1, , 2]));
var list = [4, 5];
console.log(Math.max(...list));
console.log(Math.max(...([6, 7])));

```
