## blanks: code

```
let single     ;
let double     ;
let negative    ;
let big      ;
let truthy      ;
let falsy       ;
let empty      ;
let missing           ;
let nothing      ;
let thisType      ;
let template            ;

```

## tokenizes: tokens

```
name[0,3] name[4,10] ;[15,16] name[17,20] name[21,27] ;[32,33] name[34,37] name[38,46] ;[50,51] name[52,55] name[56,59] ;[65,66] name[67,70] name[71,77] ;[83,84] name[85,88] name[89,94] ;[101,102] name[103,106] name[107,112] ;[118,119] name[120,123] name[124,131] ;[142,143] name[144,147] name[148,155] ;[161,162] name[163,166] name[167,175] ;[181,182] name[183,186] name[187,195] ;[207,208] end=209
```

## parses: tree

```
Program[0,209] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="let"
    declarations: VariableDeclarator[4,10]
      id: Identifier[4,10] name="single"
  body[1]: VariableDeclaration[17,33] kind="let"
    declarations: VariableDeclarator[21,27]
      id: Identifier[21,27] name="double"
  body[2]: VariableDeclaration[34,51] kind="let"
    declarations: VariableDeclarator[38,46]
      id: Identifier[38,46] name="negative"
  body[3]: VariableDeclaration[52,66] kind="let"
    declarations: VariableDeclarator[56,59]
      id: Identifier[56,59] name="big"
  body[4]: VariableDeclaration[67,84] kind="let"
    declarations: VariableDeclarator[71,77]
      id: Identifier[71,77] name="truthy"
  body[5]: VariableDeclaration[85,102] kind="let"
    declarations: VariableDeclarator[89,94]
      id: Identifier[89,94] name="falsy"
  body[6]: VariableDeclaration[103,119] kind="let"
    declarations: VariableDeclarator[107,112]
      id: Identifier[107,112] name="empty"
  body[7]: VariableDeclaration[120,143] kind="let"
    declarations: VariableDeclarator[124,131]
      id: Identifier[124,131] name="missing"
  body[8]: VariableDeclaration[144,162] kind="let"
    declarations: VariableDeclarator[148,155]
      id: Identifier[148,155] name="nothing"
  body[9]: VariableDeclaration[163,182] kind="let"
    declarations: VariableDeclarator[167,175]
      id: Identifier[167,175] name="thisType"
  body[10]: VariableDeclaration[183,208] kind="let"
    declarations: VariableDeclarator[187,195]
      id: Identifier[187,195] name="template"
```

## prints {"mode":"beautify"}: code

```
let single;
let double;
let negative;
let big;
let truthy;
let falsy;
let empty;
let missing;
let nothing;
let thisType;
let template;
```

## prints {"mode":"minify"}: code

```
let single;let double;let negative;let big;let truthy;let falsy;let empty;let missing;let nothing;let thisType;let template;
```

## prints {"mode":"copy"}: code

```
let single     ;
let double     ;
let negative    ;
let big      ;
let truthy      ;
let falsy       ;
let empty      ;
let missing           ;
let nothing      ;
let thisType      ;
let template            ;

```
