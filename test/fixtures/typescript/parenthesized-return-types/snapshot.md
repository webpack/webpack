## blanks: code

```
const a = ()         => {};
const b = ()                  => {};
const c = (_        )                => ({ a: true });
const d = (_        )              => [true];
const e = ()             => [];
const f = ()                        => () => {};
const g = ()             => a;
const h = ()                           => ["a", 1];
const i = ()                              => ({ a: "" });
function j()         {}
async ()                  => {};

```

## writes TypeScript's nodes: tree

```
Program[0,445] sourceType="module"
  body[0]: VariableDeclaration[0,27] kind="const"
    declarations: VariableDeclarator[6,26]
      id: Identifier[6,7] name="a"
      init: ArrowFunctionExpression[10,26]
        returnType: TSTypeAnnotation[12,20]
          typeAnnotation: TSVoidKeyword[15,19]
        body: BlockStatement[24,26]
  body[1]: VariableDeclaration[28,64] kind="const"
    declarations: VariableDeclarator[34,63]
      id: Identifier[34,35] name="b"
      init: ArrowFunctionExpression[38,63]
        returnType: TSTypeAnnotation[40,57]
          typeAnnotation: TSUnionType[43,56]
            types[0]: TSVoidKeyword[43,47]
            types[1]: TSStringKeyword[50,56]
        body: BlockStatement[61,63]
  body[2]: VariableDeclaration[65,119] kind="const"
    declarations: VariableDeclarator[71,118]
      id: Identifier[71,72] name="c"
      init: ArrowFunctionExpression[75,118] expression
        params: Identifier[76,85] name="_"
          typeAnnotation: TSTypeAnnotation[77,85]
            typeAnnotation: TSNumberKeyword[79,85]
        returnType: TSTypeAnnotation[86,101]
          typeAnnotation: TSTypeLiteral[89,100]
            members: TSPropertySignature[91,98]
              key: Identifier[91,92] name="a"
              typeAnnotation: TSTypeAnnotation[92,98]
                typeAnnotation: TSLiteralType[94,98]
                  literal: Literal[94,98] value=true raw="true"
        body: ObjectExpression[106,117]
          properties: Property[108,115] kind="init"
            key: Identifier[108,109] name="a"
            value: Literal[111,115] value=true raw="true"
  body[3]: VariableDeclaration[120,165] kind="const"
    declarations: VariableDeclarator[126,164]
      id: Identifier[126,127] name="d"
      init: ArrowFunctionExpression[130,164] expression
        params: Identifier[131,140] name="_"
          typeAnnotation: TSTypeAnnotation[132,140]
            typeAnnotation: TSNumberKeyword[134,140]
        returnType: TSTypeAnnotation[141,154]
          typeAnnotation: TSTupleType[144,153]
            elementTypes: TSNamedTupleMember[145,152]
              label: Identifier[145,146] name="a"
              elementType: TSLiteralType[148,152]
                literal: Literal[148,152] value=true raw="true"
        body: ArrayExpression[158,164]
          elements: Literal[159,163] value=true raw="true"
  body[4]: VariableDeclaration[166,197] kind="const"
    declarations: VariableDeclarator[172,196]
      id: Identifier[172,173] name="e"
      init: ArrowFunctionExpression[176,196] expression
        returnType: TSTypeAnnotation[178,190]
          typeAnnotation: TSArrayType[180,190]
            elementType: TSStringKeyword[181,187]
        body: ArrayExpression[194,196]
  body[5]: VariableDeclaration[198,246] kind="const"
    declarations: VariableDeclarator[204,245]
      id: Identifier[204,205] name="f"
      init: ArrowFunctionExpression[208,245] expression
        returnType: TSTypeAnnotation[210,233]
          typeAnnotation: TSFunctionType[213,232]
            params: Identifier[214,223] name="x"
              typeAnnotation: TSTypeAnnotation[215,223]
                typeAnnotation: TSNumberKeyword[217,223]
            returnType: TSTypeAnnotation[225,232]
              typeAnnotation: TSVoidKeyword[228,232]
        body: ArrowFunctionExpression[237,245]
          body: BlockStatement[243,245]
  body[6]: VariableDeclaration[247,277] kind="const"
    declarations: VariableDeclarator[253,276]
      id: Identifier[253,254] name="g"
      init: ArrowFunctionExpression[257,276] expression
        returnType: TSTypeAnnotation[259,271]
          typeAnnotation: TSTypeQuery[262,270]
            exprName: Identifier[269,270] name="a"
        body: Identifier[275,276] name="a"
  body[7]: VariableDeclaration[278,329] kind="const"
    declarations: VariableDeclarator[284,328]
      id: Identifier[284,285] name="h"
      init: ArrowFunctionExpression[288,328] expression
        returnType: TSTypeAnnotation[290,316]
          typeAnnotation: TSTupleType[293,315]
            elementTypes[0]: TSNamedTupleMember[294,303]
              label: Identifier[294,295] name="a"
              elementType: TSStringKeyword[297,303]
            elementTypes[1]: TSNamedTupleMember[305,314]
              label: Identifier[305,306] name="b"
              elementType: TSNumberKeyword[308,314]
        body: ArrayExpression[320,328]
          elements[0]: Literal[321,324] value="a" raw="\"a\""
          elements[1]: Literal[326,327] value=1 raw="1"
  body[8]: VariableDeclaration[330,387] kind="const"
    declarations: VariableDeclarator[336,386]
      id: Identifier[336,337] name="i"
      init: ArrowFunctionExpression[340,386] expression
        returnType: TSTypeAnnotation[342,371]
          typeAnnotation: TSTypeLiteral[345,370]
            members[0]: TSPropertySignature[347,357]
              key: Identifier[347,348] name="a"
              typeAnnotation: TSTypeAnnotation[348,356]
                typeAnnotation: TSStringKeyword[350,356]
            members[1]: TSPropertySignature[358,368] optional
              key: Identifier[358,359] name="b"
              typeAnnotation: TSTypeAnnotation[360,368]
                typeAnnotation: TSNumberKeyword[362,368]
        body: ObjectExpression[376,385]
          properties: Property[378,383] kind="init"
            key: Identifier[378,379] name="a"
            value: Literal[381,383] raw="\"\""
  body[9]: FunctionDeclaration[388,411]
    id: Identifier[397,398] name="j"
    returnType: TSTypeAnnotation[400,408]
      typeAnnotation: TSVoidKeyword[403,407]
    body: BlockStatement[409,411]
  body[10]: ExpressionStatement[412,444]
    expression: ArrowFunctionExpression[412,443] async
      returnType: TSTypeAnnotation[420,437]
        typeAnnotation: TSTypeReference[423,436]
          typeName: Identifier[423,430] name="Promise"
          typeArguments: TSTypeParameterInstantiation[430,436]
            params: TSVoidKeyword[431,435]
      body: BlockStatement[441,443]
```

## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] ([10,11] )[11,12] =>[21,23] {[24,25] }[25,26] ;[26,27] const[28,33] name[34,35] =[36,37] ([38,39] )[39,40] =>[58,60] {[61,62] }[62,63] ;[63,64] const[65,70] name[71,72] =[73,74] ([75,76] name[76,77] )[85,86] =>[102,104] ([105,106] {[106,107] name[108,109] :[109,110] true[111,115] }[116,117] )[117,118] ;[118,119] const[120,125] name[126,127] =[128,129] ([130,131] name[131,132] )[140,141] =>[155,157] [[158,159] true[159,163] ][163,164] ;[164,165] const[166,171] name[172,173] =[174,175] ([176,177] )[177,178] =>[191,193] [[194,195] ][195,196] ;[196,197] const[198,203] name[204,205] =[206,207] ([208,209] )[209,210] =>[234,236] ([237,238] )[238,239] =>[240,242] {[243,244] }[244,245] ;[245,246] const[247,252] name[253,254] =[255,256] ([257,258] )[258,259] =>[272,274] name[275,276] ;[276,277] const[278,283] name[284,285] =[286,287] ([288,289] )[289,290] =>[317,319] [[320,321] string[321,324|322,323]="a" ,[324,325] num[326,327] ][327,328] ;[328,329] const[330,335] name[336,337] =[338,339] ([340,341] )[341,342] =>[372,374] ([375,376] {[376,377] name[378,379] :[379,380] string[381,383|382,382]="" }[384,385] )[385,386] ;[386,387] function[388,396] name[397,398] ([398,399] )[399,400] {[409,410] }[410,411] name[412,417] ([418,419] )[419,420] =>[438,440] {[441,442] }[442,443] ;[443,444] end=445
```

## parses: tree

```
Program[0,445] sourceType="module"
  body[0]: VariableDeclaration[0,27] kind="const"
    declarations: VariableDeclarator[6,26]
      id: Identifier[6,7] name="a"
      init: ArrowFunctionExpression[10,26]
        body: BlockStatement[24,26]
  body[1]: VariableDeclaration[28,64] kind="const"
    declarations: VariableDeclarator[34,63]
      id: Identifier[34,35] name="b"
      init: ArrowFunctionExpression[38,63]
        body: BlockStatement[61,63]
  body[2]: VariableDeclaration[65,119] kind="const"
    declarations: VariableDeclarator[71,118]
      id: Identifier[71,72] name="c"
      init: ArrowFunctionExpression[75,118] expression
        params: Identifier[76,77] name="_"
        body: ObjectExpression[106,117]
          properties: Property[108,115] kind="init"
            key: Identifier[108,109] name="a"
            value: Literal[111,115] value=true raw="true"
  body[3]: VariableDeclaration[120,165] kind="const"
    declarations: VariableDeclarator[126,164]
      id: Identifier[126,127] name="d"
      init: ArrowFunctionExpression[130,164] expression
        params: Identifier[131,132] name="_"
        body: ArrayExpression[158,164]
          elements: Literal[159,163] value=true raw="true"
  body[4]: VariableDeclaration[166,197] kind="const"
    declarations: VariableDeclarator[172,196]
      id: Identifier[172,173] name="e"
      init: ArrowFunctionExpression[176,196] expression
        body: ArrayExpression[194,196]
  body[5]: VariableDeclaration[198,246] kind="const"
    declarations: VariableDeclarator[204,245]
      id: Identifier[204,205] name="f"
      init: ArrowFunctionExpression[208,245] expression
        body: ArrowFunctionExpression[237,245]
          body: BlockStatement[243,245]
  body[6]: VariableDeclaration[247,277] kind="const"
    declarations: VariableDeclarator[253,276]
      id: Identifier[253,254] name="g"
      init: ArrowFunctionExpression[257,276] expression
        body: Identifier[275,276] name="a"
  body[7]: VariableDeclaration[278,329] kind="const"
    declarations: VariableDeclarator[284,328]
      id: Identifier[284,285] name="h"
      init: ArrowFunctionExpression[288,328] expression
        body: ArrayExpression[320,328]
          elements[0]: Literal[321,324] value="a" raw="\"a\""
          elements[1]: Literal[326,327] value=1 raw="1"
  body[8]: VariableDeclaration[330,387] kind="const"
    declarations: VariableDeclarator[336,386]
      id: Identifier[336,337] name="i"
      init: ArrowFunctionExpression[340,386] expression
        body: ObjectExpression[376,385]
          properties: Property[378,383] kind="init"
            key: Identifier[378,379] name="a"
            value: Literal[381,383] raw="\"\""
  body[9]: FunctionDeclaration[388,411]
    id: Identifier[397,398] name="j"
    body: BlockStatement[409,411]
  body[10]: ExpressionStatement[412,444]
    expression: ArrowFunctionExpression[412,443] async
      body: BlockStatement[441,443]
