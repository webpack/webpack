## tokenizes: tokens

```
comment[0,75|2,75|0,2]// comment[76,121|78,121|76,78]// var[122,125] name[126,127] =[127,128] num[128,129] ;[129,130] function[130,138] name[139,140] ([140,141] )[141,142] {[142,143] return[143,149] ++/--[150,152] name[152,153] }[153,154] function[155,163] name[164,165] ([165,166] )[166,167] {[167,168] var[168,171] name[172,173] =[173,174] name[174,175] ([175,176] )[176,177] ,[177,178] name[178,179] =[179,180] num[180,181] ;[181,182] return[182,188] name[189,190] }[190,191] name[191,198] .[198,199] name[199,202] ([202,203] name[203,204] ([204,205] )[205,206] ,[206,207] name[207,208] ([208,209] )[209,210] )[210,211] ;[211,212] function[213,221] name[222,223] ([223,224] )[224,225] {[225,226] var[226,229] name[230,231] =[231,232] name[232,233] ([233,234] )[234,235] ,[235,236] name[236,237] =[237,238] [[238,239] num[239,240] ,[240,241] {[241,242] name[242,243] :[243,244] num[244,245] }[245,246] ][246,247] ;[247,248] return[248,254] name[255,256] +/-[256,257] num[257,258] }[258,259] name[259,266] .[266,267] name[267,270] ([270,271] name[271,272] ([272,273] )[273,274] )[274,275] ;[275,276] function[277,285] name[286,287] ([287,288] )[288,289] {[289,290] var[290,293] name[294,295] =[295,296] name[296,297] ([297,298] )[298,299] ,[299,300] name[300,301] =[301,302] num[302,303] ,[303,304] name[304,305] =[305,306] name[306,307] ([307,308] )[308,309] ;[309,310] return[310,316] name[317,318] +/-[318,319] name[319,320] }[320,321] name[321,328] .[328,329] name[329,332] ([332,333] name[333,334] ([334,335] )[335,336] )[336,337] ;[337,338] function[339,347] name[348,349] ([349,350] )[350,351] {[351,352] var[352,355] name[356,357] =[357,358] name[358,359] ([359,360] )[360,361] ,[361,362] name[362,363] ;[363,364] return[364,370] name[371,372] }[372,373] name[373,380] .[380,381] name[381,384] ([384,385] name[385,386] ([386,387] )[387,388] )[388,389] ;[389,390] function[391,399] name[400,401] ([401,402] )[402,403] {[403,404] name[404,407] name[408,409] =[409,410] name[410,411] ([411,412] )[412,413] ,[413,414] name[414,415] =[415,416] num[416,417] ;[417,418] return[418,424] name[425,426] }[426,427] name[427,434] .[434,435] name[435,438] ([438,439] name[439,440] ([440,441] )[441,442] )[442,443] ;[443,444] function[445,453] name[454,455] ([455,456] )[456,457] {[457,458] var[458,461] name[462,463] =[463,464] name[464,465] ([465,466] )[466,467] ,[467,468] name[468,469] =[469,470] num[470,471] ;[471,472] name[472,476] ([476,477] string[477,480|478,479]="c" )[480,481] ;[481,482] return[482,488] name[489,490] }[490,491] name[491,498] .[498,499] name[499,502] ([502,503] name[503,504] ([504,505] )[505,506] )[506,507] ;[507,508] function[509,517] name[518,519] ([519,520] )[520,521] {[521,522] var[522,525] name[526,527] =[527,528] name[528,529] ([529,530] )[530,531] ,[531,532] name[532,533] =[533,534] num[534,535] ;[535,536] return[536,542] function[543,551] ([551,552] )[552,553] {[553,554] return[554,560] name[561,562] }[562,563] }[563,564] name[564,571] .[571,572] name[572,575] ([575,576] name[576,577] ([577,578] )[578,579] ([579,580] )[580,581] )[581,582] ;[582,583] function[584,592] name[593,594] ([594,595] )[595,596] {[596,597] for[597,600] ([600,601] var[601,604] name[605,606] =[606,607] name[607,608] ([608,609] )[609,610] ,[610,611] name[611,612] =[612,613] num[613,614] ;[614,615] ;[615,616] )[616,617] return[617,623] name[624,625] }[625,626] name[626,633] .[633,634] name[634,637] ([637,638] name[638,639] ([639,640] )[640,641] )[641,642] ;[642,643] end=644
```

