## blanks: code

```
const id = (x        )         => x;
const optional = (a         , b = 1, ...rest          ) => rest;
const typed = ({ a }               )       => {};
const predicate = (x         )              => typeof x === "string";
const nested = (a        )                          => (b) => a + b;
const asyncArrow = async (url        )                => {};
const asyncOptional = async (a ) => a;
const plain = (a, b) => a + b;
const parenthesized = (a);
const generic =     (x   )    => x;
const genericTwo =                 (x   , y   ) => [x, y];
const asyncGeneric = async    (x   )             => x;

```

## tokenizes: tokens

```
const[0,5] name[6,8] =[9,10] ([11,12] name[12,13] )[21,22] =>[31,33] name[34,35] ;[35,36] const[37,42] name[43,51] =[52,53] ([54,55] name[55,56] ,[65,66] name[67,68] =[69,70] num[71,72] ,[72,73] ...[74,77] name[77,81] )[91,92] =>[93,95] name[96,100] ;[100,101] const[102,107] name[108,113] =[114,115] ([116,117] {[117,118] name[119,120] }[121,122] )[137,138] =>[145,147] {[148,149] }[149,150] ;[150,151] const[152,157] name[158,167] =[168,169] ([170,171] name[171,172] )[181,182] =>[196,198] typeof[199,205] name[206,207] ==/!=/===/!==[208,211] string[212,220|213,219]="string" ;[220,221] const[222,227] name[228,234] =[235,236] ([237,238] name[238,239] )[247,248] =>[274,276] ([277,278] name[278,279] )[279,280] =>[281,283] name[284,285] +/-[286,287] name[288,289] ;[289,290] const[291,296] name[297,307] =[308,309] name[310,315] ([316,317] name[317,320] )[328,329] =>[345,347] {[348,349] }[349,350] ;[350,351] const[352,357] name[358,371] =[372,373] name[374,379] ([380,381] name[381,382] )[383,384] =>[385,387] name[388,389] ;[389,390] const[391,396] name[397,402] =[403,404] ([405,406] name[406,407] ,[407,408] name[409,410] )[410,411] =>[412,414] name[415,416] +/-[417,418] name[419,420] ;[420,421] const[422,427] name[428,441] =[442,443] ([444,445] name[445,446] )[446,447] ;[447,448] const[449,454] name[455,462] =[463,464] ([469,470] name[470,471] )[474,475] =>[479,481] name[482,483] ;[483,484] const[485,490] name[491,501] =[502,503] ([520,521] name[521,522] ,[525,526] name[527,528] )[531,532] =>[533,535] [[536,537] name[537,538] ,[538,539] name[540,541] ][541,542] ;[542,543] const[544,549] name[550,562] =[563,564] name[565,570] ([574,575] name[575,576] )[579,580] =>[593,595] name[596,597] ;[597,598] end=599
```

## parses: tree

