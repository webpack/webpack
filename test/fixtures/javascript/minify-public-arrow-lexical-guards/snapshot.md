## tokenizes: tokens

```
name[0,3] name[4,11] =[12,13] num[14,15] ;[15,16] const[17,22] name[23,27] =[28,29] ([30,31] )[31,32] =>[33,35] name[36,43] ;[43,44] name[45,52] .[52,53] name[53,56] ([56,57] name[57,61] ([61,62] )[62,63] ,[63,64] name[65,69] .[69,70] name[70,74] ,[74,75] name[76,80] .[80,81] name[81,87] )[87,88] ;[88,89] name[90,97] =[98,99] num[100,101] ;[101,102] name[103,110] .[110,111] name[111,114] ([114,115] name[115,119] ([119,120] )[120,121] )[121,122] ;[122,123] {[124,125] name[126,129] name[130,137] =[138,139] num[140,142] ;[142,143] name[144,151] .[151,152] name[152,155] ([155,156] name[156,160] ([160,161] )[161,162] ,[162,163] name[164,171] )[171,172] ;[172,173] }[174,175] function[176,184] name[185,203] ([203,204] )[204,205] {[206,207] name[208,211] name[212,219] =[220,221] num[222,224] ;[224,225] return[226,232] name[233,237] ([237,238] )[238,239] ;[239,240] }[241,242] name[243,250] .[250,251] name[251,254] ([254,255] name[255,273] ([273,274] )[274,275] )[275,276] ;[276,277] var[278,281] name[282,287] =[288,289] [[290,291] ][291,292] ;[292,293] name[294,301] .[301,302] name[302,305] ([305,306] name[306,310] ([310,311] name[311,316] .[316,317] name[317,321] ([321,322] string[322,329|323,328]="extra" )[329,330] )[330,331] ,[331,332] name[333,338] .[338,339] name[339,343] ([343,344] string[344,347|345,346]="," )[347,348] )[348,349] ;[349,350] try[351,354] {[355,356] new[357,360] name[361,365] ([365,366] )[366,367] ;[367,368] }[369,370] catch[371,376] ([377,378] name[378,383] )[383,384] {[385,386] name[387,394] .[394,395] name[395,398] ([398,399] name[399,404] .[404,405] name[405,409] )[409,410] ;[410,411] }[412,413] const[414,419] name[420,425] =[426,427] ([428,429] )[429,430] =>[431,433] name[434,439] ;[439,440] try[441,444] {[445,446] name[447,454] .[454,455] name[455,458] ([458,459] name[459,464] ([464,465] )[465,466] )[466,467] ;[467,468] }[469,470] catch[471,476] ([477,478] name[478,483] )[483,484] {[485,486] name[487,494] .[494,495] name[495,498] ([498,499] name[499,504] .[504,505] name[505,509] )[509,510] ;[510,511] }[512,513] name[514,517] name[518,523] =[524,525] num[526,527] ;[527,528] name[529,536] .[536,537] name[537,540] ([540,541] name[541,546] ([546,547] )[547,548] )[548,549] ;[549,550] const[551,556] name[557,568] =[569,570] ([571,572] name[572,577] =[578,579] name[580,585] .[585,586] name[586,590] ([590,591] string[591,600|592,599]="default" )[600,601] )[601,602] =>[603,605] name[606,613] ;[613,614] name[615,622] .[622,623] name[623,626] ([626,627] name[627,638] ([638,639] )[639,640] ,[640,641] name[642,647] .[647,648] name[648,652] ([652,653] string[653,656|654,655]="," )[656,657] )[657,658] ;[658,659] const[660,665] name[666,672] =[673,674] {[675,676] name[677,680] name[681,686] ([686,687] )[687,688] {[689,690] name[691,696] .[696,697] name[697,701] ([701,702] string[702,707|703,706]="get" )[707,708] ;[708,709] return[710,716] num[717,718] ;[718,719] }[720,721] }[722,723] ;[723,724] const[725,730] name[731,737] =[738,739] ([740,741] )[741,742] =>[743,745] name[746,752] .[752,753] name[753,758] ;[758,759] name[760,767] .[767,768] name[768,771] ([771,772] name[772,778] ([778,779] )[779,780] ,[780,781] name[782,787] .[787,788] name[788,792] ([792,793] string[793,796|794,795]="," )[796,797] )[797,798] ;[798,799] end=800
```

