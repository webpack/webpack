## tokenizes: tokens

```
function[0,8] name[9,11] ([11,12] name[12,13] )[13,14] {[15,16] return[18,24] name[25,27] ([27,28] num[28,29] ,[29,30] ([31,32] name[32,33] ,[33,34] name[35,36] )[36,37] )[37,38] ;[38,39] }[40,41] function[42,50] name[51,53] ([53,54] name[54,55] ,[55,56] name[57,58] )[58,59] {[60,61] return[63,69] name[70,71] ||[72,74] name[75,76] ;[76,77] }[78,79] function[80,88] name[89,91] ([91,92] name[92,93] )[93,94] {[95,96] return[98,104] name[105,107] ([107,108] num[108,109] ,[109,110] ([111,112] name[112,113] ,[113,114] name[115,116] )[116,117] )[117,118] ;[118,119] }[120,121] function[122,130] name[131,133] ([133,134] name[134,135] ,[135,136] name[137,138] )[138,139] {[140,141] return[143,149] name[150,151] ;[151,152] }[153,154] function[155,163] name[164,166] ([166,167] name[167,168] )[168,169] {[170,171] return[173,179] name[180,182] ([182,183] num[183,184] ,[184,185] ([186,187] num[187,188] ,[188,189] name[190,191] +/-[192,193] num[194,195] )[195,196] )[196,197] ;[197,198] }[199,200] function[201,209] name[210,212] ([212,213] name[213,214] ,[214,215] name[216,217] )[217,218] {[219,220] return[222,228] name[229,230] ||[231,233] name[234,235] *[236,237] num[238,239] ;[239,240] }[241,242] function[243,251] name[252,254] ([254,255] name[255,256] )[256,257] {[258,259] return[261,267] name[268,270] ([270,271] num[271,272] ,[272,273] ([274,275] name[275,276] ,[276,277] name[278,279] )[279,280] )[280,281] ;[281,282] }[283,284] function[285,293] name[294,296] ([296,297] name[297,298] ,[298,299] name[300,301] )[301,302] {[303,304] return[306,312] name[313,314] ||[315,317] name[318,319] ;[319,320] }[321,322] var[323,326] name[327,331] =[332,333] [[334,335] ][335,336] ;[336,337] function[338,346] name[347,350] ([350,351] )[351,352] {[353,354] name[356,360] .[360,361] name[361,365] ([365,366] name[366,375] .[375,376] name[376,382] +/-[383,384] string[385,388|386,387]=":" +/-[389,390] name[391,396] .[396,397] name[397,406] .[406,407] name[407,411] .[411,412] name[412,416] ([416,417] name[417,426] )[426,427] )[427,428] ;[428,429] }[430,431] function[432,440] name[441,442] ([442,443] )[443,444] {[445,446] return[448,454] num[455,456] ;[456,457] }[458,459] name[460,463] ([463,464] name[464,466] ([466,467] !/~[467,468] num[468,469] )[469,470] )[470,471] ;[471,472] name[473,476] ([476,477] name[477,479] ([479,480] !/~[480,481] num[481,482] )[482,483] )[483,484] ;[484,485] name[486,489] ([489,490] name[490,492] ([492,493] name[493,494] ([494,495] )[495,496] )[496,497] )[497,498] ;[498,499] name[500,503] ([503,504] name[504,506] ([506,507] name[507,508] ([508,509] )[509,510] )[510,511] )[511,512] ;[512,513] name[514,521] .[521,522] name[522,525] ([525,526] name[526,530] .[530,531] name[531,535] ([535,536] string[536,539|537,538]=" " )[539,540] )[540,541] ;[541,542] end=543
```

## parses: tree