```

## prints {"mode":"beautify"}: code

```
const a = () => {};
const b = () => {};
const c = (_) => ({ a: true });
const d = (_) => [true];
const e = () => [];
const f = () => () => {};
const g = () => a;
const h = () => ["a", 1];
const i = () => ({ a: "" });
function j() {}
async () => {};
```

## prints {"mode":"minify"}: code

```
const a=()=>{};const b=()=>{};const c=_=>({a:true});const d=_=>[true];const e=()=>[];const f=()=>()=>{};const g=()=>a;const h=()=>["a",1];const i=()=>({a:""});function j(){}async()=>{};
```

## prints {"mode":"copy"}: code

```
const a = ()         => {};
const b = ()                  => {};
const c = (_        )                => ({ a: true });
const d = (_        )              => [true];
const e = ()             => [];
const f = ()                        => () => {};
const g = ()             => a;
const h = ()                           => ["a", 1];
const i = ()                              => ({ a: "" });
function j()         {}
async ()                  => {};

```

## prints {"typescript":true,"mode":"beautify"}: code

```
const a = (): void => {};
const b = (): void | string => {};
const c = (_: number): { a: true } => ({ a: true });
const d = (_: number): [a: true] => [true];
const e = (): string[] => [];
const f = (): ((x: number) => void) => () => {};
const g = (): typeof a => a;
const h = (): [a: string, b: number] => ["a", 1];
const i = (): { a: string; b?: number } => ({ a: "" });
function j(): void {}
async (): Promise<void> => {};
```

## prints {"typescript":true,"mode":"minify"}: code

```
const a=():void=>{};const b=():void|string=>{};const c=(_:number):{a:true}=>({a:true});const d=(_:number):[a:true]=>[true];const e=():string[]=>[];const f=():((x:number)=>void)=>()=>{};const g=():typeof a=>a;const h=():[a:string,b:number]=>["a",1];const i=():{a:string;b?:number}=>({a:""});function j():void{}async():Promise<void>=>{};
```
