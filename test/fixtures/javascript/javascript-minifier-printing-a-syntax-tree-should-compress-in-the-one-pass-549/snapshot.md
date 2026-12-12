## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] const[13,18] name[19,20] =[20,21] [[21,22] num[22,23] ,[23,24] num[24,25] ][25,26] ;[26,27] name[27,28] ([28,29] name[29,30] [[30,31] num[31,32] ][32,33] ,[33,34] name[34,35] [[35,36] num[36,37] ][37,38] )[38,39] }[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: FunctionDeclaration[0,40]
    id: Identifier[9,10] name="g"
    body: BlockStatement[12,40]
      body[0]: VariableDeclaration[13,27] kind="const"
        declarations: VariableDeclarator[19,26]
          id: Identifier[19,20] name="a"
          init: ArrayExpression[21,26]
            elements[0]: Literal[22,23] value=1 raw="1"
            elements[1]: Literal[24,25] value=2 raw="2"
      body[1]: ExpressionStatement[27,39]
        expression: CallExpression[27,39]
          callee: Identifier[27,28] name="f"
          arguments[0]: MemberExpression[29,33] computed
            object: Identifier[29,30] name="a"
            property: Literal[31,32] value=0 raw="0"
          arguments[1]: MemberExpression[34,38] computed
            object: Identifier[34,35] name="a"
            property: Literal[36,37] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function g() {
  const a = [1, 2];
  f(a[0], a[1]);
}
```

## prints {"mode":"minify"}: code

```
function g(){const a=[1,2];f(a[0],a[1])}
```

## prints {"mode":"minify","compress":{"toplevel":false,"unused":false},"mangle":false}: code

```
function g(){let a=[1,2];f(a[0],a[1])}
```

## prints {"mode":"copy"}: code

```
function g(){const a=[1,2];f(a[0],a[1])}
```
