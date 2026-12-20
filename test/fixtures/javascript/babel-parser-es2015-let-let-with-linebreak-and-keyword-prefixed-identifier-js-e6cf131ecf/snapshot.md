## tokenizes: tokens

```
name[0,3] name[4,19] =[20,21] num[22,23] ;[23,24] name[25,28] name[29,36] ;[36,37] name[38,41] name[42,45] =[46,47] num[48,49] ;[49,50] name[51,54] name[55,66] =[67,68] num[69,70] ;[70,71] end=72
```

## parses: tree

```
Program[0,72] sourceType="module"
  body[0]: VariableDeclaration[0,24] kind="let"
    declarations: VariableDeclarator[4,23]
      id: Identifier[4,19] name="instanceofhello"
      init: Literal[22,23] value=1 raw="1"
  body[1]: VariableDeclaration[25,37] kind="let"
    declarations: VariableDeclarator[29,36]
      id: Identifier[29,36] name="inhello"
  body[2]: VariableDeclaration[38,50] kind="let"
    declarations: VariableDeclarator[42,49]
      id: Identifier[42,45] name="in$"
      init: Literal[48,49] value=2 raw="2"
  body[3]: VariableDeclaration[51,71] kind="let"
    declarations: VariableDeclarator[55,70]
      id: Identifier[55,66] name="instanceof_"
      init: Literal[69,70] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
let instanceofhello = 1;
let inhello;
let in$ = 2;
let instanceof_ = 3;
```

## prints {"mode":"minify"}: code

```
let instanceofhello=1;let inhello;let in$=2;let instanceof_=3;
```

## prints {"mode":"copy"}: code

```
let
instanceofhello = 1;
let
inhello;
let
in$ = 2;
let
instanceof_ = 3;

```
