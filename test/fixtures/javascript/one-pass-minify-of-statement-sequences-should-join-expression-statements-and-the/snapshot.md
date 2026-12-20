## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] name[14,15] ([15,16] )[16,17] ;[17,18] name[18,19] ([19,20] )[20,21] ;[21,22] var[22,25] name[26,27] =[27,28] num[28,29] ;[29,30] name[30,31] ([31,32] )[32,33] ;[33,34] name[34,35] ([35,36] name[36,37] )[37,38] }[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: FunctionDeclaration[0,39]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,39]
      body[0]: ExpressionStatement[14,18]
        expression: CallExpression[14,17]
          callee: Identifier[14,15] name="a"
      body[1]: ExpressionStatement[18,22]
        expression: CallExpression[18,21]
          callee: Identifier[18,19] name="b"
      body[2]: VariableDeclaration[22,30] kind="var"
        declarations: VariableDeclarator[26,29]
          id: Identifier[26,27] name="x"
          init: Literal[28,29] value=1 raw="1"
      body[3]: ExpressionStatement[30,34]
        expression: CallExpression[30,33]
          callee: Identifier[30,31] name="c"
      body[4]: ExpressionStatement[34,38]
        expression: CallExpression[34,38]
          callee: Identifier[34,35] name="d"
          arguments: Identifier[36,37] name="x"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  a();
  b();
  var x = 1;
  c();
  d(x);
}
```

## prints {"mode":"minify"}: code

```
function f(a){a();b();var x=1;c();d(x)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(a){a(),b(),c(),d(1)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"source":"a.js"}: code

```
function f(a){a(),b(),c(),d(1)}
```

## prints {"mode":"copy"}: code

```
function f(a){a();b();var x=1;c();d(x)}
```
