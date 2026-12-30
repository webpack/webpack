## blanks: code

```
const n1 = function () {} / (import("./v1.ts"), 1);
const n2 = function (a = { b: 1 }) { return a; } / (import("./v2.ts"), 1);
const n3 = 0 < (import("./v3.ts"), 1) > (0);
import("./v4.ts")
{}
;                                                     
;                                                         
;                                       
const n4 = 1 < 2 < 3 < 4;
import("./v5.ts");
const id = (x         ) => x;
id                             (import("./v6.ts"));
id                             (import("./v7.ts"));
id                                      (import("./v8.ts"));
const n5 = 0 < (import("./v9.ts").then(() => 0)) > (0);
const n6 = 0 < import("./v10.ts").then(id) > (0);
const n7 = async function () {} / (import("./v11.ts"), 1);
const n8 = 0 < (id(id)(import("./v12.ts"))) > (0);
const n9 = 0 < ([id][0](import("./v13.ts"))) > (0);
id                                           (import("./v14.ts"));
export default async function () {}

```

## tokenizes: tokens

```
const[0,5] name[6,8] =[9,10] function[11,19] ([20,21] )[21,22] {[23,24] }[24,25] /[26,27] ([28,29] import[29,35] ([35,36] string[36,45|37,44]="./v1.ts" )[45,46] ,[46,47] num[48,49] )[49,50] ;[50,51] const[52,57] name[58,60] =[61,62] function[63,71] ([72,73] name[73,74] =[75,76] {[77,78] name[79,80] :[80,81] num[82,83] }[84,85] )[85,86] {[87,88] return[89,95] name[96,97] ;[97,98] }[99,100] /[101,102] ([103,104] import[104,110] ([110,111] string[111,120|112,119]="./v2.ts" )[120,121] ,[121,122] num[123,124] )[124,125] ;[125,126] const[127,132] name[133,135] =[136,137] num[138,139] </>/<=/>=[140,141] ([142,143] import[143,149] ([149,150] string[150,159|151,158]="./v3.ts" )[159,160] ,[160,161] num[162,163] )[163,164] </>/<=/>=[165,166] ([167,168] num[168,169] )[169,170] ;[170,171] import[172,178] ([178,179] string[179,188|180,187]="./v4.ts" )[188,189] {[190,191] }[191,192] ;[193,194] ;[248,249] ;[307,308] const[348,353] name[354,356] =[357,358] num[359,360] </>/<=/>=[361,362] num[363,364] </>/<=/>=[365,366] num[367,368] </>/<=/>=[369,370] num[371,372] ;[372,373] import[374,380] ([380,381] string[381,390|382,389]="./v5.ts" )[390,391] ;[391,392] const[393,398] name[399,401] =[402,403] ([404,405] name[405,406] )[415,416] =>[417,419] name[420,421] ;[421,422] name[423,425] ([454,455] import[455,461] ([461,462] string[462,471|463,470]="./v6.ts" )[471,472] )[472,473] ;[473,474] name[475,477] ([506,507] import[507,513] ([513,514] string[514,523|515,522]="./v7.ts" )[523,524] )[524,525] ;[525,526] name[527,529] ([567,568] import[568,574] ([574,575] string[575,584|576,583]="./v8.ts" )[584,585] )[585,586] ;[586,587] const[588,593] name[594,596] =[597,598] num[599,600] </>/<=/>=[601,602] ([603,604] import[604,610] ([610,611] string[611,620|612,619]="./v9.ts" )[620,621] .[621,622] name[622,626] ([626,627] ([627,628] )[628,629] =>[630,632] num[633,634] )[634,635] )[635,636] </>/<=/>=[637,638] ([639,640] num[640,641] )[641,642] ;[642,643] const[644,649] name[650,652] =[653,654] num[655,656] </>/<=/>=[657,658] import[659,665] ([665,666] string[666,676|667,675]="./v10.ts" )[676,677] .[677,678] name[678,682] ([682,683] name[683,685] )[685,686] </>/<=/>=[687,688] ([689,690] num[690,691] )[691,692] ;[692,693] const[694,699] name[700,702] =[703,704] name[705,710] function[711,719] ([720,721] )[721,722] {[723,724] }[724,725] error[727,742]:malformed-reg-exp-flags end=727
```

