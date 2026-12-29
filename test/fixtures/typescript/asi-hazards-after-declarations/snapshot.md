## blanks: code

```
let a
;                 
(1)
let b
;             
[1]
let c
;                     
-1
let d
;              
;              
(2)
let e;
;                 
(3)

```

## tokenizes: tokens

```
name[0,3] name[4,5] ;[6,7] ([25,26] num[26,27] )[27,28] name[29,32] name[33,34] ;[35,36] [[50,51] num[51,52] ][52,53] name[54,57] name[58,59] ;[60,61] +/-[83,84] num[84,85] name[86,89] name[90,91] ;[92,93] ;[108,109] ([124,125] num[125,126] )[126,127] name[128,131] name[132,133] ;[133,134] ;[135,136] ([154,155] num[155,156] )[156,157] end=158
```

## parses: tree

```
Program[0,158] sourceType="module"
  body[0]: VariableDeclaration[0,5] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: ExpressionStatement[25,28]
    expression: Literal[26,27] value=1 raw="1"
  body[2]: VariableDeclaration[29,34] kind="let"
    declarations: VariableDeclarator[33,34]
      id: Identifier[33,34] name="b"
  body[3]: ExpressionStatement[50,53]
    expression: ArrayExpression[50,53]
      elements: Literal[51,52] value=1 raw="1"
  body[4]: VariableDeclaration[54,59] kind="let"
    declarations: VariableDeclarator[58,59]
      id: Identifier[58,59] name="c"
  body[5]: ExpressionStatement[83,85]
    expression: UnaryExpression[83,85] prefix operator="-"
      argument: Literal[84,85] value=1 raw="1"
  body[6]: VariableDeclaration[86,91] kind="let"
    declarations: VariableDeclarator[90,91]
      id: Identifier[90,91] name="d"
  body[7]: ExpressionStatement[124,127]
    expression: Literal[125,126] value=2 raw="2"
  body[8]: VariableDeclaration[128,134] kind="let"
    declarations: VariableDeclarator[132,133]
      id: Identifier[132,133] name="e"
  body[9]: ExpressionStatement[154,157]
    expression: Literal[155,156] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
let a;
1;
let b;
[1];
let c;
-1;
let d;
2;
let e;
3;
```

## prints {"mode":"minify"}: code

```
let a;1;let b;[1];let c;-1;let d;2;let e;3;
```

## prints {"mode":"copy"}: code

```
let a
;                 
(1)
let b
;             
[1]
let c
;                     
-1
let d
;              
;              
(2)
let e;
;                 
(3)

```
