## blanks: code

```
function add(a        , b        )         {
	return a + b;
}
function optional(a         , b         = 1, ...rest          )       {}
function destructured({ x, y }                          , [z]           = [])         {
	return x + y + z;
}
const expression = function named(value         )                  {
	return typeof value === "string";
};
async function load(url        )                    {
	return fetch(url);
}
function* generate()                                   {
	yield 1;
}

```

## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,14] ,[22,23] name[24,25] )[33,34] {[43,44] return[46,52] name[53,54] +/-[55,56] name[57,58] ;[58,59] }[60,61] function[62,70] name[71,79] ([79,80] name[80,81] ,[90,91] name[92,93] =[102,103] num[104,105] ,[105,106] ...[107,110] name[110,114] )[124,125] {[132,133] }[133,134] function[135,143] name[144,156] ([156,157] {[157,158] name[159,160] ,[160,161] name[162,163] }[164,165] ,[191,192] [[193,194] name[194,195] ][195,196] =[207,208] [[209,210] ][210,211] )[211,212] {[221,222] return[224,230] name[231,232] +/-[233,234] name[235,236] +/-[237,238] name[239,240] ;[240,241] }[242,243] const[244,249] name[250,260] =[261,262] function[263,271] name[272,277] ([277,278] name[278,283] )[292,293] {[311,312] return[314,320] typeof[321,327] name[328,333] ==/!=/===/!==[334,337] string[338,346|339,345]="string" ;[346,347] }[348,349] ;[349,350] name[351,356] function[357,365] name[366,370] ([370,371] name[371,374] )[382,383] {[403,404] return[406,412] name[413,418] ([418,419] name[419,422] )[422,423] ;[423,424] }[425,426] function[427,435] *[435,436] name[437,445] ([445,446] )[446,447] {[482,483] name[485,490] num[491,492] ;[492,493] }[494,495] end=496
```

## parses: tree

```
Program[0,496] sourceType="module"
  body[0]: FunctionDeclaration[0,61]
    id: Identifier[9,12] name="add"
    params[0]: Identifier[13,14] name="a"
    params[1]: Identifier[24,25] name="b"
    body: BlockStatement[43,61]
      body: ReturnStatement[46,59]
        argument: BinaryExpression[53,58] operator="+"
          left: Identifier[53,54] name="a"
          right: Identifier[57,58] name="b"
  body[1]: FunctionDeclaration[62,134]
    id: Identifier[71,79] name="optional"
    params[0]: Identifier[80,81] name="a"
    params[1]: AssignmentPattern[92,105]
      left: Identifier[92,93] name="b"
      right: Literal[104,105] value=1 raw="1"
    params[2]: RestElement[107,114]
      argument: Identifier[110,114] name="rest"
    body: BlockStatement[132,134]
  body[2]: FunctionDeclaration[135,243]
    id: Identifier[144,156] name="destructured"
    params[0]: ObjectPattern[157,165]
      properties[0]: Property[159,160] shorthand kind="init"
        key: Identifier[159,160] name="x"
        value: Identifier[159,160] name="x"
      properties[1]: Property[162,163] shorthand kind="init"
        key: Identifier[162,163] name="y"
        value: Identifier[162,163] name="y"
    params[1]: AssignmentPattern[193,211]
      left: ArrayPattern[193,196]
        elements: Identifier[194,195] name="z"
      right: ArrayExpression[209,211]
    body: BlockStatement[221,243]
      body: ReturnStatement[224,241]
        argument: BinaryExpression[231,240] operator="+"
          left: BinaryExpression[231,236] operator="+"
            left: Identifier[231,232] name="x"
            right: Identifier[235,236] name="y"
          right: Identifier[239,240] name="z"
  body[3]: VariableDeclaration[244,350] kind="const"
    declarations: VariableDeclarator[250,349]
      id: Identifier[250,260] name="expression"
      init: FunctionExpression[263,349]
        id: Identifier[272,277] name="named"
        params: Identifier[278,283] name="value"
        body: BlockStatement[311,349]
          body: ReturnStatement[314,347]
            argument: BinaryExpression[321,346] operator="==="
              left: UnaryExpression[321,333] prefix operator="typeof"
                argument: Identifier[328,333] name="value"
              right: Literal[338,346] value="string" raw="\"string\""
  body[4]: FunctionDeclaration[351,426] async
    id: Identifier[366,370] name="load"
    params: Identifier[371,374] name="url"
    body: BlockStatement[403,426]
      body: ReturnStatement[406,424]
        argument: CallExpression[413,423]
          callee: Identifier[413,418] name="fetch"
          arguments: Identifier[419,422] name="url"
  body[5]: FunctionDeclaration[427,495] generator
    id: Identifier[437,445] name="generate"
    body: BlockStatement[482,495]
      body: ExpressionStatement[485,493]
        expression: YieldExpression[485,492]
          argument: Literal[491,492] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function add(a, b) {
  return a + b;
}
function optional(a, b = 1, ...rest) {}
function destructured({ x, y }, [z] = []) {
  return x + y + z;
}
const expression = function named(value) {
  return typeof value === "string";
};
async function load(url) {
  return fetch(url);
}
function* generate() {
  yield 1;
}
```

## prints {"mode":"minify"}: code

```
function add(a,b){return a+b}function optional(a,b=1,...rest){}function destructured({x,y},[z]=[]){return x+y+z}const expression=function named(value){return typeof value==="string"};async function load(url){return fetch(url)}function*generate(){yield 1}
```

## prints {"mode":"copy"}: code

```
function add(a        , b        )         {
	return a + b;
}
function optional(a         , b         = 1, ...rest          )       {}
function destructured({ x, y }                          , [z]           = [])         {
	return x + y + z;
}
const expression = function named(value         )                  {
	return typeof value === "string";
};
async function load(url        )                    {
	return fetch(url);
}
function* generate()                                   {
	yield 1;
}

