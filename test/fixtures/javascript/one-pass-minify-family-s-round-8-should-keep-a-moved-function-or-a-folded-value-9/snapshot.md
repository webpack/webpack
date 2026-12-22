## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] var[16,19] name[20,21] =[21,22] name[22,23] +/-[23,24] name[24,25] ;[25,26] name[26,27] ([27,28] [[28,29] name[29,30] ][30,31] [[31,32] num[32,33] ][33,34] )[34,35] }[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: FunctionDeclaration[0,36]
    id: Identifier[9,10] name="g"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="b"
    body: BlockStatement[15,36]
      body[0]: VariableDeclaration[16,26] kind="var"
        declarations: VariableDeclarator[20,25]
          id: Identifier[20,21] name="r"
          init: BinaryExpression[22,25] operator="+"
            left: Identifier[22,23] name="a"
            right: Identifier[24,25] name="b"
      body[1]: ExpressionStatement[26,35]
        expression: CallExpression[26,35]
          callee: Identifier[26,27] name="h"
          arguments: MemberExpression[28,34] computed
            object: ArrayExpression[28,31]
              elements: Identifier[29,30] name="r"
            property: Literal[32,33] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function g(a, b) {
  var r = a + b;
  h([r][0]);
}
```

## prints {"mode":"minify"}: code

```
function g(a,b){var r=a+b;h([r][0])}
```

## prints {"mode":"copy"}: code

```
function g(a,b){var r=a+b;h([r][0])}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function g(a,b){h(a+b)}
```
