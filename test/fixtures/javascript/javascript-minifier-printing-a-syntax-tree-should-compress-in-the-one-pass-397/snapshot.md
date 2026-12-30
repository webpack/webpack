## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] {[13,14] var[14,17] name[18,19] =[19,20] name[20,21] ([21,22] )[22,23] }[23,24] name[24,25] ([25,26] name[26,27] )[27,28] }[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: FunctionDeclaration[0,29]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,29]
      body[0]: BlockStatement[13,24]
        body: VariableDeclaration[14,23] kind="var"
          declarations: VariableDeclarator[18,23]
            id: Identifier[18,19] name="y"
            init: CallExpression[20,23]
              callee: Identifier[20,21] name="g"
      body[1]: ExpressionStatement[24,28]
        expression: CallExpression[24,28]
          callee: Identifier[24,25] name="h"
          arguments: Identifier[26,27] name="y"
```

## prints {"mode":"beautify"}: code

```
function f() {
  {
    var y = g();
  }
  h(y);
}
```

## prints {"mode":"minify"}: code

```
function f(){{var y=g()}h(y)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){var f=g();h(f)}
```

## prints {"mode":"copy"}: code

```
function f(){{var y=g()}h(y)}
```
