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

## writes TypeScript's nodes: tree

```
Program[0,262] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="let"
    declarations: VariableDeclarator[4,14]
      id: Identifier[4,14] name="a"
        typeAnnotation: TSTypeAnnotation[5,14]
          typeAnnotation: TSTypeOperator[7,14] operator="keyof"
            typeAnnotation: TSTypeReference[13,14]
              typeName: Identifier[13,14] name="T"
  body[1]: VariableDeclaration[16,41] kind="let"
    declarations: VariableDeclarator[20,40]
      id: Identifier[20,40] name="b"
        typeAnnotation: TSTypeAnnotation[21,40]
          typeAnnotation: TSTypeOperator[23,40] operator="readonly"
            typeAnnotation: TSArrayType[32,40]
              elementType: TSStringKeyword[32,38]
  body[2]: VariableDeclaration[42,63] kind="let"
    declarations: VariableDeclarator[46,62]
      id: Identifier[46,62] name="c"
        typeAnnotation: TSTypeAnnotation[47,62]
          typeAnnotation: TSTypeOperator[49,62] operator="unique"
            typeAnnotation: TSSymbolKeyword[56,62]
  body[3]: VariableDeclaration[64,101] kind="let"
    declarations: VariableDeclarator[68,100]
      id: Identifier[68,100] name="d"
        typeAnnotation: TSTypeAnnotation[69,100]
          typeAnnotation: TSConditionalType[71,100]
            checkType: TSTypeReference[71,72]
              typeName: Identifier[71,72] name="T"
            extendsType: TSInferType[81,88]
              typeParameter: TSTypeParameter[87,88]
                name: Identifier[87,88] name="U"
            trueType: TSTypeReference[91,92]
              typeName: Identifier[91,92] name="U"
            falseType: TSNeverKeyword[95,100]
  body[4]: VariableDeclaration[102,156] kind="let"
    declarations: VariableDeclarator[106,155]
      id: Identifier[106,155] name="e"
        typeAnnotation: TSTypeAnnotation[107,155]
          typeAnnotation: TSConditionalType[109,155]
            checkType: TSTypeReference[109,110]
              typeName: Identifier[109,110] name="T"
            extendsType: TSInferType[120,142]
              typeParameter: TSTypeParameter[126,142]
                name: Identifier[126,127] name="U"
                constraint: TSStringKeyword[136,142]
            trueType: TSTypeReference[146,147]
              typeName: Identifier[146,147] name="U"
            falseType: TSNeverKeyword[150,155]
  body[5]: VariableDeclaration[157,219] kind="let"
    declarations: VariableDeclarator[161,218]
      id: Identifier[161,218] name="f"
        typeAnnotation: TSTypeAnnotation[162,218]
          typeAnnotation: TSConditionalType[164,218]
            checkType: TSTypeReference[164,165]
              typeName: Identifier[164,165] name="T"
            extendsType: TSTupleType[174,206]
              elementTypes: TSConditionalType[175,205]
                checkType: TSInferType[175,182]
                  typeParameter: TSTypeParameter[181,182]
                    name: Identifier[181,182] name="U"
                extendsType: TSStringKeyword[191,197]
                trueType: TSLiteralType[200,201]
                  literal: Literal[200,201] value=1 raw="1"
                falseType: TSLiteralType[204,205]
                  literal: Literal[204,205] value=2 raw="2"
            trueType: TSTypeReference[209,210]
              typeName: Identifier[209,210] name="U"
            falseType: TSNeverKeyword[213,218]
  body[6]: VariableDeclaration[220,247] kind="let"
    declarations: VariableDeclarator[224,246]
      id: Identifier[224,246] name="g"
        typeAnnotation: TSTypeAnnotation[225,246]
          typeAnnotation: TSArrayType[227,246]
            elementType: TSUnionType[228,243]
              types[0]: TSStringKeyword[228,234]
              types[1]: TSNumberKeyword[237,243]
  body[7]: VariableDeclaration[248,261] kind="let"
    declarations: VariableDeclarator[252,260]
      id: Identifier[252,260] name="h"
        typeAnnotation: TSTypeAnnotation[253,260]
          typeAnnotation: TSArrayType[255,260]
            elementType: TSArrayType[255,258]
              elementType: TSTypeReference[255,256]
                typeName: Identifier[255,256] name="T"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
let a: keyof T;
let b: readonly string[];
let c: unique symbol;
let d: T extends infer U ? U : never;
let e: T extends infer U extends string ? U : never;
let f: T extends [infer U extends string ? 1 : 2] ? U : never;
let g: (string | number)[];
let h: T[][];
```

## prints {"typescript":true,"mode":"minify"}: code

```
let a:keyof T;let b:readonly string[];let c:unique symbol;let d:T extends infer U?U:never;let e:T extends infer U extends string?U:never;let f:T extends[infer U extends string?1:2]?U:never;let g:(string|number)[];let h:T[][];
```