```
Program[0,543] sourceType="module"
  body[0]: FunctionDeclaration[0,41]
    id: Identifier[9,11] name="h0"
    params: Identifier[12,13] name="q"
    body: BlockStatement[15,41]
      body: ReturnStatement[18,39]
        argument: CallExpression[25,38]
          callee: Identifier[25,27] name="h2"
          arguments[0]: Literal[28,29] value=0 raw="0"
          arguments[1]: SequenceExpression[32,36]
            expressions[0]: Identifier[32,33] name="q"
            expressions[1]: Identifier[35,36] name="q"
  body[1]: FunctionDeclaration[42,79]
    id: Identifier[51,53] name="h2"
    params[0]: Identifier[54,55] name="y"
    params[1]: Identifier[57,58] name="x"
    body: BlockStatement[60,79]
      body: ReturnStatement[63,77]
        argument: LogicalExpression[70,76] operator="||"
          left: Identifier[70,71] name="y"
          right: Identifier[75,76] name="x"
  body[2]: FunctionDeclaration[80,121]
    id: Identifier[89,91] name="k0"
    params: Identifier[92,93] name="q"
    body: BlockStatement[95,121]
      body: ReturnStatement[98,119]
        argument: CallExpression[105,118]
          callee: Identifier[105,107] name="k2"
          arguments[0]: Literal[108,109] value=0 raw="0"
          arguments[1]: SequenceExpression[112,116]
            expressions[0]: Identifier[112,113] name="q"
            expressions[1]: Identifier[115,116] name="q"
  body[3]: FunctionDeclaration[122,154]
    id: Identifier[131,133] name="k2"
    params[0]: Identifier[134,135] name="y"
    params[1]: Identifier[137,138] name="x"
    body: BlockStatement[140,154]
      body: ReturnStatement[143,152]
        argument: Identifier[150,151] name="x"
  body[4]: FunctionDeclaration[155,200]
    id: Identifier[164,166] name="m0"
    params: Identifier[167,168] name="q"
    body: BlockStatement[170,200]
      body: ReturnStatement[173,198]
        argument: CallExpression[180,197]
          callee: Identifier[180,182] name="m2"
          arguments[0]: Literal[183,184] value=0 raw="0"
          arguments[1]: SequenceExpression[187,195]
            expressions[0]: Literal[187,188] value=1 raw="1"
            expressions[1]: BinaryExpression[190,195] operator="+"
              left: Identifier[190,191] name="q"
              right: Literal[194,195] value=1 raw="1"
  body[5]: FunctionDeclaration[201,242]
    id: Identifier[210,212] name="m2"
    params[0]: Identifier[213,214] name="y"
    params[1]: Identifier[216,217] name="x"
    body: BlockStatement[219,242]
      body: ReturnStatement[222,240]
        argument: LogicalExpression[229,239] operator="||"
          left: Identifier[229,230] name="y"
          right: BinaryExpression[234,239] operator="*"
            left: Identifier[234,235] name="x"
            right: Literal[238,239] value=2 raw="2"
  body[6]: FunctionDeclaration[243,284]
    id: Identifier[252,254] name="n0"
    params: Identifier[255,256] name="q"
    body: BlockStatement[258,284]
      body: ReturnStatement[261,282]
        argument: CallExpression[268,281]
          callee: Identifier[268,270] name="n2"
          arguments[0]: Literal[271,272] value=0 raw="0"
          arguments[1]: SequenceExpression[275,279]
            expressions[0]: Identifier[275,276] name="q"
            expressions[1]: Identifier[278,279] name="q"
  body[7]: FunctionDeclaration[285,322]
    id: Identifier[294,296] name="n2"
    params[0]: Identifier[297,298] name="y"
    params[1]: Identifier[300,301] name="x"
    body: BlockStatement[303,322]
      body: ReturnStatement[306,320]
        argument: LogicalExpression[313,319] operator="||"
          left: Identifier[313,314] name="y"
          right: Identifier[318,319] name="x"
  body[8]: VariableDeclaration[323,337] kind="var"
    declarations: VariableDeclarator[327,336]
      id: Identifier[327,331] name="seen"
      init: ArrayExpression[334,336]
  body[9]: FunctionDeclaration[338,431]
    id: Identifier[347,350] name="log"
    body: BlockStatement[353,431]
      body: ExpressionStatement[356,429]
        expression: CallExpression[356,428]
          callee: MemberExpression[356,365]
            object: Identifier[356,360] name="seen"
            property: Identifier[361,365] name="push"
          arguments: BinaryExpression[366,427] operator="+"
            left: BinaryExpression[366,388] operator="+"
              left: MemberExpression[366,382]
                object: Identifier[366,375] name="arguments"
                property: Identifier[376,382] name="length"
              right: Literal[385,388] value=":" raw="\":\""
            right: CallExpression[391,427]
              callee: MemberExpression[391,416]
                object: MemberExpression[391,411]
                  object: MemberExpression[391,406]
                    object: Identifier[391,396] name="Array"
                    property: Identifier[397,406] name="prototype"
                  property: Identifier[407,411] name="join"
                property: Identifier[412,416] name="call"
              arguments: Identifier[417,426] name="arguments"
  body[10]: FunctionDeclaration[432,459]
    id: Identifier[441,442] name="a"
    body: BlockStatement[445,459]
      body: ReturnStatement[448,457]
        argument: Literal[455,456] value=3 raw="3"
  body[11]: ExpressionStatement[460,472]
    expression: CallExpression[460,471]
      callee: Identifier[460,463] name="log"
      arguments: CallExpression[464,470]
        callee: Identifier[464,466] name="h0"
        arguments: UnaryExpression[467,469] prefix operator="!"
          argument: Literal[468,469] value=0 raw="0"
  body[12]: ExpressionStatement[473,485]
    expression: CallExpression[473,484]
      callee: Identifier[473,476] name="log"
      arguments: CallExpression[477,483]
        callee: Identifier[477,479] name="k0"
        arguments: UnaryExpression[480,482] prefix operator="!"
          argument: Literal[481,482] value=0 raw="0"
  body[13]: ExpressionStatement[486,499]
    expression: CallExpression[486,498]
      callee: Identifier[486,489] name="log"
      arguments: CallExpression[490,497]
        callee: Identifier[490,492] name="m0"
        arguments: CallExpression[493,496]
          callee: Identifier[493,494] name="a"
  body[14]: ExpressionStatement[500,513]
    expression: CallExpression[500,512]
      callee: Identifier[500,503] name="log"
      arguments: CallExpression[504,511]
        callee: Identifier[504,506] name="n0"
        arguments: CallExpression[507,510]
          callee: Identifier[507,508] name="a"
  body[15]: ExpressionStatement[514,542]
    expression: CallExpression[514,541]
      callee: MemberExpression[514,525]
        object: Identifier[514,521] name="console"
        property: Identifier[522,525] name="log"
      arguments: CallExpression[526,540]
        callee: MemberExpression[526,535]
          object: Identifier[526,530] name="seen"
          property: Identifier[531,535] name="join"
        arguments: Literal[536,539] value=" " raw="\" \""
```

