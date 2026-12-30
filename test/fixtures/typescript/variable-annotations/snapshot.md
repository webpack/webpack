## blanks: code

```
let count         = 1;
const name         = "webpack", flag          = true;
var list                = [1, 2, 3];
let maybe                    ;
let definite         ;
let [first, second]                   = [1, "a"];
let { a, b }                           = { a: 1, b: "b" };
for (let i         = 0, j         = 1; i < j; i++) {}

```

## tokenizes: tokens

```
name[0,3] name[4,9] =[18,19] num[20,21] ;[21,22] const[23,28] name[29,33] =[42,43] string[44,53|45,52]="webpack" ,[53,54] name[55,59] =[69,70] true[71,75] ;[75,76] var[77,80] name[81,85] =[101,102] [[103,104] num[104,105] ,[105,106] num[107,108] ,[108,109] num[110,111] ][111,112] ;[112,113] name[114,117] name[118,123] ;[143,144] name[145,148] name[149,157] ;[166,167] name[168,171] [[172,173] name[173,178] ,[178,179] name[180,186] ][186,187] =[206,207] [[208,209] num[209,210] ,[210,211] string[212,215|213,214]="a" ][215,216] ;[216,217] name[218,221] {[222,223] name[224,225] ,[225,226] name[227,228] }[229,230] =[257,258] {[259,260] name[261,262] :[262,263] num[264,265] ,[265,266] name[267,268] :[268,269] string[270,273|271,272]="b" }[274,275] ;[275,276] for[277,280] ([281,282] name[282,285] name[286,287] =[296,297] num[298,299] ,[299,300] name[301,302] =[311,312] num[313,314] ;[314,315] name[316,317] </>/<=/>=[318,319] name[320,321] ;[321,322] name[323,324] ++/--[324,326] )[326,327] {[328,329] }[329,330] end=331
```

## parses: tree

```
Program[0,331] sourceType="module"
  body[0]: VariableDeclaration[0,22] kind="let"
    declarations: VariableDeclarator[4,21]
      id: Identifier[4,9] name="count"
      init: Literal[20,21] value=1 raw="1"
  body[1]: VariableDeclaration[23,76] kind="const"
    declarations[0]: VariableDeclarator[29,53]
      id: Identifier[29,33] name="name"
      init: Literal[44,53] value="webpack" raw="\"webpack\""
    declarations[1]: VariableDeclarator[55,75]
      id: Identifier[55,59] name="flag"
      init: Literal[71,75] value=true raw="true"
  body[2]: VariableDeclaration[77,113] kind="var"
    declarations: VariableDeclarator[81,112]
      id: Identifier[81,85] name="list"
      init: ArrayExpression[103,112]
        elements[0]: Literal[104,105] value=1 raw="1"
        elements[1]: Literal[107,108] value=2 raw="2"
        elements[2]: Literal[110,111] value=3 raw="3"
  body[3]: VariableDeclaration[114,144] kind="let"
    declarations: VariableDeclarator[118,123]
      id: Identifier[118,123] name="maybe"
  body[4]: VariableDeclaration[145,167] kind="let"
    declarations: VariableDeclarator[149,157]
      id: Identifier[149,157] name="definite"
  body[5]: VariableDeclaration[168,217] kind="let"
    declarations: VariableDeclarator[172,216]
      id: ArrayPattern[172,187]
        elements[0]: Identifier[173,178] name="first"
        elements[1]: Identifier[180,186] name="second"
      init: ArrayExpression[208,216]
        elements[0]: Literal[209,210] value=1 raw="1"
        elements[1]: Literal[212,215] value="a" raw="\"a\""
  body[6]: VariableDeclaration[218,276] kind="let"
    declarations: VariableDeclarator[222,275]
      id: ObjectPattern[222,230]
        properties[0]: Property[224,225] shorthand kind="init"
          key: Identifier[224,225] name="a"
          value: Identifier[224,225] name="a"
        properties[1]: Property[227,228] shorthand kind="init"
          key: Identifier[227,228] name="b"
          value: Identifier[227,228] name="b"
      init: ObjectExpression[259,275]
        properties[0]: Property[261,265] kind="init"
          key: Identifier[261,262] name="a"
          value: Literal[264,265] value=1 raw="1"
        properties[1]: Property[267,273] kind="init"
          key: Identifier[267,268] name="b"
          value: Literal[270,273] value="b" raw="\"b\""
  body[7]: ForStatement[277,330]
    init: VariableDeclaration[282,314] kind="let"
      declarations[0]: VariableDeclarator[286,299]
        id: Identifier[286,287] name="i"
        init: Literal[298,299] value=0 raw="0"
      declarations[1]: VariableDeclarator[301,314]
        id: Identifier[301,302] name="j"
        init: Literal[313,314] value=1 raw="1"
    test: BinaryExpression[316,321] operator="<"
      left: Identifier[316,317] name="i"
      right: Identifier[320,321] name="j"
    update: UpdateExpression[323,326] operator="++"
      argument: Identifier[323,324] name="i"
    body: BlockStatement[328,330]
```