```
Program[0,599] sourceType="module"
  body[0]: VariableDeclaration[0,36] kind="const"
    declarations: VariableDeclarator[6,35]
      id: Identifier[6,8] name="id"
      init: ArrowFunctionExpression[11,35] expression
        params: Identifier[12,13] name="x"
        body: Identifier[34,35] name="x"
  body[1]: VariableDeclaration[37,101] kind="const"
    declarations: VariableDeclarator[43,100]
      id: Identifier[43,51] name="optional"
      init: ArrowFunctionExpression[54,100] expression
        params[0]: Identifier[55,56] name="a"
        params[1]: AssignmentPattern[67,72]
          left: Identifier[67,68] name="b"
          right: Literal[71,72] value=1 raw="1"
        params[2]: RestElement[74,81]
          argument: Identifier[77,81] name="rest"
        body: Identifier[96,100] name="rest"
  body[2]: VariableDeclaration[102,151] kind="const"
    declarations: VariableDeclarator[108,150]
      id: Identifier[108,113] name="typed"
      init: ArrowFunctionExpression[116,150]
        params: ObjectPattern[117,122]
          properties: Property[119,120] shorthand kind="init"
            key: Identifier[119,120] name="a"
            value: Identifier[119,120] name="a"
        body: BlockStatement[148,150]
  body[3]: VariableDeclaration[152,221] kind="const"
    declarations: VariableDeclarator[158,220]
      id: Identifier[158,167] name="predicate"
      init: ArrowFunctionExpression[170,220] expression
        params: Identifier[171,172] name="x"
        body: BinaryExpression[199,220] operator="==="
          left: UnaryExpression[199,207] prefix operator="typeof"
            argument: Identifier[206,207] name="x"
          right: Literal[212,220] value="string" raw="\"string\""
  body[4]: VariableDeclaration[222,290] kind="const"
    declarations: VariableDeclarator[228,289]
      id: Identifier[228,234] name="nested"
      init: ArrowFunctionExpression[237,289] expression
        params: Identifier[238,239] name="a"
        body: ArrowFunctionExpression[277,289] expression
          params: Identifier[278,279] name="b"
          body: BinaryExpression[284,289] operator="+"
            left: Identifier[284,285] name="a"
            right: Identifier[288,289] name="b"
  body[5]: VariableDeclaration[291,351] kind="const"
    declarations: VariableDeclarator[297,350]
      id: Identifier[297,307] name="asyncArrow"
      init: ArrowFunctionExpression[310,350] async
        params: Identifier[317,320] name="url"
        body: BlockStatement[348,350]
  body[6]: VariableDeclaration[352,390] kind="const"
    declarations: VariableDeclarator[358,389]
      id: Identifier[358,371] name="asyncOptional"
      init: ArrowFunctionExpression[374,389] expression async
        params: Identifier[381,382] name="a"
        body: Identifier[388,389] name="a"
  body[7]: VariableDeclaration[391,421] kind="const"
    declarations: VariableDeclarator[397,420]
      id: Identifier[397,402] name="plain"
      init: ArrowFunctionExpression[405,420] expression
        params[0]: Identifier[406,407] name="a"
        params[1]: Identifier[409,410] name="b"
        body: BinaryExpression[415,420] operator="+"
          left: Identifier[415,416] name="a"
          right: Identifier[419,420] name="b"
  body[8]: VariableDeclaration[422,448] kind="const"
    declarations: VariableDeclarator[428,447]
      id: Identifier[428,441] name="parenthesized"
      init: Identifier[445,446] name="a"
  body[9]: VariableDeclaration[449,484] kind="const"
    declarations: VariableDeclarator[455,483]
      id: Identifier[455,462] name="generic"
      init: ArrowFunctionExpression[469,483] expression
        params: Identifier[470,471] name="x"
        body: Identifier[482,483] name="x"
  body[10]: VariableDeclaration[485,543] kind="const"
    declarations: VariableDeclarator[491,542]
      id: Identifier[491,501] name="genericTwo"
      init: ArrowFunctionExpression[520,542] expression
        params[0]: Identifier[521,522] name="x"
        params[1]: Identifier[527,528] name="y"
        body: ArrayExpression[536,542]
          elements[0]: Identifier[537,538] name="x"
          elements[1]: Identifier[540,541] name="y"
  body[11]: VariableDeclaration[544,598] kind="const"
    declarations: VariableDeclarator[550,597]
      id: Identifier[550,562] name="asyncGeneric"
      init: ArrowFunctionExpression[565,597] expression async
        params: Identifier[575,576] name="x"
        body: Identifier[596,597] name="x"
```

## prints {"mode":"beautify"}: code

```
const id = (x) => x;
const optional = (a, b = 1, ...rest) => rest;
const typed = ({ a }) => {};
const predicate = (x) => typeof x === "string";
const nested = (a) => (b) => a + b;
const asyncArrow = async (url) => {};
const asyncOptional = async (a) => a;
const plain = (a, b) => a + b;
const parenthesized = a;
const generic = (x) => x;
const genericTwo = (x, y) => [x, y];
const asyncGeneric = async (x) => x;
```

## prints {"mode":"minify"}: code

```
const id=x=>x;const optional=(a,b=1,...rest)=>rest;const typed=({a})=>{};const predicate=x=>typeof x==="string";const nested=a=>b=>a+b;const asyncArrow=async url=>{};const asyncOptional=async a=>a;const plain=(a,b)=>a+b;const parenthesized=a;const generic=x=>x;const genericTwo=(x,y)=>[x,y];const asyncGeneric=async x=>x;
```

## prints {"mode":"copy"}: code

```
const id = (x        )         => x;
const optional = (a         , b = 1, ...rest          ) => rest;
const typed = ({ a }               )       => {};
const predicate = (x         )              => typeof x === "string";
const nested = (a        )                          => (b) => a + b;
const asyncArrow = async (url        )                => {};
const asyncOptional = async (a ) => a;
const plain = (a, b) => a + b;
const parenthesized = (a);
const generic =     (x   )    => x;
const genericTwo =                 (x   , y   ) => [x, y];
const asyncGeneric = async    (x   )             => x;

```

## writes TypeScript's nodes: tree

