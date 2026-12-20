## tokenizes: tokens

```
comment[0,58|2,58|0,2]// var[59,62] name[63,67] =[68,69] [[70,71] num[71,72] ,[72,73] num[74,75] ][75,76] ;[76,77] name[78,85] .[85,86] name[86,89] ([89,90] name[90,94] [[94,95] num[95,96] ][96,97] ,[97,98] name[99,103] .[103,104] name[104,110] )[110,111] ;[111,112] name[113,116] name[117,123] =[124,125] [[126,127] string[127,130|128,129]="a" ,[130,131] string[132,135|133,134]="b" ,[135,136] string[137,140|138,139]="c" ][140,141] ;[141,142] name[143,150] .[150,151] name[151,154] ([154,155] name[155,161] .[161,162] name[162,168] +/-[169,170] name[171,177] [[177,178] num[178,179] ][179,180] )[180,181] ;[181,182] var[183,186] name[187,192] =[193,194] [[195,196] num[196,197] ,[197,198] ,[199,200] num[201,202] ][202,203] ;[203,204] name[205,212] .[212,213] name[213,216] ([216,217] name[217,222] [[222,223] num[223,224] ][224,225] ,[225,226] name[227,232] .[232,233] name[233,239] )[239,240] ;[240,241] var[242,245] name[246,252] =[253,254] [[255,256] num[256,257] ,[257,258] ...[259,262] name[262,267] ][267,268] ;[268,269] name[270,277] .[277,278] name[278,281] ([281,282] name[282,288] [[288,289] num[289,290] ][290,291] ,[291,292] name[293,299] .[299,300] name[300,306] )[306,307] ;[307,308] var[309,312] name[313,318] =[319,320] [[321,322] num[322,323] ,[323,324] num[325,326] ][326,327] ;[327,328] name[329,334] .[334,335] name[335,339] ([339,340] num[340,341] )[341,342] ;[342,343] name[344,351] .[351,352] name[352,355] ([355,356] name[356,361] [[361,362] num[362,363] ][363,364] ,[364,365] name[366,371] .[371,372] name[372,378] )[378,379] ;[379,380] var[381,384] name[385,388] =[389,390] [[391,392] num[392,393] ,[393,394] num[395,396] ][396,397] ;[397,398] name[399,402] .[402,403] name[403,409] =[410,411] num[412,413] ;[413,414] name[415,422] .[422,423] name[423,426] ([426,427] name[427,430] [[430,431] num[431,432] ][432,433] ,[433,434] name[435,438] .[438,439] name[439,445] )[445,446] ;[446,447] var[448,451] name[452,458] =[459,460] [[461,462] [[462,463] num[463,464] ,[464,465] num[466,467] ][467,468] ,[468,469] num[470,471] ][471,472] ;[472,473] name[474,481] .[481,482] name[482,485] ([485,486] name[486,492] [[492,493] num[493,494] ][494,495] ,[495,496] name[497,503] [[503,504] num[504,505] ][505,506] .[506,507] name[507,513] )[513,514] ;[514,515] var[516,519] name[520,525] =[526,527] [[528,529] num[529,530] ,[530,531] num[532,533] ][533,534] ;[534,535] name[536,543] .[543,544] name[544,547] ([547,548] name[548,553] [[553,554] num[554,555] ][555,556] ,[556,557] name[558,563] ?.[563,565] name[565,571] )[571,572] ;[572,573] end=574
```

## parses: tree

