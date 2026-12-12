## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] for[13,16] ([16,17] ;[17,18] ;[18,19] )[19,20] {[20,21] break[21,26] ;[26,27] var[27,30] name[31,32] }[32,33] return[33,39] name[40,41] }[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: FunctionDeclaration[0,42]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,42]
      body[0]: ForStatement[13,33]
        body: BlockStatement[20,33]
          body[0]: BreakStatement[21,27]
          body[1]: VariableDeclaration[27,32] kind="var"
            declarations: VariableDeclarator[31,32]
              id: Identifier[31,32] name="x"
      body[1]: ReturnStatement[33,41]
        argument: Identifier[40,41] name="x"
```

## prints {"mode":"beautify"}: code

```
function f() {
  for (;;) {
    break;
    var x;
  }
  return x;
}
```

## prints {"mode":"minify"}: code

```
function f(){for(;;){break;var x}return x}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){for(;;){break;var r}}
```

## prints {"mode":"copy"}: code

```
function f(){for(;;){break;var x}return x}
```
