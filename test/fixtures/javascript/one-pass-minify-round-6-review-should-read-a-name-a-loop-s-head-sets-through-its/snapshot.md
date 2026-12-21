## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] for[14,17] ([17,18] const[18,23] name[24,25] name[26,28] name[29,30] )[30,31] {[31,32] const[32,37] name[38,39] =[39,40] name[40,41] ;[41,42] name[42,43] ([43,44] ([44,45] )[45,46] =>[46,48] name[48,49] )[49,50] }[50,51] }[51,52] function[52,60] name[61,62] ([62,63] )[63,64] {[64,65] const[65,70] name[71,72] =[72,73] name[73,74] ,[74,75] name[75,76] =[76,77] name[77,78] ;[78,79] return[79,85] name[86,87] }[87,88] name[88,89] ([89,90] name[90,91] ,[91,92] name[92,93] )[93,94] ;[94,95] end=95
```

## parses: tree

```
Program[0,95] sourceType="module"
  body[0]: FunctionDeclaration[0,52]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="l"
    body: BlockStatement[13,52]
      body: ForOfStatement[14,51]
        left: VariableDeclaration[18,25] kind="const"
          declarations: VariableDeclarator[24,25]
            id: Identifier[24,25] name="x"
        right: Identifier[29,30] name="l"
        body: BlockStatement[31,51]
          body[0]: VariableDeclaration[32,42] kind="const"
            declarations: VariableDeclarator[38,41]
              id: Identifier[38,39] name="a"
              init: Identifier[40,41] name="x"
          body[1]: ExpressionStatement[42,50]
            expression: CallExpression[42,50]
              callee: Identifier[42,43] name="g"
              arguments: ArrowFunctionExpression[44,49] expression
                body: Identifier[48,49] name="a"
  body[1]: FunctionDeclaration[52,88]
    id: Identifier[61,62] name="c"
    body: BlockStatement[64,88]
      body[0]: VariableDeclaration[65,79] kind="const"
        declarations[0]: VariableDeclarator[71,74]
          id: Identifier[71,72] name="a"
          init: Identifier[73,74] name="b"
        declarations[1]: VariableDeclarator[75,78]
          id: Identifier[75,76] name="b"
          init: Identifier[77,78] name="a"
      body[1]: ReturnStatement[79,87]
        argument: Identifier[86,87] name="a"
  body[2]: ExpressionStatement[88,95]
    expression: CallExpression[88,94]
      callee: Identifier[88,89] name="h"
      arguments[0]: Identifier[90,91] name="f"
      arguments[1]: Identifier[92,93] name="c"
```

## prints {"mode":"beautify"}: code

```
function f(l) {
  for (const x of l) {
    const a = x;
    g(() => a);
  }
}
function c() {
  const a = b, b = a;
  return a;
}
h(f, c);
```

## prints {"mode":"minify"}: code

```
function f(l){for(const x of l){const a=x;g(()=>a)}}function c(){const a=b,b=a;return a}h(f,c);
```

## prints {"mode":"copy"}: code

```
function f(l){for(const x of l){const a=x;g(()=>a)}}function c(){const a=b,b=a;return a}h(f,c);
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
function f(l){for(let x of l)g(()=>x)}function c(){let a=b,b=a;return a}h(f,c);
```
