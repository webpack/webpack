## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] {[13,14] var[14,17] name[18,19] =[19,20] num[20,21] }[21,22] {[22,23] var[23,26] name[27,28] =[28,29] num[29,30] }[30,31] name[31,32] ([32,33] name[33,34] ,[34,35] name[35,36] )[36,37] }[37,38] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: FunctionDeclaration[0,38]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,38]
      body[0]: BlockStatement[13,22]
        body: VariableDeclaration[14,21] kind="var"
          declarations: VariableDeclarator[18,21]
            id: Identifier[18,19] name="a"
            init: Literal[20,21] value=1 raw="1"
      body[1]: BlockStatement[22,31]
        body: VariableDeclaration[23,30] kind="var"
          declarations: VariableDeclarator[27,30]
            id: Identifier[27,28] name="b"
            init: Literal[29,30] value=2 raw="2"
      body[2]: ExpressionStatement[31,37]
        expression: CallExpression[31,37]
          callee: Identifier[31,32] name="h"
          arguments[0]: Identifier[33,34] name="a"
          arguments[1]: Identifier[35,36] name="b"
```

## prints {"mode":"beautify"}: code

```
function f() {
  {
    var a = 1;
  }
  {
    var b = 2;
  }
  h(a, b);
}
```

## prints {"mode":"minify"}: code

```
function f(){{var a=1}{var b=2}h(a,b)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){h(1,2)}
```

## prints {"mode":"copy"}: code

```
function f(){{var a=1}{var b=2}h(a,b)}
```
