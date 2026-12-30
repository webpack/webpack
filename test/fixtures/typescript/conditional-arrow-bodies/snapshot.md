## blanks: code

```
const a = flag ? (x        )         => pick                (x) : null;
const b = flag ? (x        )         => `${x}` : null;
const c = flag ? (x        )         => `${x}${pick      (x)}` : null;
const d = flag ? (x        )          => x < 1 : null;
const e = flag ? (x        )          => x < 1 && x > 0 : null;
const f = flag ? (x        )           => [x, x] : null;
const g = flag ? ()          =>                      (x   ) => x : null;
const h = flag ? (x        )         => (x,     (y   ) => y)(x) : null;

```

## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] name[10,14] ?[15,16] ([17,18] name[18,19] )[27,28] =>[37,39] name[40,44] ([60,61] name[61,62] )[62,63] :[64,65] null[66,70] ;[70,71] const[72,77] name[78,79] =[80,81] name[82,86] ?[87,88] ([89,90] name[90,91] )[99,100] =>[109,111] `[112,113] template[113,113] ${[113,115] name[115,116] }[116,117] template[117,117] `[117,118] :[119,120] null[121,125] ;[125,126] const[127,132] name[133,134] =[135,136] name[137,141] ?[142,143] ([144,145] name[145,146] )[154,155] =>[164,166] `[167,168] template[168,168] ${[168,170] name[170,171] }[171,172] template[172,172] ${[172,174] name[174,178] ([184,185] name[185,186] )[186,187] }[187,188] template[188,188] `[188,189] :[190,191] null[192,196] ;[196,197] const[198,203] name[204,205] =[206,207] name[208,212] ?[213,214] ([215,216] name[216,217] )[225,226] =>[236,238] name[239,240] </>/<=/>=[241,242] num[243,244] :[245,246] null[247,251] ;[251,252] const[253,258] name[259,260] =[261,262] name[263,267] ?[268,269] ([270,271] name[271,272] )[280,281] =>[291,293] name[294,295] </>/<=/>=[296,297] num[298,299] &&[300,302] name[303,304] </>/<=/>=[305,306] num[307,308] :[309,310] null[311,315] ;[315,316] const[317,322] name[323,324] =[325,326] name[327,331] ?[332,333] ([334,335] name[335,336] )[344,345] =>[356,358] [[359,360] name[360,361] ,[361,362] name[363,364] ][364,365] :[366,367] null[368,372] ;[372,373] const[374,379] name[380,381] =[382,383] name[384,388] ?[389,390] ([391,392] )[392,393] =>[403,405] ([427,428] name[428,429] )[432,433] =>[434,436] name[437,438] :[439,440] null[441,445] ;[445,446] const[447,452] name[453,454] =[455,456] name[457,461] ?[462,463] ([464,465] name[465,466] )[474,475] =>[484,486] ([487,488] name[488,489] ,[489,490] ([495,496] name[496,497] )[500,501] =>[502,504] name[505,506] )[506,507] ([507,508] name[508,509] )[509,510] :[511,512] null[513,517] ;[517,518] end=519
```

## parses: tree

```
Program[0,519] sourceType="module"
  body[0]: VariableDeclaration[0,71] kind="const"
    declarations: VariableDeclarator[6,70]
      id: Identifier[6,7] name="a"
      init: ConditionalExpression[10,70]
        test: Identifier[10,14] name="flag"
        consequent: ArrowFunctionExpression[17,63] expression
          params: Identifier[18,19] name="x"
          body: CallExpression[40,63]
            callee: Identifier[40,44] name="pick"
            arguments: Identifier[61,62] name="x"
        alternate: Literal[66,70] raw="null"
  body[1]: VariableDeclaration[72,126] kind="const"
    declarations: VariableDeclarator[78,125]
      id: Identifier[78,79] name="b"
      init: ConditionalExpression[82,125]
        test: Identifier[82,86] name="flag"
        consequent: ArrowFunctionExpression[89,118] expression
          params: Identifier[90,91] name="x"
          body: TemplateLiteral[112,118]
            quasis[0]: TemplateElement[113,113] value={"raw":"","cooked":""}
            quasis[1]: TemplateElement[117,117] value={"raw":"","cooked":""} tail
            expressions: Identifier[115,116] name="x"
        alternate: Literal[121,125] raw="null"
  body[2]: VariableDeclaration[127,197] kind="const"
    declarations: VariableDeclarator[133,196]
      id: Identifier[133,134] name="c"
      init: ConditionalExpression[137,196]
        test: Identifier[137,141] name="flag"
        consequent: ArrowFunctionExpression[144,189] expression
          params: Identifier[145,146] name="x"
          body: TemplateLiteral[167,189]
            quasis[0]: TemplateElement[168,168] value={"raw":"","cooked":""}
            quasis[1]: TemplateElement[172,172] value={"raw":"","cooked":""}
            quasis[2]: TemplateElement[188,188] value={"raw":"","cooked":""} tail
            expressions[0]: Identifier[170,171] name="x"
            expressions[1]: CallExpression[174,187]
              callee: Identifier[174,178] name="pick"
              arguments: Identifier[185,186] name="x"
        alternate: Literal[192,196] raw="null"
  body[3]: VariableDeclaration[198,252] kind="const"
    declarations: VariableDeclarator[204,251]
      id: Identifier[204,205] name="d"
      init: ConditionalExpression[208,251]
        test: Identifier[208,212] name="flag"
        consequent: ArrowFunctionExpression[215,244] expression
          params: Identifier[216,217] name="x"
          body: BinaryExpression[239,244] operator="<"
            left: Identifier[239,240] name="x"
            right: Literal[243,244] value=1 raw="1"
        alternate: Literal[247,251] raw="null"
  body[4]: VariableDeclaration[253,316] kind="const"
    declarations: VariableDeclarator[259,315]
      id: Identifier[259,260] name="e"
      init: ConditionalExpression[263,315]
        test: Identifier[263,267] name="flag"
        consequent: ArrowFunctionExpression[270,308] expression
          params: Identifier[271,272] name="x"
          body: LogicalExpression[294,308] operator="&&"
            left: BinaryExpression[294,299] operator="<"
              left: Identifier[294,295] name="x"
              right: Literal[298,299] value=1 raw="1"
            right: BinaryExpression[303,308] operator=">"
              left: Identifier[303,304] name="x"
              right: Literal[307,308] value=0 raw="0"
        alternate: Literal[311,315] raw="null"
  body[5]: VariableDeclaration[317,373] kind="const"
    declarations: VariableDeclarator[323,372]
      id: Identifier[323,324] name="f"
      init: ConditionalExpression[327,372]
        test: Identifier[327,331] name="flag"
        consequent: ArrowFunctionExpression[334,365] expression
          params: Identifier[335,336] name="x"
          body: ArrayExpression[359,365]
            elements[0]: Identifier[360,361] name="x"
            elements[1]: Identifier[363,364] name="x"
        alternate: Literal[368,372] raw="null"
  body[6]: VariableDeclaration[374,446] kind="const"
    declarations: VariableDeclarator[380,445]
      id: Identifier[380,381] name="g"
      init: ConditionalExpression[384,445]
        test: Identifier[384,388] name="flag"
        consequent: ArrowFunctionExpression[391,438] expression
          body: ArrowFunctionExpression[427,438] expression
            params: Identifier[428,429] name="x"
            body: Identifier[437,438] name="x"
        alternate: Literal[441,445] raw="null"
  body[7]: VariableDeclaration[447,518] kind="const"
    declarations: VariableDeclarator[453,517]
      id: Identifier[453,454] name="h"
      init: ConditionalExpression[457,517]
        test: Identifier[457,461] name="flag"
        consequent: ArrowFunctionExpression[464,510] expression
          params: Identifier[465,466] name="x"
          body: CallExpression[487,510]
            callee: SequenceExpression[488,506]
              expressions[0]: Identifier[488,489] name="x"
              expressions[1]: ArrowFunctionExpression[495,506] expression
                params: Identifier[496,497] name="y"
                body: Identifier[505,506] name="y"
            arguments: Identifier[508,509] name="x"
        alternate: Literal[513,517] raw="null"
