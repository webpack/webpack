## tokenizes: tokens

```
comment[0,73|2,73|0,2]// comment[74,145|76,145|74,76]// name[146,151] function[152,160] *[160,161] name[162,163] ([163,164] name[164,165] )[165,166] {[167,168] return[169,175] ([176,177] ([177,178] )[178,179] =>[180,182] {[183,184] }[184,185] )[185,186] ([186,187] name[187,188] )[188,189] ;[189,190] }[191,192] name[193,198] function[199,207] *[207,208] name[209,210] ([210,211] name[211,212] )[212,213] {[214,215] if[216,218] ([219,220] name[220,221] )[221,222] return[223,229] ([230,231] ([231,232] )[232,233] =>[234,236] {[237,238] }[238,239] )[239,240] ([240,241] name[241,242] )[242,243] ;[243,244] name[245,249] ([249,250] string[250,253|251,252]="b" )[253,254] ;[254,255] }[256,257] name[258,263] function[264,272] *[272,273] name[274,275] ([275,276] name[276,277] )[277,278] {[279,280] name[281,285] ([285,286] string[286,289|287,288]="c" )[289,290] ;[290,291] return[292,298] ([299,300] ([300,301] )[301,302] =>[303,305] {[306,307] }[307,308] )[308,309] ([309,310] name[310,311] )[311,312] ;[312,313] }[314,315] name[316,321] function[322,330] name[331,332] ([332,333] name[333,334] )[334,335] {[336,337] return[338,344] ([345,346] ([346,347] )[347,348] =>[349,351] {[352,353] }[353,354] )[354,355] ([355,356] name[356,357] )[357,358] ;[358,359] }[360,361] var[362,365] name[366,369] =[370,371] [[372,373] ][373,374] ;[374,375] function[376,384] name[385,389] ([389,390] name[390,391] )[391,392] {[393,394] name[395,398] .[398,399] name[399,403] ([403,404] name[404,405] )[405,406] ;[406,407] }[408,409] [[410,411] name[411,412] ,[412,413] name[414,415] ,[415,416] name[417,418] ,[418,419] name[420,421] ][421,422] .[422,423] name[423,430] ([430,431] function[431,439] ([440,441] name[441,442] )[442,443] {[444,445] var[447,450] name[451,456] =[457,458] [[459,460] ][460,461] ;[461,462] var[464,467] name[468,470] =[471,472] name[473,474] ([474,475] num[475,476] )[476,477] ;[477,478] ([480,481] name[481,483] .[483,484] name[484,488] ?[489,490] name[491,493] .[493,494] name[494,498] ([498,499] )[499,500] :[501,502] name[503,505] )[505,506] .[506,507] name[507,511] ([511,512] function[512,520] ([521,522] )[522,523] {[524,525] name[526,531] .[531,532] name[532,536] ([536,537] string[537,543|538,542]="done" )[543,544] ;[544,545] }[546,547] )[547,548] ;[548,549] name[551,558] .[558,559] name[559,566] ([566,567] )[567,568] .[571,572] name[572,576] ([576,577] function[577,585] ([586,587] )[587,588] {[589,590] name[591,596] .[596,597] name[597,601] ([601,602] string[602,606|603,605]="t1" )[606,607] ;[607,608] }[609,610] )[610,611] .[614,615] name[615,619] ([619,620] function[620,628] ([629,630] )[630,631] {[632,633] name[634,639] .[639,640] name[640,644] ([644,645] string[645,649|646,648]="t2" )[649,650] ;[650,651] }[652,653] )[653,654] .[657,658] name[658,662] ([662,663] function[663,671] ([672,673] )[673,674] {[675,676] name[677,684] .[684,685] name[685,688] ([688,689] name[689,694] .[694,695] name[695,699] ([699,700] )[700,701] )[701,702] ;[702,703] }[704,705] )[705,706] ;[706,707] }[708,709] )[709,710] ;[710,711] end=712
```

## parses: tree

