## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[14,17] name[18,19] =[20,21] name[22,23] ([23,24] )[24,25] ,[25,26] name[27,28] =[29,30] name[31,32] ([32,33] )[33,34] ,[34,35] name[36,37] =[38,39] name[40,41] ([41,42] )[42,43] ;[43,44] name[45,48] ([48,49] name[49,50] ,[50,51] name[52,53] )[53,54] }[55,56] end=56
```

## parses: tree

```
Program[0,56] sourceType="module"
  body: FunctionDeclaration[0,56]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,56]
      body[0]: VariableDeclaration[14,44] kind="var"
        declarations[0]: VariableDeclarator[18,25]
          id: Identifier[18,19] name="a"
          init: CallExpression[22,25]
            callee: Identifier[22,23] name="g"
        declarations[1]: VariableDeclarator[27,34]
          id: Identifier[27,28] name="b"
          init: CallExpression[31,34]
            callee: Identifier[31,32] name="h"
        declarations[2]: VariableDeclarator[36,43]
          id: Identifier[36,37] name="c"
          init: CallExpression[40,43]
            callee: Identifier[40,41] name="k"
      body[1]: ExpressionStatement[45,54]
        expression: CallExpression[45,54]
          callee: Identifier[45,48] name="use"
          arguments[0]: Identifier[49,50] name="a"
          arguments[1]: Identifier[52,53] name="c"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var a = g(), b = h(), c = k();
  use(a, c);
}
```

## prints {"mode":"minify"}: code

```
function f(){var a=g(),b=h(),c=k();use(a,c)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){var a=g(),c=(h(),k());use(a,c)}
```

## prints {"mode":"copy"}: code

```
function f(){ var a = g(), b = h(), c = k(); use(a, c) }
```
