## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] {[15,16] name[16,17] :[17,18] name[18,26] }[26,27] )[27,28] {[29,30] return[31,37] [[38,39] {[39,40] name[40,41] :[41,42] name[42,50] }[50,51] ,[51,52] name[52,60] ][60,61] ;[61,62] }[63,64] function[65,73] name[74,78] ([78,79] {[79,80] name[80,81] :[81,82] name[82,87] }[87,88] ,[88,89] {[89,90] name[90,91] :[91,92] name[92,98] }[98,99] )[99,100] {[101,102] return[103,109] [[110,111] name[111,116] ,[116,117] name[117,123] ][123,124] ;[124,125] }[126,127] function[128,136] name[137,141] ([141,142] {[142,143] name[143,144] :[144,145] name[145,153] }[153,154] )[154,155] {[156,157] return[158,164] [[165,166] name[166,174] ,[174,175] typeof[175,181] name[182,183] ][183,184] ;[184,185] }[186,187] function[188,196] name[197,205] ([205,206] {[206,207] name[207,208] :[208,209] name[209,214] =[214,215] num[215,216] ,[216,217] name[217,223] :[223,224] {[224,225] name[225,226] :[226,227] name[227,233] =[233,234] num[234,235] }[235,236] }[236,237] )[237,238] {[239,240] return[241,247] [[248,249] name[249,254] ,[254,255] name[255,261] ][261,262] ;[262,263] }[264,265] var[266,269] name[270,273] =[274,275] string[276,285|277,284]="dynamic" ;[285,286] function[287,295] name[296,303] ([303,304] {[304,305] name[305,314] :[314,315] name[315,320] ,[320,321] default[321,328] :[328,329] name[329,334] ,[334,335] [[335,336] name[336,339] ][339,340] :[340,341] name[341,348] }[348,349] )[349,350] {[351,352] return[353,359] [[360,361] name[361,366] ,[366,367] name[367,372] ,[372,373] name[373,380] ][380,381] ;[381,382] }[383,384] function[385,393] name[394,400] ([400,401] {[401,402] name[402,403] :[403,404] name[404,412] }[412,413] )[413,414] {[415,416] name[417,421] ([421,422] string[422,432|423,431]="longName" )[432,433] ;[433,434] return[435,441] name[442,450] ;[450,451] }[452,453] name[454,461] .[461,462] name[462,465] ([465,466] name[466,470] .[470,471] name[471,480] ([480,481] name[481,486] ([486,487] {[487,488] name[488,489] :[489,490] num[490,491] }[491,492] )[492,493] )[493,494] ,[494,495] name[495,499] .[499,500] name[500,509] ([509,510] name[510,514] ([514,515] {[515,516] name[516,517] :[517,518] num[518,519] }[519,520] ,[520,521] {[521,522] name[522,523] :[523,524] num[524,525] }[525,526] )[526,527] )[527,528] )[528,529] ;[529,530] name[531,538] .[538,539] name[539,542] ([542,543] name[543,547] .[547,548] name[548,557] ([557,558] name[558,562] ([562,563] {[563,564] name[564,565] :[565,566] num[566,567] }[567,568] )[568,569] )[569,570] ,[570,571] name[571,575] .[575,576] name[576,585] ([585,586] name[586,594] ([594,595] {[595,596] name[596,602] :[602,603] {[603,604] }[604,605] }[605,606] )[606,607] )[607,608] )[608,609] ;[609,610] name[611,618] .[618,619] name[619,622] ([622,623] name[623,627] .[627,628] name[628,637] ([637,638] name[638,645] ([645,646] name[646,650] .[650,651] name[651,656] ([656,657] string[657,698|658,697]="{\"__proto__\":4,\"default\":5,\"dynamic\":6}" )[698,699] )[699,700] )[700,701] )[701,702] ;[702,703] name[704,711] .[711,712] name[712,715] ([715,716] name[716,722] ([722,723] {[723,724] name[724,725] :[725,726] num[726,727] }[727,728] )[728,729] )[729,730] ;[730,731] end=732
```

## parses: tree

```
Program[0,732] sourceType="module"
  body[0]: FunctionDeclaration[0,64]
    id: Identifier[9,14] name="owner"
    params: ObjectPattern[15,27]
      properties: Property[16,26] kind="init"
        key: Identifier[16,17] name="q"
        value: Identifier[18,26] name="longName"
    body: BlockStatement[29,64]
      body: ReturnStatement[31,62]
        argument: ArrayExpression[38,61]
          elements[0]: ObjectExpression[39,51]
            properties: Property[40,50] kind="init"
              key: Identifier[40,41] name="q"
              value: Identifier[42,50] name="longName"
          elements[1]: Identifier[52,60] name="longName"
  body[1]: FunctionDeclaration[65,127]
    id: Identifier[74,78] name="pair"
    params[0]: ObjectPattern[79,88]
      properties: Property[80,87] kind="init"
        key: Identifier[80,81] name="b"
        value: Identifier[82,87] name="first"
    params[1]: ObjectPattern[89,99]
      properties: Property[90,98] kind="init"
        key: Identifier[90,91] name="b"
        value: Identifier[92,98] name="second"
    body: BlockStatement[101,127]
      body: ReturnStatement[103,125]
        argument: ArrayExpression[110,124]
          elements[0]: Identifier[111,116] name="first"
          elements[1]: Identifier[117,123] name="second"
  body[2]: FunctionDeclaration[128,187]
    id: Identifier[137,141] name="free"
    params: ObjectPattern[142,154]
      properties: Property[143,153] kind="init"
        key: Identifier[143,144] name="w"
        value: Identifier[145,153] name="longName"
    body: BlockStatement[156,187]
      body: ReturnStatement[158,185]
        argument: ArrayExpression[165,184]
          elements[0]: Identifier[166,174] name="longName"
          elements[1]: UnaryExpression[175,183] prefix operator="typeof"
            argument: Identifier[182,183] name="w"
  body[3]: FunctionDeclaration[188,265]
    id: Identifier[197,205] name="defaults"
    params: ObjectPattern[206,237]
      properties[0]: Property[207,216] kind="init"
        key: Identifier[207,208] name="x"
        value: AssignmentPattern[209,216]
          left: Identifier[209,214] name="first"
          right: Literal[215,216] value=7 raw="7"
      properties[1]: Property[217,236] kind="init"
        key: Identifier[217,223] name="nested"
        value: ObjectPattern[224,236]
          properties: Property[225,235] kind="init"
            key: Identifier[225,226] name="b"
            value: AssignmentPattern[227,235]
              left: Identifier[227,233] name="second"
              right: Literal[234,235] value=8 raw="8"
    body: BlockStatement[239,265]
      body: ReturnStatement[241,263]
        argument: ArrayExpression[248,262]
          elements[0]: Identifier[249,254] name="first"
          elements[1]: Identifier[255,261] name="second"
  body[4]: VariableDeclaration[266,286] kind="var"
    declarations: VariableDeclarator[270,285]
      id: Identifier[270,273] name="key"
      init: Literal[276,285] value="dynamic" raw="\"dynamic\""
  body[5]: FunctionDeclaration[287,384]
    id: Identifier[296,303] name="special"
    params: ObjectPattern[304,349]
      properties[0]: Property[305,320] kind="init"
        key: Identifier[305,314] name="__proto__"
        value: Identifier[315,320] name="proto"
      properties[1]: Property[321,334] kind="init"
        key: Identifier[321,328] name="default"
        value: Identifier[329,334] name="value"
      properties[2]: Property[335,348] computed kind="init"
        key: Identifier[336,339] name="key"
        value: Identifier[341,348] name="dynamic"
    body: BlockStatement[351,384]
      body: ReturnStatement[353,382]
        argument: ArrayExpression[360,381]
          elements[0]: Identifier[361,366] name="proto"
          elements[1]: Identifier[367,372] name="value"
          elements[2]: Identifier[373,380] name="dynamic"
  body[6]: FunctionDeclaration[385,453]
    id: Identifier[394,400] name="pinned"
    params: ObjectPattern[401,413]
      properties: Property[402,412] kind="init"
        key: Identifier[402,403] name="r"
        value: Identifier[404,412] name="longName"
    body: BlockStatement[415,453]
      body[0]: ExpressionStatement[417,434]
        expression: CallExpression[417,433]
          callee: Identifier[417,421] name="eval"
          arguments: Literal[422,432] value="longName" raw="\"longName\""
      body[1]: ReturnStatement[435,451]
        argument: Identifier[442,450] name="longName"
  body[7]: ExpressionStatement[454,530]
    expression: CallExpression[454,529]
      callee: MemberExpression[454,465]
        object: Identifier[454,461] name="console"
        property: Identifier[462,465] name="log"
      arguments[0]: CallExpression[466,494]
        callee: MemberExpression[466,480]
          object: Identifier[466,470] name="JSON"
          property: Identifier[471,480] name="stringify"
        arguments: CallExpression[481,493]
          callee: Identifier[481,486] name="owner"
          arguments: ObjectExpression[487,492]
            properties: Property[488,491] kind="init"
              key: Identifier[488,489] name="q"
              value: Literal[490,491] value=7 raw="7"
      arguments[1]: CallExpression[495,528]
        callee: MemberExpression[495,509]
          object: Identifier[495,499] name="JSON"
          property: Identifier[500,509] name="stringify"
        arguments: CallExpression[510,527]
          callee: Identifier[510,514] name="pair"
          arguments[0]: ObjectExpression[515,520]
            properties: Property[516,519] kind="init"
              key: Identifier[516,517] name="b"
              value: Literal[518,519] value=1 raw="1"
          arguments[1]: ObjectExpression[521,526]
            properties: Property[522,525] kind="init"
              key: Identifier[522,523] name="b"
              value: Literal[524,525] value=2 raw="2"
  body[8]: ExpressionStatement[531,610]
    expression: CallExpression[531,609]
      callee: MemberExpression[531,542]
        object: Identifier[531,538] name="console"
        property: Identifier[539,542] name="log"
      arguments[0]: CallExpression[543,570]
        callee: MemberExpression[543,557]
          object: Identifier[543,547] name="JSON"
          property: Identifier[548,557] name="stringify"
        arguments: CallExpression[558,569]
          callee: Identifier[558,562] name="free"
          arguments: ObjectExpression[563,568]
            properties: Property[564,567] kind="init"
              key: Identifier[564,565] name="w"
              value: Literal[566,567] value=3 raw="3"
      arguments[1]: CallExpression[571,608]
        callee: MemberExpression[571,585]
          object: Identifier[571,575] name="JSON"
          property: Identifier[576,585] name="stringify"
        arguments: CallExpression[586,607]
          callee: Identifier[586,594] name="defaults"
          arguments: ObjectExpression[595,606]
            properties: Property[596,605] kind="init"
              key: Identifier[596,602] name="nested"
              value: ObjectExpression[603,605]
  body[9]: ExpressionStatement[611,703]
    expression: CallExpression[611,702]
      callee: MemberExpression[611,622]
        object: Identifier[611,618] name="console"
        property: Identifier[619,622] name="log"
      arguments: CallExpression[623,701]
        callee: MemberExpression[623,637]
          object: Identifier[623,627] name="JSON"
          property: Identifier[628,637] name="stringify"
        arguments: CallExpression[638,700]
          callee: Identifier[638,645] name="special"
          arguments: CallExpression[646,699]
            callee: MemberExpression[646,656]
              object: Identifier[646,650] name="JSON"
              property: Identifier[651,656] name="parse"
            arguments: Literal[657,698] value="{\"__proto__\":4,\"default\":5,\"dynamic\":6}" raw="'{\"__proto__\":4,\"default\":5,\"dynamic\":6}'"
  body[10]: ExpressionStatement[704,731]
    expression: CallExpression[704,730]
      callee: MemberExpression[704,715]
        object: Identifier[704,711] name="console"
        property: Identifier[712,715] name="log"
      arguments: CallExpression[716,729]
        callee: Identifier[716,722] name="pinned"
        arguments: ObjectExpression[723,728]
          properties: Property[724,727] kind="init"
            key: Identifier[724,725] name="r"
            value: Literal[726,727] value=9 raw="9"
