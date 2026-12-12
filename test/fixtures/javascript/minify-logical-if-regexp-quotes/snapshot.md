## tokenizes: tokens

```
function[0,8] name[9,21] ([21,22] name[22,23] ,[23,24] name[25,26] )[26,27] {[28,29] if[31,33] ([34,35] name[35,36] )[36,37] name[38,39] .[39,40] name[40,44] ([44,45] regexp[45,48|46,47]=/'/ )[48,49] ,[49,50] name[51,52] .[52,53] name[53,57] ([57,58] regexp[58,61|59,60]=/'/ )[61,62] ;[62,63] return[65,71] name[72,73] .[73,74] name[74,80] ;[80,81] }[82,83] name[84,91] .[91,92] name[92,95] ([95,96] name[96,108] ([108,109] num[109,110] ,[110,111] [[112,113] ][113,114] )[114,115] ,[115,116] name[117,129] ([129,130] num[130,131] ,[131,132] [[133,134] ][134,135] )[135,136] )[136,137] ;[137,138] function[139,147] name[148,159] ([159,160] name[160,161] ,[161,162] name[163,164] )[164,165] {[166,167] if[169,171] ([172,173] name[173,174] )[174,175] name[176,177] .[177,178] name[178,182] ([182,183] regexp[183,186|184,185]=/"/ )[186,187] ,[187,188] name[189,190] .[190,191] name[191,195] ([195,196] regexp[196,199|197,198]=/"/ )[199,200] ;[200,201] return[203,209] name[210,211] .[211,212] name[212,218] ;[218,219] }[220,221] name[222,229] .[229,230] name[230,233] ([233,234] name[234,245] ([245,246] num[246,247] ,[247,248] [[249,250] ][250,251] )[251,252] ,[252,253] name[254,265] ([265,266] num[266,267] ,[267,268] [[269,270] ][270,271] )[271,272] )[272,273] ;[273,274] function[275,283] name[284,292] ([292,293] name[293,294] ,[294,295] name[296,297] )[297,298] {[299,300] if[302,304] ([305,306] name[306,307] )[307,308] name[309,310] .[310,311] name[311,315] ([315,316] regexp[316,319|317,318]=/`/ )[319,320] ,[320,321] name[322,323] .[323,324] name[324,328] ([328,329] regexp[329,332|330,331]=/`/ )[332,333] ;[333,334] return[336,342] name[343,344] .[344,345] name[345,351] ;[351,352] }[353,354] name[355,362] .[362,363] name[363,366] ([366,367] name[367,375] ([375,376] num[376,377] ,[377,378] [[379,380] ][380,381] )[381,382] ,[382,383] name[384,392] ([392,393] num[393,394] ,[394,395] [[396,397] ][397,398] )[398,399] )[399,400] ;[400,401] function[402,410] name[411,426] ([426,427] name[427,428] ,[428,429] name[430,431] ,[431,432] name[433,434] ,[434,435] name[436,437] )[437,438] {[439,440] if[442,444] ([445,446] name[446,447] )[447,448] name[449,450] ([450,451] regexp[451,455|452,454]=/'x/ )[455,456] ?[457,458] name[459,460] ([460,461] regexp[461,465|462,464]=/'x/ )[465,466] :[467,468] name[469,470] ([470,471] )[471,472] ;[472,473] }[474,475] var[476,479] name[480,486] =[487,488] [[489,490] ][490,491] ;[491,492] function[493,501] name[502,506] ([506,507] name[507,512] )[512,513] {[514,515] name[517,523] .[523,524] name[524,528] ([528,529] name[529,535] ([535,536] name[536,541] )[541,542] )[542,543] ;[543,544] return[546,552] name[553,558] ;[558,559] }[560,561] name[562,577] ([577,578] num[578,579] ,[579,580] name[581,585] ,[585,586] name[587,591] ,[591,592] name[593,597] )[597,598] ;[598,599] name[600,615] ([615,616] num[616,617] ,[617,618] name[619,623] ,[623,624] name[625,629] ,[629,630] name[631,635] )[635,636] ;[636,637] name[638,645] .[645,646] name[646,649] ([649,650] name[650,656] .[656,657] name[657,661] ([661,662] )[662,663] )[663,664] ;[664,665] end=666
```

## parses: tree

```
Program[0,666] sourceType="module"
  body[0]: FunctionDeclaration[0,83]
    id: Identifier[9,21] name="sequenceBody"
    params[0]: Identifier[22,23] name="t"
    params[1]: Identifier[25,26] name="s"
    body: BlockStatement[28,83]
      body[0]: IfStatement[31,63]
        test: Identifier[35,36] name="t"
        consequent: ExpressionStatement[38,63]
          expression: SequenceExpression[38,62]
            expressions[0]: CallExpression[38,49]
              callee: MemberExpression[38,44]
                object: Identifier[38,39] name="s"
                property: Identifier[40,44] name="push"
              arguments: Literal[45,48] raw="/'/"
            expressions[1]: CallExpression[51,62]
              callee: MemberExpression[51,57]
                object: Identifier[51,52] name="s"
                property: Identifier[53,57] name="push"
              arguments: Literal[58,61] raw="/'/"
      body[1]: ReturnStatement[65,81]
        argument: MemberExpression[72,80]
          object: Identifier[72,73] name="s"
          property: Identifier[74,80] name="length"
  body[1]: ExpressionStatement[84,138]
    expression: CallExpression[84,137]
      callee: MemberExpression[84,95]
        object: Identifier[84,91] name="console"
        property: Identifier[92,95] name="log"
      arguments[0]: CallExpression[96,115]
        callee: Identifier[96,108] name="sequenceBody"
        arguments[0]: Literal[109,110] value=0 raw="0"
        arguments[1]: ArrayExpression[112,114]
      arguments[1]: CallExpression[117,136]
        callee: Identifier[117,129] name="sequenceBody"
        arguments[0]: Literal[130,131] value=1 raw="1"
        arguments[1]: ArrayExpression[133,135]
  body[2]: FunctionDeclaration[139,221]
    id: Identifier[148,159] name="doubleQuote"
    params[0]: Identifier[160,161] name="t"
    params[1]: Identifier[163,164] name="s"
    body: BlockStatement[166,221]
      body[0]: IfStatement[169,201]
        test: Identifier[173,174] name="t"
        consequent: ExpressionStatement[176,201]
          expression: SequenceExpression[176,200]
            expressions[0]: CallExpression[176,187]
              callee: MemberExpression[176,182]
                object: Identifier[176,177] name="s"
                property: Identifier[178,182] name="push"
              arguments: Literal[183,186] raw="/\"/"
            expressions[1]: CallExpression[189,200]
              callee: MemberExpression[189,195]
                object: Identifier[189,190] name="s"
                property: Identifier[191,195] name="push"
              arguments: Literal[196,199] raw="/\"/"
      body[1]: ReturnStatement[203,219]
        argument: MemberExpression[210,218]
          object: Identifier[210,211] name="s"
          property: Identifier[212,218] name="length"
  body[3]: ExpressionStatement[222,274]
    expression: CallExpression[222,273]
      callee: MemberExpression[222,233]
        object: Identifier[222,229] name="console"
        property: Identifier[230,233] name="log"
      arguments[0]: CallExpression[234,252]
        callee: Identifier[234,245] name="doubleQuote"
        arguments[0]: Literal[246,247] value=0 raw="0"
        arguments[1]: ArrayExpression[249,251]
      arguments[1]: CallExpression[254,272]
        callee: Identifier[254,265] name="doubleQuote"
        arguments[0]: Literal[266,267] value=1 raw="1"
        arguments[1]: ArrayExpression[269,271]
  body[4]: FunctionDeclaration[275,354]
    id: Identifier[284,292] name="backtick"
    params[0]: Identifier[293,294] name="t"
    params[1]: Identifier[296,297] name="s"
    body: BlockStatement[299,354]
      body[0]: IfStatement[302,334]
        test: Identifier[306,307] name="t"
        consequent: ExpressionStatement[309,334]
          expression: SequenceExpression[309,333]
            expressions[0]: CallExpression[309,320]
              callee: MemberExpression[309,315]
                object: Identifier[309,310] name="s"
                property: Identifier[311,315] name="push"
              arguments: Literal[316,319] raw="/`/"
            expressions[1]: CallExpression[322,333]
              callee: MemberExpression[322,328]
                object: Identifier[322,323] name="s"
                property: Identifier[324,328] name="push"
              arguments: Literal[329,332] raw="/`/"
      body[1]: ReturnStatement[336,352]
        argument: MemberExpression[343,351]
          object: Identifier[343,344] name="s"
          property: Identifier[345,351] name="length"
  body[5]: ExpressionStatement[355,401]
    expression: CallExpression[355,400]
      callee: MemberExpression[355,366]
        object: Identifier[355,362] name="console"
        property: Identifier[363,366] name="log"
      arguments[0]: CallExpression[367,382]
        callee: Identifier[367,375] name="backtick"
        arguments[0]: Literal[376,377] value=0 raw="0"
        arguments[1]: ArrayExpression[379,381]
      arguments[1]: CallExpression[384,399]
        callee: Identifier[384,392] name="backtick"
        arguments[0]: Literal[393,394] value=1 raw="1"
        arguments[1]: ArrayExpression[396,398]
  body[6]: FunctionDeclaration[402,475]
    id: Identifier[411,426] name="conditionalBody"
    params[0]: Identifier[427,428] name="t"
    params[1]: Identifier[430,431] name="a"
    params[2]: Identifier[433,434] name="b"
    params[3]: Identifier[436,437] name="c"
    body: BlockStatement[439,475]
      body: IfStatement[442,473]
        test: Identifier[446,447] name="t"
        consequent: ExpressionStatement[449,473]
          expression: ConditionalExpression[449,472]
            test: CallExpression[449,456]
              callee: Identifier[449,450] name="a"
              arguments: Literal[451,455] raw="/'x/"
            consequent: CallExpression[459,466]
              callee: Identifier[459,460] name="b"
              arguments: Literal[461,465] raw="/'x/"
            alternate: CallExpression[469,472]
              callee: Identifier[469,470] name="c"
  body[7]: VariableDeclaration[476,492] kind="var"
    declarations: VariableDeclarator[480,491]
      id: Identifier[480,486] name="pushed"
      init: ArrayExpression[489,491]
  body[8]: FunctionDeclaration[493,561]
    id: Identifier[502,506] name="push"
    params: Identifier[507,512] name="value"
    body: BlockStatement[514,561]
      body[0]: ExpressionStatement[517,544]
        expression: CallExpression[517,543]
          callee: MemberExpression[517,528]
            object: Identifier[517,523] name="pushed"
            property: Identifier[524,528] name="push"
          arguments: CallExpression[529,542]
            callee: Identifier[529,535] name="String"
            arguments: Identifier[536,541] name="value"
      body[1]: ReturnStatement[546,559]
        argument: Identifier[553,558] name="value"
  body[9]: ExpressionStatement[562,599]
    expression: CallExpression[562,598]
      callee: Identifier[562,577] name="conditionalBody"
      arguments[0]: Literal[578,579] value=0 raw="0"
      arguments[1]: Identifier[581,585] name="push"
      arguments[2]: Identifier[587,591] name="push"
      arguments[3]: Identifier[593,597] name="push"
  body[10]: ExpressionStatement[600,637]
    expression: CallExpression[600,636]
      callee: Identifier[600,615] name="conditionalBody"
      arguments[0]: Literal[616,617] value=1 raw="1"
      arguments[1]: Identifier[619,623] name="push"
      arguments[2]: Identifier[625,629] name="push"
      arguments[3]: Identifier[631,635] name="push"
  body[11]: ExpressionStatement[638,665]
    expression: CallExpression[638,664]
      callee: MemberExpression[638,649]
        object: Identifier[638,645] name="console"
        property: Identifier[646,649] name="log"
      arguments: CallExpression[650,663]
        callee: MemberExpression[650,661]
          object: Identifier[650,656] name="pushed"
          property: Identifier[657,661] name="join"
```

## prints {"mode":"beautify"}: code

```
function sequenceBody(t, s) {
  if (t) s.push(/'/), s.push(/'/);
  return s.length;
}
console.log(sequenceBody(0, []), sequenceBody(1, []));
function doubleQuote(t, s) {
  if (t) s.push(/"/), s.push(/"/);
  return s.length;
}
console.log(doubleQuote(0, []), doubleQuote(1, []));
function backtick(t, s) {
  if (t) s.push(/`/), s.push(/`/);
  return s.length;
}
console.log(backtick(0, []), backtick(1, []));
function conditionalBody(t, a, b, c) {
  if (t) a(/'x/) ? b(/'x/) : c();
}
var pushed = [];
function push(value) {
  pushed.push(String(value));
  return value;
}
conditionalBody(0, push, push, push);
conditionalBody(1, push, push, push);
console.log(pushed.join());
```

## prints {"mode":"minify"}: code

```
function sequenceBody(t,s){if(t)s.push(/'/),s.push(/'/);return s.length}console.log(sequenceBody(0,[]),sequenceBody(1,[]));function doubleQuote(t,s){if(t)s.push(/"/),s.push(/"/);return s.length}console.log(doubleQuote(0,[]),doubleQuote(1,[]));function backtick(t,s){if(t)s.push(/`/),s.push(/`/);return s.length}console.log(backtick(0,[]),backtick(1,[]));function conditionalBody(t,a,b,c){if(t)a(/'x/)?b(/'x/):c()}var pushed=[];function push(value){pushed.push(String(value));return value}conditionalBody(0,push,push,push);conditionalBody(1,push,push,push);console.log(pushed.join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function sequenceBody(u,o){if(u)o.push(/'/),o.push(/'/);return o.length}console.log(sequenceBody(0,[]),sequenceBody(1,[]));function doubleQuote(u,o){if(u)o.push(/"/),o.push(/"/);return o.length}console.log(doubleQuote(0,[]),doubleQuote(1,[]));function backtick(u,o){if(u)o.push(/`/),o.push(/`/);return o.length}console.log(backtick(0,[]),backtick(1,[]));function conditionalBody(u,o,s,e){if(u)o(/'x/)?s(/'x/):e()}var pushed=[];function push(u){return pushed.push(String(u)),u}conditionalBody(0,push,push,push),conditionalBody(1,push,push,push),console.log(pushed.join());
```

## prints {"mode":"copy"}: code

```
function sequenceBody(t, s) {
	if (t) s.push(/'/), s.push(/'/);
	return s.length;
}
console.log(sequenceBody(0, []), sequenceBody(1, []));
function doubleQuote(t, s) {
	if (t) s.push(/"/), s.push(/"/);
	return s.length;
}
console.log(doubleQuote(0, []), doubleQuote(1, []));
function backtick(t, s) {
	if (t) s.push(/`/), s.push(/`/);
	return s.length;
}
console.log(backtick(0, []), backtick(1, []));
function conditionalBody(t, a, b, c) {
	if (t) a(/'x/) ? b(/'x/) : c();
}
var pushed = [];
function push(value) {
	pushed.push(String(value));
	return value;
}
conditionalBody(0, push, push, push);
conditionalBody(1, push, push, push);
console.log(pushed.join());

```
