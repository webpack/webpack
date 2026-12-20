## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[15,20] name[21,22] =[23,24] name[25,26] ;[26,27] name[28,33] name[34,35] =[36,37] name[38,39] ,[39,40] name[41,42] =[43,44] name[45,46] ;[46,47] }[48,49] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body: FunctionDeclaration[0,49]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,49]
      body[0]: VariableDeclaration[15,27] kind="using"
        declarations: VariableDeclarator[21,26]
          id: Identifier[21,22] name="x"
          init: Identifier[25,26] name="a"
      body[1]: VariableDeclaration[28,47] kind="using"
        declarations[0]: VariableDeclarator[34,39]
          id: Identifier[34,35] name="y"
          init: Identifier[38,39] name="b"
        declarations[1]: VariableDeclarator[41,46]
          id: Identifier[41,42] name="z"
          init: Identifier[45,46] name="c"
```

## prints {"mode":"beautify"}: code

```
function f() {
  using x = a;
  using y = b, z = c;
}
```

## prints {"mode":"minify"}: code

```
function f(){using x=a;using y=b,z=c}
```

## prints {"mode":"copy"}: code

```
function f() { using x = a; using y = b, z = c; }
```
