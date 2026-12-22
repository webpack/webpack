## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,18] =[18,19] name[19,20] ([20,21] )[21,22] ;[22,23] {[23,24] var[24,27] name[28,29] =[29,30] name[30,31] ([31,32] name[32,33] )[33,34] }[34,35] return[35,41] [[41,42] name[42,43] ,[43,44] name[44,45] ][45,46] }[46,47] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body: FunctionDeclaration[0,47]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,47]
      body[0]: VariableDeclaration[13,23] kind="var"
        declarations: VariableDeclarator[17,22]
          id: Identifier[17,18] name="a"
          init: CallExpression[19,22]
            callee: Identifier[19,20] name="g"
      body[1]: BlockStatement[23,35]
        body: VariableDeclaration[24,34] kind="var"
          declarations: VariableDeclarator[28,34]
            id: Identifier[28,29] name="b"
            init: CallExpression[30,34]
              callee: Identifier[30,31] name="h"
              arguments: Identifier[32,33] name="a"
      body[2]: ReturnStatement[35,46]
        argument: ArrayExpression[41,46]
          elements[0]: Identifier[42,43] name="a"
          elements[1]: Identifier[44,45] name="b"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var a = g();
  {
    var b = h(a);
  }
  return [a, b];
}
```

## prints {"mode":"minify"}: code

```
function f(){var a=g();{var b=h(a)}return[a,b]}
```

## prints {"mode":"copy"}: code

```
function f(){var a=g();{var b=h(a)}return[a,b]}
```

## prints {"mode":"beautify","compress":{},"mangle":false}: code

```
function f() {
  var a = g();
  return [a, h(a)];
}
```
