## blanks: code

```
let plain                  ;
let named                                                      ;
let optional           ;
let spread                       ;
let empty     = [];
let readonlyTuple                           ;

```

## tokenizes: tokens

```
name[0,3] name[4,9] ;[27,28] name[29,32] name[33,38] ;[92,93] name[94,97] name[98,106] ;[117,118] name[119,122] name[123,129] ;[152,153] name[154,157] name[158,163] =[168,169] [[170,171] ][171,172] ;[172,173] name[174,177] name[178,191] ;[218,219] end=220
```

## parses: tree

```
Program[0,220] sourceType="module"
  body[0]: VariableDeclaration[0,28] kind="let"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,9] name="plain"
  body[1]: VariableDeclaration[29,93] kind="let"
    declarations: VariableDeclarator[33,38]
      id: Identifier[33,38] name="named"
  body[2]: VariableDeclaration[94,118] kind="let"
    declarations: VariableDeclarator[98,106]
      id: Identifier[98,106] name="optional"
  body[3]: VariableDeclaration[119,153] kind="let"
    declarations: VariableDeclarator[123,129]
      id: Identifier[123,129] name="spread"
  body[4]: VariableDeclaration[154,173] kind="let"
    declarations: VariableDeclarator[158,172]
      id: Identifier[158,163] name="empty"
      init: ArrayExpression[170,172]
  body[5]: VariableDeclaration[174,219] kind="let"
    declarations: VariableDeclarator[178,191]
      id: Identifier[178,191] name="readonlyTuple"
```

## prints {"mode":"beautify"}: code

```
let plain;
let named;
let optional;
let spread;
let empty = [];
let readonlyTuple;
```

## prints {"mode":"minify"}: code

```
let plain;let named;let optional;let spread;let empty=[];let readonlyTuple;
```

## prints {"mode":"copy"}: code

```
let plain                  ;
let named                                                      ;
let optional           ;
let spread                       ;
let empty     = [];
let readonlyTuple                           ;

```

## writes TypeScript's nodes: tree

```
Program[0,220] sourceType="module"
  body[0]: VariableDeclaration[0,28] kind="let"
    declarations: VariableDeclarator[4,27]
      id: Identifier[4,27] name="plain"
        typeAnnotation: TSTypeAnnotation[9,27]
          typeAnnotation: TSTupleType[11,27]
            elementTypes[0]: TSStringKeyword[12,18]
            elementTypes[1]: TSNumberKeyword[20,26]
  body[1]: VariableDeclaration[29,93] kind="let"
    declarations: VariableDeclarator[33,92]
      id: Identifier[33,92] name="named"
        typeAnnotation: TSTypeAnnotation[38,92]
          typeAnnotation: TSTupleType[40,92]
            elementTypes[0]: TSNamedTupleMember[41,54]
              label: Identifier[41,46] name="first"
              elementType: TSStringKeyword[48,54]
            elementTypes[1]: TSNamedTupleMember[56,71] optional
              label: Identifier[56,62] name="second"
              elementType: TSNumberKeyword[65,71]
            elementTypes[2]: TSRestType[73,91]
              typeAnnotation: TSNamedTupleMember[76,91]
                label: Identifier[76,80] name="rest"
                elementType: TSArrayType[82,91]
                  elementType: TSBooleanKeyword[82,89]
  body[2]: VariableDeclaration[94,118] kind="let"
    declarations: VariableDeclarator[98,117]
      id: Identifier[98,117] name="optional"
        typeAnnotation: TSTypeAnnotation[106,117]
          typeAnnotation: TSTupleType[108,117]
            elementTypes: TSOptionalType[109,116]
              typeAnnotation: TSStringKeyword[109,115]
  body[3]: VariableDeclaration[119,153] kind="let"
    declarations: VariableDeclarator[123,152]
      id: Identifier[123,152] name="spread"
        typeAnnotation: TSTypeAnnotation[129,152]
          typeAnnotation: TSTupleType[131,152]
            elementTypes[0]: TSRestType[132,143]
              typeAnnotation: TSArrayType[135,143]
                elementType: TSStringKeyword[135,141]
            elementTypes[1]: TSNumberKeyword[145,151]
  body[4]: VariableDeclaration[154,173] kind="let"
    declarations: VariableDeclarator[158,172]
      id: Identifier[158,167] name="empty"
        typeAnnotation: TSTypeAnnotation[163,167]
          typeAnnotation: TSTupleType[165,167]
      init: ArrayExpression[170,172]
  body[5]: VariableDeclaration[174,219] kind="let"
    declarations: VariableDeclarator[178,218]
      id: Identifier[178,218] name="readonlyTuple"
        typeAnnotation: TSTypeAnnotation[191,218]
          typeAnnotation: TSTypeOperator[193,218] operator="readonly"
            typeAnnotation: TSTupleType[202,218]
              elementTypes[0]: TSNumberKeyword[203,209]
              elementTypes[1]: TSNumberKeyword[211,217]
```

## prints {"typescript":true,"mode":"beautify"}: code

```
let plain: [string, number];
let named: [first: string, second?: number, ...rest: boolean[]];
let optional: [string?];
let spread: [...string[], number];
let empty: [] = [];
let readonlyTuple: readonly [number, number];
```

## prints {"typescript":true,"mode":"minify"}: code

```
let plain:[string,number];let named:[first:string,second?:number,...rest:boolean[]];let optional:[string?];let spread:[...string[],number];let empty:[]=[];let readonlyTuple:readonly[number,number];
```
