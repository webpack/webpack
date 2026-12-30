## blanks: code

```
const a = flag ? () => (x) : T => value;
const b = flag ? { id: (x        )         => x } : null;
const c = flag ? [(x        )         => x] : null;
const d = flag ? `${(x        )         => x}` : null;
const e = flag ? ((x        )         => x) : null;
const f = flag ? function () { return (x        )         => x; } : null;
;                                        
function make() { return () => ({ value: 1 }); }
let n = 3; const result = n < 2 >= 1;
const g = f      (x);
const id = async                    (x   ) => x;
const call = async        (1);
module instanceof Object;
let defined          ;

```

## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] name[10,14] ?[15,16] ([17,18] )[18,19] =>[20,22] ([23,24] name[24,25] )[25,26] :[27,28] name[29,30] =>[31,33] name[34,39] ;[39,40] const[41,46] name[47,48] =[49,50] name[51,55] ?[56,57] {[58,59] name[60,62] :[62,63] ([64,65] name[65,66] )[74,75] =>[84,86] name[87,88] }[89,90] :[91,92] null[93,97] ;[97,98] const[99,104] name[105,106] =[107,108] name[109,113] ?[114,115] [[116,117] ([117,118] name[118,119] )[127,128] =>[137,139] name[140,141] ][141,142] :[143,144] null[145,149] ;[149,150] const[151,156] name[157,158] =[159,160] name[161,165] ?[166,167] `[168,169] template[169,169] ${[169,171] ([171,172] name[172,173] )[181,182] =>[191,193] name[194,195] }[195,196] template[196,196] `[196,197] :[198,199] null[200,204] ;[204,205] const[206,211] name[212,213] =[214,215] name[216,220] ?[221,222] ([223,224] ([224,225] name[225,226] )[234,235] =>[244,246] name[247,248] )[248,249] :[250,251] null[252,256] ;[256,257] const[258,263] name[264,265] =[266,267] name[268,272] ?[273,274] function[275,283] ([284,285] )[285,286] {[287,288] return[289,295] ([296,297] name[297,298] )[306,307] =>[316,318] name[319,320] ;[320,321] }[322,323] :[324,325] null[326,330] ;[330,331] ;[332,333] function[374,382] name[383,387] ([387,388] )[388,389] {[390,391] return[392,398] ([399,400] )[400,401] =>[402,404] ([405,406] {[406,407] name[408,413] :[413,414] num[415,416] }[417,418] )[418,419] ;[419,420] }[421,422] name[423,426] name[427,428] =[429,430] num[431,432] ;[432,433] const[434,439] name[440,446] =[447,448] name[449,450] </>/<=/>=[451,452] num[453,454] </>/<=/>=[455,457] num[458,459] ;[459,460] const[461,466] name[467,468] =[469,470] name[471,472] ([478,479] name[479,480] )[480,481] ;[481,482] const[483,488] name[489,491] =[492,493] name[494,499] ([519,520] name[520,521] )[524,525] =>[526,528] name[529,530] ;[530,531] const[532,537] name[538,542] =[543,544] name[545,550] ([558,559] num[559,560] )[560,561] ;[561,562] name[563,569] instanceof[570,580] name[581,587] ;[587,588] name[589,592] name[593,600] ;[610,611] end=612
```

## parses: tree

```
Program[0,612] sourceType="module"
  body[0]: VariableDeclaration[0,40] kind="const"
    declarations: VariableDeclarator[6,39]
      id: Identifier[6,7] name="a"
      init: ConditionalExpression[10,39]
        test: Identifier[10,14] name="flag"
        consequent: ArrowFunctionExpression[17,26] expression
          body: Identifier[24,25] name="x"
        alternate: ArrowFunctionExpression[29,39] expression
          params: Identifier[29,30] name="T"
          body: Identifier[34,39] name="value"
  body[1]: VariableDeclaration[41,98] kind="const"
    declarations: VariableDeclarator[47,97]
      id: Identifier[47,48] name="b"
      init: ConditionalExpression[51,97]
        test: Identifier[51,55] name="flag"
        consequent: ObjectExpression[58,90]
          properties: Property[60,88] kind="init"
            key: Identifier[60,62] name="id"
            value: ArrowFunctionExpression[64,88] expression
              params: Identifier[65,66] name="x"
              body: Identifier[87,88] name="x"
        alternate: Literal[93,97] raw="null"
  body[2]: VariableDeclaration[99,150] kind="const"
    declarations: VariableDeclarator[105,149]
      id: Identifier[105,106] name="c"
      init: ConditionalExpression[109,149]
        test: Identifier[109,113] name="flag"
        consequent: ArrayExpression[116,142]
          elements: ArrowFunctionExpression[117,141] expression
            params: Identifier[118,119] name="x"
            body: Identifier[140,141] name="x"
        alternate: Literal[145,149] raw="null"
  body[3]: VariableDeclaration[151,205] kind="const"
    declarations: VariableDeclarator[157,204]
      id: Identifier[157,158] name="d"
      init: ConditionalExpression[161,204]
        test: Identifier[161,165] name="flag"
        consequent: TemplateLiteral[168,197]
          quasis[0]: TemplateElement[169,169] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[196,196] value={"raw":"","cooked":""} tail
          expressions: ArrowFunctionExpression[171,195] expression
            params: Identifier[172,173] name="x"
            body: Identifier[194,195] name="x"
        alternate: Literal[200,204] raw="null"
  body[4]: VariableDeclaration[206,257] kind="const"
    declarations: VariableDeclarator[212,256]
      id: Identifier[212,213] name="e"
      init: ConditionalExpression[216,256]
        test: Identifier[216,220] name="flag"
        consequent: ArrowFunctionExpression[224,248] expression
          params: Identifier[225,226] name="x"
          body: Identifier[247,248] name="x"
        alternate: Literal[252,256] raw="null"
  body[5]: VariableDeclaration[258,331] kind="const"
    declarations: VariableDeclarator[264,330]
      id: Identifier[264,265] name="f"
      init: ConditionalExpression[268,330]
        test: Identifier[268,272] name="flag"
        consequent: FunctionExpression[275,323]
          body: BlockStatement[287,323]
            body: ReturnStatement[289,321]
              argument: ArrowFunctionExpression[296,320] expression
                params: Identifier[297,298] name="x"
                body: Identifier[319,320] name="x"
        alternate: Literal[326,330] raw="null"
  body[6]: FunctionDeclaration[374,422]
    id: Identifier[383,387] name="make"
    body: BlockStatement[390,422]
      body: ReturnStatement[392,420]
        argument: ArrowFunctionExpression[399,419] expression
          body: ObjectExpression[406,418]
            properties: Property[408,416] kind="init"
              key: Identifier[408,413] name="value"
              value: Literal[415,416] value=1 raw="1"
  body[7]: VariableDeclaration[423,433] kind="let"
    declarations: VariableDeclarator[427,432]
      id: Identifier[427,428] name="n"
      init: Literal[431,432] value=3 raw="3"
  body[8]: VariableDeclaration[434,460] kind="const"
    declarations: VariableDeclarator[440,459]
      id: Identifier[440,446] name="result"
      init: BinaryExpression[449,459] operator=">="
        left: BinaryExpression[449,454] operator="<"
          left: Identifier[449,450] name="n"
          right: Literal[453,454] value=2 raw="2"
        right: Literal[458,459] value=1 raw="1"
  body[9]: VariableDeclaration[461,482] kind="const"
    declarations: VariableDeclarator[467,481]
      id: Identifier[467,468] name="g"
      init: CallExpression[471,481]
        callee: Identifier[471,472] name="f"
        arguments: Identifier[479,480] name="x"
  body[10]: VariableDeclaration[483,531] kind="const"
    declarations: VariableDeclarator[489,530]
      id: Identifier[489,491] name="id"
      init: ArrowFunctionExpression[494,530] expression async
        params: Identifier[520,521] name="x"
        body: Identifier[529,530] name="x"
  body[11]: VariableDeclaration[532,562] kind="const"
    declarations: VariableDeclarator[538,561]
      id: Identifier[538,542] name="call"
      init: CallExpression[545,561]
        callee: Identifier[545,550] name="async"
        arguments: Literal[559,560] value=1 raw="1"
  body[12]: ExpressionStatement[563,588]
    expression: BinaryExpression[563,587] operator="instanceof"
      left: Identifier[563,569] name="module"
      right: Identifier[581,587] name="Object"
  body[13]: VariableDeclaration[589,611] kind="let"
    declarations: VariableDeclarator[593,600]
      id: Identifier[593,600] name="defined"
