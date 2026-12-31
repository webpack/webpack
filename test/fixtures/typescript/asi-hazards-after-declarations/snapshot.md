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

## writes TypeScript's nodes: tree

```
Program[0,158] sourceType="module"
  body[0]: VariableDeclaration[0,5] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: TSInterfaceDeclaration[6,24]
    id: Identifier[16,21] name="Shape"
    body: TSInterfaceBody[22,24]
  body[2]: ExpressionStatement[25,28]
    expression: Literal[26,27] value=1 raw="1"
  body[3]: VariableDeclaration[29,34] kind="let"
    declarations: VariableDeclarator[33,34]
      id: Identifier[33,34] name="b"
  body[4]: TSTypeAliasDeclaration[35,49]
    id: Identifier[40,45] name="Alias"
    typeAnnotation: TSLiteralType[48,49]
      literal: Literal[48,49] value=1 raw="1"
  body[5]: ExpressionStatement[50,53]
    expression: ArrayExpression[50,53]
      elements: Literal[51,52] value=1 raw="1"
  body[6]: VariableDeclaration[54,59] kind="let"
    declarations: VariableDeclarator[58,59]
      id: Identifier[58,59] name="c"
  body[7]: VariableDeclaration[60,82] declare kind="const"
    declarations: VariableDeclarator[74,82]
      id: Identifier[74,82] name="value"
        typeAnnotation: TSTypeAnnotation[79,82]
          typeAnnotation: TSLiteralType[81,82]
            literal: Literal[81,82] value=1 raw="1"
  body[8]: ExpressionStatement[83,85]
    expression: UnaryExpression[83,85] prefix operator="-"
      argument: Literal[84,85] value=1 raw="1"
  body[9]: VariableDeclaration[86,91] kind="let"
    declarations: VariableDeclarator[90,91]
      id: Identifier[90,91] name="d"
  body[10]: TSTypeAliasDeclaration[92,107]
    id: Identifier[97,102] name="First"
    typeAnnotation: TSLiteralType[105,106]
      literal: Literal[105,106] value=1 raw="1"
  body[11]: TSTypeAliasDeclaration[108,123]
    id: Identifier[113,119] name="Second"
    typeAnnotation: TSLiteralType[122,123]
      literal: Literal[122,123] value=2 raw="2"
  body[12]: ExpressionStatement[124,127]
    expression: Literal[125,126] value=2 raw="2"
  body[13]: VariableDeclaration[128,134] kind="let"
    declarations: VariableDeclarator[132,133]
      id: Identifier[132,133] name="e"
  body[14]: TSInterfaceDeclaration[135,153]
    id: Identifier[145,150] name="Other"
    body: TSInterfaceBody[151,153]
  body[15]: ExpressionStatement[154,157]
    expression: Literal[155,156] value=3 raw="3"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
let a;
interface Shape {}
1;
let b;
type Alias = 1;
[1];
let c;
declare const value: 1;
-1;
let d;
type First = 1;
type Second = 2;
2;
let e;
interface Other {}
3;
```

## prints {"typescript":true,"mode":"minify"}: code

```
let a;interface Shape{}1;let b;type Alias=1;[1];let c;declare const value:1;-1;let d;type First=1;type Second=2;2;let e;interface Other{}3;
```
