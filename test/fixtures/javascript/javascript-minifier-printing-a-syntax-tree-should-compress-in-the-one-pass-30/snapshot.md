## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[14,17] name[18,19] =[20,21] name[22,31] ;[31,32] return[33,39] num[40,41] }[42,43] name[44,45] ([45,46] )[46,47] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body[0]: FunctionDeclaration[0,43]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,43]
      body[0]: VariableDeclaration[14,32] kind="var"
        declarations: VariableDeclarator[18,31]
          id: Identifier[18,19] name="a"
          init: Identifier[22,31] name="undefined"
      body[1]: ReturnStatement[33,41]
        argument: Literal[40,41] value=1 raw="1"
  body[1]: ExpressionStatement[44,47]
    expression: CallExpression[44,47]
      callee: Identifier[44,45] name="f"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var a = undefined;
  return 1;
}
f();
```

## prints {"mode":"minify"}: code

```
function f(){var a=undefined;return 1}f();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"format":{"preamble":"/* p */"}}: code

```
/* p */
function f(){return 1}f();
```

## prints {"mode":"copy"}: code

```
function f(){ var a = undefined; return 1 } f()
```
