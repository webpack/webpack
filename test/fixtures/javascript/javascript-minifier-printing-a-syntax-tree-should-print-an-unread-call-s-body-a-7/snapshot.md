## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] name[23,24] ?[24,25] name[25,26] comment[26,31|28,29|26,28]/* :[31,32] name[32,33] }[33,34] name[34,41] .[41,42] name[42,45] ([45,46] name[46,47] ([47,48] num[48,49] ,[49,50] num[50,51] )[51,52] )[52,53] end=53
```

## parses: tree

```
Program[0,53] sourceType="module"
  body[0]: FunctionDeclaration[0,34]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="c"
    body: BlockStatement[15,34]
      body: ReturnStatement[16,33]
        argument: ConditionalExpression[23,33]
          test: Identifier[23,24] name="c"
          consequent: Identifier[25,26] name="a"
          alternate: Identifier[32,33] name="a"
  body[1]: ExpressionStatement[34,53]
    expression: CallExpression[34,53]
      callee: MemberExpression[34,45]
        object: Identifier[34,41] name="console"
        property: Identifier[42,45] name="log"
      arguments: CallExpression[46,52]
        callee: Identifier[46,47] name="f"
        arguments[0]: Literal[48,49] value=1 raw="1"
        arguments[1]: Literal[50,51] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(a, c) {
  return c ? a : a;
}
console.log(f(1, 1));
```

## prints {"mode":"minify"}: code

```
function f(a,c){return c?a:a}console.log(f(1,1));
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"}}: code

```
function f(c,n){return n?c/*x*/:c}console.log(f(1,1));
```

## prints {"mode":"copy"}: code

```
function f(a,c){return c?a/*x*/:a}console.log(f(1,1))
```
