## blanks: code

```
x      < 1;
x       < 1;
x       < 1;
x        < 1;
x       < 1;
x       < 1;
x        < 1;
x           < 1;
x            < 1;
x          < 1;
x          < 1;
x         < 1;
x           < 1;
x           < 1;
x           < 1;
x           < 1;
x         < 1;
x         < 1;
x              < 1;
x                  < 1;
x            < 1;
x         < 1;
x                  < 1;
x        << 1;

```

## tokenizes: tokens

```
name[0,1] </>/<=/>=[7,8] num[9,10] ;[10,11] name[12,13] </>/<=/>=[20,21] num[22,23] ;[23,24] name[25,26] </>/<=/>=[33,34] num[35,36] ;[36,37] name[38,39] </>/<=/>=[47,48] num[49,50] ;[50,51] name[52,53] </>/<=/>=[60,61] num[62,63] ;[63,64] name[65,66] </>/<=/>=[73,74] num[75,76] ;[76,77] name[78,79] </>/<=/>=[87,88] num[89,90] ;[90,91] name[92,93] </>/<=/>=[104,105] num[106,107] ;[107,108] name[109,110] </>/<=/>=[122,123] num[124,125] ;[125,126] name[127,128] </>/<=/>=[138,139] num[140,141] ;[141,142] name[143,144] </>/<=/>=[154,155] num[156,157] ;[157,158] name[159,160] </>/<=/>=[169,170] num[171,172] ;[172,173] name[174,175] </>/<=/>=[186,187] num[188,189] ;[189,190] name[191,192] </>/<=/>=[203,204] num[205,206] ;[206,207] name[208,209] </>/<=/>=[220,221] num[222,223] ;[223,224] name[225,226] </>/<=/>=[237,238] num[239,240] ;[240,241] name[242,243] </>/<=/>=[252,253] num[254,255] ;[255,256] name[257,258] </>/<=/>=[267,268] num[269,270] ;[270,271] name[272,273] </>/<=/>=[287,288] num[289,290] ;[290,291] name[292,293] </>/<=/>=[311,312] num[313,314] ;[314,315] name[316,317] </>/<=/>=[329,330] num[331,332] ;[332,333] name[334,335] </>/<=/>=[344,345] num[346,347] ;[347,348] name[349,350] </>/<=/>=[368,369] num[370,371] ;[371,372] name[373,374] <</>>/>>>[382,384] num[385,386] ;[386,387] end=388
```

## parses: tree

