## blanks: code

```
;                               
 x;
a?.b            (c);
;                                     
const f =    (x   ) => foo            (x);
const result = flag ? (x        )         => foo            (x) : fallback;
const g = async    (x   ) => x << 1;
const shifted = a << b;

```

## tokenizes: tokens

```
;[0,1] name[34,35] ;[35,36] name[37,38] ?.[38,40] name[40,41] ([53,54] name[54,55] )[55,56] ;[56,57] ;[58,59] const[97,102] name[103,104] =[105,106] ([110,111] name[111,112] )[115,116] =>[117,119] name[120,123] ([135,136] name[136,137] )[137,138] ;[138,139] const[140,145] name[146,152] =[153,154] name[155,159] ?[160,161] ([162,163] name[163,164] )[172,173] =>[182,184] name[185,188] ([200,201] name[201,202] )[202,203] :[204,205] name[206,214] ;[214,215] const[216,221] name[222,223] =[224,225] name[226,231] ([235,236] name[236,237] )[240,241] =>[242,244] name[245,246] <</>>/>>>[247,249] num[250,251] ;[251,252] const[253,258] name[259,266] =[267,268] name[269,270] <</>>/>>>[271,273] name[274,275] ;[275,276] end=277
```

## parses: tree

```
Program[0,277] sourceType="module"
  body[0]: ExpressionStatement[34,36]
    expression: Identifier[34,35] name="x"
  body[1]: ExpressionStatement[37,57]
    expression: ChainExpression[37,56]
      expression: CallExpression[37,56]
        callee: MemberExpression[37,41] optional
          object: Identifier[37,38] name="a"
          property: Identifier[40,41] name="b"
        arguments: Identifier[54,55] name="c"
  body[2]: VariableDeclaration[97,139] kind="const"
    declarations: VariableDeclarator[103,138]
      id: Identifier[103,104] name="f"
      init: ArrowFunctionExpression[110,138] expression
        params: Identifier[111,112] name="x"
        body: CallExpression[120,138]
          callee: Identifier[120,123] name="foo"
          arguments: Identifier[136,137] name="x"
  body[3]: VariableDeclaration[140,215] kind="const"
    declarations: VariableDeclarator[146,214]
      id: Identifier[146,152] name="result"
      init: ConditionalExpression[155,214]
        test: Identifier[155,159] name="flag"
        consequent: ArrowFunctionExpression[162,203] expression
          params: Identifier[163,164] name="x"
          body: CallExpression[185,203]
            callee: Identifier[185,188] name="foo"
            arguments: Identifier[201,202] name="x"
        alternate: Identifier[206,214] name="fallback"
  body[4]: VariableDeclaration[216,252] kind="const"
    declarations: VariableDeclarator[222,251]
      id: Identifier[222,223] name="g"
      init: ArrowFunctionExpression[226,251] expression async
        params: Identifier[236,237] name="x"
        body: BinaryExpression[245,251] operator="<<"
          left: Identifier[245,246] name="x"
          right: Literal[250,251] value=1 raw="1"
  body[5]: VariableDeclaration[253,276] kind="const"
    declarations: VariableDeclarator[259,275]
      id: Identifier[259,266] name="shifted"
      init: BinaryExpression[269,275] operator="<<"
        left: Identifier[269,270] name="a"
        right: Identifier[274,275] name="b"
```

## prints {"mode":"beautify"}: code

```
x;
a?.b(c);
const f = (x) => foo(x);
const result = flag ? (x) => foo(x) : fallback;
const g = async (x) => x << 1;
const shifted = a << b;
```

## prints {"mode":"minify"}: code

```
x;a?.b(c);const f=x=>foo(x);const result=flag?x=>foo(x):fallback;const g=async x=>x<<1;const shifted=a<<b;
```

## prints {"mode":"copy"}: code

```
;                               
 x;
a?.b            (c);
;                                     
const f =    (x   ) => foo            (x);
const result = flag ? (x        )         => foo            (x) : fallback;
const g = async    (x   ) => x << 1;
const shifted = a << b;

```

## writes TypeScript's nodes: tree

