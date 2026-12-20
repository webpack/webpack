## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] ([13,14] string[14,17|15,16]="x" )[17,18] ;[18,19] name[19,20] ([20,21] )[21,22] ;[22,23] return[23,29] num[30,31] }[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: FunctionDeclaration[0,32]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,32]
      body[0]: ExpressionStatement[13,19]
        expression: Literal[14,17] value="x" raw="\"x\""
      body[1]: ExpressionStatement[19,23]
        expression: CallExpression[19,22]
          callee: Identifier[19,20] name="g"
      body[2]: ReturnStatement[23,31]
        argument: Literal[30,31] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f() {
  ;"x";
  g();
  return 1;
}
```

## prints {"mode":"minify"}: code

```
function f(){;"x";g();return 1}
```

## prints {"mode":"minify","compress":{"toplevel":false,"side_effects":false},"mangle":{"toplevel":false}}: code

```
function f(){;"x";return g(),1}
```

## prints {"mode":"copy"}: code

```
function f(){("x");g();return 1}
```