## parses: tree

```
Program[0,959] sourceType="module"
  body[0]: VariableDeclaration[0,51] kind="const"
    declarations: VariableDeclarator[6,50]
      id: Identifier[6,8] name="n1"
      init: BinaryExpression[11,50] operator="/"
        left: FunctionExpression[11,25]
          body: BlockStatement[23,25]
        right: SequenceExpression[29,49]
          expressions[0]: ImportExpression[29,46]
            source: Literal[36,45] value="./v1.ts" raw="\"./v1.ts\""
          expressions[1]: Literal[48,49] value=1 raw="1"
  body[1]: VariableDeclaration[52,126] kind="const"
    declarations: VariableDeclarator[58,125]
      id: Identifier[58,60] name="n2"
      init: BinaryExpression[63,125] operator="/"
        left: FunctionExpression[63,100]
          params: AssignmentPattern[73,85]
            left: Identifier[73,74] name="a"
            right: ObjectExpression[77,85]
              properties: Property[79,83] kind="init"
                key: Identifier[79,80] name="b"
                value: Literal[82,83] value=1 raw="1"
          body: BlockStatement[87,100]
            body: ReturnStatement[89,98]
              argument: Identifier[96,97] name="a"
        right: SequenceExpression[104,124]
          expressions[0]: ImportExpression[104,121]
            source: Literal[111,120] value="./v2.ts" raw="\"./v2.ts\""
          expressions[1]: Literal[123,124] value=1 raw="1"
  body[2]: VariableDeclaration[127,171] kind="const"
    declarations: VariableDeclarator[133,170]
      id: Identifier[133,135] name="n3"
      init: BinaryExpression[138,170] operator=">"
        left: BinaryExpression[138,164] operator="<"
          left: Literal[138,139] value=0 raw="0"
          right: SequenceExpression[143,163]
            expressions[0]: ImportExpression[143,160]
              source: Literal[150,159] value="./v3.ts" raw="\"./v3.ts\""
            expressions[1]: Literal[162,163] value=1 raw="1"
        right: Literal[168,169] value=0 raw="0"
  body[3]: ExpressionStatement[172,189]
    expression: ImportExpression[172,189]
      source: Literal[179,188] value="./v4.ts" raw="\"./v4.ts\""
  body[4]: BlockStatement[190,192]
  body[5]: VariableDeclaration[348,373] kind="const"
    declarations: VariableDeclarator[354,372]
      id: Identifier[354,356] name="n4"
      init: BinaryExpression[359,372] operator="<"
        left: BinaryExpression[359,368] operator="<"
          left: BinaryExpression[359,364] operator="<"
            left: Literal[359,360] value=1 raw="1"
            right: Literal[363,364] value=2 raw="2"
          right: Literal[367,368] value=3 raw="3"
        right: Literal[371,372] value=4 raw="4"
  body[6]: ExpressionStatement[374,392]
    expression: ImportExpression[374,391]
      source: Literal[381,390] value="./v5.ts" raw="\"./v5.ts\""
  body[7]: VariableDeclaration[393,422] kind="const"
    declarations: VariableDeclarator[399,421]
      id: Identifier[399,401] name="id"
      init: ArrowFunctionExpression[404,421] expression
        params: Identifier[405,406] name="x"
        body: Identifier[420,421] name="x"
  body[8]: ExpressionStatement[423,474]
    expression: CallExpression[423,473]
      callee: Identifier[423,425] name="id"
      arguments: ImportExpression[455,472]
        source: Literal[462,471] value="./v6.ts" raw="\"./v6.ts\""
  body[9]: ExpressionStatement[475,526]
    expression: CallExpression[475,525]
      callee: Identifier[475,477] name="id"
      arguments: ImportExpression[507,524]
        source: Literal[514,523] value="./v7.ts" raw="\"./v7.ts\""
  body[10]: ExpressionStatement[527,587]
    expression: CallExpression[527,586]
      callee: Identifier[527,529] name="id"
      arguments: ImportExpression[568,585]
        source: Literal[575,584] value="./v8.ts" raw="\"./v8.ts\""
  body[11]: VariableDeclaration[588,643] kind="const"
    declarations: VariableDeclarator[594,642]
      id: Identifier[594,596] name="n5"
      init: BinaryExpression[599,642] operator=">"
        left: BinaryExpression[599,636] operator="<"
          left: Literal[599,600] value=0 raw="0"
          right: CallExpression[604,635]
            callee: MemberExpression[604,626]
              object: ImportExpression[604,621]
                source: Literal[611,620] value="./v9.ts" raw="\"./v9.ts\""
              property: Identifier[622,626] name="then"
            arguments: ArrowFunctionExpression[627,634] expression
              body: Literal[633,634] value=0 raw="0"
        right: Literal[640,641] value=0 raw="0"
  body[12]: VariableDeclaration[644,693] kind="const"
    declarations: VariableDeclarator[650,692]
      id: Identifier[650,652] name="n6"
      init: BinaryExpression[655,692] operator=">"
        left: BinaryExpression[655,686] operator="<"
          left: Literal[655,656] value=0 raw="0"
          right: CallExpression[659,686]
            callee: MemberExpression[659,682]
              object: ImportExpression[659,677]
                source: Literal[666,676] value="./v10.ts" raw="\"./v10.ts\""
              property: Identifier[678,682] name="then"
            arguments: Identifier[683,685] name="id"
        right: Literal[690,691] value=0 raw="0"
  body[13]: VariableDeclaration[694,752] kind="const"
    declarations: VariableDeclarator[700,751]
      id: Identifier[700,702] name="n7"
      init: BinaryExpression[705,751] operator="/"
        left: FunctionExpression[705,725] async
          body: BlockStatement[723,725]
        right: SequenceExpression[729,750]
          expressions[0]: ImportExpression[729,747]
            source: Literal[736,746] value="./v11.ts" raw="\"./v11.ts\""
          expressions[1]: Literal[749,750] value=1 raw="1"
  body[14]: VariableDeclaration[753,803] kind="const"
    declarations: VariableDeclarator[759,802]
      id: Identifier[759,761] name="n8"
      init: BinaryExpression[764,802] operator=">"
        left: BinaryExpression[764,796] operator="<"
          left: Literal[764,765] value=0 raw="0"
          right: CallExpression[769,795]
            callee: CallExpression[769,775]
              callee: Identifier[769,771] name="id"
              arguments: Identifier[772,774] name="id"
            arguments: ImportExpression[776,794]
              source: Literal[783,793] value="./v12.ts" raw="\"./v12.ts\""
        right: Literal[800,801] value=0 raw="0"
  body[15]: VariableDeclaration[804,855] kind="const"
    declarations: VariableDeclarator[810,854]
      id: Identifier[810,812] name="n9"
      init: BinaryExpression[815,854] operator=">"
        left: BinaryExpression[815,848] operator="<"
          left: Literal[815,816] value=0 raw="0"
          right: CallExpression[820,847]
            callee: MemberExpression[820,827] computed
              object: ArrayExpression[820,824]
                elements: Identifier[821,823] name="id"
              property: Literal[825,826] value=0 raw="0"
            arguments: ImportExpression[828,846]
              source: Literal[835,845] value="./v13.ts" raw="\"./v13.ts\""
        right: Literal[852,853] value=0 raw="0"
  body[16]: ExpressionStatement[856,922]
    expression: CallExpression[856,921]
      callee: Identifier[856,858] name="id"
      arguments: ImportExpression[902,920]
        source: Literal[909,919] value="./v14.ts" raw="\"./v14.ts\""
  body[17]: ExportDefaultDeclaration[923,958]
    declaration: FunctionDeclaration[938,958] async
      body: BlockStatement[956,958]
```

