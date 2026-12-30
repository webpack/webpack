## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] switch[14,20] ([20,21] name[21,22] )[22,23] {[23,24] case[24,28] num[29,30] :[30,31] switch[31,37] ([37,38] name[38,39] ([39,40] )[40,41] )[41,42] {[42,43] case[43,47] num[48,49] :[49,50] break[50,55] ;[55,56] default[56,63] :[63,64] name[64,65] ([65,66] )[66,67] }[67,68] break[68,73] ;[73,74] default[74,81] :[81,82] name[82,83] ([83,84] )[84,85] }[85,86] }[86,87] ([87,88] name[88,89] =>[89,91] name[91,92] [[92,93] name[93,94] ([94,95] )[95,96] ][96,97] )[97,98] ([98,99] {[99,100] name[100,101] :[101,102] num[102,103] }[103,104] )[104,105] ==/!=/===/!==[105,108] num[108,109] ?[109,110] name[110,111] ([111,112] )[112,113] :[113,114] name[114,115] ([115,116] )[116,117] end=117
```

## parses: tree

```
Program[0,117] sourceType="module"
  body[0]: FunctionDeclaration[0,87]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="n"
    body: BlockStatement[13,87]
      body: SwitchStatement[14,86]
        discriminant: Identifier[21,22] name="n"
        cases[0]: SwitchCase[24,74]
          test: Literal[29,30] value=1 raw="1"
          consequent[0]: SwitchStatement[31,68]
            discriminant: CallExpression[38,41]
              callee: Identifier[38,39] name="a"
            cases[0]: SwitchCase[43,56]
              test: Literal[48,49] value=2 raw="2"
              consequent: BreakStatement[50,56]
            cases[1]: SwitchCase[56,67]
              consequent: ExpressionStatement[64,67]
                expression: CallExpression[64,67]
                  callee: Identifier[64,65] name="e"
          consequent[1]: BreakStatement[68,74]
        cases[1]: SwitchCase[74,85]
          consequent: ExpressionStatement[82,85]
            expression: CallExpression[82,85]
              callee: Identifier[82,83] name="e"
  body[1]: ExpressionStatement[87,117]
    expression: ConditionalExpression[87,117]
      test: BinaryExpression[87,109] operator="==="
        left: CallExpression[87,105]
          callee: ArrowFunctionExpression[88,97] expression
            params: Identifier[88,89] name="d"
            body: MemberExpression[91,97] computed
              object: Identifier[91,92] name="d"
              property: CallExpression[93,96]
                callee: Identifier[93,94] name="k"
          arguments: ObjectExpression[99,104]
            properties: Property[100,103] kind="init"
              key: Identifier[100,101] name="a"
              value: Literal[102,103] value=1 raw="1"
        right: Literal[108,109] value=1 raw="1"
      consequent: CallExpression[110,113]
        callee: Identifier[110,111] name="x"
      alternate: CallExpression[114,117]
        callee: Identifier[114,115] name="y"
```

## prints {"mode":"beautify"}: code

```
function f(n) {
  switch (n) {
    case 1:
      switch (a()) {
        case 2:
          break;
        default:
          e();
      }
      break;
    default:
      e();
  }
}
((d) => d[k()])({ a: 1 }) === 1 ? x() : y();
```

## prints {"mode":"minify"}: code

```
function f(n){switch(n){case 1:switch(a()){case 2:break;default:e()}break;default:e()}}(d=>d[k()])({a:1})===1?x():y();
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false}}: code

```
function f(c){c===1?a()!==2&&e():e()}({a:1})[k()]===1?x():y();
```

## prints {"mode":"copy"}: code

```
function f(n){switch(n){case 1:switch(a()){case 2:break;default:e()}break;default:e()}}(d=>d[k()])({a:1})===1?x():y()
```
