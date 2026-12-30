## blanks: code

```
let a                      = [];
let b            = w;
let c                           = new Map();
let d      =1;

```

## tokenizes: tokens

```
name[0,3] name[4,5] =[27,28] [[29,30] ][30,31] ;[31,32] name[33,36] name[37,38] =[50,51] name[52,53] ;[53,54] name[55,58] name[59,60] =[87,88] new[89,92] name[93,96] ([96,97] )[97,98] ;[98,99] name[100,103] name[104,105] =[111,112] num[112,113] ;[113,114] end=115
```

## parses: tree

```
Program[0,115] sourceType="module"
  body[0]: VariableDeclaration[0,32] kind="let"
    declarations: VariableDeclarator[4,31]
      id: Identifier[4,5] name="a"
      init: ArrayExpression[29,31]
  body[1]: VariableDeclaration[33,54] kind="let"
    declarations: VariableDeclarator[37,53]
      id: Identifier[37,38] name="b"
      init: Identifier[52,53] name="w"
  body[2]: VariableDeclaration[55,99] kind="let"
    declarations: VariableDeclarator[59,98]
      id: Identifier[59,60] name="c"
      init: NewExpression[89,98]
        callee: Identifier[93,96] name="Map"
  body[3]: VariableDeclaration[100,114] kind="let"
    declarations: VariableDeclarator[104,113]
      id: Identifier[104,105] name="d"
      init: Literal[112,113] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
let a = [];
let b = w;
let c = new Map();
let d = 1;
```

## prints {"mode":"minify"}: code

```
let a=[];let b=w;let c=new Map;let d=1;
```

## prints {"mode":"copy"}: code

```
let a                      = [];
let b            = w;
let c                           = new Map();
let d      =1;

```

## writes TypeScript's nodes: tree

```
Program[0,115] sourceType="module"
  body[0]: VariableDeclaration[0,32] kind="let"
    declarations: VariableDeclarator[4,31]
      id: Identifier[4,27] name="a"
        typeAnnotation: TSTypeAnnotation[5,27]
          typeAnnotation: TSTypeReference[7,27]
            typeName: Identifier[7,12] name="Array"
            typeArguments: TSTypeParameterInstantiation[12,27]
              params: TSTypeReference[13,26]
                typeName: Identifier[13,18] name="Array"
                typeArguments: TSTypeParameterInstantiation[18,26]
                  params: TSNumberKeyword[19,25]
      init: ArrayExpression[29,31]
  body[1]: VariableDeclaration[33,54] kind="let"
    declarations: VariableDeclarator[37,53]
      id: Identifier[37,50] name="b"
        typeAnnotation: TSTypeAnnotation[38,50]
          typeAnnotation: TSTypeReference[40,50]
            typeName: Identifier[40,41] name="X"
            typeArguments: TSTypeParameterInstantiation[41,50]
              params: TSTypeReference[42,49]
                typeName: Identifier[42,43] name="Y"
                typeArguments: TSTypeParameterInstantiation[43,49]
                  params: TSTypeReference[44,48]
                    typeName: Identifier[44,45] name="Z"
                    typeArguments: TSTypeParameterInstantiation[45,48]
                      params: TSTypeReference[46,47]
                        typeName: Identifier[46,47] name="W"
      init: Identifier[52,53] name="w"
  body[2]: VariableDeclaration[55,99] kind="let"
    declarations: VariableDeclarator[59,98]
      id: Identifier[59,86] name="c"
        typeAnnotation: TSTypeAnnotation[60,86]
          typeAnnotation: TSTypeReference[62,86]
            typeName: Identifier[62,65] name="Map"
            typeArguments: TSTypeParameterInstantiation[65,86]
              params[0]: TSStringKeyword[66,72]
              params[1]: TSTypeReference[74,85]
                typeName: Identifier[74,77] name="Set"
                typeArguments: TSTypeParameterInstantiation[77,85]
                  params: TSNumberKeyword[78,84]
      init: NewExpression[89,98]
        callee: Identifier[93,96] name="Map"
  body[3]: VariableDeclaration[100,114] kind="let"
    declarations: VariableDeclarator[104,113]
      id: Identifier[104,111] name="d"
        typeAnnotation: TSTypeAnnotation[105,111]
          typeAnnotation: TSTypeReference[107,111]
            typeName: Identifier[107,108] name="A"
            typeArguments: TSTypeParameterInstantiation[108,111]
              params: TSTypeReference[109,110]
                typeName: Identifier[109,110] name="B"
      init: Literal[112,113] value=1 raw="1"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
let a: Array<Array<number>> = [];
let b: X<Y<Z<W>>> = w;
let c: Map<string, Set<number>> = new Map();
let d: A<B> = 1;
```

## prints {"typescript":true,"mode":"minify"}: code

```
let a:Array<Array<number>>=[];let b:X<Y<Z<W>>>=w;let c:Map<string,Set<number>>=new Map;let d:A<B>=1;
```
