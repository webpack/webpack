## blanks: code

```
let a   \r
           \r
  = { b: 1 };\r
;       \r
    \r
     \r
let d = 1;\r

```

## tokenizes: tokens

```
name[0,3] name[4,5] =[25,26] {[27,28] name[29,30] :[30,31] num[32,33] }[34,35] ;[35,36] ;[38,39] name[61,64] name[65,66] =[67,68] num[69,70] ;[70,71] end=73
```

## parses: tree

```
Program[0,73] sourceType="module"
  body[0]: VariableDeclaration[0,36] kind="let"
    declarations: VariableDeclarator[4,35]
      id: Identifier[4,5] name="a"
      init: ObjectExpression[27,35]
        properties: Property[29,33] kind="init"
          key: Identifier[29,30] name="b"
          value: Literal[32,33] value=1 raw="1"
  body[1]: VariableDeclaration[61,71] kind="let"
    declarations: VariableDeclarator[65,70]
      id: Identifier[65,66] name="d"
      init: Literal[69,70] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
let a = { b: 1 };

let d = 1;
```

## prints {"mode":"minify"}: code

```
let a={b:1};let d=1;
```

## prints {"mode":"copy"}: code

```
let a   \r
           \r
  = { b: 1 };\r
;       \r
    \r
     \r
let d = 1;\r

```

## writes TypeScript's nodes: tree

```
Program[0,73] sourceType="module"
  body[0]: VariableDeclaration[0,36] kind="let"
    declarations: VariableDeclarator[4,35]
      id: Identifier[4,24] name="a"
        typeAnnotation: TSTypeAnnotation[5,24]
          typeAnnotation: TSTypeLiteral[7,24]
            members: TSPropertySignature[11,21]
              key: Identifier[11,12] name="b"
              typeAnnotation: TSTypeAnnotation[12,20]
                typeAnnotation: TSNumberKeyword[14,20]
      init: ObjectExpression[27,35]
        properties: Property[29,33] kind="init"
          key: Identifier[29,30] name="b"
          value: Literal[32,33] value=1 raw="1"
  body[1]: TSTypeAliasDeclaration[38,59]
    id: Identifier[43,44] name="C"
    typeAnnotation: TSUnionType[49,58]
      types[0]: TSLiteralType[51,52]
        literal: Literal[51,52] value=1 raw="1"
      types[1]: TSLiteralType[57,58]
        literal: Literal[57,58] value=2 raw="2"
  body[2]: VariableDeclaration[61,71] kind="let"
    declarations: VariableDeclarator[65,70]
      id: Identifier[65,66] name="d"
      init: Literal[69,70] value=1 raw="1"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
let a: {
  b: number;
} = { b: 1 };

type C = 1 | 2;

let d = 1;
```

## prints {"typescript":true,"mode":"minify"}: code

```
let a:{b:number}={b:1};type C=1|2;let d=1;
```