```
Program[0,599] sourceType="module"
  body[0]: VariableDeclaration[0,36] kind="const"
    declarations: VariableDeclarator[6,35]
      id: Identifier[6,8] name="id"
      init: ArrowFunctionExpression[11,35] expression
        params: Identifier[12,21] name="x"
          typeAnnotation: TSTypeAnnotation[13,21]
            typeAnnotation: TSNumberKeyword[15,21]
        returnType: TSTypeAnnotation[22,30]
          typeAnnotation: TSNumberKeyword[24,30]
        body: Identifier[34,35] name="x"
  body[1]: VariableDeclaration[37,101] kind="const"
    declarations: VariableDeclarator[43,100]
      id: Identifier[43,51] name="optional"
      init: ArrowFunctionExpression[54,100] expression
        params[0]: Identifier[55,65] name="a" optional
          typeAnnotation: TSTypeAnnotation[57,65]
            typeAnnotation: TSStringKeyword[59,65]
        params[1]: AssignmentPattern[67,72]
          left: Identifier[67,68] name="b"
          right: Literal[71,72] value=1 raw="1"
        params[2]: RestElement[74,91]
          argument: Identifier[77,81] name="rest"
          typeAnnotation: TSTypeAnnotation[81,91]
            typeAnnotation: TSArrayType[83,91]
              elementType: TSNumberKeyword[83,89]
        body: Identifier[96,100] name="rest"
  body[2]: VariableDeclaration[102,151] kind="const"
    declarations: VariableDeclarator[108,150]
      id: Identifier[108,113] name="typed"
      init: ArrowFunctionExpression[116,150]
        params: ObjectPattern[117,137]
          properties: Property[119,120] shorthand kind="init"
            key: Identifier[119,120] name="a"
            value: Identifier[119,120] name="a"
          typeAnnotation: TSTypeAnnotation[122,137]
            typeAnnotation: TSTypeLiteral[124,137]
              members: TSPropertySignature[126,135]
                key: Identifier[126,127] name="a"
                typeAnnotation: TSTypeAnnotation[127,135]
                  typeAnnotation: TSNumberKeyword[129,135]
        returnType: TSTypeAnnotation[138,144]
          typeAnnotation: TSVoidKeyword[140,144]
        body: BlockStatement[148,150]
  body[3]: VariableDeclaration[152,221] kind="const"
    declarations: VariableDeclarator[158,220]
      id: Identifier[158,167] name="predicate"
      init: ArrowFunctionExpression[170,220] expression
        params: Identifier[171,181] name="x"
          typeAnnotation: TSTypeAnnotation[172,181]
            typeAnnotation: TSUnknownKeyword[174,181]
        returnType: TSTypeAnnotation[182,195]
          typeAnnotation: TSTypePredicate[184,195]
            parameterName: Identifier[184,185] name="x"
            typeAnnotation: TSTypeAnnotation[189,195]
              typeAnnotation: TSStringKeyword[189,195]
        body: BinaryExpression[199,220] operator="==="
          left: UnaryExpression[199,207] prefix operator="typeof"
            argument: Identifier[206,207] name="x"
          right: Literal[212,220] value="string" raw="\"string\""
  body[4]: VariableDeclaration[222,290] kind="const"
    declarations: VariableDeclarator[228,289]
      id: Identifier[228,234] name="nested"
      init: ArrowFunctionExpression[237,289] expression
        params: Identifier[238,247] name="a"
          typeAnnotation: TSTypeAnnotation[239,247]
            typeAnnotation: TSNumberKeyword[241,247]
        returnType: TSTypeAnnotation[248,273]
          typeAnnotation: TSFunctionType[251,272]
            params: Identifier[252,261] name="b"
              typeAnnotation: TSTypeAnnotation[253,261]
                typeAnnotation: TSNumberKeyword[255,261]
            returnType: TSTypeAnnotation[263,272]
              typeAnnotation: TSNumberKeyword[266,272]
        body: ArrowFunctionExpression[277,289] expression
          params: Identifier[278,279] name="b"
          body: BinaryExpression[284,289] operator="+"
            left: Identifier[284,285] name="a"
            right: Identifier[288,289] name="b"
  body[5]: VariableDeclaration[291,351] kind="const"
    declarations: VariableDeclarator[297,350]
      id: Identifier[297,307] name="asyncArrow"
      init: ArrowFunctionExpression[310,350] async
        params: Identifier[317,328] name="url"
          typeAnnotation: TSTypeAnnotation[320,328]
            typeAnnotation: TSStringKeyword[322,328]
        returnType: TSTypeAnnotation[329,344]
          typeAnnotation: TSTypeReference[331,344]
            typeName: Identifier[331,338] name="Promise"
            typeArguments: TSTypeParameterInstantiation[338,344]
              params: TSVoidKeyword[339,343]
        body: BlockStatement[348,350]
  body[6]: VariableDeclaration[352,390] kind="const"
    declarations: VariableDeclarator[358,389]
      id: Identifier[358,371] name="asyncOptional"
      init: ArrowFunctionExpression[374,389] expression async
        params: Identifier[381,383] name="a" optional
        body: Identifier[388,389] name="a"
  body[7]: VariableDeclaration[391,421] kind="const"
    declarations: VariableDeclarator[397,420]
      id: Identifier[397,402] name="plain"
      init: ArrowFunctionExpression[405,420] expression
        params[0]: Identifier[406,407] name="a"
        params[1]: Identifier[409,410] name="b"
        body: BinaryExpression[415,420] operator="+"
          left: Identifier[415,416] name="a"
          right: Identifier[419,420] name="b"
  body[8]: VariableDeclaration[422,448] kind="const"
    declarations: VariableDeclarator[428,447]
      id: Identifier[428,441] name="parenthesized"
      init: Identifier[445,446] name="a"
  body[9]: VariableDeclaration[449,484] kind="const"
    declarations: VariableDeclarator[455,483]
      id: Identifier[455,462] name="generic"
      init: ArrowFunctionExpression[465,483] expression
        typeParameters: TSTypeParameterDeclaration[465,469]
          params: TSTypeParameter[466,467]
            name: Identifier[466,467] name="T"
        params: Identifier[470,474] name="x"
          typeAnnotation: TSTypeAnnotation[471,474]
            typeAnnotation: TSTypeReference[473,474]
              typeName: Identifier[473,474] name="T"
        returnType: TSTypeAnnotation[475,478]
          typeAnnotation: TSTypeReference[477,478]
            typeName: Identifier[477,478] name="T"
        body: Identifier[482,483] name="x"
  body[10]: VariableDeclaration[485,543] kind="const"
    declarations: VariableDeclarator[491,542]
      id: Identifier[491,501] name="genericTwo"
      init: ArrowFunctionExpression[504,542] expression
        typeParameters: TSTypeParameterDeclaration[504,520]
          params[0]: TSTypeParameter[505,506]
            name: Identifier[505,506] name="T"
          params[1]: TSTypeParameter[508,519]
            name: Identifier[508,509] name="U"
            constraint: TSTypeReference[518,519]
              typeName: Identifier[518,519] name="T"
        params[0]: Identifier[521,525] name="x"
          typeAnnotation: TSTypeAnnotation[522,525]
            typeAnnotation: TSTypeReference[524,525]
              typeName: Identifier[524,525] name="T"
        params[1]: Identifier[527,531] name="y"
          typeAnnotation: TSTypeAnnotation[528,531]
            typeAnnotation: TSTypeReference[530,531]
              typeName: Identifier[530,531] name="U"
        body: ArrayExpression[536,542]
          elements[0]: Identifier[537,538] name="x"
          elements[1]: Identifier[540,541] name="y"
  body[11]: VariableDeclaration[544,598] kind="const"
    declarations: VariableDeclarator[550,597]
      id: Identifier[550,562] name="asyncGeneric"
      init: ArrowFunctionExpression[565,597] expression async
        typeParameters: TSTypeParameterDeclaration[571,574]
          params: TSTypeParameter[572,573]
            name: Identifier[572,573] name="T"
        params: Identifier[575,579] name="x"
          typeAnnotation: TSTypeAnnotation[576,579]
            typeAnnotation: TSTypeReference[578,579]
              typeName: Identifier[578,579] name="T"
        returnType: TSTypeAnnotation[580,592]
          typeAnnotation: TSTypeReference[582,592]
            typeName: Identifier[582,589] name="Promise"
            typeArguments: TSTypeParameterInstantiation[589,592]
              params: TSTypeReference[590,591]
                typeName: Identifier[590,591] name="T"
        body: Identifier[596,597] name="x"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
const id = (x: number): number => x;
const optional = (a?: string, b = 1, ...rest: number[]) => rest;
const typed = ({ a }: { a: number }): void => {};
const predicate = (x: unknown): x is string => typeof x === "string";
const nested = (a: number): ((b: number) => number) => (b) => a + b;
const asyncArrow = async (url: string): Promise<void> => {};
const asyncOptional = async (a?) => a;
const plain = (a, b) => a + b;
const parenthesized = a;
const generic = <T>(x: T): T => x;
const genericTwo = <T, U extends T>(x: T, y: U) => [x, y];
const asyncGeneric = async <T>(x: T): Promise<T> => x;
```

## prints {"typescript":true,"mode":"minify"}: code

```
const id=(x:number):number=>x;const optional=(a?:string,b=1,...rest:number[])=>rest;const typed=({a}:{a:number}):void=>{};const predicate=(x:unknown):x is string=>typeof x==="string";const nested=(a:number):((b:number)=>number)=>b=>a+b;const asyncArrow=async(url:string):Promise<void>=>{};const asyncOptional=async(a?)=>a;const plain=(a,b)=>a+b;const parenthesized=a;const generic=<T>(x:T):T=>x;const genericTwo=<T,U extends T>(x:T,y:U)=>[x,y];const asyncGeneric=async<T>(x:T):Promise<T>=>x;
```