## prints {"mode":"beautify"}: code

```
const n1 = function () {} / (import("./v1.ts"), 1);
const n2 =
  function (a = { b: 1 }) {
    return a;
  } /
  (import("./v2.ts"), 1);
const n3 = 0 < (import("./v3.ts"), 1) > 0;
import("./v4.ts");
{}
const n4 = 1 < 2 < 3 < 4;
import("./v5.ts");
const id = (x) => x;
id(import("./v6.ts"));
id(import("./v7.ts"));
id(import("./v8.ts"));
const n5 = 0 < import("./v9.ts").then(() => 0) > 0;
const n6 = 0 < import("./v10.ts").then(id) > 0;
const n7 = async function () {} / (import("./v11.ts"), 1);
const n8 = 0 < id(id)(import("./v12.ts")) > 0;
const n9 = 0 < [id][0](import("./v13.ts")) > 0;
id(import("./v14.ts"));
export default async function () {}
```

## prints {"mode":"minify"}: code

```
const n1=function(){}/(import("./v1.ts"),1);const n2=function(a={b:1}){return a}/(import("./v2.ts"),1);const n3=0<(import("./v3.ts"),1)>0;import("./v4.ts");{}const n4=1<2<3<4;import("./v5.ts");const id=x=>x;id(import("./v6.ts"));id(import("./v7.ts"));id(import("./v8.ts"));const n5=0<import("./v9.ts").then(()=>0)>0;const n6=0<import("./v10.ts").then(id)>0;const n7=async function(){}/(import("./v11.ts"),1);const n8=0<id(id)(import("./v12.ts"))>0;const n9=0<[id][0](import("./v13.ts"))>0;id(import("./v14.ts"));export default async function(){}
```