```
Program[0,388] sourceType="module"
  body[0]: ExpressionStatement[0,11]
    expression: BinaryExpression[0,10] operator="<"
      left: Identifier[0,1] name="x"
      right: Literal[9,10] value=1 raw="1"
  body[1]: ExpressionStatement[12,24]
    expression: BinaryExpression[12,23] operator="<"
      left: Identifier[12,13] name="x"
      right: Literal[22,23] value=1 raw="1"
  body[2]: ExpressionStatement[25,37]
    expression: BinaryExpression[25,36] operator="<"
      left: Identifier[25,26] name="x"
      right: Literal[35,36] value=1 raw="1"
  body[3]: ExpressionStatement[38,51]
    expression: BinaryExpression[38,50] operator="<"
      left: Identifier[38,39] name="x"
      right: Literal[49,50] value=1 raw="1"
  body[4]: ExpressionStatement[52,64]
    expression: BinaryExpression[52,63] operator="<"
      left: Identifier[52,53] name="x"
      right: Literal[62,63] value=1 raw="1"
  body[5]: ExpressionStatement[65,77]
    expression: BinaryExpression[65,76] operator="<"
      left: Identifier[65,66] name="x"
      right: Literal[75,76] value=1 raw="1"
  body[6]: ExpressionStatement[78,91]
    expression: BinaryExpression[78,90] operator="<"
      left: Identifier[78,79] name="x"
      right: Literal[89,90] value=1 raw="1"
  body[7]: ExpressionStatement[92,108]
    expression: BinaryExpression[92,107] operator="<"
      left: Identifier[92,93] name="x"
      right: Literal[106,107] value=1 raw="1"
  body[8]: ExpressionStatement[109,126]
    expression: BinaryExpression[109,125] operator="<"
      left: Identifier[109,110] name="x"
      right: Literal[124,125] value=1 raw="1"
  body[9]: ExpressionStatement[127,142]
    expression: BinaryExpression[127,141] operator="<"
      left: Identifier[127,128] name="x"
      right: Literal[140,141] value=1 raw="1"
  body[10]: ExpressionStatement[143,158]
    expression: BinaryExpression[143,157] operator="<"
      left: Identifier[143,144] name="x"
      right: Literal[156,157] value=1 raw="1"
  body[11]: ExpressionStatement[159,173]
    expression: BinaryExpression[159,172] operator="<"
      left: Identifier[159,160] name="x"
      right: Literal[171,172] value=1 raw="1"
  body[12]: ExpressionStatement[174,190]
    expression: BinaryExpression[174,189] operator="<"
      left: Identifier[174,175] name="x"
      right: Literal[188,189] value=1 raw="1"
  body[13]: ExpressionStatement[191,207]
    expression: BinaryExpression[191,206] operator="<"
      left: Identifier[191,192] name="x"
      right: Literal[205,206] value=1 raw="1"
  body[14]: ExpressionStatement[208,224]
    expression: BinaryExpression[208,223] operator="<"
      left: Identifier[208,209] name="x"
      right: Literal[222,223] value=1 raw="1"
  body[15]: ExpressionStatement[225,241]
    expression: BinaryExpression[225,240] operator="<"
      left: Identifier[225,226] name="x"
      right: Literal[239,240] value=1 raw="1"
  body[16]: ExpressionStatement[242,256]
    expression: BinaryExpression[242,255] operator="<"
      left: Identifier[242,243] name="x"
      right: Literal[254,255] value=1 raw="1"
  body[17]: ExpressionStatement[257,271]
    expression: BinaryExpression[257,270] operator="<"
      left: Identifier[257,258] name="x"
      right: Literal[269,270] value=1 raw="1"
  body[18]: ExpressionStatement[272,291]
    expression: BinaryExpression[272,290] operator="<"
      left: Identifier[272,273] name="x"
      right: Literal[289,290] value=1 raw="1"
  body[19]: ExpressionStatement[292,315]
    expression: BinaryExpression[292,314] operator="<"
      left: Identifier[292,293] name="x"
      right: Literal[313,314] value=1 raw="1"
  body[20]: ExpressionStatement[316,333]
    expression: BinaryExpression[316,332] operator="<"
      left: Identifier[316,317] name="x"
      right: Literal[331,332] value=1 raw="1"
  body[21]: ExpressionStatement[334,348]
    expression: BinaryExpression[334,347] operator="<"
      left: Identifier[334,335] name="x"
      right: Literal[346,347] value=1 raw="1"
  body[22]: ExpressionStatement[349,372]
    expression: BinaryExpression[349,371] operator="<"
      left: Identifier[349,350] name="x"
      right: Literal[370,371] value=1 raw="1"
  body[23]: ExpressionStatement[373,387]
    expression: BinaryExpression[373,386] operator="<<"
      left: Identifier[373,374] name="x"
      right: Literal[385,386] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
x < 1;
x < 1;
x < 1;
x < 1;
x < 1;
x < 1;
x < 1;
x < 1;
x < 1;
x < 1;
x < 1;
x < 1;
x < 1;
x < 1;
x < 1;
x < 1;
x < 1;
x < 1;
x < 1;
x < 1;
x < 1;
x < 1;
x < 1;
x << 1;
```

## prints {"mode":"minify"}: code

```
x<1;x<1;x<1;x<1;x<1;x<1;x<1;x<1;x<1;x<1;x<1;x<1;x<1;x<1;x<1;x<1;x<1;x<1;x<1;x<1;x<1;x<1;x<1;x<<1;
```

## prints {"mode":"copy"}: code

```
x      < 1;
x       < 1;
x       < 1;
x        < 1;
x       < 1;
x       < 1;
x        < 1;
x           < 1;
x            < 1;
x          < 1;
x          < 1;
x         < 1;
x           < 1;
x           < 1;
x           < 1;
x           < 1;
x         < 1;
x         < 1;
x              < 1;
x                  < 1;
x            < 1;
x         < 1;
x                  < 1;
x        << 1;

```

## writes TypeScript's nodes: tree

