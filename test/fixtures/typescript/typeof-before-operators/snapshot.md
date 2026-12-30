## blanks: code

```
a             << b;
a                    << b;
a                          << b;
a                          << b;
a                        << b;
a                << b;
a                < b;
a                            < b;
a                            << b;
a                       <= b;
a                          < b;
a            
< b;
a             >> b;
;                                
;                                         
;                              

```

## writes TypeScript's nodes: tree

```
Program[0,468] sourceType="module"
  body[0]: ExpressionStatement[0,19]
    expression: BinaryExpression[0,18] operator="<<"
      left: TSAsExpression[0,13]
        expression: Identifier[0,1] name="a"
        typeAnnotation: TSTypeQuery[5,13]
          exprName: Identifier[12,13] name="f"
      right: Identifier[17,18] name="b"
  body[1]: ExpressionStatement[20,46]
    expression: BinaryExpression[20,45] operator="<<"
      left: TSSatisfiesExpression[20,40]
        expression: Identifier[20,21] name="a"
        typeAnnotation: TSTypeQuery[32,40]
          exprName: Identifier[39,40] name="f"
      right: Identifier[44,45] name="b"
  body[2]: ExpressionStatement[47,79]
    expression: BinaryExpression[47,78] operator="<<"
      left: TSSatisfiesExpression[47,73]
        expression: Identifier[47,48] name="a"
        typeAnnotation: TSTypeOperator[59,73] operator="keyof"
          typeAnnotation: TSTypeQuery[65,73]
            exprName: Identifier[72,73] name="f"
      right: Identifier[77,78] name="b"
  body[3]: ExpressionStatement[80,112]
    expression: BinaryExpression[80,111] operator="<<"
      left: TSSatisfiesExpression[80,106]
        expression: Identifier[80,81] name="a"
        typeAnnotation: TSFunctionType[92,106]
          returnType: TSTypeAnnotation[95,106]
            typeAnnotation: TSTypeQuery[98,106]
              exprName: Identifier[105,106] name="f"
      right: Identifier[110,111] name="b"
  body[4]: ExpressionStatement[113,143]
    expression: BinaryExpression[113,142] operator="<<"
      left: TSSatisfiesExpression[113,137]
        expression: Identifier[113,114] name="a"
        typeAnnotation: TSUnionType[125,137]
          types[0]: TSTypeReference[125,126]
            typeName: Identifier[125,126] name="T"
          types[1]: TSTypeQuery[129,137]
            exprName: Identifier[136,137] name="f"
      right: Identifier[141,142] name="b"
  body[5]: ExpressionStatement[144,166]
    expression: BinaryExpression[144,165] operator="<<"
      left: TSAsExpression[144,160]
        expression: Identifier[144,145] name="a"
        typeAnnotation: TSTypeQuery[149,160]
          exprName: Identifier[156,157] name="f"
          typeArguments: TSTypeParameterInstantiation[157,160]
            params: TSTypeReference[158,159]
              typeName: Identifier[158,159] name="U"
      right: Identifier[164,165] name="b"
  body[6]: ExpressionStatement[167,188]
    expression: BinaryExpression[167,187] operator="<"
      left: TSAsExpression[167,183]
        expression: Identifier[167,168] name="a"
        typeAnnotation: TSTypeQuery[172,183]
          exprName: Identifier[179,180] name="f"
          typeArguments: TSTypeParameterInstantiation[180,183]
            params: TSTypeReference[181,182]
              typeName: Identifier[181,182] name="U"
      right: Identifier[186,187] name="b"
  body[7]: ExpressionStatement[189,222]
    expression: BinaryExpression[189,221] operator="<"
      left: TSAsExpression[189,217]
        expression: Identifier[189,190] name="a"
        typeAnnotation: TSTypeQuery[194,217]
          exprName: TSImportType[201,217]
            source: Literal[208,211] value="m" raw="\"m\""
            qualifier: Identifier[213,214] name="T"
            typeArguments: TSTypeParameterInstantiation[214,217]
              params: TSTypeReference[215,216]
                typeName: Identifier[215,216] name="U"
      right: Identifier[220,221] name="b"
  body[8]: ExpressionStatement[223,257]
    expression: BinaryExpression[223,256] operator="<<"
      left: TSAsExpression[223,251]
        expression: Identifier[223,224] name="a"
        typeAnnotation: TSTypeQuery[228,251]
          exprName: TSImportType[235,251]
            source: Literal[242,245] value="m" raw="\"m\""
            qualifier: Identifier[247,248] name="T"
            typeArguments: TSTypeParameterInstantiation[248,251]
              params: TSTypeReference[249,250]
                typeName: Identifier[249,250] name="U"
      right: Identifier[255,256] name="b"
  body[9]: ExpressionStatement[258,287]
    expression: BinaryExpression[258,286] operator="<="
      left: TSAsExpression[258,281]
        expression: Identifier[258,259] name="a"
        typeAnnotation: TSTypeQuery[263,281]
          exprName: TSImportType[270,281]
            source: Literal[277,280] value="m" raw="\"m\""
      right: Identifier[285,286] name="b"
  body[10]: ExpressionStatement[288,319]
    expression: BinaryExpression[288,318] operator="<"
      left: TSAsExpression[288,314]
        expression: Identifier[288,289] name="a"
        typeAnnotation: TSTypeQuery[293,314]
          exprName: Identifier[300,301] name="f"
          typeArguments: TSTypeParameterInstantiation[301,314]
            params: TSFunctionType[303,313]
              typeParameters: TSTypeParameterDeclaration[303,306]
                params: TSTypeParameter[304,305]
                  name: Identifier[304,305] name="T"
              returnType: TSTypeAnnotation[309,313]
                typeAnnotation: TSTypeReference[312,313]
                  typeName: Identifier[312,313] name="T"
      right: Identifier[317,318] name="b"
  body[11]: ExpressionStatement[320,338]
    expression: BinaryExpression[320,337] operator="<"
      left: TSAsExpression[320,333]
        expression: Identifier[320,321] name="a"
        typeAnnotation: TSTypeQuery[325,333]
          exprName: Identifier[332,333] name="f"
      right: Identifier[336,337] name="b"
  body[12]: ExpressionStatement[339,358]
    expression: BinaryExpression[339,357] operator=">>"
      left: TSAsExpression[339,352]
        expression: Identifier[339,340] name="a"
        typeAnnotation: TSTypeQuery[344,352]
          exprName: Identifier[351,352] name="f"
      right: Identifier[356,357] name="b"
  body[13]: TSTypeAliasDeclaration[359,392]
    id: Identifier[364,365] name="A"
    typeAnnotation: TSTypeQuery[368,391]
      exprName: TSImportType[375,391]
        source: Literal[382,385] value="m" raw="\"m\""
        qualifier: Identifier[387,388] name="T"
        typeArguments: TSTypeParameterInstantiation[388,391]
          params: TSTypeReference[389,390]
            typeName: Identifier[389,390] name="U"
  body[14]: TSTypeAliasDeclaration[393,435]
    id: Identifier[398,399] name="B"
    typeAnnotation: TSTypeQuery[402,434]
      exprName: TSImportType[409,434]
        source: Literal[416,419] value="m" raw="\"m\""
        qualifier: Identifier[421,422] name="T"
        typeArguments: TSTypeParameterInstantiation[422,434]
          params: TSFunctionType[423,433]
            typeParameters: TSTypeParameterDeclaration[423,426]
              params: TSTypeParameter[424,425]
                name: Identifier[424,425] name="U"
            returnType: TSTypeAnnotation[429,433]
              typeAnnotation: TSTypeReference[432,433]
                typeName: Identifier[432,433] name="U"
  body[15]: TSTypeAliasDeclaration[436,467]
    id: Identifier[441,442] name="C"
    typeAnnotation: TSTypeQuery[445,466]
      exprName: Identifier[452,453] name="f"
      typeArguments: TSTypeParameterInstantiation[453,466]
        params: TSFunctionType[455,465]
          typeParameters: TSTypeParameterDeclaration[455,458]
            params: TSTypeParameter[456,457]
              name: Identifier[456,457] name="T"
          returnType: TSTypeAnnotation[461,465]
            typeAnnotation: TSTypeReference[464,465]
              typeName: Identifier[464,465] name="T"
```