```

## prints {"mode":"beautify"}: code

```
const a = flag ? (x) => pick(x) : null;
const b = flag ? (x) => `${x}` : null;
const c = flag ? (x) => `${x}${pick(x)}` : null;
const d = flag ? (x) => x < 1 : null;
const e = flag ? (x) => x < 1 && x > 0 : null;
const f = flag ? (x) => [x, x] : null;
const g = flag ? () => (x) => x : null;
const h = flag ? (x) => (x, (y) => y)(x) : null;
```

## prints {"mode":"minify"}: code

```
const a=flag?x=>pick(x):null;const b=flag?x=>`${x}`:null;const c=flag?x=>`${x}${pick(x)}`:null;const d=flag?x=>x<1:null;const e=flag?x=>x<1&&x>0:null;const f=flag?x=>[x,x]:null;const g=flag?()=>x=>x:null;const h=flag?x=>(x,y=>y)(x):null;
```

## prints {"mode":"copy"}: code

```
const a = flag ? (x        )         => pick                (x) : null;
const b = flag ? (x        )         => `${x}` : null;
const c = flag ? (x        )         => `${x}${pick      (x)}` : null;
const d = flag ? (x        )          => x < 1 : null;
const e = flag ? (x        )          => x < 1 && x > 0 : null;
const f = flag ? (x        )           => [x, x] : null;
const g = flag ? ()          =>                      (x   ) => x : null;
const h = flag ? (x        )         => (x,     (y   ) => y)(x) : null;