## prints {"mode":"beautify"}: code

```
let count = 1;
const name = "webpack", flag = true;
var list = [1, 2, 3];
let maybe;
let definite;
let [first, second] = [1, "a"];
let { a, b } = { a: 1, b: "b" };
for (let i = 0, j = 1; i < j; i++) {}
```

## prints {"mode":"minify"}: code

```
let count=1;const name="webpack",flag=true;var list=[1,2,3];let maybe;let definite;let[first,second]=[1,"a"];let{a,b}={a:1,b:"b"};for(let i=0,j=1;i<j;i++){}
```

## prints {"mode":"copy"}: code

```
let count         = 1;
const name         = "webpack", flag          = true;
var list                = [1, 2, 3];
let maybe                    ;
let definite         ;
let [first, second]                   = [1, "a"];
let { a, b }                           = { a: 1, b: "b" };
for (let i         = 0, j         = 1; i < j; i++) {}

```

## writes TypeScript's nodes: tree

```
Program[0,331] sourceType="module"
  body[0]: VariableDeclaration[0,22] kind="let"
    declarations: VariableDeclarator[4,21]
      id: Identifier[4,17] name="count"
        typeAnnotation: TSTypeAnnotation[9,17]
          typeAnnotation: TSNumberKeyword[11,17]
      init: Literal[20,21] value=1 raw="1"
  body[1]: VariableDeclaration[23,76] kind="const"
    declarations[0]: VariableDeclarator[29,53]
      id: Identifier[29,41] name="name"
        typeAnnotation: TSTypeAnnotation[33,41]
          typeAnnotation: TSStringKeyword[35,41]
      init: Literal[44,53] value="webpack" raw="\"webpack\""
    declarations[1]: VariableDeclarator[55,75]
      id: Identifier[55,68] name="flag"
        typeAnnotation: TSTypeAnnotation[59,68]
          typeAnnotation: TSBooleanKeyword[61,68]
      init: Literal[71,75] value=true raw="true"
  body[2]: VariableDeclaration[77,113] kind="var"
    declarations: VariableDeclarator[81,112]
      id: Identifier[81,100] name="list"
        typeAnnotation: TSTypeAnnotation[85,100]
          typeAnnotation: TSTypeReference[87,100]
            typeName: Identifier[87,92] name="Array"
            typeArguments: TSTypeParameterInstantiation[92,100]
              params: TSNumberKeyword[93,99]
      init: ArrayExpression[103,112]
        elements[0]: Literal[104,105] value=1 raw="1"
        elements[1]: Literal[107,108] value=2 raw="2"
        elements[2]: Literal[110,111] value=3 raw="3"
  body[3]: VariableDeclaration[114,144] kind="let"
    declarations: VariableDeclarator[118,143]
      id: Identifier[118,143] name="maybe"
        typeAnnotation: TSTypeAnnotation[123,143]
          typeAnnotation: TSUnionType[125,143]
            types[0]: TSStringKeyword[125,131]
            types[1]: TSUndefinedKeyword[134,143]
  body[4]: VariableDeclaration[145,167] kind="let"
    declarations: VariableDeclarator[149,166] definite
      id: Identifier[149,166] name="definite"
        typeAnnotation: TSTypeAnnotation[158,166]
          typeAnnotation: TSNumberKeyword[160,166]
  body[5]: VariableDeclaration[168,217] kind="let"
    declarations: VariableDeclarator[172,216]
      id: ArrayPattern[172,205]
        elements[0]: Identifier[173,178] name="first"
        elements[1]: Identifier[180,186] name="second"
        typeAnnotation: TSTypeAnnotation[187,205]
          typeAnnotation: TSTupleType[189,205]
            elementTypes[0]: TSNumberKeyword[190,196]
            elementTypes[1]: TSStringKeyword[198,204]
      init: ArrayExpression[208,216]
        elements[0]: Literal[209,210] value=1 raw="1"
        elements[1]: Literal[212,215] value="a" raw="\"a\""
  body[6]: VariableDeclaration[218,276] kind="let"
    declarations: VariableDeclarator[222,275]
      id: ObjectPattern[222,256]
        properties[0]: Property[224,225] shorthand kind="init"
          key: Identifier[224,225] name="a"
          value: Identifier[224,225] name="a"
        properties[1]: Property[227,228] shorthand kind="init"
          key: Identifier[227,228] name="b"
          value: Identifier[227,228] name="b"
        typeAnnotation: TSTypeAnnotation[230,256]
          typeAnnotation: TSTypeLiteral[232,256]
            members[0]: TSPropertySignature[234,244]
              key: Identifier[234,235] name="a"
              typeAnnotation: TSTypeAnnotation[235,243]
                typeAnnotation: TSNumberKeyword[237,243]
            members[1]: TSPropertySignature[245,254]
              key: Identifier[245,246] name="b"
              typeAnnotation: TSTypeAnnotation[246,254]
                typeAnnotation: TSStringKeyword[248,254]
      init: ObjectExpression[259,275]
        properties[0]: Property[261,265] kind="init"
          key: Identifier[261,262] name="a"
          value: Literal[264,265] value=1 raw="1"
        properties[1]: Property[267,273] kind="init"
          key: Identifier[267,268] name="b"
          value: Literal[270,273] value="b" raw="\"b\""
  body[7]: ForStatement[277,330]
    init: VariableDeclaration[282,314] kind="let"
      declarations[0]: VariableDeclarator[286,299]
        id: Identifier[286,295] name="i"
          typeAnnotation: TSTypeAnnotation[287,295]
            typeAnnotation: TSNumberKeyword[289,295]
        init: Literal[298,299] value=0 raw="0"
      declarations[1]: VariableDeclarator[301,314]
        id: Identifier[301,310] name="j"
          typeAnnotation: TSTypeAnnotation[302,310]
            typeAnnotation: TSNumberKeyword[304,310]
        init: Literal[313,314] value=1 raw="1"
    test: BinaryExpression[316,321] operator="<"
      left: Identifier[316,317] name="i"
      right: Identifier[320,321] name="j"
    update: UpdateExpression[323,326] operator="++"
      argument: Identifier[323,324] name="i"
    body: BlockStatement[328,330]
```

## prints {"typescript":true,"mode":"beautify"}: code

```
let count: number = 1;
const name: string = "webpack", flag: boolean = true;
var list: Array<number> = [1, 2, 3];
let maybe: string | undefined;
let definite!: number;
let [first, second]: [number, string] = [1, "a"];
let { a, b }: { a: number; b: string } = { a: 1, b: "b" };
for (let i: number = 0, j: number = 1; i < j; i++) {}
```

## prints {"typescript":true,"mode":"minify"}: code

```
let count:number=1;const name:string="webpack",flag:boolean=true;var list:Array<number>=[1,2,3];let maybe:string|undefined;let definite!:number;let[first,second]:[number,string]=[1,"a"];let{a,b}:{a:number;b:string}={a:1,b:"b"};for(let i:number=0,j:number=1;i<j;i++){}
```
