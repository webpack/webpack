## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[13,16] name[17,18] =[18,19] name[19,20] ;[20,21] return[21,27] typeof[28,34] name[35,36] }[36,37] function[37,45] name[46,47] ([47,48] )[48,49] {[49,50] name[50,53] name[54,55] =[55,56] name[56,57] ;[57,58] return[58,64] typeof[65,71] name[72,73] }[73,74] end=74
```

## parses: tree

```
Program[0,74] sourceType="module"
  body[0]: FunctionDeclaration[0,37]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,37]
      body[0]: VariableDeclaration[13,21] kind="let"
        declarations: VariableDeclarator[17,20]
          id: Identifier[17,18] name="a"
          init: Identifier[19,20] name="u"
      body[1]: ReturnStatement[21,36]
        argument: UnaryExpression[28,36] prefix operator="typeof"
          argument: Identifier[35,36] name="a"
  body[1]: FunctionDeclaration[37,74]
    id: Identifier[46,47] name="g"
    body: BlockStatement[49,74]
      body[0]: VariableDeclaration[50,58] kind="let"
        declarations: VariableDeclarator[54,57]
          id: Identifier[54,55] name="a"
          init: Identifier[56,57] name="o"
      body[1]: ReturnStatement[58,73]
        argument: UnaryExpression[65,73] prefix operator="typeof"
          argument: Identifier[72,73] name="a"
```

## prints {"mode":"beautify"}: code

```
function f() {
  let a = u;
  return typeof a;
}
function g() {
  let a = o;
  return typeof a;
}
```

## prints {"mode":"minify"}: code

```
function f(){let a=u;return typeof a}function g(){let a=o;return typeof a}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){return typeof(0,u)}function g(){return typeof(0,o)}
```

## prints {"mode":"copy"}: code

```
function f(){let a=u;return typeof a}function g(){let a=o;return typeof a}
```