## tokenizes: tokens

```
name[0,1] <</>>/>>>[14,16] name[17,18] ;[18,19] name[20,21] <</>>/>>>[41,43] name[44,45] ;[45,46] name[47,48] <</>>/>>>[74,76] name[77,78] ;[78,79] name[80,81] <</>>/>>>[107,109] name[110,111] ;[111,112] name[113,114] <</>>/>>>[138,140] name[141,142] ;[142,143] name[144,145] <</>>/>>>[161,163] name[164,165] ;[165,166] name[167,168] </>/<=/>=[184,185] name[186,187] ;[187,188] name[189,190] </>/<=/>=[218,219] name[220,221] ;[221,222] name[223,224] <</>>/>>>[252,254] name[255,256] ;[256,257] name[258,259] </>/<=/>=[282,284] name[285,286] ;[286,287] name[288,289] </>/<=/>=[315,316] name[317,318] ;[318,319] name[320,321] </>/<=/>=[334,335] name[336,337] ;[337,338] name[339,340] <</>>/>>>[353,355] name[356,357] ;[357,358] ;[359,360] ;[393,394] ;[436,437] end=468
```

## parses: tree

```
Program[0,468] sourceType="module"
  body[0]: ExpressionStatement[0,19]
    expression: BinaryExpression[0,18] operator="<<"
      left: Identifier[0,1] name="a"
      right: Identifier[17,18] name="b"
  body[1]: ExpressionStatement[20,46]
    expression: BinaryExpression[20,45] operator="<<"
      left: Identifier[20,21] name="a"
      right: Identifier[44,45] name="b"
  body[2]: ExpressionStatement[47,79]
    expression: BinaryExpression[47,78] operator="<<"
      left: Identifier[47,48] name="a"
      right: Identifier[77,78] name="b"
  body[3]: ExpressionStatement[80,112]
    expression: BinaryExpression[80,111] operator="<<"
      left: Identifier[80,81] name="a"
      right: Identifier[110,111] name="b"
  body[4]: ExpressionStatement[113,143]
    expression: BinaryExpression[113,142] operator="<<"
      left: Identifier[113,114] name="a"
      right: Identifier[141,142] name="b"
  body[5]: ExpressionStatement[144,166]
    expression: BinaryExpression[144,165] operator="<<"
      left: Identifier[144,145] name="a"
      right: Identifier[164,165] name="b"
  body[6]: ExpressionStatement[167,188]
    expression: BinaryExpression[167,187] operator="<"
      left: Identifier[167,168] name="a"
      right: Identifier[186,187] name="b"
  body[7]: ExpressionStatement[189,222]
    expression: BinaryExpression[189,221] operator="<"
      left: Identifier[189,190] name="a"
      right: Identifier[220,221] name="b"
  body[8]: ExpressionStatement[223,257]
    expression: BinaryExpression[223,256] operator="<<"
      left: Identifier[223,224] name="a"
      right: Identifier[255,256] name="b"
  body[9]: ExpressionStatement[258,287]
    expression: BinaryExpression[258,286] operator="<="
      left: Identifier[258,259] name="a"
      right: Identifier[285,286] name="b"
  body[10]: ExpressionStatement[288,319]
    expression: BinaryExpression[288,318] operator="<"
      left: Identifier[288,289] name="a"
      right: Identifier[317,318] name="b"
  body[11]: ExpressionStatement[320,338]
    expression: BinaryExpression[320,337] operator="<"
      left: Identifier[320,321] name="a"
      right: Identifier[336,337] name="b"
  body[12]: ExpressionStatement[339,358]
    expression: BinaryExpression[339,357] operator=">>"
      left: Identifier[339,340] name="a"
      right: Identifier[356,357] name="b"
```