## parses: tree

```
Program[0,644] sourceType="module"
  body[0]: VariableDeclaration[122,130] kind="var"
    declarations: VariableDeclarator[126,129]
      id: Identifier[126,127] name="n"
      init: Literal[128,129] value=0 raw="0"
  body[1]: FunctionDeclaration[130,154]
    id: Identifier[139,140] name="f"
    body: BlockStatement[142,154]
      body: ReturnStatement[143,153]
        argument: UpdateExpression[150,153] prefix operator="++"
          argument: Identifier[152,153] name="n"
  body[2]: FunctionDeclaration[155,191]
    id: Identifier[164,165] name="a"
    body: BlockStatement[167,191]
      body[0]: VariableDeclaration[168,182] kind="var"
        declarations[0]: VariableDeclarator[172,177]
          id: Identifier[172,173] name="b"
          init: CallExpression[174,177]
            callee: Identifier[174,175] name="f"
        declarations[1]: VariableDeclarator[178,181]
          id: Identifier[178,179] name="c"
          init: Literal[180,181] value=4 raw="4"
      body[1]: ReturnStatement[182,190]
        argument: Identifier[189,190] name="b"
  body[3]: ExpressionStatement[191,212]
    expression: CallExpression[191,211]
      callee: MemberExpression[191,202]
        object: Identifier[191,198] name="console"
        property: Identifier[199,202] name="log"
      arguments[0]: CallExpression[203,206]
        callee: Identifier[203,204] name="a"
      arguments[1]: CallExpression[207,210]
        callee: Identifier[207,208] name="a"
  body[4]: FunctionDeclaration[213,259]
    id: Identifier[222,223] name="d"
    body: BlockStatement[225,259]
      body[0]: VariableDeclaration[226,248] kind="var"
        declarations[0]: VariableDeclarator[230,235]
          id: Identifier[230,231] name="b"
          init: CallExpression[232,235]
            callee: Identifier[232,233] name="f"
        declarations[1]: VariableDeclarator[236,247]
          id: Identifier[236,237] name="c"
          init: ArrayExpression[238,247]
            elements[0]: Literal[239,240] value=1 raw="1"
            elements[1]: ObjectExpression[241,246]
              properties: Property[242,245] kind="init"
                key: Identifier[242,243] name="x"
                value: Literal[244,245] value=2 raw="2"
      body[1]: ReturnStatement[248,258]
        argument: BinaryExpression[255,258] operator="+"
          left: Identifier[255,256] name="b"
          right: Literal[257,258] value=1 raw="1"
  body[5]: ExpressionStatement[259,276]
    expression: CallExpression[259,275]
      callee: MemberExpression[259,270]
        object: Identifier[259,266] name="console"
        property: Identifier[267,270] name="log"
      arguments: CallExpression[271,274]
        callee: Identifier[271,272] name="d"
  body[6]: FunctionDeclaration[277,321]
    id: Identifier[286,287] name="e"
    body: BlockStatement[289,321]
      body[0]: VariableDeclaration[290,310] kind="var"
        declarations[0]: VariableDeclarator[294,299]
          id: Identifier[294,295] name="b"
          init: CallExpression[296,299]
            callee: Identifier[296,297] name="f"
        declarations[1]: VariableDeclarator[300,303]
          id: Identifier[300,301] name="c"
          init: Literal[302,303] value=4 raw="4"
        declarations[2]: VariableDeclarator[304,309]
          id: Identifier[304,305] name="g"
          init: CallExpression[306,309]
            callee: Identifier[306,307] name="f"
      body[1]: ReturnStatement[310,320]
        argument: BinaryExpression[317,320] operator="+"
          left: Identifier[317,318] name="b"
          right: Identifier[319,320] name="g"
  body[7]: ExpressionStatement[321,338]
    expression: CallExpression[321,337]
      callee: MemberExpression[321,332]
        object: Identifier[321,328] name="console"
        property: Identifier[329,332] name="log"
      arguments: CallExpression[333,336]
        callee: Identifier[333,334] name="e"
  body[8]: FunctionDeclaration[339,373]
    id: Identifier[348,349] name="h"
    body: BlockStatement[351,373]
      body[0]: VariableDeclaration[352,364] kind="var"
        declarations[0]: VariableDeclarator[356,361]
          id: Identifier[356,357] name="b"
          init: CallExpression[358,361]
            callee: Identifier[358,359] name="f"
        declarations[1]: VariableDeclarator[362,363]
          id: Identifier[362,363] name="c"
      body[1]: ReturnStatement[364,372]
        argument: Identifier[371,372] name="b"
  body[9]: ExpressionStatement[373,390]
    expression: CallExpression[373,389]
      callee: MemberExpression[373,384]
        object: Identifier[373,380] name="console"
        property: Identifier[381,384] name="log"
      arguments: CallExpression[385,388]
        callee: Identifier[385,386] name="h"
  body[10]: FunctionDeclaration[391,427]
    id: Identifier[400,401] name="k"
    body: BlockStatement[403,427]
      body[0]: VariableDeclaration[404,418] kind="let"
        declarations[0]: VariableDeclarator[408,413]
          id: Identifier[408,409] name="b"
          init: CallExpression[410,413]
            callee: Identifier[410,411] name="f"
        declarations[1]: VariableDeclarator[414,417]
          id: Identifier[414,415] name="c"
          init: Literal[416,417] value=4 raw="4"
      body[1]: ReturnStatement[418,426]
        argument: Identifier[425,426] name="b"
  body[11]: ExpressionStatement[427,444]
    expression: CallExpression[427,443]
      callee: MemberExpression[427,438]
        object: Identifier[427,434] name="console"
        property: Identifier[435,438] name="log"
      arguments: CallExpression[439,442]
        callee: Identifier[439,440] name="k"
  body[12]: FunctionDeclaration[445,491]
    id: Identifier[454,455] name="l"
    body: BlockStatement[457,491]
      body[0]: VariableDeclaration[458,472] kind="var"
        declarations[0]: VariableDeclarator[462,467]
          id: Identifier[462,463] name="b"
          init: CallExpression[464,467]
            callee: Identifier[464,465] name="f"
        declarations[1]: VariableDeclarator[468,471]
          id: Identifier[468,469] name="c"
          init: Literal[470,471] value=4 raw="4"
      body[1]: ExpressionStatement[472,482]
        expression: CallExpression[472,481]
          callee: Identifier[472,476] name="eval"
          arguments: Literal[477,480] value="c" raw="\"c\""
      body[2]: ReturnStatement[482,490]
        argument: Identifier[489,490] name="b"
  body[13]: ExpressionStatement[491,508]
    expression: CallExpression[491,507]
      callee: MemberExpression[491,502]
        object: Identifier[491,498] name="console"
        property: Identifier[499,502] name="log"
      arguments: CallExpression[503,506]
        callee: Identifier[503,504] name="l"
  body[14]: FunctionDeclaration[509,564]
    id: Identifier[518,519] name="m"
    body: BlockStatement[521,564]
      body[0]: VariableDeclaration[522,536] kind="var"
        declarations[0]: VariableDeclarator[526,531]
          id: Identifier[526,527] name="b"
          init: CallExpression[528,531]
            callee: Identifier[528,529] name="f"
        declarations[1]: VariableDeclarator[532,535]
          id: Identifier[532,533] name="c"
          init: Literal[534,535] value=4 raw="4"
      body[1]: ReturnStatement[536,563]
        argument: FunctionExpression[543,563]
          body: BlockStatement[553,563]
            body: ReturnStatement[554,562]
              argument: Identifier[561,562] name="b"
  body[15]: ExpressionStatement[564,583]
    expression: CallExpression[564,582]
      callee: MemberExpression[564,575]
        object: Identifier[564,571] name="console"
        property: Identifier[572,575] name="log"
      arguments: CallExpression[576,581]
        callee: CallExpression[576,579]
          callee: Identifier[576,577] name="m"
  body[16]: FunctionDeclaration[584,626]
    id: Identifier[593,594] name="o"
    body: BlockStatement[596,626]
      body: ForStatement[597,625]
        init: VariableDeclaration[601,614] kind="var"
          declarations[0]: VariableDeclarator[605,610]
            id: Identifier[605,606] name="b"
            init: CallExpression[607,610]
              callee: Identifier[607,608] name="f"
          declarations[1]: VariableDeclarator[611,614]
            id: Identifier[611,612] name="c"
            init: Literal[613,614] value=4 raw="4"
        body: ReturnStatement[617,625]
          argument: Identifier[624,625] name="b"
  body[17]: ExpressionStatement[626,643]
    expression: CallExpression[626,642]
      callee: MemberExpression[626,637]
        object: Identifier[626,633] name="console"
        property: Identifier[634,637] name="log"
      arguments: CallExpression[638,641]
        callee: Identifier[638,639] name="o"
```

