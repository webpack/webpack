## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] return[13,19] !/~[19,20] function[20,28] ([28,29] )[29,30] {[30,31] name[31,32] ([32,33] )[33,34] }[34,35] ([35,36] )[36,37] }[37,38] function[38,46] name[47,48] ([48,49] name[49,50] )[50,51] {[51,52] if[52,54] ([54,55] name[55,56] )[56,57] return[57,63] num[64,65] ;[65,66] return[66,72] function[73,81] ([81,82] )[82,83] {[83,84] for[84,87] ([87,88] ;[88,89] ;[89,90] )[90,91] name[91,92] ([92,93] )[93,94] }[94,95] ([95,96] )[96,97] }[97,98] function[98,106] name[107,108] ([108,109] )[109,110] {[110,111] return[111,117] void[118,122] function[123,131] ([131,132] )[132,133] {[133,134] for[134,137] ([137,138] ;[138,139] ;[139,140] )[140,141] name[141,142] ([142,143] )[143,144] }[144,145] ([145,146] )[146,147] }[147,148] end=148
```

## parses: tree

```
Program[0,148] sourceType="module"
  body[0]: FunctionDeclaration[0,38]
    id: Identifier[9,10] name="k"
    body: BlockStatement[12,38]
      body: ReturnStatement[13,37]
        argument: UnaryExpression[19,37] prefix operator="!"
          argument: CallExpression[20,37]
            callee: FunctionExpression[20,35]
              body: BlockStatement[30,35]
                body: ExpressionStatement[31,34]
                  expression: CallExpression[31,34]
                    callee: Identifier[31,32] name="x"
  body[1]: FunctionDeclaration[38,98]
    id: Identifier[47,48] name="f"
    params: Identifier[49,50] name="t"
    body: BlockStatement[51,98]
      body[0]: IfStatement[52,66]
        test: Identifier[55,56] name="t"
        consequent: ReturnStatement[57,66]
          argument: Literal[64,65] value=1 raw="1"
      body[1]: ReturnStatement[66,97]
        argument: CallExpression[73,97]
          callee: FunctionExpression[73,95]
            body: BlockStatement[83,95]
              body: ForStatement[84,94]
                body: ExpressionStatement[91,94]
                  expression: CallExpression[91,94]
                    callee: Identifier[91,92] name="g"
  body[2]: FunctionDeclaration[98,148]
    id: Identifier[107,108] name="m"
    body: BlockStatement[110,148]
      body: ReturnStatement[111,147]
        argument: UnaryExpression[118,147] prefix operator="void"
          argument: CallExpression[123,147]
            callee: FunctionExpression[123,145]
              body: BlockStatement[133,145]
                body: ForStatement[134,144]
                  body: ExpressionStatement[141,144]
                    expression: CallExpression[141,144]
                      callee: Identifier[141,142] name="x"
```

## prints {"mode":"beautify"}: code

```
function k() {
  return !function () {
    x();
  }();
}
function f(t) {
  if (t) return 1;
  return function () {
    for (;;) g();
  }();
}
function m() {
  return void function () {
    for (;;) x();
  }();
}
```

## prints {"mode":"minify"}: code

```
function k(){return!function(){x()}()}function f(t){if(t)return 1;return function(){for(;;)g()}()}function m(){return void function(){for(;;)x()}()}
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false}}: code

```
function k(){return!function(){x()}()}function f(n){return n?1:function(){for(;;)g()}()}function m(){for(;;)x()}
```

## prints {"mode":"copy"}: code

```
function k(){return!function(){x()}()}function f(t){if(t)return 1;return function(){for(;;)g()}()}function m(){return void function(){for(;;)x()}()}
```