## prints {"mode":"beautify"}: code

```
a << b;
a << b;
a << b;
a << b;
a << b;
a << b;
a < b;
a < b;
a << b;
a <= b;
a < b;
a < b;
a >> b;
```

## prints {"mode":"minify"}: code

```
a<<b;a<<b;a<<b;a<<b;a<<b;a<<b;a<b;a<b;a<<b;a<=b;a<b;a<b;a>>b;
```

## prints {"mode":"copy"}: code

```
a             << b;
a                    << b;
a                          << b;
a                          << b;
a                        << b;
a                << b;
a                < b;
a                            < b;
a                            << b;
a                       <= b;
a                          < b;
a            
< b;
a             >> b;
;                                
;                                         
;                              

```

## prints {"typescript":true,"mode":"beautify"}: code

```
(a as typeof f) << b;
(a satisfies typeof f) << b;
(a satisfies keyof typeof f) << b;
(a satisfies () => typeof f) << b;
(a satisfies T | typeof f) << b;
(a as typeof f<U>) << b;
(a as typeof f<U>) < b;
(a as typeof import("m").T<U>) < b;
(a as typeof import("m").T<U>) << b;
(a as typeof import("m")) <= b;
(a as typeof f< <T>() => T>) < b;
(a as typeof f) < b;
(a as typeof f) >> b;
type A = typeof import("m").T<U>;
type B = typeof import("m").T<<U>() => U>;
type C = typeof f< <T>() => T>;
```

## prints {"typescript":true,"mode":"minify"}: code

```
(a as typeof f)<<b;(a satisfies typeof f)<<b;(a satisfies keyof typeof f)<<b;(a satisfies()=>typeof f)<<b;(a satisfies T|typeof f)<<b;(a as typeof f<U>)<<b;(a as typeof f<U>)<b;(a as typeof import("m").T<U>)<b;(a as typeof import("m").T<U>)<<b;(a as typeof import("m"))<=b;(a as typeof f< <T>()=>T>)<b;(a as typeof f)<b;(a as typeof f)>>b;type A=typeof import("m").T<U>;type B=typeof import("m").T<<U>()=>U>;type C=typeof f< <T>()=>T>;
```