## parses: tree

```
Program[0,800] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="let"
    declarations: VariableDeclarator[4,15]
      id: Identifier[4,11] name="mutable"
      init: Literal[14,15] value=1 raw="1"
  body[1]: VariableDeclaration[17,44] kind="const"
    declarations: VariableDeclarator[23,43]
      id: Identifier[23,27] name="read"
      init: ArrowFunctionExpression[30,43] expression
        body: Identifier[36,43] name="mutable"
  body[2]: ExpressionStatement[45,89]
    expression: CallExpression[45,88]
      callee: MemberExpression[45,56]
        object: Identifier[45,52] name="console"
        property: Identifier[53,56] name="log"
      arguments[0]: CallExpression[57,63]
        callee: Identifier[57,61] name="read"
      arguments[1]: MemberExpression[65,74]
        object: Identifier[65,69] name="read"
        property: Identifier[70,74] name="name"
      arguments[2]: MemberExpression[76,87]
        object: Identifier[76,80] name="read"
        property: Identifier[81,87] name="length"
  body[3]: ExpressionStatement[90,102]
    expression: AssignmentExpression[90,101] operator="="
      left: Identifier[90,97] name="mutable"
      right: Literal[100,101] value=2 raw="2"
  body[4]: ExpressionStatement[103,123]
    expression: CallExpression[103,122]
      callee: MemberExpression[103,114]
        object: Identifier[103,110] name="console"
        property: Identifier[111,114] name="log"
      arguments: CallExpression[115,121]
        callee: Identifier[115,119] name="read"
  body[5]: BlockStatement[124,175]
    body[0]: VariableDeclaration[126,143] kind="let"
      declarations: VariableDeclarator[130,142]
        id: Identifier[130,137] name="mutable"
        init: Literal[140,142] value=99 raw="99"
    body[1]: ExpressionStatement[144,173]
      expression: CallExpression[144,172]
        callee: MemberExpression[144,155]
          object: Identifier[144,151] name="console"
          property: Identifier[152,155] name="log"
        arguments[0]: CallExpression[156,162]
          callee: Identifier[156,160] name="read"
        arguments[1]: Identifier[164,171] name="mutable"
  body[6]: FunctionDeclaration[176,242]
    id: Identifier[185,203] name="callInAnotherScope"
    body: BlockStatement[206,242]
      body[0]: VariableDeclaration[208,225] kind="let"
        declarations: VariableDeclarator[212,224]
          id: Identifier[212,219] name="mutable"
          init: Literal[222,224] value=88 raw="88"
      body[1]: ReturnStatement[226,240]
        argument: CallExpression[233,239]
          callee: Identifier[233,237] name="read"
  body[7]: ExpressionStatement[243,277]
    expression: CallExpression[243,276]
      callee: MemberExpression[243,254]
        object: Identifier[243,250] name="console"
        property: Identifier[251,254] name="log"
      arguments: CallExpression[255,275]
        callee: Identifier[255,273] name="callInAnotherScope"
  body[8]: VariableDeclaration[278,293] kind="var"
    declarations: VariableDeclarator[282,292]
      id: Identifier[282,287] name="trace"
      init: ArrayExpression[290,292]
  body[9]: ExpressionStatement[294,350]
    expression: CallExpression[294,349]
      callee: MemberExpression[294,305]
        object: Identifier[294,301] name="console"
        property: Identifier[302,305] name="log"
      arguments[0]: CallExpression[306,331]
        callee: Identifier[306,310] name="read"
        arguments: CallExpression[311,330]
          callee: MemberExpression[311,321]
            object: Identifier[311,316] name="trace"
            property: Identifier[317,321] name="push"
          arguments: Literal[322,329] value="extra" raw="\"extra\""
      arguments[1]: CallExpression[333,348]
        callee: MemberExpression[333,343]
          object: Identifier[333,338] name="trace"
          property: Identifier[339,343] name="join"
        arguments: Literal[344,347] value="," raw="\",\""
  body[10]: TryStatement[351,413]
    block: BlockStatement[355,370]
      body: ExpressionStatement[357,368]
        expression: NewExpression[357,367]
          callee: Identifier[361,365] name="read"
    handler: CatchClause[371,413]
      param: Identifier[378,383] name="error"
      body: BlockStatement[385,413]
        body: ExpressionStatement[387,411]
          expression: CallExpression[387,410]
            callee: MemberExpression[387,398]
              object: Identifier[387,394] name="console"
              property: Identifier[395,398] name="log"
            arguments: MemberExpression[399,409]
              object: Identifier[399,404] name="error"
              property: Identifier[405,409] name="name"
  body[11]: VariableDeclaration[414,440] kind="const"
    declarations: VariableDeclarator[420,439]
      id: Identifier[420,425] name="early"
      init: ArrowFunctionExpression[428,439] expression
        body: Identifier[434,439] name="later"
  body[12]: TryStatement[441,513]
    block: BlockStatement[445,470]
      body: ExpressionStatement[447,468]
        expression: CallExpression[447,467]
          callee: MemberExpression[447,458]
            object: Identifier[447,454] name="console"
            property: Identifier[455,458] name="log"
          arguments: CallExpression[459,466]
            callee: Identifier[459,464] name="early"
    handler: CatchClause[471,513]
      param: Identifier[478,483] name="error"
      body: BlockStatement[485,513]
        body: ExpressionStatement[487,511]
          expression: CallExpression[487,510]
            callee: MemberExpression[487,498]
              object: Identifier[487,494] name="console"
              property: Identifier[495,498] name="log"
            arguments: MemberExpression[499,509]
              object: Identifier[499,504] name="error"
              property: Identifier[505,509] name="name"
  body[13]: VariableDeclaration[514,528] kind="let"
    declarations: VariableDeclarator[518,527]
      id: Identifier[518,523] name="later"
      init: Literal[526,527] value=7 raw="7"
  body[14]: ExpressionStatement[529,550]
    expression: CallExpression[529,549]
      callee: MemberExpression[529,540]
        object: Identifier[529,536] name="console"
        property: Identifier[537,540] name="log"
      arguments: CallExpression[541,548]
        callee: Identifier[541,546] name="early"
  body[15]: VariableDeclaration[551,614] kind="const"
    declarations: VariableDeclarator[557,613]
      id: Identifier[557,568] name="withDefault"
      init: ArrowFunctionExpression[571,613] expression
        params: AssignmentPattern[572,601]
          left: Identifier[572,577] name="value"
          right: CallExpression[580,601]
            callee: MemberExpression[580,590]
              object: Identifier[580,585] name="trace"
              property: Identifier[586,590] name="push"
            arguments: Literal[591,600] value="default" raw="\"default\""
        body: Identifier[606,613] name="mutable"
  body[16]: ExpressionStatement[615,659]
    expression: CallExpression[615,658]
      callee: MemberExpression[615,626]
        object: Identifier[615,622] name="console"
        property: Identifier[623,626] name="log"
      arguments[0]: CallExpression[627,640]
        callee: Identifier[627,638] name="withDefault"
      arguments[1]: CallExpression[642,657]
        callee: MemberExpression[642,652]
          object: Identifier[642,647] name="trace"
          property: Identifier[648,652] name="join"
        arguments: Literal[653,656] value="," raw="\",\""
  body[17]: VariableDeclaration[660,724] kind="const"
    declarations: VariableDeclarator[666,723]
      id: Identifier[666,672] name="record"
      init: ObjectExpression[675,723]
        properties: Property[677,721] kind="get"
          key: Identifier[681,686] name="value"
          value: FunctionExpression[686,721]
            body: BlockStatement[689,721]
              body[0]: ExpressionStatement[691,709]
                expression: CallExpression[691,708]
                  callee: MemberExpression[691,701]
                    object: Identifier[691,696] name="trace"
                    property: Identifier[697,701] name="push"
                  arguments: Literal[702,707] value="get" raw="\"get\""
              body[1]: ReturnStatement[710,719]
                argument: Literal[717,718] value=8 raw="8"
  body[18]: VariableDeclaration[725,759] kind="const"
    declarations: VariableDeclarator[731,758]
      id: Identifier[731,737] name="member"
      init: ArrowFunctionExpression[740,758] expression
        body: MemberExpression[746,758]
          object: Identifier[746,752] name="record"
          property: Identifier[753,758] name="value"
  body[19]: ExpressionStatement[760,799]
    expression: CallExpression[760,798]
      callee: MemberExpression[760,771]
        object: Identifier[760,767] name="console"
        property: Identifier[768,771] name="log"
      arguments[0]: CallExpression[772,780]
        callee: Identifier[772,778] name="member"
      arguments[1]: CallExpression[782,797]
        callee: MemberExpression[782,792]
          object: Identifier[782,787] name="trace"
          property: Identifier[788,792] name="join"
        arguments: Literal[793,796] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
let mutable = 1;
const read = () => mutable;
console.log(read(), read.name, read.length);
mutable = 2;
console.log(read());
{
  let mutable = 99;
  console.log(read(), mutable);
}
function callInAnotherScope() {
  let mutable = 88;
  return read();
}
console.log(callInAnotherScope());
var trace = [];
console.log(read(trace.push("extra")), trace.join(","));
try {
  new read();
} catch (error) {
  console.log(error.name);
}
const early = () => later;
try {
  console.log(early());
} catch (error) {
  console.log(error.name);
}
let later = 7;
console.log(early());
const withDefault = (value = trace.push("default")) => mutable;
console.log(withDefault(), trace.join(","));
const record = {
  get value() {
    trace.push("get");
    return 8;
  },
};
const member = () => record.value;
console.log(member(), trace.join(","));
```

