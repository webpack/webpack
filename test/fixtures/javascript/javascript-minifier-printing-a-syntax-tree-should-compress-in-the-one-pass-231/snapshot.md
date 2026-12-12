## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,18] =[18,19] num[19,20] ;[20,21] if[21,23] ([23,24] num[24,25] )[25,26] {[26,27] var[27,30] name[31,32] =[32,33] num[33,34] }[34,35] return[35,41] name[42,43] }[43,44] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body: FunctionDeclaration[0,44]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,44]
      body[0]: VariableDeclaration[13,21] kind="var"
        declarations: VariableDeclarator[17,20]
          id: Identifier[17,18] name="b"
          init: Literal[19,20] value=7 raw="7"
      body[1]: IfStatement[21,35]
        test: Literal[24,25] value=0 raw="0"
        consequent: BlockStatement[26,35]
          body: VariableDeclaration[27,34] kind="var"
            declarations: VariableDeclarator[31,34]
              id: Identifier[31,32] name="b"
              init: Literal[33,34] value=5 raw="5"
      body[2]: ReturnStatement[35,43]
        argument: Identifier[42,43] name="b"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var b = 7;
  if (0) {
    var b = 5;
  }
  return b;
}
```

## prints {"mode":"minify"}: code

```
function f(){var b=7;if(0){var b=5}return b}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){return 7}
```

## prints {"mode":"copy"}: code

```
function f(){var b=7;if(0){var b=5}return b}
```