```
Program[0,388] sourceType="module"
  body[0]: ExpressionStatement[0,11]
    expression: BinaryExpression[0,10] operator="<"
      left: TSAsExpression[0,6]
        expression: Identifier[0,1] name="x"
        typeAnnotation: TSLiteralType[5,6]
          literal: Literal[5,6] value=1 raw="1"
      right: Literal[9,10] value=1 raw="1"
  body[1]: ExpressionStatement[12,24]
    expression: BinaryExpression[12,23] operator="<"
      left: TSAsExpression[12,19]
        expression: Identifier[12,13] name="x"
        typeAnnotation: TSLiteralType[17,19]
          literal: Literal[17,19] value=1n raw="1n"
      right: Literal[22,23] value=1 raw="1"
  body[2]: ExpressionStatement[25,37]
    expression: BinaryExpression[25,36] operator="<"
      left: TSAsExpression[25,32]
        expression: Identifier[25,26] name="x"
        typeAnnotation: TSLiteralType[30,32]
          literal: UnaryExpression[30,32] prefix operator="-"
            argument: Literal[31,32] value=1 raw="1"
      right: Literal[35,36] value=1 raw="1"
  body[3]: ExpressionStatement[38,51]
    expression: BinaryExpression[38,50] operator="<"
      left: TSAsExpression[38,46]
        expression: Identifier[38,39] name="x"
        typeAnnotation: TSLiteralType[43,46]
          literal: UnaryExpression[43,46] prefix operator="-"
            argument: Literal[44,46] value=1n raw="1n"
      right: Literal[49,50] value=1 raw="1"
  body[4]: ExpressionStatement[52,64]
    expression: BinaryExpression[52,63] operator="<"
      left: TSAsExpression[52,59]
        expression: Identifier[52,53] name="x"
        typeAnnotation: TSLiteralType[57,59]
          literal: Literal[57,59] raw="''"
      right: Literal[62,63] value=1 raw="1"
  body[5]: ExpressionStatement[65,77]
    expression: BinaryExpression[65,76] operator="<"
      left: TSAsExpression[65,72]
        expression: Identifier[65,66] name="x"
        typeAnnotation: TSLiteralType[70,72]
          literal: TemplateLiteral[70,72]
            quasis: TemplateElement[71,71] value={"raw":"","cooked":""} tail
      right: Literal[75,76] value=1 raw="1"
  body[6]: ExpressionStatement[78,91]
    expression: BinaryExpression[78,90] operator="<"
      left: TSAsExpression[78,86]
        expression: Identifier[78,79] name="x"
        typeAnnotation: TSAnyKeyword[83,86]
      right: Literal[89,90] value=1 raw="1"
  body[7]: ExpressionStatement[92,108]
    expression: BinaryExpression[92,107] operator="<"
      left: TSAsExpression[92,103]
        expression: Identifier[92,93] name="x"
        typeAnnotation: TSBigIntKeyword[97,103]
      right: Literal[106,107] value=1 raw="1"
  body[8]: ExpressionStatement[109,126]
    expression: BinaryExpression[109,125] operator="<"
      left: TSAsExpression[109,121]
        expression: Identifier[109,110] name="x"
        typeAnnotation: TSBooleanKeyword[114,121]
      right: Literal[124,125] value=1 raw="1"
  body[9]: ExpressionStatement[127,142]
    expression: BinaryExpression[127,141] operator="<"
      left: TSAsExpression[127,137]
        expression: Identifier[127,128] name="x"
        typeAnnotation: TSLiteralType[132,137]
          literal: Literal[132,137] value=false raw="false"
      right: Literal[140,141] value=1 raw="1"
  body[10]: ExpressionStatement[143,158]
    expression: BinaryExpression[143,157] operator="<"
      left: TSAsExpression[143,153]
        expression: Identifier[143,144] name="x"
        typeAnnotation: TSNeverKeyword[148,153]
      right: Literal[156,157] value=1 raw="1"
  body[11]: ExpressionStatement[159,173]
    expression: BinaryExpression[159,172] operator="<"
      left: TSAsExpression[159,168]
        expression: Identifier[159,160] name="x"
        typeAnnotation: TSNullKeyword[164,168]
      right: Literal[171,172] value=1 raw="1"
  body[12]: ExpressionStatement[174,190]
    expression: BinaryExpression[174,189] operator="<"
      left: TSAsExpression[174,185]
        expression: Identifier[174,175] name="x"
        typeAnnotation: TSNumberKeyword[179,185]
      right: Literal[188,189] value=1 raw="1"
  body[13]: ExpressionStatement[191,207]
    expression: BinaryExpression[191,206] operator="<"
      left: TSAsExpression[191,202]
        expression: Identifier[191,192] name="x"
        typeAnnotation: TSObjectKeyword[196,202]
      right: Literal[205,206] value=1 raw="1"
  body[14]: ExpressionStatement[208,224]
    expression: BinaryExpression[208,223] operator="<"
      left: TSAsExpression[208,219]
        expression: Identifier[208,209] name="x"
        typeAnnotation: TSStringKeyword[213,219]
      right: Literal[222,223] value=1 raw="1"
  body[15]: ExpressionStatement[225,241]
    expression: BinaryExpression[225,240] operator="<"
      left: TSAsExpression[225,236]
        expression: Identifier[225,226] name="x"
        typeAnnotation: TSSymbolKeyword[230,236]
      right: Literal[239,240] value=1 raw="1"
  body[16]: ExpressionStatement[242,256]
    expression: BinaryExpression[242,255] operator="<"
      left: TSAsExpression[242,251]
        expression: Identifier[242,243] name="x"
        typeAnnotation: TSThisType[247,251]
      right: Literal[254,255] value=1 raw="1"
  body[17]: ExpressionStatement[257,271]
    expression: BinaryExpression[257,270] operator="<"
      left: TSAsExpression[257,266]
        expression: Identifier[257,258] name="x"
        typeAnnotation: TSLiteralType[262,266]
          literal: Literal[262,266] value=true raw="true"
      right: Literal[269,270] value=1 raw="1"
  body[18]: ExpressionStatement[272,291]
    expression: BinaryExpression[272,290] operator="<"
      left: TSAsExpression[272,286]
        expression: Identifier[272,273] name="x"
        typeAnnotation: TSUndefinedKeyword[277,286]
      right: Literal[289,290] value=1 raw="1"
  body[19]: ExpressionStatement[292,315]
    expression: BinaryExpression[292,314] operator="<"
      left: TSAsExpression[292,310]
        expression: Identifier[292,293] name="x"
        typeAnnotation: TSTypeOperator[297,310] operator="unique"
          typeAnnotation: TSSymbolKeyword[304,310]
      right: Literal[313,314] value=1 raw="1"
  body[20]: ExpressionStatement[316,333]
    expression: BinaryExpression[316,332] operator="<"
      left: TSAsExpression[316,328]
        expression: Identifier[316,317] name="x"
        typeAnnotation: TSUnknownKeyword[321,328]
      right: Literal[331,332] value=1 raw="1"
  body[21]: ExpressionStatement[334,348]
    expression: BinaryExpression[334,347] operator="<"
      left: TSAsExpression[334,343]
        expression: Identifier[334,335] name="x"
        typeAnnotation: TSVoidKeyword[339,343]
      right: Literal[346,347] value=1 raw="1"
  body[22]: ExpressionStatement[349,372]
    expression: BinaryExpression[349,371] operator="<"
      left: TSAsExpression[349,367]
        expression: Identifier[349,350] name="x"
        typeAnnotation: TSTypeReference[354,367]
          typeName: TSQualifiedName[354,364]
            left: Identifier[354,360] name="number"
            right: Identifier[361,364] name="Foo"
          typeArguments: TSTypeParameterInstantiation[364,367]
            params: TSTypeReference[365,366]
              typeName: Identifier[365,366] name="T"
      right: Literal[370,371] value=1 raw="1"
  body[23]: ExpressionStatement[373,387]
    expression: BinaryExpression[373,386] operator="<<"
      left: TSAsExpression[373,381]
        expression: Identifier[373,374] name="x"
        typeAnnotation: TSAnyKeyword[378,381]
      right: Literal[385,386] value=1 raw="1"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
(x as 1) < 1;
(x as 1n) < 1;
(x as -1) < 1;
(x as -1n) < 1;
(x as "") < 1;
(x as ``) < 1;
(x as any) < 1;
(x as bigint) < 1;
(x as boolean) < 1;
(x as false) < 1;
(x as never) < 1;
(x as null) < 1;
(x as number) < 1;
(x as object) < 1;
(x as string) < 1;
(x as symbol) < 1;
(x as this) < 1;
(x as true) < 1;
(x as undefined) < 1;
(x as unique symbol) < 1;
(x as unknown) < 1;
(x as void) < 1;
(x as number.Foo<T>) < 1;
(x as any) << 1;
```

## prints {"typescript":true,"mode":"minify"}: code

```
(x as 1)<1;(x as 1n)<1;(x as-1)<1;(x as-1n)<1;(x as"")<1;(x as``)<1;(x as any)<1;(x as bigint)<1;(x as boolean)<1;(x as false)<1;(x as never)<1;(x as null)<1;(x as number)<1;(x as object)<1;(x as string)<1;(x as symbol)<1;(x as this)<1;(x as true)<1;(x as undefined)<1;(x as unique symbol)<1;(x as unknown)<1;(x as void)<1;(x as number.Foo<T>)<1;(x as any)<<1;
```
