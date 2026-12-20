## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,18] =[18,19] {[19,20] }[20,21] .[21,22] name[22,23] =[23,24] num[24,25] ;[25,26] name[26,27] ,[27,28] name[28,29] ([29,30] )[30,31] }[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: FunctionDeclaration[0,32]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,32]
      body[0]: VariableDeclaration[13,26] kind="var"
        declarations: VariableDeclarator[17,25]
          id: Identifier[17,18] name="b"
          init: AssignmentExpression[19,25] operator="="
            left: MemberExpression[19,23]
              object: ObjectExpression[19,21]
              property: Identifier[22,23] name="x"
            right: Literal[24,25] value=1 raw="1"
      body[1]: ExpressionStatement[26,31]
        expression: SequenceExpression[26,31]
          expressions[0]: Identifier[26,27] name="b"
          expressions[1]: CallExpression[28,31]
            callee: Identifier[28,29] name="g"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var b = {}.x = 1;
  b, g();
}
```

## prints {"mode":"minify"}: code

```
function f(){var b={}.x=1;b,g()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){({}.x=1),g()}
```

## prints {"mode":"copy"}: code

```
function f(){var b={}.x=1;b,g()}
```