## prints {"mode":"copy"}: code

```
const n1 = function () {} / (import("./v1.ts"), 1);
const n2 = function (a = { b: 1 }) { return a; } / (import("./v2.ts"), 1);
const n3 = 0 < (import("./v3.ts"), 1) > (0);
import("./v4.ts")
{}
;                                                     
;                                                         
;                                       
const n4 = 1 < 2 < 3 < 4;
import("./v5.ts");
const id = (x         ) => x;
id                             (import("./v6.ts"));
id                             (import("./v7.ts"));
id                                      (import("./v8.ts"));
const n5 = 0 < (import("./v9.ts").then(() => 0)) > (0);
const n6 = 0 < import("./v10.ts").then(id) > (0);
const n7 = async function () {} / (import("./v11.ts"), 1);
const n8 = 0 < (id(id)(import("./v12.ts"))) > (0);
const n9 = 0 < ([id][0](import("./v13.ts"))) > (0);
id                                           (import("./v14.ts"));
export default async function () {}

```

## writes TypeScript's nodes: tree

```
Program[0,959] sourceType="module"
  body[0]: VariableDeclaration[0,51] kind="const"
    declarations: VariableDeclarator[6,50]
      id: Identifier[6,8] name="n1"
      init: BinaryExpression[11,50] operator="/"
        left: FunctionExpression[11,25]
          body: BlockStatement[23,25]
        right: SequenceExpression[29,49]
          expressions[0]: ImportExpression[29,46]
            source: Literal[36,45] value="./v1.ts" raw="\"./v1.ts\""
          expressions[1]: Literal[48,49] value=1 raw="1"
  body[1]: VariableDeclaration[52,126] kind="const"
    declarations: VariableDeclarator[58,125]
      id: Identifier[58,60] name="n2"
      init: BinaryExpression[63,125] operator="/"
        left: FunctionExpression[63,100]
          params: AssignmentPattern[73,85]
            left: Identifier[73,74] name="a"
            right: ObjectExpression[77,85]
              properties: Property[79,83] kind="init"
                key: Identifier[79,80] name="b"
                value: Literal[82,83] value=1 raw="1"
          body: BlockStatement[87,100]
            body: ReturnStatement[89,98]
              argument: Identifier[96,97] name="a"
        right: SequenceExpression[104,124]
          expressions[0]: ImportExpression[104,121]
            source: Literal[111,120] value="./v2.ts" raw="\"./v2.ts\""
          expressions[1]: Literal[123,124] value=1 raw="1"
  body[2]: VariableDeclaration[127,171] kind="const"
    declarations: VariableDeclarator[133,170]
      id: Identifier[133,135] name="n3"
      init: BinaryExpression[138,170] operator=">"
        left: BinaryExpression[138,164] operator="<"
          left: Literal[138,139] value=0 raw="0"
          right: SequenceExpression[143,163]
            expressions[0]: ImportExpression[143,160]
              source: Literal[150,159] value="./v3.ts" raw="\"./v3.ts\""
            expressions[1]: Literal[162,163] value=1 raw="1"
        right: Literal[168,169] value=0 raw="0"
  body[3]: ExpressionStatement[172,189]
    expression: ImportExpression[172,189]
      source: Literal[179,188] value="./v4.ts" raw="\"./v4.ts\""
  body[4]: BlockStatement[190,192]
  body[5]: VariableDeclaration[193,247] declare kind="const"
    declarations: VariableDeclarator[207,246]
      id: Identifier[207,246] name="a1"
        typeAnnotation: TSTypeAnnotation[209,246]
          typeAnnotation: TSUnionType[211,246]
            types[0]: TSTypeLiteral[211,224]
              members: TSPropertySignature[213,222]
                key: Identifier[213,214] name="a"
                typeAnnotation: TSTypeAnnotation[214,222]
                  typeAnnotation: TSNumberKeyword[216,222]
            types[1]: TSImportType[227,246]
              source: Literal[234,243] value="./a1.ts" raw="\"./a1.ts\""
              qualifier: Identifier[245,246] name="T"
  body[6]: VariableDeclaration[248,306] declare kind="let"
    declarations: VariableDeclarator[260,305]
      id: Identifier[260,305] name="a2"
        typeAnnotation: TSTypeAnnotation[262,305]
          typeAnnotation: TSFunctionType[264,305]
            returnType: TSTypeAnnotation[267,305]
              typeAnnotation: TSUnionType[270,305]
                types[0]: TSTypeLiteral[270,283]
                  members: TSPropertySignature[272,281]
                    key: Identifier[272,273] name="a"
                    typeAnnotation: TSTypeAnnotation[273,281]
                      typeAnnotation: TSNumberKeyword[275,281]
                types[1]: TSImportType[286,305]
                  source: Literal[293,302] value="./a2.ts" raw="\"./a2.ts\""
                  qualifier: Identifier[304,305] name="T"
  body[7]: TSModuleDeclaration[307,347] declare kind="namespace"
    id: Identifier[325,326] name="N"
    body: TSModuleBlock[327,347]
      body: VariableDeclaration[329,345] kind="const"
        declarations: VariableDeclarator[335,344]
          id: Identifier[335,344] name="a"
            typeAnnotation: TSTypeAnnotation[336,344]
              typeAnnotation: TSNumberKeyword[338,344]
  body[8]: VariableDeclaration[348,373] kind="const"
    declarations: VariableDeclarator[354,372]
      id: Identifier[354,356] name="n4"
      init: BinaryExpression[359,372] operator="<"
        left: BinaryExpression[359,368] operator="<"
          left: BinaryExpression[359,364] operator="<"
            left: Literal[359,360] value=1 raw="1"
            right: Literal[363,364] value=2 raw="2"
          right: Literal[367,368] value=3 raw="3"
        right: Literal[371,372] value=4 raw="4"
  body[9]: ExpressionStatement[374,392]
    expression: ImportExpression[374,391]
      source: Literal[381,390] value="./v5.ts" raw="\"./v5.ts\""
  body[10]: VariableDeclaration[393,422] kind="const"
    declarations: VariableDeclarator[399,421]
      id: Identifier[399,401] name="id"
      init: ArrowFunctionExpression[404,421] expression
        params: Identifier[405,415] name="x"
          typeAnnotation: TSTypeAnnotation[406,415]
            typeAnnotation: TSUnknownKeyword[408,415]
        body: Identifier[420,421] name="x"
  body[11]: ExpressionStatement[423,474]
    expression: CallExpression[423,473]
      callee: Identifier[423,425] name="id"
      typeArguments: TSTypeParameterInstantiation[425,454]
        params: TSFunctionType[427,452]
          returnType: TSTypeAnnotation[430,452]
            typeAnnotation: TSImportType[433,452]
              source: Literal[440,449] value="./a3.ts" raw="\"./a3.ts\""
              qualifier: Identifier[451,452] name="T"
      arguments: ImportExpression[455,472]
        source: Literal[462,471] value="./v6.ts" raw="\"./v6.ts\""
  body[12]: ExpressionStatement[475,526]
    expression: CallExpression[475,525]
      callee: Identifier[475,477] name="id"
      typeArguments: TSTypeParameterInstantiation[477,506]
        params: TSUnionType[479,504]
          types[0]: TSLiteralType[479,482]
            literal: Literal[479,482] value="a" raw="\"a\""
          types[1]: TSImportType[485,504]
            source: Literal[492,501] value="./a4.ts" raw="\"./a4.ts\""
            qualifier: Identifier[503,504] name="T"
      arguments: ImportExpression[507,524]
        source: Literal[514,523] value="./v7.ts" raw="\"./v7.ts\""
  body[13]: ExpressionStatement[527,587]
    expression: CallExpression[527,586]
      callee: Identifier[527,529] name="id"
      typeArguments: TSTypeParameterInstantiation[529,567]
        params: TSUnionType[531,565]
          types[0]: TSTemplateLiteralType[531,543]
            quasis[0]: TemplateElement[532,533] value={"raw":"a","cooked":"a"}
            quasis[1]: TemplateElement[542,542] value={"raw":"","cooked":""} tail
            types: TSStringKeyword[535,541]
          types[1]: TSImportType[546,565]
            source: Literal[553,562] value="./a5.ts" raw="\"./a5.ts\""
            qualifier: Identifier[564,565] name="T"
      arguments: ImportExpression[568,585]
        source: Literal[575,584] value="./v8.ts" raw="\"./v8.ts\""
  body[14]: VariableDeclaration[588,643] kind="const"
    declarations: VariableDeclarator[594,642]
      id: Identifier[594,596] name="n5"
      init: BinaryExpression[599,642] operator=">"
        left: BinaryExpression[599,636] operator="<"
          left: Literal[599,600] value=0 raw="0"
          right: CallExpression[604,635]
            callee: MemberExpression[604,626]
              object: ImportExpression[604,621]
                source: Literal[611,620] value="./v9.ts" raw="\"./v9.ts\""
              property: Identifier[622,626] name="then"
            arguments: ArrowFunctionExpression[627,634] expression
              body: Literal[633,634] value=0 raw="0"
        right: Literal[640,641] value=0 raw="0"
  body[15]: VariableDeclaration[644,693] kind="const"
    declarations: VariableDeclarator[650,692]
      id: Identifier[650,652] name="n6"
      init: BinaryExpression[655,692] operator=">"
        left: BinaryExpression[655,686] operator="<"
          left: Literal[655,656] value=0 raw="0"
          right: CallExpression[659,686]
            callee: MemberExpression[659,682]
              object: ImportExpression[659,677]
                source: Literal[666,676] value="./v10.ts" raw="\"./v10.ts\""
              property: Identifier[678,682] name="then"
            arguments: Identifier[683,685] name="id"
        right: Literal[690,691] value=0 raw="0"
  body[16]: VariableDeclaration[694,752] kind="const"
    declarations: VariableDeclarator[700,751]
      id: Identifier[700,702] name="n7"
      init: BinaryExpression[705,751] operator="/"
        left: FunctionExpression[705,725] async
          body: BlockStatement[723,725]
        right: SequenceExpression[729,750]
          expressions[0]: ImportExpression[729,747]
            source: Literal[736,746] value="./v11.ts" raw="\"./v11.ts\""
          expressions[1]: Literal[749,750] value=1 raw="1"
  body[17]: VariableDeclaration[753,803] kind="const"
    declarations: VariableDeclarator[759,802]
      id: Identifier[759,761] name="n8"
      init: BinaryExpression[764,802] operator=">"
        left: BinaryExpression[764,796] operator="<"
          left: Literal[764,765] value=0 raw="0"
          right: CallExpression[769,795]
            callee: CallExpression[769,775]
              callee: Identifier[769,771] name="id"
              arguments: Identifier[772,774] name="id"
            arguments: ImportExpression[776,794]
              source: Literal[783,793] value="./v12.ts" raw="\"./v12.ts\""
        right: Literal[800,801] value=0 raw="0"
  body[18]: VariableDeclaration[804,855] kind="const"
    declarations: VariableDeclarator[810,854]
      id: Identifier[810,812] name="n9"
      init: BinaryExpression[815,854] operator=">"
        left: BinaryExpression[815,848] operator="<"
          left: Literal[815,816] value=0 raw="0"
          right: CallExpression[820,847]
            callee: MemberExpression[820,827] computed
              object: ArrayExpression[820,824]
                elements: Identifier[821,823] name="id"
              property: Literal[825,826] value=0 raw="0"
            arguments: ImportExpression[828,846]
              source: Literal[835,845] value="./v13.ts" raw="\"./v13.ts\""
        right: Literal[852,853] value=0 raw="0"
  body[19]: ExpressionStatement[856,922]
    expression: CallExpression[856,921]
      callee: Identifier[856,858] name="id"
      typeArguments: TSTypeParameterInstantiation[858,901]
        params: TSUnionType[859,900]
          types[0]: TSTypeOperator[860,877] operator="keyof"
            typeAnnotation: TSTypeQuery[867,876]
              exprName: Identifier[874,876] name="id"
          types[1]: TSImportType[881,900]
            source: Literal[888,897] value="./a6.ts" raw="\"./a6.ts\""
            qualifier: Identifier[899,900] name="T"
      arguments: ImportExpression[902,920]
        source: Literal[909,919] value="./v14.ts" raw="\"./v14.ts\""
  body[20]: ExportDefaultDeclaration[923,958] exportKind="value"
    declaration: FunctionDeclaration[938,958] async
      body: BlockStatement[956,958]
```