```

## prints {"mode":"beautify"}: code

```
const a = flag ? () => x : (T) => value;
const b = flag ? { id: (x) => x } : null;
const c = flag ? [(x) => x] : null;
const d = flag ? `${(x) => x}` : null;
const e = flag ? (x) => x : null;
const f =
  flag ? function () {
    return (x) => x;
  } : null;
function make() {
  return () => ({ value: 1 });
}
let n = 3;
const result = n < 2 >= 1;
const g = f(x);
const id = async (x) => x;
const call = async(1);
module instanceof Object;
let defined;
```

## prints {"mode":"minify"}: code

```
const a=flag?()=>x:T=>value;const b=flag?{id:x=>x}:null;const c=flag?[x=>x]:null;const d=flag?`${x=>x}`:null;const e=flag?x=>x:null;const f=flag?function(){return x=>x}:null;function make(){return()=>({value:1})}let n=3;const result=n<2>=1;const g=f(x);const id=async x=>x;const call=async(1);module instanceof Object;let defined;
```

## prints {"mode":"copy"}: code

```
const a = flag ? () => (x) : T => value;
const b = flag ? { id: (x        )         => x } : null;
const c = flag ? [(x        )         => x] : null;
const d = flag ? `${(x        )         => x}` : null;
const e = flag ? ((x        )         => x) : null;
const f = flag ? function () { return (x        )         => x; } : null;
;                                        
function make() { return () => ({ value: 1 }); }
let n = 3; const result = n < 2 >= 1;
const g = f      (x);
const id = async                    (x   ) => x;
const call = async        (1);
module instanceof Object;
let defined          ;