```
Program[0,712] sourceType="module"
  body[0]: FunctionDeclaration[146,192] generator async
    id: Identifier[162,163] name="a"
    params: Identifier[164,165] name="x"
    body: BlockStatement[167,192]
      body: ReturnStatement[169,190]
        argument: CallExpression[176,189]
          callee: ArrowFunctionExpression[177,185]
            body: BlockStatement[183,185]
          arguments: Identifier[187,188] name="x"
  body[1]: FunctionDeclaration[193,257] generator async
    id: Identifier[209,210] name="b"
    params: Identifier[211,212] name="x"
    body: BlockStatement[214,257]
      body[0]: IfStatement[216,244]
        test: Identifier[220,221] name="x"
        consequent: ReturnStatement[223,244]
          argument: CallExpression[230,243]
            callee: ArrowFunctionExpression[231,239]
              body: BlockStatement[237,239]
            arguments: Identifier[241,242] name="x"
      body[1]: ExpressionStatement[245,255]
        expression: CallExpression[245,254]
          callee: Identifier[245,249] name="note"
          arguments: Literal[250,253] value="b" raw="\"b\""
  body[2]: FunctionDeclaration[258,315] generator async
    id: Identifier[274,275] name="c"
    params: Identifier[276,277] name="x"
    body: BlockStatement[279,315]
      body[0]: ExpressionStatement[281,291]
        expression: CallExpression[281,290]
          callee: Identifier[281,285] name="note"
          arguments: Literal[286,289] value="c" raw="\"c\""
      body[1]: ReturnStatement[292,313]
        argument: CallExpression[299,312]
          callee: ArrowFunctionExpression[300,308]
            body: BlockStatement[306,308]
          arguments: Identifier[310,311] name="x"
  body[3]: FunctionDeclaration[316,361] async
    id: Identifier[331,332] name="d"
    params: Identifier[333,334] name="x"
    body: BlockStatement[336,361]
      body: ReturnStatement[338,359]
        argument: CallExpression[345,358]
          callee: ArrowFunctionExpression[346,354]
            body: BlockStatement[352,354]
          arguments: Identifier[356,357] name="x"
  body[4]: VariableDeclaration[362,375] kind="var"
    declarations: VariableDeclarator[366,374]
      id: Identifier[366,369] name="log"
      init: ArrayExpression[372,374]
  body[5]: FunctionDeclaration[376,409]
    id: Identifier[385,389] name="note"
    params: Identifier[390,391] name="s"
    body: BlockStatement[393,409]
      body: ExpressionStatement[395,407]
        expression: CallExpression[395,406]
          callee: MemberExpression[395,403]
            object: Identifier[395,398] name="log"
            property: Identifier[399,403] name="push"
          arguments: Identifier[404,405] name="s"
  body[6]: ExpressionStatement[410,711]
    expression: CallExpression[410,710]
      callee: MemberExpression[410,430]
        object: ArrayExpression[410,422]
          elements[0]: Identifier[411,412] name="a"
          elements[1]: Identifier[414,415] name="b"
          elements[2]: Identifier[417,418] name="c"
          elements[3]: Identifier[420,421] name="d"
        property: Identifier[423,430] name="forEach"
      arguments: FunctionExpression[431,709]
        params: Identifier[441,442] name="f"
        body: BlockStatement[444,709]
          body[0]: VariableDeclaration[447,462] kind="var"
            declarations: VariableDeclarator[451,461]
              id: Identifier[451,456] name="order"
              init: ArrayExpression[459,461]
          body[1]: VariableDeclaration[464,478] kind="var"
            declarations: VariableDeclarator[468,477]
              id: Identifier[468,470] name="it"
              init: CallExpression[473,477]
                callee: Identifier[473,474] name="f"
                arguments: Literal[475,476] value=1 raw="1"
          body[2]: ExpressionStatement[480,549]
            expression: CallExpression[480,548]
              callee: MemberExpression[480,511]
                object: ConditionalExpression[481,505]
                  test: MemberExpression[481,488]
                    object: Identifier[481,483] name="it"
                    property: Identifier[484,488] name="next"
                  consequent: CallExpression[491,500]
                    callee: MemberExpression[491,498]
                      object: Identifier[491,493] name="it"
                      property: Identifier[494,498] name="next"
                  alternate: Identifier[503,505] name="it"
                property: Identifier[507,511] name="then"
              arguments: FunctionExpression[512,547]
                body: BlockStatement[524,547]
                  body: ExpressionStatement[526,545]
                    expression: CallExpression[526,544]
                      callee: MemberExpression[526,536]
                        object: Identifier[526,531] name="order"
                        property: Identifier[532,536] name="push"
                      arguments: Literal[537,543] value="done" raw="\"done\""
          body[3]: ExpressionStatement[551,707]
            expression: CallExpression[551,706]
              callee: MemberExpression[551,662]
                object: CallExpression[551,654]
                  callee: MemberExpression[551,619]
                    object: CallExpression[551,611]
                      callee: MemberExpression[551,576]
                        object: CallExpression[551,568]
                          callee: MemberExpression[551,566]
                            object: Identifier[551,558] name="Promise"
                            property: Identifier[559,566] name="resolve"
                        property: Identifier[572,576] name="then"
                      arguments: FunctionExpression[577,610]
                        body: BlockStatement[589,610]
                          body: ExpressionStatement[591,608]
                            expression: CallExpression[591,607]
                              callee: MemberExpression[591,601]
                                object: Identifier[591,596] name="order"
                                property: Identifier[597,601] name="push"
                              arguments: Literal[602,606] value="t1" raw="\"t1\""
                    property: Identifier[615,619] name="then"
                  arguments: FunctionExpression[620,653]
                    body: BlockStatement[632,653]
                      body: ExpressionStatement[634,651]
                        expression: CallExpression[634,650]
                          callee: MemberExpression[634,644]
                            object: Identifier[634,639] name="order"
                            property: Identifier[640,644] name="push"
                          arguments: Literal[645,649] value="t2" raw="\"t2\""
                property: Identifier[658,662] name="then"
              arguments: FunctionExpression[663,705]
                body: BlockStatement[675,705]
                  body: ExpressionStatement[677,703]
                    expression: CallExpression[677,702]
                      callee: MemberExpression[677,688]
                        object: Identifier[677,684] name="console"
                        property: Identifier[685,688] name="log"
                      arguments: CallExpression[689,701]
                        callee: MemberExpression[689,699]
                          object: Identifier[689,694] name="order"
                          property: Identifier[695,699] name="join"
```