```

## writes TypeScript's nodes: tree

```
Program[0,519] sourceType="module"
  body[0]: VariableDeclaration[0,71] kind="const"
    declarations: VariableDeclarator[6,70]
      id: Identifier[6,7] name="a"
      init: ConditionalExpression[10,70]
        test: Identifier[10,14] name="flag"
        consequent: ArrowFunctionExpression[17,63] expression
          params: Identifier[18,27] name="x"
            typeAnnotation: TSTypeAnnotation[19,27]
              typeAnnotation: TSNumberKeyword[21,27]
          returnType: TSTypeAnnotation[28,36]
            typeAnnotation: TSNumberKeyword[30,36]
          body: CallExpression[40,63]
            callee: Identifier[40,44] name="pick"
            typeArguments: TSTypeParameterInstantiation[44,60]
              params[0]: TSNumberKeyword[45,51]
              params[1]: TSStringKeyword[53,59]
            arguments: Identifier[61,62] name="x"
        alternate: Literal[66,70] raw="null"
  body[1]: VariableDeclaration[72,126] kind="const"
    declarations: VariableDeclarator[78,125]
      id: Identifier[78,79] name="b"
      init: ConditionalExpression[82,125]
        test: Identifier[82,86] name="flag"
        consequent: ArrowFunctionExpression[89,118] expression
          params: Identifier[90,99] name="x"
            typeAnnotation: TSTypeAnnotation[91,99]
              typeAnnotation: TSNumberKeyword[93,99]
          returnType: TSTypeAnnotation[100,108]
            typeAnnotation: TSStringKeyword[102,108]
          body: TemplateLiteral[112,118]
            quasis[0]: TemplateElement[113,113] value={"raw":"","cooked":""}
            quasis[1]: TemplateElement[117,117] value={"raw":"","cooked":""} tail
            expressions: Identifier[115,116] name="x"
        alternate: Literal[121,125] raw="null"
  body[2]: VariableDeclaration[127,197] kind="const"
    declarations: VariableDeclarator[133,196]
      id: Identifier[133,134] name="c"
      init: ConditionalExpression[137,196]
        test: Identifier[137,141] name="flag"
        consequent: ArrowFunctionExpression[144,189] expression
          params: Identifier[145,154] name="x"
            typeAnnotation: TSTypeAnnotation[146,154]
              typeAnnotation: TSNumberKeyword[148,154]
          returnType: TSTypeAnnotation[155,163]
            typeAnnotation: TSStringKeyword[157,163]
          body: TemplateLiteral[167,189]
            quasis[0]: TemplateElement[168,168] value={"raw":"","cooked":""}
            quasis[1]: TemplateElement[172,172] value={"raw":"","cooked":""}
            quasis[2]: TemplateElement[188,188] value={"raw":"","cooked":""} tail
            expressions[0]: Identifier[170,171] name="x"
            expressions[1]: CallExpression[174,187]
              callee: Identifier[174,178] name="pick"
              typeArguments: TSTypeParameterInstantiation[178,184]
                params[0]: TSTypeReference[179,180]
                  typeName: Identifier[179,180] name="A"
                params[1]: TSTypeReference[182,183]
                  typeName: Identifier[182,183] name="B"
              arguments: Identifier[185,186] name="x"
        alternate: Literal[192,196] raw="null"
  body[3]: VariableDeclaration[198,252] kind="const"
    declarations: VariableDeclarator[204,251]
      id: Identifier[204,205] name="d"
      init: ConditionalExpression[208,251]
        test: Identifier[208,212] name="flag"
        consequent: ArrowFunctionExpression[215,244] expression
          params: Identifier[216,225] name="x"
            typeAnnotation: TSTypeAnnotation[217,225]
              typeAnnotation: TSNumberKeyword[219,225]
          returnType: TSTypeAnnotation[226,235]
            typeAnnotation: TSBooleanKeyword[228,235]
          body: BinaryExpression[239,244] operator="<"
            left: Identifier[239,240] name="x"
            right: Literal[243,244] value=1 raw="1"
        alternate: Literal[247,251] raw="null"
  body[4]: VariableDeclaration[253,316] kind="const"
    declarations: VariableDeclarator[259,315]
      id: Identifier[259,260] name="e"
      init: ConditionalExpression[263,315]
        test: Identifier[263,267] name="flag"
        consequent: ArrowFunctionExpression[270,308] expression
          params: Identifier[271,280] name="x"
            typeAnnotation: TSTypeAnnotation[272,280]
              typeAnnotation: TSNumberKeyword[274,280]
          returnType: TSTypeAnnotation[281,290]
            typeAnnotation: TSBooleanKeyword[283,290]
          body: LogicalExpression[294,308] operator="&&"
            left: BinaryExpression[294,299] operator="<"
              left: Identifier[294,295] name="x"
              right: Literal[298,299] value=1 raw="1"
            right: BinaryExpression[303,308] operator=">"
              left: Identifier[303,304] name="x"
              right: Literal[307,308] value=0 raw="0"
        alternate: Literal[311,315] raw="null"
  body[5]: VariableDeclaration[317,373] kind="const"
    declarations: VariableDeclarator[323,372]
      id: Identifier[323,324] name="f"
      init: ConditionalExpression[327,372]
        test: Identifier[327,331] name="flag"
        consequent: ArrowFunctionExpression[334,365] expression
          params: Identifier[335,344] name="x"
            typeAnnotation: TSTypeAnnotation[336,344]
              typeAnnotation: TSNumberKeyword[338,344]
          returnType: TSTypeAnnotation[345,355]
            typeAnnotation: TSArrayType[347,355]
              elementType: TSNumberKeyword[347,353]
          body: ArrayExpression[359,365]
            elements[0]: Identifier[360,361] name="x"
            elements[1]: Identifier[363,364] name="x"
        alternate: Literal[368,372] raw="null"
  body[6]: VariableDeclaration[374,446] kind="const"
    declarations: VariableDeclarator[380,445]
      id: Identifier[380,381] name="g"
      init: ConditionalExpression[384,445]
        test: Identifier[384,388] name="flag"
        consequent: ArrowFunctionExpression[391,438] expression
          returnType: TSTypeAnnotation[393,402]
            typeAnnotation: TSUnknownKeyword[395,402]
          body: ArrowFunctionExpression[406,438] expression
            typeParameters: TSTypeParameterDeclaration[406,427]
              params[0]: TSTypeParameter[407,423]
                name: Identifier[407,408] name="T"
                constraint: TSStringKeyword[417,423]
              params[1]: TSTypeParameter[425,426]
                name: Identifier[425,426] name="U"
            params: Identifier[428,432] name="x"
              typeAnnotation: TSTypeAnnotation[429,432]
                typeAnnotation: TSTypeReference[431,432]
                  typeName: Identifier[431,432] name="U"
            body: Identifier[437,438] name="x"
        alternate: Literal[441,445] raw="null"
  body[7]: VariableDeclaration[447,518] kind="const"
    declarations: VariableDeclarator[453,517]
      id: Identifier[453,454] name="h"
      init: ConditionalExpression[457,517]
        test: Identifier[457,461] name="flag"
        consequent: ArrowFunctionExpression[464,510] expression
          params: Identifier[465,474] name="x"
            typeAnnotation: TSTypeAnnotation[466,474]
              typeAnnotation: TSNumberKeyword[468,474]
          returnType: TSTypeAnnotation[475,483]
            typeAnnotation: TSNumberKeyword[477,483]
          body: CallExpression[487,510]
            callee: SequenceExpression[488,506]
              expressions[0]: Identifier[488,489] name="x"
              expressions[1]: ArrowFunctionExpression[491,506] expression
                typeParameters: TSTypeParameterDeclaration[491,495]
                  params: TSTypeParameter[492,493]
                    name: Identifier[492,493] name="T"
                params: Identifier[496,500] name="y"
                  typeAnnotation: TSTypeAnnotation[497,500]
                    typeAnnotation: TSTypeReference[499,500]
                      typeName: Identifier[499,500] name="T"
                body: Identifier[505,506] name="y"
            arguments: Identifier[508,509] name="x"
        alternate: Literal[513,517] raw="null"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
const a = flag ? (x: number): number => pick<number, string>(x) : null;
const b = flag ? (x: number): string => `${x}` : null;
const c = flag ? (x: number): string => `${x}${pick<A, B>(x)}` : null;
const d = flag ? (x: number): boolean => x < 1 : null;
const e = flag ? (x: number): boolean => x < 1 && x > 0 : null;
const f = flag ? (x: number): number[] => [x, x] : null;
const g = flag ? (): unknown => <T extends string, U>(x: U) => x : null;
const h = flag ? (x: number): number => (x, <T>(y: T) => y)(x) : null;
```

## prints {"typescript":true,"mode":"minify"}: code

```
const a=flag?(x:number):number=>pick<number,string>(x):null;const b=flag?(x:number):string=>`${x}`:null;const c=flag?(x:number):string=>`${x}${pick<A,B>(x)}`:null;const d=flag?(x:number):boolean=>x<1:null;const e=flag?(x:number):boolean=>x<1&&x>0:null;const f=flag?(x:number):number[]=>[x,x]:null;const g=flag?():unknown=><T extends string,U>(x:U)=>x:null;const h=flag?(x:number):number=>(x,<T>(y:T)=>y)(x):null;
```
