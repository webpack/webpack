## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,22] =[22,23] name[23,24] ([24,25] )[25,26] ;[26,27] name[27,28] ([28,29] {[29,30] name[30,33] name[34,35] ([35,36] )[36,37] {[37,38] }[38,39] ,[39,40] name[40,41] :[41,42] name[42,47] }[47,48] )[48,49] }[49,50] name[50,51] ([51,52] )[52,53] end=54
```

## parses: tree

```
Program[0,54] sourceType="module"
  body[0]: FunctionDeclaration[0,50]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,50]
      body[0]: VariableDeclaration[13,27] kind="var"
        declarations: VariableDeclarator[17,26]
          id: Identifier[17,22] name="value"
          init: CallExpression[23,26]
            callee: Identifier[23,24] name="g"
      body[1]: ExpressionStatement[27,49]
        expression: CallExpression[27,49]
          callee: Identifier[27,28] name="h"
          arguments: ObjectExpression[29,48]
            properties[0]: Property[30,39] kind="get"
              key: Identifier[34,35] name="x"
              value: FunctionExpression[35,39]
                body: BlockStatement[37,39]
            properties[1]: Property[40,47] kind="init"
              key: Identifier[40,41] name="y"
              value: Identifier[42,47] name="value"
  body[1]: ExpressionStatement[50,53]
    expression: CallExpression[50,53]
      callee: Identifier[50,51] name="f"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var value = g();
  h({ get x() {}, y: value });
}
f();
```

## prints {"mode":"minify"}: code

```
function f(){var value=g();h({get x(){},y:value})}f();
```

## prints {"sourceType":"script","mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){var a=g();h({get x(){},y:a})}f();
```

## prints {"mode":"copy"}: code

```
function f(){var value=g();h({get x(){},y:value})}f()

```
