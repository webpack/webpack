## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[14,16] ([16,17] comment[17,23|19,21|17,19]/* name[23,24] .[24,25] name[25,26] )[26,27] return[27,33] name[34,35] ;[35,36] return[36,42] num[43,44] }[44,45] name[45,52] .[52,53] name[53,56] ([56,57] name[57,58] ([58,59] {[59,60] name[60,61] :[61,62] num[62,63] }[63,64] )[64,65] .[65,66] name[66,67] ,[67,68] name[68,69] ([69,70] {[70,71] }[71,72] )[72,73] )[73,74] end=74
```

## parses: tree

```
Program[0,74] sourceType="module"
  body[0]: FunctionDeclaration[0,45]
    id: Identifier[9,10] name="h"
    params: Identifier[11,12] name="c"
    body: BlockStatement[13,45]
      body[0]: IfStatement[14,36]
        test: MemberExpression[23,26]
          object: Identifier[23,24] name="c"
          property: Identifier[25,26] name="x"
        consequent: ReturnStatement[27,36]
          argument: Identifier[34,35] name="c"
      body[1]: ReturnStatement[36,44]
        argument: Literal[43,44] value=2 raw="2"
  body[1]: ExpressionStatement[45,74]
    expression: CallExpression[45,74]
      callee: MemberExpression[45,56]
        object: Identifier[45,52] name="console"
        property: Identifier[53,56] name="log"
      arguments[0]: MemberExpression[57,67]
        object: CallExpression[57,65]
          callee: Identifier[57,58] name="h"
          arguments: ObjectExpression[59,64]
            properties: Property[60,63] kind="init"
              key: Identifier[60,61] name="x"
              value: Literal[62,63] value=1 raw="1"
        property: Identifier[66,67] name="x"
      arguments[1]: CallExpression[68,73]
        callee: Identifier[68,69] name="h"
        arguments: ObjectExpression[70,72]
```

## prints {"mode":"beautify"}: code

```
function h(c) {
  if (c.x) return c;
  return 2;
}
console.log(h({ x: 1 }).x, h({}));
```

## prints {"mode":"minify"}: code

```
function h(c){if(c.x)return c;return 2}console.log(h({x:1}).x,h({}));
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"}}: code

```
function h(c){
/*c
*/
return c.x?c:2}console.log(h({x:1}).x,h({}));
```

## prints {"mode":"copy"}: code

```
function h(c){if(/*c
*/c.x)return c;return 2}console.log(h({x:1}).x,h({}))
```