```
Program[0,574] sourceType="module"
  body[0]: VariableDeclaration[59,77] kind="var"
    declarations: VariableDeclarator[63,76]
      id: Identifier[63,67] name="pair"
      init: ArrayExpression[70,76]
        elements[0]: Literal[71,72] value=1 raw="1"
        elements[1]: Literal[74,75] value=2 raw="2"
  body[1]: ExpressionStatement[78,112]
    expression: CallExpression[78,111]
      callee: MemberExpression[78,89]
        object: Identifier[78,85] name="console"
        property: Identifier[86,89] name="log"
      arguments[0]: MemberExpression[90,97] computed
        object: Identifier[90,94] name="pair"
        property: Literal[95,96] value=0 raw="0"
      arguments[1]: MemberExpression[99,110]
        object: Identifier[99,103] name="pair"
        property: Identifier[104,110] name="length"
  body[2]: VariableDeclaration[113,142] kind="let"
    declarations: VariableDeclarator[117,141]
      id: Identifier[117,123] name="triple"
      init: ArrayExpression[126,141]
        elements[0]: Literal[127,130] value="a" raw="\"a\""
        elements[1]: Literal[132,135] value="b" raw="\"b\""
        elements[2]: Literal[137,140] value="c" raw="\"c\""
  body[3]: ExpressionStatement[143,182]
    expression: CallExpression[143,181]
      callee: MemberExpression[143,154]
        object: Identifier[143,150] name="console"
        property: Identifier[151,154] name="log"
      arguments: BinaryExpression[155,180] operator="+"
        left: MemberExpression[155,168]
          object: Identifier[155,161] name="triple"
          property: Identifier[162,168] name="length"
        right: MemberExpression[171,180] computed
          object: Identifier[171,177] name="triple"
          property: Literal[178,179] value=0 raw="0"
  body[4]: VariableDeclaration[183,204] kind="var"
    declarations: VariableDeclarator[187,203]
      id: Identifier[187,192] name="holed"
      init: ArrayExpression[195,203]
        elements[0]: Literal[196,197] value=1 raw="1"
        elements[1]: null
        elements[2]: Literal[201,202] value=3 raw="3"
  body[5]: ExpressionStatement[205,241]
    expression: CallExpression[205,240]
      callee: MemberExpression[205,216]
        object: Identifier[205,212] name="console"
        property: Identifier[213,216] name="log"
      arguments[0]: MemberExpression[217,225] computed
        object: Identifier[217,222] name="holed"
        property: Literal[223,224] value=0 raw="0"
      arguments[1]: MemberExpression[227,239]
        object: Identifier[227,232] name="holed"
        property: Identifier[233,239] name="length"
  body[6]: VariableDeclaration[242,269] kind="var"
    declarations: VariableDeclarator[246,268]
      id: Identifier[246,252] name="spread"
      init: ArrayExpression[255,268]
        elements[0]: Literal[256,257] value=1 raw="1"
        elements[1]: SpreadElement[259,267]
          argument: Identifier[262,267] name="holed"
  body[7]: ExpressionStatement[270,308]
    expression: CallExpression[270,307]
      callee: MemberExpression[270,281]
        object: Identifier[270,277] name="console"
        property: Identifier[278,281] name="log"
      arguments[0]: MemberExpression[282,291] computed
        object: Identifier[282,288] name="spread"
        property: Literal[289,290] value=0 raw="0"
      arguments[1]: MemberExpression[293,306]
        object: Identifier[293,299] name="spread"
        property: Identifier[300,306] name="length"
  body[8]: VariableDeclaration[309,328] kind="var"
    declarations: VariableDeclarator[313,327]
      id: Identifier[313,318] name="grown"
      init: ArrayExpression[321,327]
        elements[0]: Literal[322,323] value=1 raw="1"
        elements[1]: Literal[325,326] value=2 raw="2"
  body[9]: ExpressionStatement[329,343]
    expression: CallExpression[329,342]
      callee: MemberExpression[329,339]
        object: Identifier[329,334] name="grown"
        property: Identifier[335,339] name="push"
      arguments: Literal[340,341] value=3 raw="3"
  body[10]: ExpressionStatement[344,380]
    expression: CallExpression[344,379]
      callee: MemberExpression[344,355]
        object: Identifier[344,351] name="console"
        property: Identifier[352,355] name="log"
      arguments[0]: MemberExpression[356,364] computed
        object: Identifier[356,361] name="grown"
        property: Literal[362,363] value=0 raw="0"
      arguments[1]: MemberExpression[366,378]
        object: Identifier[366,371] name="grown"
        property: Identifier[372,378] name="length"
  body[11]: VariableDeclaration[381,398] kind="var"
    declarations: VariableDeclarator[385,397]
      id: Identifier[385,388] name="cut"
      init: ArrayExpression[391,397]
        elements[0]: Literal[392,393] value=1 raw="1"
        elements[1]: Literal[395,396] value=2 raw="2"
  body[12]: ExpressionStatement[399,414]
    expression: AssignmentExpression[399,413] operator="="
      left: MemberExpression[399,409]
        object: Identifier[399,402] name="cut"
        property: Identifier[403,409] name="length"
      right: Literal[412,413] value=1 raw="1"
  body[13]: ExpressionStatement[415,447]
    expression: CallExpression[415,446]
      callee: MemberExpression[415,426]
        object: Identifier[415,422] name="console"
        property: Identifier[423,426] name="log"
      arguments[0]: MemberExpression[427,433] computed
        object: Identifier[427,430] name="cut"
        property: Literal[431,432] value=0 raw="0"
      arguments[1]: MemberExpression[435,445]
        object: Identifier[435,438] name="cut"
        property: Identifier[439,445] name="length"
  body[14]: VariableDeclaration[448,473] kind="var"
    declarations: VariableDeclarator[452,472]
      id: Identifier[452,458] name="nested"
      init: ArrayExpression[461,472]
        elements[0]: ArrayExpression[462,468]
          elements[0]: Literal[463,464] value=1 raw="1"
          elements[1]: Literal[466,467] value=2 raw="2"
        elements[1]: Literal[470,471] value=3 raw="3"
  body[15]: ExpressionStatement[474,515]
    expression: CallExpression[474,514]
      callee: MemberExpression[474,485]
        object: Identifier[474,481] name="console"
        property: Identifier[482,485] name="log"
      arguments[0]: MemberExpression[486,495] computed
        object: Identifier[486,492] name="nested"
        property: Literal[493,494] value=1 raw="1"
      arguments[1]: MemberExpression[497,513]
        object: MemberExpression[497,506] computed
          object: Identifier[497,503] name="nested"
          property: Literal[504,505] value=0 raw="0"
        property: Identifier[507,513] name="length"
  body[16]: VariableDeclaration[516,535] kind="var"
    declarations: VariableDeclarator[520,534]
      id: Identifier[520,525] name="maybe"
      init: ArrayExpression[528,534]
        elements[0]: Literal[529,530] value=1 raw="1"
        elements[1]: Literal[532,533] value=2 raw="2"
  body[17]: ExpressionStatement[536,573]
    expression: CallExpression[536,572]
      callee: MemberExpression[536,547]
        object: Identifier[536,543] name="console"
        property: Identifier[544,547] name="log"
      arguments[0]: MemberExpression[548,556] computed
        object: Identifier[548,553] name="maybe"
        property: Literal[554,555] value=0 raw="0"
      arguments[1]: ChainExpression[558,571]
        expression: MemberExpression[558,571] optional
          object: Identifier[558,563] name="maybe"
          property: Identifier[565,571] name="length"
```

