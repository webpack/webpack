## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,18] =[18,19] ([19,20] num[20,21] )[21,22] ;[22,23] if[23,25] ([25,26] name[26,27] )[27,28] name[28,29] ([29,30] )[30,31] }[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: FunctionDeclaration[0,32]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,32]
      body[0]: VariableDeclaration[13,23] kind="var"
        declarations: VariableDeclarator[17,22]
          id: Identifier[17,18] name="x"
          init: Literal[20,21] value=1 raw="1"
      body[1]: IfStatement[23,31]
        test: Identifier[26,27] name="x"
        consequent: ExpressionStatement[28,31]
          expression: CallExpression[28,31]
            callee: Identifier[28,29] name="g"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var x = 1;
  if (x) g();
}
```

## prints {"mode":"minify"}: code

```
function f(){var x=1;if(x)g()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){g()}
```

## prints {"mode":"copy"}: code

```
function f(){var x=(1);if(x)g()}
```