```

## prints {"mode":"beautify"}: code

```
function owner({ q: longName }) {
  return [{ q: longName }, longName];
}
function pair({ b: first }, { b: second }) {
  return [first, second];
}
function free({ w: longName }) {
  return [longName, typeof w];
}
function defaults({ x: first = 7, nested: { b: second = 8 } }) {
  return [first, second];
}
var key = "dynamic";
function special({ __proto__: proto, default: value, [key]: dynamic }) {
  return [proto, value, dynamic];
}
function pinned({ r: longName }) {
  eval("longName");
  return longName;
}
console.log(
  JSON.stringify(owner({ q: 7 })),
  JSON.stringify(pair({ b: 1 }, { b: 2 }))
);
console.log(
  JSON.stringify(free({ w: 3 })),
  JSON.stringify(defaults({ nested: {} }))
);
console.log(
  JSON.stringify(special(JSON.parse('{"__proto__":4,"default":5,"dynamic":6}')))
);
console.log(pinned({ r: 9 }));
```

## prints {"mode":"minify"}: code

```
function owner({q:longName}){return[{q:longName},longName]}function pair({b:first},{b:second}){return[first,second]}function free({w:longName}){return[longName,typeof w]}function defaults({x:first=7,nested:{b:second=8}}){return[first,second]}var key="dynamic";function special({__proto__:proto,default:value,[key]:dynamic}){return[proto,value,dynamic]}function pinned({r:longName}){eval("longName");return longName}console.log(JSON.stringify(owner({q:7})),JSON.stringify(pair({b:1},{b:2})));console.log(JSON.stringify(free({w:3})),JSON.stringify(defaults({nested:{}})));console.log(JSON.stringify(special(JSON.parse('{"__proto__":4,"default":5,"dynamic":6}'))));console.log(pinned({r:9}));
```

## prints {"mode":"minify","compress":{"defaults":false},"mangle":{"toplevel":true},"format":{"shorthand":false}}: code

```
function owner({q}){return[{q:q},q]}function pair({b},{b:n}){return[b,n]}function free({w:n}){return[n,typeof w]}function defaults({x=7,nested:{b=8}}){return[x,b]}var key="dynamic";function special({__proto__:n,default:e,[key]:o}){return[n,e,o]}function pinned({r:longName}){eval("longName");return longName}console.log(JSON.stringify(owner({q:7})),JSON.stringify(pair({b:1},{b:2})));console.log(JSON.stringify(free({w:3})),JSON.stringify(defaults({nested:{}})));console.log(JSON.stringify(special(JSON.parse('{"__proto__":4,"default":5,"dynamic":6}'))));console.log(pinned({r:9}));
```

## prints {"mode":"minify","compress":{"defaults":false},"mangle":{"toplevel":true},"format":{"shorthand":true}}: code

```
function owner({q}){return[{q},q]}function pair({b},{b:n}){return[b,n]}function free({w:n}){return[n,typeof w]}function defaults({x=7,nested:{b=8}}){return[x,b]}var key="dynamic";function special({__proto__:n,default:e,[key]:o}){return[n,e,o]}function pinned({r:longName}){eval("longName");return longName}console.log(JSON.stringify(owner({q:7})),JSON.stringify(pair({b:1},{b:2})));console.log(JSON.stringify(free({w:3})),JSON.stringify(defaults({nested:{}})));console.log(JSON.stringify(special(JSON.parse('{"__proto__":4,"default":5,"dynamic":6}'))));console.log(pinned({r:9}));
```

## prints {"mode":"minify","compress":{"defaults":false},"mangle":{"toplevel":true},"format":{"shorthand":false,"quoteKeys":true}}: code

```
function owner({"q":q}){return[{"q":q},q]}function pair({"b":b},{"b":n}){return[b,n]}function free({"w":n}){return[n,typeof w]}function defaults({"x":x=7,"nested":{"b":b=8}}){return[x,b]}var key="dynamic";function special({"__proto__":n,"default":e,[key]:o}){return[n,e,o]}function pinned({"r":longName}){eval("longName");return longName}console.log(JSON.stringify(owner({"q":7})),JSON.stringify(pair({"b":1},{"b":2})));console.log(JSON.stringify(free({"w":3})),JSON.stringify(defaults({"nested":{}})));console.log(JSON.stringify(special(JSON.parse('{"__proto__":4,"default":5,"dynamic":6}'))));console.log(pinned({"r":9}));
```

## prints {"mode":"minify","compress":{"defaults":false},"mangle":{"toplevel":true},"format":{"shorthand":false,"keepQuotedProps":true}}: code

```
function owner({q}){return[{q:q},q]}function pair({b},{b:n}){return[b,n]}function free({w:n}){return[n,typeof w]}function defaults({x=7,nested:{b=8}}){return[x,b]}var key="dynamic";function special({__proto__:n,default:e,[key]:o}){return[n,e,o]}function pinned({r:longName}){eval("longName");return longName}console.log(JSON.stringify(owner({q:7})),JSON.stringify(pair({b:1},{b:2})));console.log(JSON.stringify(free({w:3})),JSON.stringify(defaults({nested:{}})));console.log(JSON.stringify(special(JSON.parse('{"__proto__":4,"default":5,"dynamic":6}'))));console.log(pinned({r:9}));
```

## prints {"mode":"minify","compress":{"defaults":false},"mangle":{"toplevel":true,"keep_fnames":true},"format":{"shorthand":false}}: code

```
function owner({q:n}){return[{q:n},n]}function pair({b:n},{b:e}){return[n,e]}function free({w:n}){return[n,typeof w]}function defaults({x:n=7,nested:{b:e=8}}){return[n,e]}var key="dynamic";function special({__proto__:n,default:e,[key]:o}){return[n,e,o]}function pinned({r:longName}){eval("longName");return longName}console.log(JSON.stringify(owner({q:7})),JSON.stringify(pair({b:1},{b:2})));console.log(JSON.stringify(free({w:3})),JSON.stringify(defaults({nested:{}})));console.log(JSON.stringify(special(JSON.parse('{"__proto__":4,"default":5,"dynamic":6}'))));console.log(pinned({r:9}));
```

## prints {"mode":"copy"}: code

```
function owner({q:longName}) { return [{q:longName},longName]; }
function pair({b:first},{b:second}) { return [first,second]; }
function free({w:longName}) { return [longName,typeof w]; }
function defaults({x:first=7,nested:{b:second=8}}) { return [first,second]; }
var key = "dynamic";
function special({__proto__:proto,default:value,[key]:dynamic}) { return [proto,value,dynamic]; }
function pinned({r:longName}) { eval("longName"); return longName; }
console.log(JSON.stringify(owner({q:7})),JSON.stringify(pair({b:1},{b:2})));
console.log(JSON.stringify(free({w:3})),JSON.stringify(defaults({nested:{}})));
console.log(JSON.stringify(special(JSON.parse('{"__proto__":4,"default":5,"dynamic":6}'))));
console.log(pinned({r:9}));

```
