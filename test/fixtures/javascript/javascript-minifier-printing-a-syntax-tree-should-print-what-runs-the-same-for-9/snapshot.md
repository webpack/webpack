## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] ,[14,15] name[15,16] )[16,17] {[17,18] var[18,21] name[22,23] ,[23,24] name[24,25] ;[25,26] if[26,28] ([28,29] name[29,30] .[30,31] name[31,32] )[32,33] {[33,34] name[34,35] =[35,36] name[36,42] .[42,43] name[43,67] ([67,68] name[68,69] ,[69,70] name[70,71] )[71,72] ;[72,73] name[73,74] =[74,75] name[75,76] &&[76,78] name[78,79] .[79,80] name[80,85] }[85,86] else[86,90] name[91,92] =[92,93] name[93,94] [[94,95] name[95,96] ][96,97] ;[97,98] return[98,104] name[105,106] }[106,107] name[107,114] .[114,115] name[115,118] ([118,119] name[119,120] ([120,121] {[121,122] name[122,123] :[123,124] num[124,125] }[125,126] ,[126,127] {[127,128] name[128,129] :[129,130] num[130,131] }[131,132] ,[132,133] string[133,136|134,135]="a" )[136,137] ,[137,138] name[138,139] ([139,140] {[140,141] }[141,142] ,[142,143] {[143,144] name[144,145] :[145,146] num[146,147] }[147,148] ,[148,149] string[149,152|150,151]="a" )[152,153] )[153,154] end=154
```

## parses: tree

```
Program[0,154] sourceType="module"
  body[0]: FunctionDeclaration[0,107]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="o"
    params[1]: Identifier[13,14] name="t"
    params[2]: Identifier[15,16] name="k"
    body: BlockStatement[17,107]
      body[0]: VariableDeclaration[18,26] kind="var"
        declarations[0]: VariableDeclarator[22,23]
          id: Identifier[22,23] name="v"
        declarations[1]: VariableDeclarator[24,25]
          id: Identifier[24,25] name="d"
      body[1]: IfStatement[26,98]
        test: MemberExpression[29,32]
          object: Identifier[29,30] name="o"
          property: Identifier[31,32] name="d"
        consequent: BlockStatement[33,86]
          body[0]: ExpressionStatement[34,73]
            expression: AssignmentExpression[34,72] operator="="
              left: Identifier[34,35] name="d"
              right: CallExpression[36,72]
                callee: MemberExpression[36,67]
                  object: Identifier[36,42] name="Object"
                  property: Identifier[43,67] name="getOwnPropertyDescriptor"
                arguments[0]: Identifier[68,69] name="t"
                arguments[1]: Identifier[70,71] name="k"
          body[1]: ExpressionStatement[73,85]
            expression: AssignmentExpression[73,85] operator="="
              left: Identifier[73,74] name="v"
              right: LogicalExpression[75,85] operator="&&"
                left: Identifier[75,76] name="d"
                right: MemberExpression[78,85]
                  object: Identifier[78,79] name="d"
                  property: Identifier[80,85] name="value"
        alternate: ExpressionStatement[91,98]
          expression: AssignmentExpression[91,97] operator="="
            left: Identifier[91,92] name="v"
            right: MemberExpression[93,97] computed
              object: Identifier[93,94] name="t"
              property: Identifier[95,96] name="k"
      body[2]: ReturnStatement[98,106]
        argument: Identifier[105,106] name="v"
  body[1]: ExpressionStatement[107,154]
    expression: CallExpression[107,154]
      callee: MemberExpression[107,118]
        object: Identifier[107,114] name="console"
        property: Identifier[115,118] name="log"
      arguments[0]: CallExpression[119,137]
        callee: Identifier[119,120] name="f"
        arguments[0]: ObjectExpression[121,126]
          properties: Property[122,125] kind="init"
            key: Identifier[122,123] name="d"
            value: Literal[124,125] value=1 raw="1"
        arguments[1]: ObjectExpression[127,132]
          properties: Property[128,131] kind="init"
            key: Identifier[128,129] name="a"
            value: Literal[130,131] value=1 raw="1"
        arguments[2]: Literal[133,136] value="a" raw="'a'"
      arguments[1]: CallExpression[138,153]
        callee: Identifier[138,139] name="f"
        arguments[0]: ObjectExpression[140,142]
        arguments[1]: ObjectExpression[143,148]
          properties: Property[144,147] kind="init"
            key: Identifier[144,145] name="a"
            value: Literal[146,147] value=2 raw="2"
        arguments[2]: Literal[149,152] value="a" raw="'a'"
```

## prints {"mode":"beautify"}: code

```
function f(o, t, k) {
  var v, d;
  if (o.d) {
    d = Object.getOwnPropertyDescriptor(t, k);
    v = d && d.value;
  } else v = t[k];
  return v;
}
console.log(f({ d: 1 }, { a: 1 }, "a"), f({}, { a: 2 }, "a"));
```

## prints {"mode":"minify"}: code

```
function f(o,t,k){var v,d;if(o.d){d=Object.getOwnPropertyDescriptor(t,k);v=d&&d.value}else v=t[k];return v}console.log(f({d:1},{a:1},"a"),f({},{a:2},"a"));
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":false}: code

```
function f(e,t,o){var r,a;return r=e.d?(a=Object.getOwnPropertyDescriptor(t,o))&&a.value:t[o],r}console.log(f({d:1},{a:1},"a"),f({},{a:2},"a"));
```

## prints {"mode":"copy"}: code

```
function f(o,t,k){var v,d;if(o.d){d=Object.getOwnPropertyDescriptor(t,k);v=d&&d.value}else v=t[k];return v}console.log(f({d:1},{a:1},'a'),f({},{a:2},'a'))
```