```
Program[0,277] sourceType="module"
  body[0]: TSTypeAliasDeclaration[0,32]
    id: Identifier[5,8] name="Foo"
    typeAnnotation: TSTypeReference[11,32]
      typeName: Identifier[11,16] name="Array"
      typeArguments: TSTypeParameterInstantiation[16,32]
        params: TSFunctionType[17,31]
          typeParameters: TSTypeParameterDeclaration[17,20]
            params: TSTypeParameter[18,19]
              name: Identifier[18,19] name="T"
          params: Identifier[21,25] name="x"
            typeAnnotation: TSTypeAnnotation[22,25]
              typeAnnotation: TSTypeReference[24,25]
                typeName: Identifier[24,25] name="T"
          returnType: TSTypeAnnotation[27,31]
            typeAnnotation: TSTypeReference[30,31]
              typeName: Identifier[30,31] name="T"
  body[1]: ExpressionStatement[34,36]
    expression: Identifier[34,35] name="x"
  body[2]: ExpressionStatement[37,57]
    expression: ChainExpression[37,56]
      expression: CallExpression[37,56]
        callee: MemberExpression[37,41] optional
          object: Identifier[37,38] name="a"
          property: Identifier[40,41] name="b"
        typeArguments: TSTypeParameterInstantiation[41,53]
          params: TSFunctionType[42,52]
            typeParameters: TSTypeParameterDeclaration[42,45]
              params: TSTypeParameter[43,44]
                name: Identifier[43,44] name="T"
            returnType: TSTypeAnnotation[48,52]
              typeAnnotation: TSTypeReference[51,52]
                typeName: Identifier[51,52] name="T"
        arguments: Identifier[54,55] name="c"
  body[3]: TSTypeAliasDeclaration[58,96]
    id: Identifier[63,64] name="B"
    typeAnnotation: TSImportType[67,95]
      source: Literal[74,77] value="x" raw="\"x\""
      qualifier: Identifier[79,83] name="Type"
      typeArguments: TSTypeParameterInstantiation[83,95]
        params: TSFunctionType[84,94]
          typeParameters: TSTypeParameterDeclaration[84,87]
            params: TSTypeParameter[85,86]
              name: Identifier[85,86] name="T"
          returnType: TSTypeAnnotation[90,94]
            typeAnnotation: TSTypeReference[93,94]
              typeName: Identifier[93,94] name="T"
  body[4]: VariableDeclaration[97,139] kind="const"
    declarations: VariableDeclarator[103,138]
      id: Identifier[103,104] name="f"
      init: ArrowFunctionExpression[107,138] expression
        typeParameters: TSTypeParameterDeclaration[107,110]
          params: TSTypeParameter[108,109]
            name: Identifier[108,109] name="T"
        params: Identifier[111,115] name="x"
          typeAnnotation: TSTypeAnnotation[112,115]
            typeAnnotation: TSTypeReference[114,115]
              typeName: Identifier[114,115] name="T"
        body: CallExpression[120,138]
          callee: Identifier[120,123] name="foo"
          typeArguments: TSTypeParameterInstantiation[123,135]
            params: TSFunctionType[124,134]
              typeParameters: TSTypeParameterDeclaration[124,127]
                params: TSTypeParameter[125,126]
                  name: Identifier[125,126] name="U"
              returnType: TSTypeAnnotation[130,134]
                typeAnnotation: TSTypeReference[133,134]
                  typeName: Identifier[133,134] name="U"
          arguments: Identifier[136,137] name="x"
  body[5]: VariableDeclaration[140,215] kind="const"
    declarations: VariableDeclarator[146,214]
      id: Identifier[146,152] name="result"
      init: ConditionalExpression[155,214]
        test: Identifier[155,159] name="flag"
        consequent: ArrowFunctionExpression[162,203] expression
          params: Identifier[163,172] name="x"
            typeAnnotation: TSTypeAnnotation[164,172]
              typeAnnotation: TSNumberKeyword[166,172]
          returnType: TSTypeAnnotation[173,181]
            typeAnnotation: TSNumberKeyword[175,181]
          body: CallExpression[185,203]
            callee: Identifier[185,188] name="foo"
            typeArguments: TSTypeParameterInstantiation[188,200]
              params: TSFunctionType[189,199]
                typeParameters: TSTypeParameterDeclaration[189,192]
                  params: TSTypeParameter[190,191]
                    name: Identifier[190,191] name="T"
                returnType: TSTypeAnnotation[195,199]
                  typeAnnotation: TSTypeReference[198,199]
                    typeName: Identifier[198,199] name="T"
            arguments: Identifier[201,202] name="x"
        alternate: Identifier[206,214] name="fallback"
  body[6]: VariableDeclaration[216,252] kind="const"
    declarations: VariableDeclarator[222,251]
      id: Identifier[222,223] name="g"
      init: ArrowFunctionExpression[226,251] expression async
        typeParameters: TSTypeParameterDeclaration[232,235]
          params: TSTypeParameter[233,234]
            name: Identifier[233,234] name="T"
        params: Identifier[236,240] name="x"
          typeAnnotation: TSTypeAnnotation[237,240]
            typeAnnotation: TSTypeReference[239,240]
              typeName: Identifier[239,240] name="T"
        body: BinaryExpression[245,251] operator="<<"
          left: Identifier[245,246] name="x"
          right: Literal[250,251] value=1 raw="1"
  body[7]: VariableDeclaration[253,276] kind="const"
    declarations: VariableDeclarator[259,275]
      id: Identifier[259,266] name="shifted"
      init: BinaryExpression[269,275] operator="<<"
        left: Identifier[269,270] name="a"
        right: Identifier[274,275] name="b"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
type Foo = Array<<T>(x: T) => T>;
x;
a?.b<<T>() => T>(c);
type B = import("x").Type<<T>() => T>;
const f = <T>(x: T) => foo<<U>() => U>(x);
const result = flag ? (x: number): number => foo<<T>() => T>(x) : fallback;
const g = async <T>(x: T) => x << 1;
const shifted = a << b;
```

## prints {"typescript":true,"mode":"minify"}: code

```
type Foo=Array<<T>(x:T)=>T>;x;a?.b<<T>()=>T>(c);type B=import("x").Type<<T>()=>T>;const f=<T>(x:T)=>foo<<U>()=>U>(x);const result=flag?(x:number):number=>foo<<T>()=>T>(x):fallback;const g=async<T>(x:T)=>x<<1;const shifted=a<<b;
```
