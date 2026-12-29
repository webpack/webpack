## blanks: code

```
let a         ;
let b                   ;
let c               ;
let d                               ;
let e                                                ;
let f                                                        ;
let g                     ;
let h       ;

```

## tokenizes: tokens

```
name[0,3] name[4,5] ;[14,15] name[16,19] name[20,21] ;[40,41] name[42,45] name[46,47] ;[62,63] name[64,67] name[68,69] ;[100,101] name[102,105] name[106,107] ;[155,156] name[157,160] name[161,162] ;[218,219] name[220,223] name[224,225] ;[246,247] name[248,251] name[252,253] ;[260,261] end=262
```

## parses: tree

```
Program[0,262] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: VariableDeclaration[16,41] kind="let"
    declarations: VariableDeclarator[20,21]
      id: Identifier[20,21] name="b"
  body[2]: VariableDeclaration[42,63] kind="let"
    declarations: VariableDeclarator[46,47]
      id: Identifier[46,47] name="c"
  body[3]: VariableDeclaration[64,101] kind="let"
    declarations: VariableDeclarator[68,69]
      id: Identifier[68,69] name="d"
  body[4]: VariableDeclaration[102,156] kind="let"
    declarations: VariableDeclarator[106,107]
      id: Identifier[106,107] name="e"
  body[5]: VariableDeclaration[157,219] kind="let"
    declarations: VariableDeclarator[161,162]
      id: Identifier[161,162] name="f"
  body[6]: VariableDeclaration[220,247] kind="let"
    declarations: VariableDeclarator[224,225]
      id: Identifier[224,225] name="g"
  body[7]: VariableDeclaration[248,261] kind="let"
    declarations: VariableDeclarator[252,253]
      id: Identifier[252,253] name="h"
```

## prints {"mode":"beautify"}: code

```
let a;
let b;
let c;
let d;
let e;
let f;
let g;
let h;
```

## prints {"mode":"minify"}: code

```
let a;let b;let c;let d;let e;let f;let g;let h;
```

## prints {"mode":"copy"}: code

```
let a         ;
let b                   ;
let c               ;
let d                               ;
let e                                                ;
let f                                                        ;
let g                     ;
let h       ;

```