## prints {"mode":"minify"}: code

```
let mutable=1;const read=()=>mutable;console.log(read(),read.name,read.length);mutable=2;console.log(read());{let mutable=99;console.log(read(),mutable)}function callInAnotherScope(){let mutable=88;return read()}console.log(callInAnotherScope());var trace=[];console.log(read(trace.push("extra")),trace.join(","));try{new read}catch(error){console.log(error.name)}const early=()=>later;try{console.log(early())}catch(error){console.log(error.name)}let later=7;console.log(early());const withDefault=(value=trace.push("default"))=>mutable;console.log(withDefault(),trace.join(","));const record={get value(){trace.push("get");return 8}};const member=()=>record.value;console.log(member(),trace.join(","));
```

## prints {"mode":"minify","compress":{"ecma":2020},"mangle":true,"module":false,"ecma":2020}: code

```
let mutable=1;const read=()=>mutable;console.log(mutable,read.name,read.length),mutable=2,console.log(mutable),console.log(read(),99);function callInAnotherScope(){return read()}console.log(callInAnotherScope());var trace=[];console.log(read(trace.push(`extra`)),trace.join(`,`));try{new read}catch(e){console.log(e.name)}const early=()=>later;try{console.log(early())}catch(e){console.log(e.name)}let later=7;console.log(later);const withDefault=(e=trace.push(`default`))=>mutable;console.log(withDefault(),trace.join(`,`));const record={get value(){return trace.push(`get`),8}},member=()=>record.value;console.log(member(),trace.join(`,`));
```