## prints {"typescript":true,"mode":"beautify"}: code

```
const n1 = function () {} / (import("./v1.ts"), 1);
const n2 =
  function (a = { b: 1 }) {
    return a;
  } /
  (import("./v2.ts"), 1);
const n3 = (0 < (import("./v3.ts"), 1)) > 0;
import("./v4.ts");
{}
declare const a1: { a: number } | import("./a1.ts").T;
declare let a2: () => { a: number } | import("./a2.ts").T;
declare namespace N {
  const a: number;
}
const n4 = 1 < 2 < 3 < 4;
import("./v5.ts");
const id = (x: unknown) => x;
id<() => import("./a3.ts").T>(import("./v6.ts"));
id<"a" | import("./a4.ts").T>(import("./v7.ts"));
id<`a${string}` | import("./a5.ts").T>(import("./v8.ts"));
const n5 = (0 < import("./v9.ts").then(() => 0)) > 0;
const n6 = (0 < import("./v10.ts").then(id)) > 0;
const n7 = async function () {} / (import("./v11.ts"), 1);
const n8 = (0 < id(id)(import("./v12.ts"))) > 0;
const n9 = (0 < [id][0](import("./v13.ts"))) > 0;
id<keyof typeof id | import("./a6.ts").T>(import("./v14.ts"));
export default async function () {}
```

## prints {"typescript":true,"mode":"minify"}: code

```
const n1=function(){}/(import("./v1.ts"),1);const n2=function(a={b:1}){return a}/(import("./v2.ts"),1);const n3=(0<(import("./v3.ts"),1))>0;import("./v4.ts");{}declare const a1:{a:number}|import("./a1.ts").T;declare let a2:()=>{a:number}|import("./a2.ts").T;declare namespace N{const a:number}const n4=1<2<3<4;import("./v5.ts");const id=(x:unknown)=>x;id<()=>import("./a3.ts").T>(import("./v6.ts"));id<"a"|import("./a4.ts").T>(import("./v7.ts"));id<`a${string}`|import("./a5.ts").T>(import("./v8.ts"));const n5=(0<import("./v9.ts").then(()=>0))>0;const n6=(0<import("./v10.ts").then(id))>0;const n7=async function(){}/(import("./v11.ts"),1);const n8=(0<id(id)(import("./v12.ts")))>0;const n9=(0<[id][0](import("./v13.ts")))>0;id<keyof typeof id|import("./a6.ts").T>(import("./v14.ts"));export default async function(){}
```