## prints {"mode":"beautify"}: code

```
async function* a(x) {
  return (() => {})(x);
}
async function* b(x) {
  if (x) return (() => {})(x);
  note("b");
}
async function* c(x) {
  note("c");
  return (() => {})(x);
}
async function d(x) {
  return (() => {})(x);
}
var log = [];
function note(s) {
  log.push(s);
}
[a, b, c, d].forEach(
  function(f) {
    var order = [];
    var it = f(1);
    (it.next ? it.next() : it).then(
      function() {
        order.push("done");
      }
    );
    Promise.resolve().then(
      function() {
        order.push("t1");
      }
    )
      .then(
      function() {
        order.push("t2");
      }
    )
      .then(
      function() {
        console.log(order.join());
      }
    );
  }
);
```

## prints {"mode":"minify"}: code

```
async function*a(x){return(()=>{})(x)}async function*b(x){if(x)return(()=>{})(x);note("b")}async function*c(x){note("c");return(()=>{})(x)}async function d(x){return(()=>{})(x)}var log=[];function note(s){log.push(s)}[a,b,c,d].forEach(function(f){var order=[];var it=f(1);(it.next?it.next():it).then(function(){order.push("done")});Promise.resolve().then(function(){order.push("t1")}).then(function(){order.push("t2")}).then(function(){console.log(order.join())})});
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
async function*a(x){return void 0}async function*b(x){if(x)return void 0;note("b")}async function*c(x){return note("c"),void 0}async function d(x){}var log=[];function note(s){log.push(s)}[a,b,c,d].forEach(function(f){var order=[],it=f(1);(it.next?it.next():it).then(function(){order.push("done")}),Promise.resolve().then(function(){order.push("t1")}).then(function(){order.push("t2")}).then(function(){console.log(order.join())})});
```

## prints {"mode":"copy"}: code

```
// An async generator awaits what it returns, `undefined` too, a tick its
// `return;` or end takes not: the order below logs `t1` before `done`.
async function* a(x) { return (() => {})(x); }
async function* b(x) { if (x) return (() => {})(x); note("b"); }
async function* c(x) { note("c"); return (() => {})(x); }
async function d(x) { return (() => {})(x); }
var log = [];
function note(s) { log.push(s); }
[a, b, c, d].forEach(function (f) {
	var order = [];
	var it = f(1);
	(it.next ? it.next() : it).then(function () { order.push("done"); });
	Promise.resolve()
		.then(function () { order.push("t1"); })
		.then(function () { order.push("t2"); })
		.then(function () { console.log(order.join()); });
});

```
