## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] var[16,19] name[20,21] ;[21,22] name[23,24] ?[25,26] name[27,28] =[29,30] num[31,32] :[33,34] name[35,36] =[37,38] num[39,40] ;[40,41] return[42,48] name[49,50] }[51,52] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body: FunctionDeclaration[0,52]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="c"
    body: BlockStatement[14,52]
      body[0]: VariableDeclaration[16,22] kind="var"
        declarations: VariableDeclarator[20,21]
          id: Identifier[20,21] name="a"
      body[1]: ExpressionStatement[23,41]
        expression: ConditionalExpression[23,40]
          test: Identifier[23,24] name="c"
          consequent: AssignmentExpression[27,32] operator="="
            left: Identifier[27,28] name="a"
            right: Literal[31,32] value=1 raw="1"
          alternate: AssignmentExpression[35,40] operator="="
            left: Identifier[35,36] name="a"
            right: Literal[39,40] value=2 raw="2"
      body[2]: ReturnStatement[42,50]
        argument: Identifier[49,50] name="a"
```

## prints {"mode":"beautify"}: code

```
function f(c) {
  var a;
  c ? a = 1 : a = 2;
  return a;
}
```

## prints {"mode":"minify"}: code

```
function f(c){var a;c?a=1:a=2;return a}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function f(c){var a;return a=c?1:2,a}
```

## prints {"mode":"copy"}: code

```
function f(c) { var a; c ? a = 1 : a = 2; return a }
```