```

## writes TypeScript's nodes: tree

```
Program[0,612] sourceType="module"
  body[0]: VariableDeclaration[0,40] kind="const"
    declarations: VariableDeclarator[6,39]
      id: Identifier[6,7] name="a"
      init: ConditionalExpression[10,39]
        test: Identifier[10,14] name="flag"
        consequent: ArrowFunctionExpression[17,26] expression
          body: Identifier[24,25] name="x"
        alternate: ArrowFunctionExpression[29,39] expression
          params: Identifier[29,30] name="T"
          body: Identifier[34,39] name="value"
  body[1]: VariableDeclaration[41,98] kind="const"
    declarations: VariableDeclarator[47,97]
      id: Identifier[47,48] name="b"
      init: ConditionalExpression[51,97]
        test: Identifier[51,55] name="flag"
        consequent: ObjectExpression[58,90]
          properties: Property[60,88] kind="init"
            key: Identifier[60,62] name="id"
            value: ArrowFunctionExpression[64,88] expression
              params: Identifier[65,74] name="x"
                typeAnnotation: TSTypeAnnotation[66,74]
                  typeAnnotation: TSNumberKeyword[68,74]
              returnType: TSTypeAnnotation[75,83]
                typeAnnotation: TSNumberKeyword[77,83]
              body: Identifier[87,88] name="x"
        alternate: Literal[93,97] raw="null"
  body[2]: VariableDeclaration[99,150] kind="const"
    declarations: VariableDeclarator[105,149]
      id: Identifier[105,106] name="c"
      init: ConditionalExpression[109,149]
        test: Identifier[109,113] name="flag"
        consequent: ArrayExpression[116,142]
          elements: ArrowFunctionExpression[117,141] expression
            params: Identifier[118,127] name="x"
              typeAnnotation: TSTypeAnnotation[119,127]
                typeAnnotation: TSNumberKeyword[121,127]
            returnType: TSTypeAnnotation[128,136]
              typeAnnotation: TSNumberKeyword[130,136]
            body: Identifier[140,141] name="x"
        alternate: Literal[145,149] raw="null"
  body[3]: VariableDeclaration[151,205] kind="const"
    declarations: VariableDeclarator[157,204]
      id: Identifier[157,158] name="d"
      init: ConditionalExpression[161,204]
        test: Identifier[161,165] name="flag"
        consequent: TemplateLiteral[168,197]
          quasis[0]: TemplateElement[169,169] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[196,196] value={"raw":"","cooked":""} tail
          expressions: ArrowFunctionExpression[171,195] expression
            params: Identifier[172,181] name="x"
              typeAnnotation: TSTypeAnnotation[173,181]
                typeAnnotation: TSNumberKeyword[175,181]
            returnType: TSTypeAnnotation[182,190]
              typeAnnotation: TSNumberKeyword[184,190]
            body: Identifier[194,195] name="x"
        alternate: Literal[200,204] raw="null"
  body[4]: VariableDeclaration[206,257] kind="const"
    declarations: VariableDeclarator[212,256]
      id: Identifier[212,213] name="e"
      init: ConditionalExpression[216,256]
        test: Identifier[216,220] name="flag"
        consequent: ArrowFunctionExpression[224,248] expression
          params: Identifier[225,234] name="x"
            typeAnnotation: TSTypeAnnotation[226,234]
              typeAnnotation: TSNumberKeyword[228,234]
          returnType: TSTypeAnnotation[235,243]
            typeAnnotation: TSNumberKeyword[237,243]
          body: Identifier[247,248] name="x"
        alternate: Literal[252,256] raw="null"
  body[5]: VariableDeclaration[258,331] kind="const"
    declarations: VariableDeclarator[264,330]
      id: Identifier[264,265] name="f"
      init: ConditionalExpression[268,330]
        test: Identifier[268,272] name="flag"
        consequent: FunctionExpression[275,323]
          body: BlockStatement[287,323]
            body: ReturnStatement[289,321]
              argument: ArrowFunctionExpression[296,320] expression
                params: Identifier[297,306] name="x"
                  typeAnnotation: TSTypeAnnotation[298,306]
                    typeAnnotation: TSNumberKeyword[300,306]
                returnType: TSTypeAnnotation[307,315]
                  typeAnnotation: TSNumberKeyword[309,315]
                body: Identifier[319,320] name="x"
        alternate: Literal[326,330] raw="null"
  body[6]: TSDeclareFunction[332,373]
    id: Identifier[341,345] name="make"
    returnType: TSTypeAnnotation[347,372]
      typeAnnotation: TSFunctionType[349,372]
        returnType: TSTypeAnnotation[352,372]
          typeAnnotation: TSTypeLiteral[355,372]
            members: TSPropertySignature[357,370]
              key: Identifier[357,362] name="value"
              typeAnnotation: TSTypeAnnotation[362,370]
                typeAnnotation: TSNumberKeyword[364,370]
  body[7]: FunctionDeclaration[374,422]
    id: Identifier[383,387] name="make"
    body: BlockStatement[390,422]
      body: ReturnStatement[392,420]
        argument: ArrowFunctionExpression[399,419] expression
          body: ObjectExpression[406,418]
            properties: Property[408,416] kind="init"
              key: Identifier[408,413] name="value"
              value: Literal[415,416] value=1 raw="1"
  body[8]: VariableDeclaration[423,433] kind="let"
    declarations: VariableDeclarator[427,432]
      id: Identifier[427,428] name="n"
      init: Literal[431,432] value=3 raw="3"
  body[9]: VariableDeclaration[434,460] kind="const"
    declarations: VariableDeclarator[440,459]
      id: Identifier[440,446] name="result"
      init: BinaryExpression[449,459] operator=">="
        left: BinaryExpression[449,454] operator="<"
          left: Identifier[449,450] name="n"
          right: Literal[453,454] value=2 raw="2"
        right: Literal[458,459] value=1 raw="1"
  body[10]: VariableDeclaration[461,482] kind="const"
    declarations: VariableDeclarator[467,481]
      id: Identifier[467,468] name="g"
      init: CallExpression[471,481]
        callee: Identifier[471,472] name="f"
        typeArguments: TSTypeParameterInstantiation[472,478]
          params: TSTypeReference[473,477]
            typeName: Identifier[473,474] name="A"
            typeArguments: TSTypeParameterInstantiation[474,477]
              params: TSTypeReference[475,476]
                typeName: Identifier[475,476] name="B"
        arguments: Identifier[479,480] name="x"
  body[11]: VariableDeclaration[483,531] kind="const"
    declarations: VariableDeclarator[489,530]
      id: Identifier[489,491] name="id"
      init: ArrowFunctionExpression[494,530] expression async
        typeParameters: TSTypeParameterDeclaration[500,519]
          params: TSTypeParameter[501,518]
            name: Identifier[501,502] name="T"
            constraint: TSUnknownKeyword[511,518]
        params: Identifier[520,524] name="x"
          typeAnnotation: TSTypeAnnotation[521,524]
            typeAnnotation: TSTypeReference[523,524]
              typeName: Identifier[523,524] name="T"
        body: Identifier[529,530] name="x"
  body[12]: VariableDeclaration[532,562] kind="const"
    declarations: VariableDeclarator[538,561]
      id: Identifier[538,542] name="call"
      init: CallExpression[545,561]
        callee: Identifier[545,550] name="async"
        typeArguments: TSTypeParameterInstantiation[550,558]
          params: TSNumberKeyword[551,557]
        arguments: Literal[559,560] value=1 raw="1"
  body[13]: ExpressionStatement[563,588]
    expression: BinaryExpression[563,587] operator="instanceof"
      left: Identifier[563,569] name="module"
      right: Identifier[581,587] name="Object"
  body[14]: VariableDeclaration[589,611] kind="let"
    declarations: VariableDeclarator[593,610] definite
      id: Identifier[593,610] name="defined"
        typeAnnotation: TSTypeAnnotation[601,610]
          typeAnnotation: TSBooleanKeyword[603,610]
