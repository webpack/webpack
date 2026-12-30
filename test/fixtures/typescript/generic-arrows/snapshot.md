## blanks: code

```
const one =     (value   ) => value;
const two =    (value   )    => value;
const constrained =                         (value   ) => value;
const asyncOne = async    (value   ) => value;

```

## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] ([16,17] name[17,22] )[25,26] =>[27,29] name[30,35] ;[35,36] const[37,42] name[43,46] =[47,48] ([52,53] name[53,58] )[61,62] =>[66,68] name[69,74] ;[74,75] const[76,81] name[82,93] =[94,95] ([120,121] name[121,126] )[129,130] =>[131,133] name[134,139] ;[139,140] const[141,146] name[147,155] =[156,157] name[158,163] ([167,168] name[168,173] )[176,177] =>[178,180] name[181,186] ;[186,187] end=188
```

## parses: tree

```
Program[0,188] sourceType="module"
  body[0]: VariableDeclaration[0,36] kind="const"
    declarations: VariableDeclarator[6,35]
      id: Identifier[6,9] name="one"
      init: ArrowFunctionExpression[16,35] expression
        params: Identifier[17,22] name="value"
        body: Identifier[30,35] name="value"
  body[1]: VariableDeclaration[37,75] kind="const"
    declarations: VariableDeclarator[43,74]
      id: Identifier[43,46] name="two"
      init: ArrowFunctionExpression[52,74] expression
        params: Identifier[53,58] name="value"
        body: Identifier[69,74] name="value"
  body[2]: VariableDeclaration[76,140] kind="const"
    declarations: VariableDeclarator[82,139]
      id: Identifier[82,93] name="constrained"
      init: ArrowFunctionExpression[120,139] expression
        params: Identifier[121,126] name="value"
        body: Identifier[134,139] name="value"
  body[3]: VariableDeclaration[141,187] kind="const"
    declarations: VariableDeclarator[147,186]
      id: Identifier[147,155] name="asyncOne"
      init: ArrowFunctionExpression[158,186] expression async
        params: Identifier[168,173] name="value"
        body: Identifier[181,186] name="value"
```

## prints {"mode":"beautify"}: code

```
const one = (value) => value;
const two = (value) => value;
const constrained = (value) => value;
const asyncOne = async (value) => value;
```

## prints {"mode":"minify"}: code

```
const one=value=>value;const two=value=>value;const constrained=value=>value;const asyncOne=async value=>value;
```

## prints {"mode":"copy"}: code

```
const one =     (value   ) => value;
const two =    (value   )    => value;
const constrained =                         (value   ) => value;
const asyncOne = async    (value   ) => value;

```

## writes TypeScript's nodes: tree

```
Program[0,188] sourceType="module"
  body[0]: VariableDeclaration[0,36] kind="const"
    declarations: VariableDeclarator[6,35]
      id: Identifier[6,9] name="one"
      init: ArrowFunctionExpression[12,35] expression
        typeParameters: TSTypeParameterDeclaration[12,16]
          params: TSTypeParameter[13,14]
            name: Identifier[13,14] name="T"
        params: Identifier[17,25] name="value"
          typeAnnotation: TSTypeAnnotation[22,25]
            typeAnnotation: TSTypeReference[24,25]
              typeName: Identifier[24,25] name="T"
        body: Identifier[30,35] name="value"
  body[1]: VariableDeclaration[37,75] kind="const"
    declarations: VariableDeclarator[43,74]
      id: Identifier[43,46] name="two"
      init: ArrowFunctionExpression[49,74] expression
        typeParameters: TSTypeParameterDeclaration[49,52]
          params: TSTypeParameter[50,51]
            name: Identifier[50,51] name="T"
        params: Identifier[53,61] name="value"
          typeAnnotation: TSTypeAnnotation[58,61]
            typeAnnotation: TSTypeReference[60,61]
              typeName: Identifier[60,61] name="T"
        returnType: TSTypeAnnotation[62,65]
          typeAnnotation: TSTypeReference[64,65]
            typeName: Identifier[64,65] name="T"
        body: Identifier[69,74] name="value"
  body[2]: VariableDeclaration[76,140] kind="const"
    declarations: VariableDeclarator[82,139]
      id: Identifier[82,93] name="constrained"
      init: ArrowFunctionExpression[96,139] expression
        typeParameters: TSTypeParameterDeclaration[96,120]
          params: TSTypeParameter[97,119]
            name: Identifier[97,98] name="T"
            constraint: TSStringKeyword[107,113]
            default: TSLiteralType[116,119]
              literal: Literal[116,119] value="a" raw="\"a\""
        params: Identifier[121,129] name="value"
          typeAnnotation: TSTypeAnnotation[126,129]
            typeAnnotation: TSTypeReference[128,129]
              typeName: Identifier[128,129] name="T"
        body: Identifier[134,139] name="value"
  body[3]: VariableDeclaration[141,187] kind="const"
    declarations: VariableDeclarator[147,186]
      id: Identifier[147,155] name="asyncOne"
      init: ArrowFunctionExpression[158,186] expression async
        typeParameters: TSTypeParameterDeclaration[164,167]
          params: TSTypeParameter[165,166]
            name: Identifier[165,166] name="T"
        params: Identifier[168,176] name="value"
          typeAnnotation: TSTypeAnnotation[173,176]
            typeAnnotation: TSTypeReference[175,176]
              typeName: Identifier[175,176] name="T"
        body: Identifier[181,186] name="value"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
const one = <T>(value: T) => value;
const two = <T>(value: T): T => value;
const constrained = <T extends string = "a">(value: T) => value;
const asyncOne = async <T>(value: T) => value;
```

## prints {"typescript":true,"mode":"minify"}: code

```
const one=<T>(value:T)=>value;const two=<T>(value:T):T=>value;const constrained=<T extends string="a">(value:T)=>value;const asyncOne=async<T>(value:T)=>value;
```