```

## writes TypeScript's nodes: tree

```
Program[0,496] sourceType="module"
  body[0]: FunctionDeclaration[0,61]
    id: Identifier[9,12] name="add"
    params[0]: Identifier[13,22] name="a"
      typeAnnotation: TSTypeAnnotation[14,22]
        typeAnnotation: TSNumberKeyword[16,22]
    params[1]: Identifier[24,33] name="b"
      typeAnnotation: TSTypeAnnotation[25,33]
        typeAnnotation: TSNumberKeyword[27,33]
    returnType: TSTypeAnnotation[34,42]
      typeAnnotation: TSNumberKeyword[36,42]
    body: BlockStatement[43,61]
      body: ReturnStatement[46,59]
        argument: BinaryExpression[53,58] operator="+"
          left: Identifier[53,54] name="a"
          right: Identifier[57,58] name="b"
  body[1]: FunctionDeclaration[62,134]
    id: Identifier[71,79] name="optional"
    params[0]: Identifier[80,90] name="a" optional
      typeAnnotation: TSTypeAnnotation[82,90]
        typeAnnotation: TSStringKeyword[84,90]
    params[1]: AssignmentPattern[92,105]
      left: Identifier[92,101] name="b"
        typeAnnotation: TSTypeAnnotation[93,101]
          typeAnnotation: TSNumberKeyword[95,101]
      right: Literal[104,105] value=1 raw="1"
    params[2]: RestElement[107,124]
      argument: Identifier[110,114] name="rest"
      typeAnnotation: TSTypeAnnotation[114,124]
        typeAnnotation: TSArrayType[116,124]
          elementType: TSStringKeyword[116,122]
    returnType: TSTypeAnnotation[125,131]
      typeAnnotation: TSVoidKeyword[127,131]
    body: BlockStatement[132,134]
  body[2]: FunctionDeclaration[135,243]
    id: Identifier[144,156] name="destructured"
    params[0]: ObjectPattern[157,191]
      properties[0]: Property[159,160] shorthand kind="init"
        key: Identifier[159,160] name="x"
        value: Identifier[159,160] name="x"
      properties[1]: Property[162,163] shorthand kind="init"
        key: Identifier[162,163] name="y"
        value: Identifier[162,163] name="y"
      typeAnnotation: TSTypeAnnotation[165,191]
        typeAnnotation: TSTypeLiteral[167,191]
          members[0]: TSPropertySignature[169,179]
            key: Identifier[169,170] name="x"
            typeAnnotation: TSTypeAnnotation[170,178]
              typeAnnotation: TSNumberKeyword[172,178]
          members[1]: TSPropertySignature[180,189]
            key: Identifier[180,181] name="y"
            typeAnnotation: TSTypeAnnotation[181,189]
              typeAnnotation: TSNumberKeyword[183,189]
    params[1]: AssignmentPattern[193,211]
      left: ArrayPattern[193,206]
        elements: Identifier[194,195] name="z"
        typeAnnotation: TSTypeAnnotation[196,206]
          typeAnnotation: TSArrayType[198,206]
            elementType: TSNumberKeyword[198,204]
      right: ArrayExpression[209,211]
    returnType: TSTypeAnnotation[212,220]
      typeAnnotation: TSNumberKeyword[214,220]
    body: BlockStatement[221,243]
      body: ReturnStatement[224,241]
        argument: BinaryExpression[231,240] operator="+"
          left: BinaryExpression[231,236] operator="+"
            left: Identifier[231,232] name="x"
            right: Identifier[235,236] name="y"
          right: Identifier[239,240] name="z"
  body[3]: VariableDeclaration[244,350] kind="const"
    declarations: VariableDeclarator[250,349]
      id: Identifier[250,260] name="expression"
      init: FunctionExpression[263,349]
        id: Identifier[272,277] name="named"
        params: Identifier[278,292] name="value"
          typeAnnotation: TSTypeAnnotation[283,292]
            typeAnnotation: TSUnknownKeyword[285,292]
        returnType: TSTypeAnnotation[293,310]
          typeAnnotation: TSTypePredicate[295,310]
            parameterName: Identifier[295,300] name="value"
            typeAnnotation: TSTypeAnnotation[304,310]
              typeAnnotation: TSStringKeyword[304,310]
        body: BlockStatement[311,349]
          body: ReturnStatement[314,347]
            argument: BinaryExpression[321,346] operator="==="
              left: UnaryExpression[321,333] prefix operator="typeof"
                argument: Identifier[328,333] name="value"
              right: Literal[338,346] value="string" raw="\"string\""
  body[4]: FunctionDeclaration[351,426] async
    id: Identifier[366,370] name="load"
    params: Identifier[371,382] name="url"
      typeAnnotation: TSTypeAnnotation[374,382]
        typeAnnotation: TSStringKeyword[376,382]
    returnType: TSTypeAnnotation[383,402]
      typeAnnotation: TSTypeReference[385,402]
        typeName: Identifier[385,392] name="Promise"
        typeArguments: TSTypeParameterInstantiation[392,402]
          params: TSTypeReference[393,401]
            typeName: Identifier[393,401] name="Response"
    body: BlockStatement[403,426]
      body: ReturnStatement[406,424]
        argument: CallExpression[413,423]
          callee: Identifier[413,418] name="fetch"
          arguments: Identifier[419,422] name="url"
  body[5]: FunctionDeclaration[427,495] generator
    id: Identifier[437,445] name="generate"
    returnType: TSTypeAnnotation[447,481]
      typeAnnotation: TSTypeReference[449,481]
        typeName: Identifier[449,458] name="Generator"
        typeArguments: TSTypeParameterInstantiation[458,481]
          params[0]: TSNumberKeyword[459,465]
          params[1]: TSVoidKeyword[467,471]
          params[2]: TSUnknownKeyword[473,480]
    body: BlockStatement[482,495]
      body: ExpressionStatement[485,493]
        expression: YieldExpression[485,492]
          argument: Literal[491,492] value=1 raw="1"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
function add(a: number, b: number): number {
  return a + b;
}
function optional(a?: string, b: number = 1, ...rest: string[]): void {}
function destructured(
  { x, y }: { x: number; y: number },
  [z]: number[] = [],
): number {
  return x + y + z;
}
const expression = function named(value: unknown): value is string {
  return typeof value === "string";
};
async function load(url: string): Promise<Response> {
  return fetch(url);
}
function* generate(): Generator<number, void, unknown> {
  yield 1;
}
```

## prints {"typescript":true,"mode":"minify"}: code

```
function add(a:number,b:number):number{return a+b}function optional(a?:string,b:number=1,...rest:string[]):void{}function destructured({x,y}:{x:number;y:number},[z]:number[]=[]):number{return x+y+z}const expression=function named(value:unknown):value is string{return typeof value==="string"};async function load(url:string):Promise<Response>{return fetch(url)}function*generate():Generator<number,void,unknown>{yield 1}
```