## prints {"mode":"beautify"}: code

```
var n = 0;
function f() {
  return ++n;
}
function a() {
  var b = f(), c = 4;
  return b;
}
console.log(a(), a());
function d() {
  var b = f(), c = [1, { x: 2 }];
  return b + 1;
}
console.log(d());
function e() {
  var b = f(), c = 4, g = f();
  return b + g;
}
console.log(e());
function h() {
  var b = f(), c;
  return b;
}
console.log(h());
function k() {
  let b = f(), c = 4;
  return b;
}
console.log(k());
function l() {
  var b = f(), c = 4;
  eval("c");
  return b;
}
console.log(l());
function m() {
  var b = f(), c = 4;
  return function () {
    return b;
  };
}
console.log(m()());
function o() {
  for (var b = f(), c = 4; ;) return b;
}
console.log(o());
```

## prints {"mode":"minify"}: code

```
var n=0;function f(){return++n}function a(){var b=f(),c=4;return b}console.log(a(),a());function d(){var b=f(),c=[1,{x:2}];return b+1}console.log(d());function e(){var b=f(),c=4,g=f();return b+g}console.log(e());function h(){var b=f(),c;return b}console.log(h());function k(){let b=f(),c=4;return b}console.log(k());function l(){var b=f(),c=4;eval("c");return b}console.log(l());function m(){var b=f(),c=4;return function(){return b}}console.log(m()());function o(){for(var b=f(),c=4;;)return b}console.log(o());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var n=0;function f(){return++n}function a(){return f()}console.log(a(),a());function d(){return f()+1}console.log(d());function e(){return f()+f()}console.log(e());function h(){return f()}console.log(h());function k(){return f()}console.log(k());function l(){var b=f(),c=4;return eval("c"),b}console.log(l());function m(){var b=f();return function(){return b}}console.log(m()());function o(){for(var b=f();;)return b}console.log(o());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var n=0;function f(){return++n}function a(){return f()}console.log(a(),a());function d(){return f()+1}console.log(d());function e(){return f()+f()}console.log(e());function h(){return f()}console.log(h());function k(){return f()}console.log(k());function l(){var b=f(),c=4;return eval("c"),b}console.log(l());function m(){var b=f();return function(){return b}}console.log(m()());function o(){for(var b=f();;)return b}console.log(o());
```

## prints {"mode":"copy"}: code

```
// A declarator setting a name nothing reads to a literal runs nothing: one
// before it folds past it into what follows.
var n=0;function f(){return ++n}
function a(){var b=f(),c=4;return b}console.log(a(),a());
function d(){var b=f(),c=[1,{x:2}];return b+1}console.log(d());
function e(){var b=f(),c=4,g=f();return b+g}console.log(e());
function h(){var b=f(),c;return b}console.log(h());
function k(){let b=f(),c=4;return b}console.log(k());
function l(){var b=f(),c=4;eval("c");return b}console.log(l());
function m(){var b=f(),c=4;return function(){return b}}console.log(m()());
function o(){for(var b=f(),c=4;;)return b}console.log(o());

```
