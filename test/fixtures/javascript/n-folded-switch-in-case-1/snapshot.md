## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] comment[14,105|16,105|14,16]// function[106,114] name[115,116] ([116,117] name[117,118] )[118,119] {[120,121] switch[122,128] ([129,130] name[130,131] )[131,132] {[133,134] case[135,139] num[140,141] :[141,142] switch[143,149] ([150,151] num[151,152] )[152,153] {[154,155] case[156,160] num[161,162] :[162,163] switch[164,170] ([171,172] name[172,173] )[173,174] {[175,176] case[177,181] num[182,183] :[183,184] name[185,188] .[188,189] name[189,193] ([193,194] string[194,197|195,196]="h" )[197,198] ;[198,199] }[200,201] return[202,208] ;[208,209] }[210,211] }[212,213] name[214,217] .[217,218] name[218,222] ([222,223] string[223,226|224,225]="k" )[226,227] ;[227,228] }[229,230] comment[231,293|233,293|231,233]// function[294,302] name[303,304] ([304,305] name[305,306] )[306,307] {[308,309] switch[310,316] ([317,318] name[318,319] )[319,320] {[321,322] case[323,327] num[328,329] :[329,330] switch[331,337] ([338,339] name[339,340] )[340,341] {[342,343] default[344,351] :[351,352] name[353,356] .[356,357] name[357,361] ([361,362] string[362,365|363,364]="d" )[365,366] ;[366,367] case[368,372] num[373,374] :[374,375] return[376,382] ;[382,383] }[384,385] }[386,387] name[388,391] .[391,392] name[392,396] ([396,397] string[397,400|398,399]="e" )[400,401] ;[401,402] }[403,404] name[405,406] ([406,407] num[407,408] )[408,409] ;[409,410] name[411,412] ([412,413] num[413,414] )[414,415] ;[415,416] name[417,418] ([418,419] num[419,420] )[420,421] ;[421,422] name[423,424] ([424,425] num[425,426] )[426,427] ;[427,428] name[429,436] .[436,437] name[437,440] ([440,441] name[441,444] .[444,445] name[445,449] ([449,450] )[450,451] )[451,452] ;[452,453] end=454
```

## parses: tree

```
Program[0,454] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[106,230]
    id: Identifier[115,116] name="g"
    params: Identifier[117,118] name="a"
    body: BlockStatement[120,230]
      body[0]: SwitchStatement[122,213]
        discriminant: Identifier[130,131] name="a"
        cases: SwitchCase[135,211]
          test: Literal[140,141] value=1 raw="1"
          consequent: SwitchStatement[143,211]
            discriminant: Literal[151,152] value=1 raw="1"
            cases: SwitchCase[156,209]
              test: Literal[161,162] value=1 raw="1"
              consequent[0]: SwitchStatement[164,201]
                discriminant: Identifier[172,173] name="a"
                cases: SwitchCase[177,199]
                  test: Literal[182,183] value=2 raw="2"
                  consequent: ExpressionStatement[185,199]
                    expression: CallExpression[185,198]
                      callee: MemberExpression[185,193]
                        object: Identifier[185,188] name="log"
                        property: Identifier[189,193] name="push"
                      arguments: Literal[194,197] value="h" raw="\"h\""
              consequent[1]: ReturnStatement[202,209]
      body[1]: ExpressionStatement[214,228]
        expression: CallExpression[214,227]
          callee: MemberExpression[214,222]
            object: Identifier[214,217] name="log"
            property: Identifier[218,222] name="push"
          arguments: Literal[223,226] value="k" raw="\"k\""
  body[2]: FunctionDeclaration[294,404]
    id: Identifier[303,304] name="h"
    params: Identifier[305,306] name="a"
    body: BlockStatement[308,404]
      body[0]: SwitchStatement[310,387]
        discriminant: Identifier[318,319] name="a"
        cases: SwitchCase[323,385]
          test: Literal[328,329] value=1 raw="1"
          consequent: SwitchStatement[331,385]
            discriminant: Identifier[339,340] name="a"
            cases[0]: SwitchCase[344,367]
              consequent: ExpressionStatement[353,367]
                expression: CallExpression[353,366]
                  callee: MemberExpression[353,361]
                    object: Identifier[353,356] name="log"
                    property: Identifier[357,361] name="push"
                  arguments: Literal[362,365] value="d" raw="\"d\""
            cases[1]: SwitchCase[368,383]
              test: Literal[373,374] value=2 raw="2"
              consequent: ReturnStatement[376,383]
      body[1]: ExpressionStatement[388,402]
        expression: CallExpression[388,401]
          callee: MemberExpression[388,396]
            object: Identifier[388,391] name="log"
            property: Identifier[392,396] name="push"
          arguments: Literal[397,400] value="e" raw="\"e\""
  body[3]: ExpressionStatement[405,410]
    expression: CallExpression[405,409]
      callee: Identifier[405,406] name="g"
      arguments: Literal[407,408] value=1 raw="1"
  body[4]: ExpressionStatement[411,416]
    expression: CallExpression[411,415]
      callee: Identifier[411,412] name="g"
      arguments: Literal[413,414] value=2 raw="2"
  body[5]: ExpressionStatement[417,422]
    expression: CallExpression[417,421]
      callee: Identifier[417,418] name="h"
      arguments: Literal[419,420] value=1 raw="1"
  body[6]: ExpressionStatement[423,428]
    expression: CallExpression[423,427]
      callee: Identifier[423,424] name="h"
      arguments: Literal[425,426] value=2 raw="2"
  body[7]: ExpressionStatement[429,453]
    expression: CallExpression[429,452]
      callee: MemberExpression[429,440]
        object: Identifier[429,436] name="console"
        property: Identifier[437,440] name="log"
      arguments: CallExpression[441,451]
        callee: MemberExpression[441,449]
          object: Identifier[441,444] name="log"
          property: Identifier[445,449] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function g(a) {
  switch (a) {
    case 1:
      switch (1) {
        case 1:
          switch (a) {
            case 2:
              log.push("h");
          }
          return;
      }
  }
  log.push("k");
}
function h(a) {
  switch (a) {
    case 1:
      switch (a) {
        default:
          log.push("d");
        case 2:
          return;
      }
  }
  log.push("e");
}
g(1);
g(2);
h(1);
h(2);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function g(a){switch(a){case 1:switch(1){case 1:switch(a){case 2:log.push("h")}return}}log.push("k")}function h(a){switch(a){case 1:switch(a){default:log.push("d");case 2:return}}log.push("e")}g(1);g(2);h(1);h(2);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function g(a){a===1?a===2&&log.push("h"):log.push("k")}function h(a){a===1?a!==2&&log.push("d"):log.push("e")}g(1),g(2),h(1),h(2),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
// A known `switch` a case holds may print as several statements, braced as an `if`'s body.
function g(a) { switch (a) { case 1: switch (1) { case 1: switch (a) { case 2: log.push("h"); } return; } } log.push("k"); }
// So may one printing as an `if` and the statements after it.
function h(a) { switch (a) { case 1: switch (a) { default: log.push("d"); case 2: return; } } log.push("e"); }
g(1); g(2); h(1); h(2);
console.log(log.join());

```