## prints {"mode":"copy"}: code

```
let mutable = 1;
const read = () => mutable;
console.log(read(), read.name, read.length);
mutable = 2;
console.log(read());
{ let mutable = 99; console.log(read(), mutable); }
function callInAnotherScope() { let mutable = 88; return read(); }
console.log(callInAnotherScope());
var trace = [];
console.log(read(trace.push("extra")), trace.join(","));
try { new read(); } catch (error) { console.log(error.name); }
const early = () => later;
try { console.log(early()); } catch (error) { console.log(error.name); }
let later = 7;
console.log(early());
const withDefault = (value = trace.push("default")) => mutable;
console.log(withDefault(), trace.join(","));
const record = { get value() { trace.push("get"); return 8; } };
const member = () => record.value;
console.log(member(), trace.join(","));

```

## prints {"mode":"minify","compress":{"ecma":2020},"mangle":false,"module":false,"ecma":2020}: code

```
let mutable=1;const read=()=>mutable;console.log(mutable,read.name,read.length),mutable=2,console.log(mutable),console.log(read(),99);function callInAnotherScope(){return read()}console.log(callInAnotherScope());var trace=[];console.log(read(trace.push(`extra`)),trace.join(`,`));try{new read}catch(error){console.log(error.name)}const early=()=>later;try{console.log(early())}catch(error){console.log(error.name)}let later=7;console.log(later);const withDefault=(value=trace.push(`default`))=>mutable;console.log(withDefault(),trace.join(`,`));const record={get value(){return trace.push(`get`),8}},member=()=>record.value;console.log(member(),trace.join(`,`));
```
