## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] =[19,20] +/-[20,21] name[21,22] ;[22,23] return[23,29] [[29,30] name[30,31] ][31,32] }[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: FunctionDeclaration[0,33]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,33]
      body[0]: VariableDeclaration[14,23] kind="var"
        declarations: VariableDeclarator[18,22]
          id: Identifier[18,19] name="b"
          init: UnaryExpression[20,22] prefix operator="-"
            argument: Identifier[21,22] name="a"
      body[1]: ReturnStatement[23,32]
        argument: ArrayExpression[29,32]
          elements: Identifier[30,31] name="b"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  var b = -a;
  return [b];
}
```

## prints {"mode":"minify"}: code

```
function f(a){var b=-a;return[b]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(a){return[-a]}
```

## prints {"mode":"copy"}: code

```
function f(a){var b=-a;return[b]}
```