```

## prints {"typescript":true,"mode":"beautify"}: code

```
const a = flag ? () => x : (T) => value;
const b = flag ? { id: (x: number): number => x } : null;
const c = flag ? [(x: number): number => x] : null;
const d = flag ? `${(x: number): number => x}` : null;
const e = flag ? (x: number): number => x : null;
const f =
  flag ? function () {
    return (x: number): number => x;
  } : null;
function make(): () => { value: number };
function make() {
  return () => ({ value: 1 });
}
let n = 3;
const result = n < 2 >= 1;
const g = f<A<B>>(x);
const id = async <T extends unknown>(x: T) => x;
const call = async<number>(1);
module instanceof Object;
let defined!: boolean;
```

## prints {"typescript":true,"mode":"minify"}: code

```
const a=flag?()=>x:(T)=>value;const b=flag?{id:(x:number):number=>x}:null;const c=flag?[(x:number):number=>x]:null;const d=flag?`${(x:number):number=>x}`:null;const e=flag?(x:number):number=>x:null;const f=flag?function(){return(x:number):number=>x}:null;function make():()=>{value:number};function make(){return()=>({value:1})}let n=3;const result=n<2>=1;const g=f<A<B>>(x);const id=async<T extends unknown>(x:T)=>x;const call=async<number>(1);module instanceof Object;let defined!:boolean;
```
