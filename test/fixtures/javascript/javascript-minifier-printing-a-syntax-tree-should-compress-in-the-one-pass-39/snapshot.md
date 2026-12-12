## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] if[16,18] ([19,20] name[20,21] )[21,22] {[23,24] var[25,28] name[29,30] =[31,32] name[33,34] ([34,35] )[35,36] ,[36,37] name[38,39] =[40,41] num[42,43] }[44,45] return[46,52] name[53,54] }[55,56] end=56
```

## parses: tree

```
Program[0,56] sourceType="module"
  body: FunctionDeclaration[0,56]
    id: Identifier[9,10] name="h"
    params: Identifier[11,12] name="c"
    body: BlockStatement[14,56]
      body[0]: IfStatement[16,45]
        test: Identifier[20,21] name="c"
        consequent: BlockStatement[23,45]
          body: VariableDeclaration[25,43] kind="var"
            declarations[0]: VariableDeclarator[29,36]
              id: Identifier[29,30] name="a"
              init: CallExpression[33,36]
                callee: Identifier[33,34] name="f"
            declarations[1]: VariableDeclarator[38,43]
              id: Identifier[38,39] name="b"
              init: Literal[42,43] value=2 raw="2"
      body[1]: ReturnStatement[46,54]
        argument: Identifier[53,54] name="b"
```

## prints {"mode":"beautify"}: code

```
function h(c) {
  if (c) {
    var a = f(), b = 2;
  }
  return b;
}
```

## prints {"mode":"minify"}: code

```
function h(c){if(c){var a=f(),b=2}return b}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function h(c){if(c){f();var n=2}return n}
```

## prints {"mode":"copy"}: code

```
function h(c) { if (c) { var a = f(), b = 2 } return b }
```
