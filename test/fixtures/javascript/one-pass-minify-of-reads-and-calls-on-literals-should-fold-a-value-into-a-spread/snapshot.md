## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,24] ([24,25] )[25,26] {[27,28] var[29,32] name[33,34] =[35,36] {[37,38] name[39,42] name[43,44] ([44,45] )[45,46] {[47,48] name[49,52] .[52,53] name[53,57] ([57,58] string[58,66|59,65]="getter" )[66,67] ;[67,68] return[69,75] num[76,77] ;[77,78] }[79,80] }[81,82] ;[82,83] return[84,90] ([91,92] {[92,93] ...[94,97] name[97,98] }[99,100] )[100,101] .[101,102] name[102,103] ;[103,104] }[105,106] function[107,115] name[116,117] ([117,118] )[118,119] {[120,121] var[122,125] name[126,131] =[132,133] [[134,135] name[135,138] .[138,139] name[139,143] ([143,144] num[144,145] )[145,146] ,[146,147] name[148,151] .[151,152] name[152,156] ([156,157] num[157,158] )[158,159] ][159,160] ;[160,161] return[162,168] [[169,170] num[170,171] ,[171,172] ...[173,176] name[176,181] ][181,182] ;[182,183] }[184,185] function[186,194] name[195,196] ([196,197] )[197,198] {[199,200] var[201,204] name[205,209] =[210,211] {[212,213] name[214,215] :[215,216] name[217,220] .[220,221] name[221,225] ([225,226] string[226,229|227,228]="x" )[229,230] }[231,232] ;[232,233] return[234,240] {[241,242] name[243,244] :[244,245] num[246,247] ,[247,248] ...[249,252] name[252,256] }[257,258] ;[258,259] }[260,261] function[262,270] name[271,272] ([272,273] )[273,274] {[275,276] var[277,280] name[281,285] =[286,287] {[288,289] name[290,291] :[291,292] name[293,296] .[296,297] name[297,301] ([301,302] string[302,305|303,304]="k" )[305,306] }[307,308] ;[308,309] return[310,316] {[317,318] name[319,320] :[320,321] name[322,325] .[325,326] name[326,330] ([330,331] string[331,334|332,333]="y" )[334,335] ,[335,336] ...[337,340] name[340,344] }[345,346] ;[346,347] }[348,349] function[350,358] name[359,360] ([360,361] )[361,362] {[363,364] var[365,368] name[369,374] =[375,376] [[377,378] name[378,381] .[381,382] name[382,386] ([386,387] num[387,388] )[388,389] ][389,390] ;[390,391] return[392,398] name[399,403] .[403,404] name[404,407] ([407,408] ...[408,411] name[411,416] )[416,417] ;[417,418] }[419,420] function[421,429] name[430,431] ([431,432] name[432,438] )[438,439] {[440,441] var[442,445] name[446,451] =[452,453] {[454,455] name[456,457] :[457,458] name[459,462] .[462,463] name[463,467] ([467,468] string[468,475|469,474]="after" )[475,476] }[477,478] ;[478,479] return[480,486] {[487,488] ...[489,492] name[492,498] ,[498,499] ...[500,503] name[503,508] }[509,510] ;[510,511] }[512,513] name[514,521] .[521,522] name[522,525] ([525,526] name[526,527] ([527,528] )[528,529] ,[529,530] name[531,532] ([532,533] )[533,534] .[534,535] name[535,539] ([539,540] )[540,541] ,[541,542] name[543,547] .[547,548] name[548,557] ([557,558] name[558,559] ([559,560] )[560,561] )[561,562] ,[562,563] name[564,568] .[568,569] name[569,578] ([578,579] name[579,580] ([580,581] )[581,582] )[582,583] ,[583,584] name[585,586] ([586,587] )[587,588] ,[588,589] name[590,594] .[594,595] name[595,604] ([604,605] name[605,606] ([606,607] {[607,608] name[609,612] name[613,614] ([614,615] )[615,616] {[617,618] name[619,622] .[622,623] name[623,627] ([627,628] string[628,631|629,630]="z" )[631,632] ;[632,633] return[634,640] num[641,642] ;[642,643] }[644,645] }[646,647] )[647,648] )[648,649] ,[649,650] name[651,654] .[654,655] name[655,659] ([659,660] )[660,661] )[661,662] ;[662,663] end=664
```

## parses: tree

```
Program[0,664] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,106]
    id: Identifier[23,24] name="f"
    body: BlockStatement[27,106]
      body[0]: VariableDeclaration[29,83] kind="var"
        declarations: VariableDeclarator[33,82]
          id: Identifier[33,34] name="a"
          init: ObjectExpression[37,82]
            properties: Property[39,80] kind="get"
              key: Identifier[43,44] name="b"
              value: FunctionExpression[44,80]
                body: BlockStatement[47,80]
                  body[0]: ExpressionStatement[49,68]
                    expression: CallExpression[49,67]
                      callee: MemberExpression[49,57]
                        object: Identifier[49,52] name="log"
                        property: Identifier[53,57] name="push"
                      arguments: Literal[58,66] value="getter" raw="\"getter\""
                  body[1]: ReturnStatement[69,78]
                    argument: Literal[76,77] value=1 raw="1"
      body[1]: ReturnStatement[84,104]
        argument: MemberExpression[91,103]
          object: ObjectExpression[92,100]
            properties: SpreadElement[94,98]
              argument: Identifier[97,98] name="a"
          property: Identifier[102,103] name="b"
  body[2]: FunctionDeclaration[107,185]
    id: Identifier[116,117] name="g"
    body: BlockStatement[120,185]
      body[0]: VariableDeclaration[122,161] kind="var"
        declarations: VariableDeclarator[126,160]
          id: Identifier[126,131] name="items"
          init: ArrayExpression[134,160]
            elements[0]: CallExpression[135,146]
              callee: MemberExpression[135,143]
                object: Identifier[135,138] name="log"
                property: Identifier[139,143] name="push"
              arguments: Literal[144,145] value=1 raw="1"
            elements[1]: CallExpression[148,159]
              callee: MemberExpression[148,156]
                object: Identifier[148,151] name="log"
                property: Identifier[152,156] name="push"
              arguments: Literal[157,158] value=2 raw="2"
      body[1]: ReturnStatement[162,183]
        argument: ArrayExpression[169,182]
          elements[0]: Literal[170,171] value=0 raw="0"
          elements[1]: SpreadElement[173,181]
            argument: Identifier[176,181] name="items"
  body[3]: FunctionDeclaration[186,261]
    id: Identifier[195,196] name="h"
    body: BlockStatement[199,261]
      body[0]: VariableDeclaration[201,233] kind="var"
        declarations: VariableDeclarator[205,232]
          id: Identifier[205,209] name="rest"
          init: ObjectExpression[212,232]
            properties: Property[214,230] kind="init"
              key: Identifier[214,215] name="x"
              value: CallExpression[217,230]
                callee: MemberExpression[217,225]
                  object: Identifier[217,220] name="log"
                  property: Identifier[221,225] name="push"
                arguments: Literal[226,229] value="x" raw="\"x\""
      body[1]: ReturnStatement[234,259]
        argument: ObjectExpression[241,258]
          properties[0]: Property[243,247] kind="init"
            key: Identifier[243,244] name="y"
            value: Literal[246,247] value=1 raw="1"
          properties[1]: SpreadElement[249,256]
            argument: Identifier[252,256] name="rest"
  body[4]: FunctionDeclaration[262,349]
    id: Identifier[271,272] name="k"
    body: BlockStatement[275,349]
      body[0]: VariableDeclaration[277,309] kind="var"
        declarations: VariableDeclarator[281,308]
          id: Identifier[281,285] name="copy"
          init: ObjectExpression[288,308]
            properties: Property[290,306] kind="init"
              key: Identifier[290,291] name="x"
              value: CallExpression[293,306]
                callee: MemberExpression[293,301]
                  object: Identifier[293,296] name="log"
                  property: Identifier[297,301] name="push"
                arguments: Literal[302,305] value="k" raw="\"k\""
      body[1]: ReturnStatement[310,347]
        argument: ObjectExpression[317,346]
          properties[0]: Property[319,335] kind="init"
            key: Identifier[319,320] name="y"
            value: CallExpression[322,335]
              callee: MemberExpression[322,330]
                object: Identifier[322,325] name="log"
                property: Identifier[326,330] name="push"
              arguments: Literal[331,334] value="y" raw="\"y\""
          properties[1]: SpreadElement[337,344]
            argument: Identifier[340,344] name="copy"
  body[5]: FunctionDeclaration[350,420]
    id: Identifier[359,360] name="m"
    body: BlockStatement[363,420]
      body[0]: VariableDeclaration[365,391] kind="var"
        declarations: VariableDeclarator[369,390]
          id: Identifier[369,374] name="parts"
          init: ArrayExpression[377,390]
            elements: CallExpression[378,389]
              callee: MemberExpression[378,386]
                object: Identifier[378,381] name="log"
                property: Identifier[382,386] name="push"
              arguments: Literal[387,388] value=3 raw="3"
      body[1]: ReturnStatement[392,418]
        argument: CallExpression[399,417]
          callee: MemberExpression[399,407]
            object: Identifier[399,403] name="Math"
            property: Identifier[404,407] name="max"
          arguments: SpreadElement[408,416]
            argument: Identifier[411,416] name="parts"
  body[6]: FunctionDeclaration[421,513]
    id: Identifier[430,431] name="n"
    params: Identifier[432,438] name="before"
    body: BlockStatement[440,513]
      body[0]: VariableDeclaration[442,479] kind="var"
        declarations: VariableDeclarator[446,478]
          id: Identifier[446,451] name="after"
          init: ObjectExpression[454,478]
            properties: Property[456,476] kind="init"
              key: Identifier[456,457] name="x"
              value: CallExpression[459,476]
                callee: MemberExpression[459,467]
                  object: Identifier[459,462] name="log"
                  property: Identifier[463,467] name="push"
                arguments: Literal[468,475] value="after" raw="\"after\""
      body[1]: ReturnStatement[480,511]
        argument: ObjectExpression[487,510]
          properties[0]: SpreadElement[489,498]
            argument: Identifier[492,498] name="before"
          properties[1]: SpreadElement[500,508]
            argument: Identifier[503,508] name="after"
  body[7]: ExpressionStatement[514,663]
    expression: CallExpression[514,662]
      callee: MemberExpression[514,525]
        object: Identifier[514,521] name="console"
        property: Identifier[522,525] name="log"
      arguments[0]: CallExpression[526,529]
        callee: Identifier[526,527] name="f"
      arguments[1]: CallExpression[531,541]
        callee: MemberExpression[531,539]
          object: CallExpression[531,534]
            callee: Identifier[531,532] name="g"
          property: Identifier[535,539] name="join"
      arguments[2]: CallExpression[543,562]
        callee: MemberExpression[543,557]
          object: Identifier[543,547] name="JSON"
          property: Identifier[548,557] name="stringify"
        arguments: CallExpression[558,561]
          callee: Identifier[558,559] name="h"
      arguments[3]: CallExpression[564,583]
        callee: MemberExpression[564,578]
          object: Identifier[564,568] name="JSON"
          property: Identifier[569,578] name="stringify"
        arguments: CallExpression[579,582]
          callee: Identifier[579,580] name="k"
      arguments[4]: CallExpression[585,588]
        callee: Identifier[585,586] name="m"
      arguments[5]: CallExpression[590,649]
        callee: MemberExpression[590,604]
          object: Identifier[590,594] name="JSON"
          property: Identifier[595,604] name="stringify"
        arguments: CallExpression[605,648]
          callee: Identifier[605,606] name="n"
          arguments: ObjectExpression[607,647]
            properties: Property[609,645] kind="get"
              key: Identifier[613,614] name="z"
              value: FunctionExpression[614,645]
                body: BlockStatement[617,645]
                  body[0]: ExpressionStatement[619,633]
                    expression: CallExpression[619,632]
                      callee: MemberExpression[619,627]
                        object: Identifier[619,622] name="log"
                        property: Identifier[623,627] name="push"
                      arguments: Literal[628,631] value="z" raw="\"z\""
                  body[1]: ReturnStatement[634,643]
                    argument: Literal[641,642] value=0 raw="0"
      arguments[6]: CallExpression[651,661]
        callee: MemberExpression[651,659]
          object: Identifier[651,654] name="log"
          property: Identifier[655,659] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function f() {
  var a =
    {
      get b() {
        log.push("getter");
        return 1;
      }
    };
  return { ...a }.b;
}
function g() {
  var items = [log.push(1), log.push(2)];
  return [0, ...items];
}
function h() {
  var rest = { x: log.push("x") };
  return { y: 1, ...rest };
}
function k() {
  var copy = { x: log.push("k") };
  return { y: log.push("y"), ...copy };
}
function m() {
  var parts = [log.push(3)];
  return Math.max(...parts);
}
function n(before) {
  var after = { x: log.push("after") };
  return { ...before, ...after };
}
console.log(
  f(),
  g().join(),
  JSON.stringify(h()),
  JSON.stringify(k()),
  m(),
  JSON.stringify(
    n(
      {
        get z() {
          log.push("z");
          return 0;
        }
      }
    )
  ),
  log.join()
);
```

## prints {"mode":"minify"}: code

```
var log=[];function f(){var a={get b(){log.push("getter");return 1}};return{...a}.b}function g(){var items=[log.push(1),log.push(2)];return[0,...items]}function h(){var rest={x:log.push("x")};return{y:1,...rest}}function k(){var copy={x:log.push("k")};return{y:log.push("y"),...copy}}function m(){var parts=[log.push(3)];return Math.max(...parts)}function n(before){var after={x:log.push("after")};return{...before,...after}}console.log(f(),g().join(),JSON.stringify(h()),JSON.stringify(k()),m(),JSON.stringify(n({get z(){log.push("z");return 0}})),log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function f(){return{...{get b(){return log.push("getter"),1}}}.b}function g(){return[0,log.push(1),log.push(2)]}function h(){return{y:1,x:log.push("x")}}function k(){var copy={x:log.push("k")};return{y:log.push("y"),...copy}}function m(){return Math.max(log.push(3))}function n(before){var after={x:log.push("after")};return{...before,...after}}console.log(f(),g().join(),JSON.stringify(h()),JSON.stringify(k()),m(),JSON.stringify(n({get z(){return log.push("z"),0}})),log.join());
```

## prints {"mode":"copy"}: code

```
var log = []; function f() { var a = { get b() { log.push("getter"); return 1; } }; return ({ ...a }).b; } function g() { var items = [log.push(1), log.push(2)]; return [0, ...items]; } function h() { var rest = { x: log.push("x") }; return { y: 1, ...rest }; } function k() { var copy = { x: log.push("k") }; return { y: log.push("y"), ...copy }; } function m() { var parts = [log.push(3)]; return Math.max(...parts); } function n(before) { var after = { x: log.push("after") }; return { ...before, ...after }; } console.log(f(), g().join(), JSON.stringify(h()), JSON.stringify(k()), m(), JSON.stringify(n({ get z() { log.push("z"); return 0; } })), log.join());

```
