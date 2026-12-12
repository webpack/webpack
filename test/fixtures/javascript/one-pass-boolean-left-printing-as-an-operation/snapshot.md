## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[16,23] .[23,24] name[24,27] ([27,28] string[28,31|29,30]="g" )[31,32] ;[32,33] return[35,41] num[42,43] ;[43,44] }[45,46] function[47,55] name[56,57] ([57,58] name[58,59] )[59,60] {[61,62] return[64,70] name[71,72] .[72,73] name[73,79] +/-[80,81] num[82,83] ;[83,84] }[85,86] function[87,95] name[96,99] ([99,100] name[100,101] ,[101,102] name[103,104] )[104,105] {[106,107] return[109,115] ([116,117] ([117,118] ([118,119] )[119,120] =>[121,123] name[124,125] +/-[126,127] name[128,129] )[129,130] ([130,131] )[131,132] ||[133,135] false[136,141] )[141,142] &&[143,145] name[146,147] ([147,148] )[148,149] ;[149,150] }[151,152] function[153,161] name[162,166] ([166,167] name[167,168] ,[168,169] name[170,171] )[171,172] {[173,174] return[176,182] ([183,184] ([184,185] ([185,186] )[186,187] =>[188,190] name[191,192] </>/<=/>=[193,194] name[195,196] )[196,197] ([197,198] )[198,199] ||[200,202] false[203,208] )[208,209] &&[210,212] name[213,214] ([214,215] )[215,216] ;[216,217] }[218,219] function[220,228] name[229,233] ([233,234] name[234,235] ,[235,236] name[237,238] )[238,239] {[240,241] return[243,249] ([250,251] ([251,252] ([252,253] )[253,254] =>[255,257] name[258,259] &&[260,262] name[263,264] )[264,265] ([265,266] )[266,267] ||[268,270] false[271,276] )[276,277] &&[278,280] name[281,282] ([282,283] )[283,284] ;[284,285] }[286,287] function[288,296] name[297,301] ([301,302] name[302,303] ,[303,304] name[305,306] )[306,307] {[308,309] return[311,317] ([318,319] ([319,320] function[320,328] ([329,330] )[330,331] {[332,333] return[336,342] name[343,344] |[345,346] name[347,348] ;[348,349] }[351,352] )[352,353] ([353,354] )[354,355] ||[356,358] false[359,364] )[364,365] &&[366,368] name[369,370] ([370,371] )[371,372] ;[372,373] }[374,375] function[376,384] name[385,389] ([389,390] name[390,391] ,[391,392] name[393,394] )[394,395] {[396,397] var[399,402] name[403,404] =[405,406] name[407,408] +/-[409,410] name[411,412] ;[412,413] return[415,421] ([422,423] name[423,424] ||[425,427] false[428,433] )[433,434] &&[435,437] name[438,439] ([439,440] )[440,441] ;[441,442] }[443,444] function[445,453] name[454,460] ([460,461] )[461,462] {[463,464] return[466,472] ([473,474] name[474,475] ([475,476] string[476,481|477,480]="a\"b" )[481,482] ||[483,485] false[486,491] )[491,492] &&[493,495] name[496,497] ([497,498] )[498,499] ;[499,500] }[501,502] function[503,511] name[512,518] ([518,519] name[519,520] )[520,521] {[522,523] return[525,531] ([532,533] ([533,534] ([534,535] )[535,536] =>[537,539] name[540,541] ([541,542] string[542,545|543,544]="x" )[545,546] +/-[547,548] name[549,550] ([550,551] string[551,554|552,553]="y" )[554,555] )[555,556] ([556,557] )[557,558] ||[559,561] false[562,567] )[567,568] &&[569,571] name[572,573] ([573,574] )[574,575] ;[575,576] }[577,578] name[579,586] .[586,587] name[587,590] ([590,591] name[591,594] ([594,595] num[595,596] ,[596,597] +/-[598,599] num[599,600] )[600,601] ,[601,602] name[603,607] ([607,608] num[608,609] ,[609,610] num[611,612] )[612,613] ,[613,614] name[615,619] ([619,620] num[620,621] ,[621,622] num[623,624] )[624,625] ,[625,626] name[627,631] ([631,632] num[632,633] ,[633,634] num[635,636] )[636,637] ,[637,638] name[639,643] ([643,644] num[644,645] ,[645,646] +/-[647,648] num[648,649] )[649,650] )[650,651] ;[651,652] name[653,660] .[660,661] name[661,664] ([664,665] name[665,671] ([671,672] )[672,673] ,[673,674] name[675,681] ([681,682] function[682,690] ([691,692] name[692,693] )[693,694] {[695,696] return[697,703] name[704,705] .[705,706] name[706,712] +/-[713,714] num[715,716] ;[716,717] }[718,719] )[719,720] )[720,721] ;[721,722] end=723
```

## parses: tree

```
Program[0,723] sourceType="module"
  body[0]: FunctionDeclaration[0,46]
    id: Identifier[9,10] name="g"
    body: BlockStatement[13,46]
      body[0]: ExpressionStatement[16,33]
        expression: CallExpression[16,32]
          callee: MemberExpression[16,27]
            object: Identifier[16,23] name="console"
            property: Identifier[24,27] name="log"
          arguments: Literal[28,31] value="g" raw="\"g\""
      body[1]: ReturnStatement[35,44]
        argument: Literal[42,43] value=1 raw="1"
  body[1]: FunctionDeclaration[47,86]
    id: Identifier[56,57] name="h"
    params: Identifier[58,59] name="s"
    body: BlockStatement[61,86]
      body: ReturnStatement[64,84]
        argument: BinaryExpression[71,83] operator="-"
          left: MemberExpression[71,79]
            object: Identifier[71,72] name="s"
            property: Identifier[73,79] name="length"
          right: Literal[82,83] value=1 raw="1"
  body[2]: FunctionDeclaration[87,152]
    id: Identifier[96,99] name="sum"
    params[0]: Identifier[100,101] name="a"
    params[1]: Identifier[103,104] name="b"
    body: BlockStatement[106,152]
      body: ReturnStatement[109,150]
        argument: LogicalExpression[116,149] operator="&&"
          left: LogicalExpression[117,141] operator="||"
            left: CallExpression[117,132]
              callee: ArrowFunctionExpression[118,129] expression
                body: BinaryExpression[124,129] operator="+"
                  left: Identifier[124,125] name="a"
                  right: Identifier[128,129] name="b"
            right: Literal[136,141] value=false raw="false"
          right: CallExpression[146,149]
            callee: Identifier[146,147] name="g"
  body[3]: FunctionDeclaration[153,219]
    id: Identifier[162,166] name="less"
    params[0]: Identifier[167,168] name="a"
    params[1]: Identifier[170,171] name="b"
    body: BlockStatement[173,219]
      body: ReturnStatement[176,217]
        argument: LogicalExpression[183,216] operator="&&"
          left: LogicalExpression[184,208] operator="||"
            left: CallExpression[184,199]
              callee: ArrowFunctionExpression[185,196] expression
                body: BinaryExpression[191,196] operator="<"
                  left: Identifier[191,192] name="a"
                  right: Identifier[195,196] name="b"
            right: Literal[203,208] value=false raw="false"
          right: CallExpression[213,216]
            callee: Identifier[213,214] name="g"
  body[4]: FunctionDeclaration[220,287]
    id: Identifier[229,233] name="both"
    params[0]: Identifier[234,235] name="a"
    params[1]: Identifier[237,238] name="b"
    body: BlockStatement[240,287]
      body: ReturnStatement[243,285]
        argument: LogicalExpression[250,284] operator="&&"
          left: LogicalExpression[251,276] operator="||"
            left: CallExpression[251,267]
              callee: ArrowFunctionExpression[252,264] expression
                body: LogicalExpression[258,264] operator="&&"
                  left: Identifier[258,259] name="a"
                  right: Identifier[263,264] name="b"
            right: Literal[271,276] value=false raw="false"
          right: CallExpression[281,284]
            callee: Identifier[281,282] name="g"
  body[5]: FunctionDeclaration[288,375]
    id: Identifier[297,301] name="bits"
    params[0]: Identifier[302,303] name="a"
    params[1]: Identifier[305,306] name="b"
    body: BlockStatement[308,375]
      body: ReturnStatement[311,373]
        argument: LogicalExpression[318,372] operator="&&"
          left: LogicalExpression[319,364] operator="||"
            left: CallExpression[319,355]
              callee: FunctionExpression[320,352]
                body: BlockStatement[332,352]
                  body: ReturnStatement[336,349]
                    argument: BinaryExpression[343,348] operator="|"
                      left: Identifier[343,344] name="a"
                      right: Identifier[347,348] name="b"
            right: Literal[359,364] value=false raw="false"
          right: CallExpression[369,372]
            callee: Identifier[369,370] name="g"
  body[6]: FunctionDeclaration[376,444]
    id: Identifier[385,389] name="held"
    params[0]: Identifier[390,391] name="a"
    params[1]: Identifier[393,394] name="b"
    body: BlockStatement[396,444]
      body[0]: VariableDeclaration[399,413] kind="var"
        declarations: VariableDeclarator[403,412]
          id: Identifier[403,404] name="t"
          init: BinaryExpression[407,412] operator="+"
            left: Identifier[407,408] name="a"
            right: Identifier[411,412] name="b"
      body[1]: ReturnStatement[415,442]
        argument: LogicalExpression[422,441] operator="&&"
          left: LogicalExpression[423,433] operator="||"
            left: Identifier[423,424] name="t"
            right: Literal[428,433] value=false raw="false"
          right: CallExpression[438,441]
            callee: Identifier[438,439] name="g"
  body[7]: FunctionDeclaration[445,502]
    id: Identifier[454,460] name="quoted"
    body: BlockStatement[463,502]
      body: ReturnStatement[466,500]
        argument: LogicalExpression[473,499] operator="&&"
          left: LogicalExpression[474,491] operator="||"
            left: CallExpression[474,482]
              callee: Identifier[474,475] name="h"
              arguments: Literal[476,481] value="a\"b" raw="'a\"b'"
            right: Literal[486,491] value=false raw="false"
          right: CallExpression[496,499]
            callee: Identifier[496,497] name="g"
  body[8]: FunctionDeclaration[503,578]
    id: Identifier[512,518] name="joined"
    params: Identifier[519,520] name="a"
    body: BlockStatement[522,578]
      body: ReturnStatement[525,576]
        argument: LogicalExpression[532,575] operator="&&"
          left: LogicalExpression[533,567] operator="||"
            left: CallExpression[533,558]
              callee: ArrowFunctionExpression[534,555] expression
                body: BinaryExpression[540,555] operator="+"
                  left: CallExpression[540,546]
                    callee: Identifier[540,541] name="a"
                    arguments: Literal[542,545] value="x" raw="\"x\""
                  right: CallExpression[549,555]
                    callee: Identifier[549,550] name="a"
                    arguments: Literal[551,554] value="y" raw="\"y\""
            right: Literal[562,567] value=false raw="false"
          right: CallExpression[572,575]
            callee: Identifier[572,573] name="g"
  body[9]: ExpressionStatement[579,652]
    expression: CallExpression[579,651]
      callee: MemberExpression[579,590]
        object: Identifier[579,586] name="console"
        property: Identifier[587,590] name="log"
      arguments[0]: CallExpression[591,601]
        callee: Identifier[591,594] name="sum"
        arguments[0]: Literal[595,596] value=2 raw="2"
        arguments[1]: UnaryExpression[598,600] prefix operator="-"
          argument: Literal[599,600] value=2 raw="2"
      arguments[1]: CallExpression[603,613]
        callee: Identifier[603,607] name="less"
        arguments[0]: Literal[608,609] value=2 raw="2"
        arguments[1]: Literal[611,612] value=1 raw="1"
      arguments[2]: CallExpression[615,625]
        callee: Identifier[615,619] name="both"
        arguments[0]: Literal[620,621] value=1 raw="1"
        arguments[1]: Literal[623,624] value=0 raw="0"
      arguments[3]: CallExpression[627,637]
        callee: Identifier[627,631] name="bits"
        arguments[0]: Literal[632,633] value=0 raw="0"
        arguments[1]: Literal[635,636] value=0 raw="0"
      arguments[4]: CallExpression[639,650]
        callee: Identifier[639,643] name="held"
        arguments[0]: Literal[644,645] value=2 raw="2"
        arguments[1]: UnaryExpression[647,649] prefix operator="-"
          argument: Literal[648,649] value=2 raw="2"
  body[10]: ExpressionStatement[653,722]
    expression: CallExpression[653,721]
      callee: MemberExpression[653,664]
        object: Identifier[653,660] name="console"
        property: Identifier[661,664] name="log"
      arguments[0]: CallExpression[665,673]
        callee: Identifier[665,671] name="quoted"
      arguments[1]: CallExpression[675,720]
        callee: Identifier[675,681] name="joined"
        arguments: FunctionExpression[682,719]
          params: Identifier[692,693] name="s"
          body: BlockStatement[695,719]
            body: ReturnStatement[697,717]
              argument: BinaryExpression[704,716] operator="-"
                left: MemberExpression[704,712]
                  object: Identifier[704,705] name="s"
                  property: Identifier[706,712] name="length"
                right: Literal[715,716] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function g() {
  console.log("g");
  return 1;
}
function h(s) {
  return s.length - 1;
}
function sum(a, b) {
  return ((() => a + b)() || false) && g();
}
function less(a, b) {
  return ((() => a < b)() || false) && g();
}
function both(a, b) {
  return ((() => a && b)() || false) && g();
}
function bits(a, b) {
  return (
        function() {
          return a | b;
        }() || false
      ) &&
    g();
}
function held(a, b) {
  var t = a + b;
  return (t || false) && g();
}
function quoted() {
  return (h('a"b') || false) && g();
}
function joined(a) {
  return ((() => a("x") + a("y"))() || false) && g();
}
console.log(sum(2, -2), less(2, 1), both(1, 0), bits(0, 0), held(2, -2));
console.log(
  quoted(),
  joined(
    function(s) {
      return s.length - 1;
    }
  )
);
```

## prints {"mode":"minify"}: code

```
function g(){console.log("g");return 1}function h(s){return s.length-1}function sum(a,b){return((()=>a+b)()||false)&&g()}function less(a,b){return((()=>a<b)()||false)&&g()}function both(a,b){return((()=>a&&b)()||false)&&g()}function bits(a,b){return(function(){return a|b}()||false)&&g()}function held(a,b){var t=a+b;return(t||false)&&g()}function quoted(){return(h('a"b')||false)&&g()}function joined(a){return((()=>a("x")+a("y"))()||false)&&g()}console.log(sum(2,-2),less(2,1),both(1,0),bits(0,0),held(2,-2));console.log(quoted(),joined(function(s){return s.length-1}));
```

## prints {"mode":"minify","compress":{"unsafe":true},"mangle":false}: code

```
function g(){return console.log("g"),1}function h(s){return s.length-1}function sum(a,b){return!!(a+b)&&g()}function less(a,b){return!!(a<b)&&g()}function both(a,b){return!!(a&&b)&&g()}function bits(a,b){return!!(a|b)&&g()}function held(a,b){return!!(a+b)&&g()}function quoted(){return!!h('a"b')&&g()}function joined(a){return!!(a("x")+a("y"))&&g()}console.log(sum(2,-2),less(2,1),both(1,0),bits(0,0),held(2,-2)),console.log(quoted(),joined(function(s){return s.length-1}));
```

## prints {"mode":"minify","compress":{"unsafe":true,"toplevel":true},"mangle":{"toplevel":true}}: code

```
function n(){return console.log("g"),1}console.log(function(e){return!!(2+e)&&n()}(-2),!1,!1,!1,function(e){return!!(2+e)&&n()}(-2)),console.log(!!('a"b'.length-1)&&n(),function(t){return!!(t("x")+t("y"))&&n()}(function(n){return n.length-1}));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function g(){return console.log("g"),1}function h(s){return s.length-1}function sum(a,b){return!!(a+b)&&g()}function less(a,b){return!!(a<b)&&g()}function both(a,b){return!!(a&&b)&&g()}function bits(a,b){return!!(a|b)&&g()}function held(a,b){return!!(a+b)&&g()}function quoted(){return!!h('a"b')&&g()}function joined(a){return!!(a("x")+a("y"))&&g()}console.log(sum(2,-2),less(2,1),both(1,0),bits(0,0),held(2,-2)),console.log(quoted(),joined(function(s){return s.length-1}));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
function n(){return console.log("g"),1}console.log(function(e){return!!(2+e)&&n()}(-2),!1,!1,!1,function(e){return!!(2+e)&&n()}(-2)),console.log(!!('a"b'.length-1)&&n(),function(t){return!!(t("x")+t("y"))&&n()}(function(n){return n.length-1}));
```

## prints {"mode":"copy"}: code

```
function g() {
	console.log("g");
	return 1;
}
function h(s) {
	return s.length - 1;
}
function sum(a, b) {
	return ((() => a + b)() || false) && g();
}
function less(a, b) {
	return ((() => a < b)() || false) && g();
}
function both(a, b) {
	return ((() => a && b)() || false) && g();
}
function bits(a, b) {
	return ((function () {
		return a | b;
	})() || false) && g();
}
function held(a, b) {
	var t = a + b;
	return (t || false) && g();
}
function quoted() {
	return (h('a"b') || false) && g();
}
function joined(a) {
	return ((() => a("x") + a("y"))() || false) && g();
}
console.log(sum(2, -2), less(2, 1), both(1, 0), bits(0, 0), held(2, -2));
console.log(quoted(), joined(function (s) { return s.length - 1; }));

```