## prints {"mode":"beautify"}: code

```
function h0(q) {
  return h2(0, (q, q));
}
function h2(y, x) {
  return y || x;
}
function k0(q) {
  return k2(0, (q, q));
}
function k2(y, x) {
  return x;
}
function m0(q) {
  return m2(0, (1, q + 1));
}
function m2(y, x) {
  return y || x * 2;
}
function n0(q) {
  return n2(0, (q, q));
}
function n2(y, x) {
  return y || x;
}
var seen = [];
function log() {
  seen.push(arguments.length + ":" + Array.prototype.join.call(arguments));
}
function a() {
  return 3;
}
log(h0(!0));
log(k0(!0));
log(m0(a()));
log(n0(a()));
console.log(seen.join(" "));
```

## prints {"mode":"minify"}: code

```
function h0(q){return h2(0,(q,q))}function h2(y,x){return y||x}function k0(q){return k2(0,(q,q))}function k2(y,x){return x}function m0(q){return m2(0,(1,q+1))}function m2(y,x){return y||x*2}function n0(q){return n2(0,(q,q))}function n2(y,x){return y||x}var seen=[];function log(){seen.push(arguments.length+":"+Array.prototype.join.call(arguments))}function a(){return 3}log(h0(!0));log(k0(!0));log(m0(a()));log(n0(a()));console.log(seen.join(" "));
```

## prints {"mode":"minify","compress":{"passes":1},"mangle":false,"toplevel":true}: code

```
var seen=[];function log(){seen.push(arguments.length+":"+Array.prototype.join.call(arguments))}log(!0),log(function(){return!0}(0)),log(8),log(function(q){return q}(3)),console.log(seen.join(" "));
```

## prints {"mode":"minify","compress":{},"mangle":{},"toplevel":true}: code

```
var n=[];function r(){n.push(arguments.length+":"+Array.prototype.join.call(arguments))}r(!0),r(function(n,r){return r}(0,!0)),r(8),r(function(n){return n}(3)),console.log(n.join(" "));
```

## prints {"mode":"copy"}: code

```
function h0(q) {
	return h2(0, (q, q));
}
function h2(y, x) {
	return y || x;
}
function k0(q) {
	return k2(0, (q, q));
}
function k2(y, x) {
	return x;
}
function m0(q) {
	return m2(0, (1, q + 1));
}
function m2(y, x) {
	return y || x * 2;
}
function n0(q) {
	return n2(0, (q, q));
}
function n2(y, x) {
	return y || x;
}
var seen = [];
function log() {
	seen.push(arguments.length + ":" + Array.prototype.join.call(arguments));
}
function a() {
	return 3;
}
log(h0(!0));
log(k0(!0));
log(m0(a()));
log(n0(a()));
console.log(seen.join(" "));

```