## prints {"mode":"beautify"}: code

```
var pair = [1, 2];
console.log(pair[0], pair.length);
let triple = ["a", "b", "c"];
console.log(triple.length + triple[0]);
var holed = [1, , 3];
console.log(holed[0], holed.length);
var spread = [1, ...holed];
console.log(spread[0], spread.length);
var grown = [1, 2];
grown.push(3);
console.log(grown[0], grown.length);
var cut = [1, 2];
cut.length = 1;
console.log(cut[0], cut.length);
var nested = [[1, 2], 3];
console.log(nested[1], nested[0].length);
var maybe = [1, 2];
console.log(maybe[0], maybe?.length);
```

## prints {"mode":"minify"}: code

```
var pair=[1,2];console.log(pair[0],pair.length);let triple=["a","b","c"];console.log(triple.length+triple[0]);var holed=[1,,3];console.log(holed[0],holed.length);var spread=[1,...holed];console.log(spread[0],spread.length);var grown=[1,2];grown.push(3);console.log(grown[0],grown.length);var cut=[1,2];cut.length=1;console.log(cut[0],cut.length);var nested=[[1,2],3];console.log(nested[1],nested[0].length);var maybe=[1,2];console.log(maybe[0],maybe?.length);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(1,2),console.log("3a");var holed=[1,,3];console.log(holed[0],holed.length);var spread=[1,...holed];console.log(spread[0],spread.length);var grown=[1,2];grown.push(3),console.log(grown[0],grown.length);var cut=[1,2];cut.length=1,console.log(cut[0],cut.length);var nested=[[1,2],3];console.log(nested[1],nested[0].length),console.log(1,2);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var pair=[1,2];console.log(pair[0],pair.length);let triple=["a","b","c"];console.log(triple.length+triple[0]);var holed=[1,,3];console.log(holed[0],holed.length);var spread=[1,...holed];console.log(spread[0],spread.length);var grown=[1,2];grown.push(3),console.log(grown[0],grown.length);var cut=[1,2];cut.length=1,console.log(cut[0],cut.length);var nested=[[1,2],3];console.log(nested[1],nested[0].length);var maybe=[1,2];console.log(maybe[0],maybe?.length);
```

## prints {"mode":"copy"}: code

```
// A constant array's `length` folds where its indexes do.
var pair = [1, 2];
console.log(pair[0], pair.length);
let triple = ["a", "b", "c"];
console.log(triple.length + triple[0]);
var holed = [1, , 3];
console.log(holed[0], holed.length);
var spread = [1, ...holed];
console.log(spread[0], spread.length);
var grown = [1, 2];
grown.push(3);
console.log(grown[0], grown.length);
var cut = [1, 2];
cut.length = 1;
console.log(cut[0], cut.length);
var nested = [[1, 2], 3];
console.log(nested[1], nested[0].length);
var maybe = [1, 2];
console.log(maybe[0], maybe?.length);

```
