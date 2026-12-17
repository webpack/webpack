## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] const[15,20] name[21,22] =[23,24] num[25,26] ,[26,27] name[28,29] =[30,31] null[32,36] ;[36,37] name[38,39] ([39,40] name[40,41] &&[42,44] name[45,46] .[46,47] name[47,48] ,[48,49] name[50,51] ||[52,54] name[55,56] ,[56,57] name[58,59] ??[60,62] name[63,64] ,[64,65] name[66,67] ??[68,70] name[71,72] )[72,73] ;[73,74] delete[75,81] ([82,83] name[83,84] &&[85,87] name[88,89] .[89,90] name[90,91] )[91,92] ;[92,93] ([94,95] name[95,96] &&[97,99] name[100,101] .[101,102] name[102,103] )[103,104] ([104,105] )[105,106] ;[106,107] name[108,109] &&[110,112] function[113,121] ([121,122] )[122,123] {[123,124] }[124,125] ([125,126] )[126,127] ;[127,128] name[129,130] ([130,131] name[131,132] ||[133,135] name[136,137] ([137,138] comment[138,146|140,144|138,140]/* num[147,148] )[148,149] )[149,150] }[151,152] end=152
```

## parses: tree

```
Program[0,152] sourceType="module"
  body: FunctionDeclaration[0,152]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="o"
    body: BlockStatement[13,152]
      body[0]: VariableDeclaration[15,37] kind="const"
        declarations[0]: VariableDeclarator[21,26]
          id: Identifier[21,22] name="T"
          init: Literal[25,26] value=1 raw="1"
        declarations[1]: VariableDeclarator[28,36]
          id: Identifier[28,29] name="N"
          init: Literal[32,36] raw="null"
      body[1]: ExpressionStatement[38,74]
        expression: CallExpression[38,73]
          callee: Identifier[38,39] name="g"
          arguments[0]: LogicalExpression[40,48] operator="&&"
            left: Identifier[40,41] name="T"
            right: MemberExpression[45,48]
              object: Identifier[45,46] name="o"
              property: Identifier[47,48] name="f"
          arguments[1]: LogicalExpression[50,56] operator="||"
            left: Identifier[50,51] name="T"
            right: Identifier[55,56] name="o"
          arguments[2]: LogicalExpression[58,64] operator="??"
            left: Identifier[58,59] name="N"
            right: Identifier[63,64] name="o"
          arguments[3]: LogicalExpression[66,72] operator="??"
            left: Identifier[66,67] name="T"
            right: Identifier[71,72] name="o"
      body[2]: ExpressionStatement[75,93]
        expression: UnaryExpression[75,92] prefix operator="delete"
          argument: LogicalExpression[83,91] operator="&&"
            left: Identifier[83,84] name="T"
            right: MemberExpression[88,91]
              object: Identifier[88,89] name="o"
              property: Identifier[90,91] name="x"
      body[3]: ExpressionStatement[94,107]
        expression: CallExpression[94,106]
          callee: LogicalExpression[95,103] operator="&&"
            left: Identifier[95,96] name="T"
            right: MemberExpression[100,103]
              object: Identifier[100,101] name="o"
              property: Identifier[102,103] name="f"
      body[4]: ExpressionStatement[108,128]
        expression: LogicalExpression[108,127] operator="&&"
          left: Identifier[108,109] name="T"
          right: CallExpression[113,127]
            callee: FunctionExpression[113,125]
              body: BlockStatement[123,125]
      body[5]: ExpressionStatement[129,150]
        expression: CallExpression[129,150]
          callee: Identifier[129,130] name="g"
          arguments: LogicalExpression[131,149] operator="||"
            left: Identifier[131,132] name="T"
            right: CallExpression[136,149]
              callee: Identifier[136,137] name="h"
              arguments: Literal[147,148] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function f(o) {
  const T = 1, N = null;
  g(T && o.f, T || o, N ?? o, T ?? o);
  delete (T && o.x);
  (T && o.f)();
  T && function () {}();
  g(T || h(2));
}
```

## prints {"mode":"minify"}: code

```
function f(o){const T=1,N=null;g(T&&o.f,T||o,N??o,T??o);delete(T&&o.x);(T&&o.f)();T&&function(){}();g(T||h(2))}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(o){g(o.f,1,o,1),o.x,(0,o.f)(),g(1||h(/*! c */2))}
```

## prints {"mode":"copy"}: code

```
function f(o){ const T = 1, N = null; g(T && o.f, T || o, N ?? o, T ?? o); delete (T && o.x); (T && o.f)(); T && function(){}(); g(T || h(/*! c */ 2)) }
```
