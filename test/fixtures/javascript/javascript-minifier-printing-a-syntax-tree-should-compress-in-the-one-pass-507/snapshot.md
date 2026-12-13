## tokenizes: tokens

```
!/~[0,1] ([1,2] name[2,3] ==/!=/===/!==[3,5] name[5,6] )[6,7] ;[7,8] var[8,11] name[12,13] =[13,14] !/~[14,15] ([15,16] name[16,17] ==/!=/===/!==[17,19] name[19,20] )[20,21] ;[21,22] function[22,30] name[31,32] ([32,33] )[33,34] {[34,35] return[35,41] !/~[41,42] ([42,43] name[43,44] ==/!=/===/!==[44,47] name[47,48] )[48,49] }[49,50] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body[0]: ExpressionStatement[0,8]
    expression: UnaryExpression[0,7] prefix operator="!"
      argument: BinaryExpression[2,6] operator="=="
        left: Identifier[2,3] name="a"
        right: Identifier[5,6] name="b"
  body[1]: VariableDeclaration[8,22] kind="var"
    declarations: VariableDeclarator[12,21]
      id: Identifier[12,13] name="v"
      init: UnaryExpression[14,21] prefix operator="!"
        argument: BinaryExpression[16,20] operator="=="
          left: Identifier[16,17] name="a"
          right: Identifier[19,20] name="b"
  body[2]: FunctionDeclaration[22,50]
    id: Identifier[31,32] name="g"
    body: BlockStatement[34,50]
      body: ReturnStatement[35,49]
        argument: UnaryExpression[41,49] prefix operator="!"
          argument: BinaryExpression[43,48] operator="==="
            left: Identifier[43,44] name="a"
            right: Identifier[47,48] name="b"
```

## prints {"mode":"beautify"}: code

```
!(a == b);
var v = !(a == b);
function g() {
  return !(a === b);
}
```

## prints {"mode":"minify"}: code

```
!(a==b);var v=!(a==b);function g(){return!(a===b)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
a==b;var v=a!=b;function g(){return a!==b}
```

## prints {"mode":"copy"}: code

```
!(a==b);var v=!(a==b);function g(){return!(a===b)}
```
