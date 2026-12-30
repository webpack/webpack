## blanks: code

```
function defined                          (value   )    {
	return value;
}
;                                                
function overloaded(value         ) {
	return value;
}
function constrained                                                                    (value   , map   )    {
	return value;
}
function members                          (value   )    {
	return value;
}
function described(label         = "a)b", /* a ) here */ count        )                                   {
	// a line comment ) here
	return { label, count };
}
function literal()       {
	return "on";
}
function escaped(label = 'it\'s')         {
	return label;
}
function templated(label = `x`)         {
	return label;
}
function patterned(pattern = /\)/)         {
	return pattern;
}
const arrow = (a         = ")")         => a;
function lined(a        , // a ) in a comment
	b        )         {
	return a + b;
}
function \u0061b()       {}
export default async function exported   (value   )             {
	return value;
}
export async function loaded()                {}
;                                             
export async function waited() {}
export const value = 1;

```

## tokenizes: tokens

```
function[0,8] name[9,16] ([42,43] name[43,48] )[51,52] {[56,57] return[59,65] name[66,71] ;[71,72] }[73,74] ;[75,76] function[125,133] name[134,144] ([144,145] name[145,150] )[159,160] {[161,162] return[164,170] name[171,176] ;[176,177] }[178,179] function[180,188] name[189,200] ([268,269] name[269,274] ,[277,278] name[279,282] )[285,286] {[290,291] return[293,299] name[300,305] ;[305,306] }[307,308] function[309,317] name[318,325] ([351,352] name[352,357] )[360,361] {[365,366] return[368,374] name[375,380] ;[380,381] }[382,383] function[384,392] name[393,402] ([402,403] name[403,408] =[417,418] string[419,424|420,423]="a)b" ,[424,425] comment[426,440|428,438|426,428]/* name[441,446] )[454,455] {[490,491] comment[493,517|495,517|493,495]// return[519,525] {[526,527] name[528,533] ,[533,534] name[535,540] }[541,542] ;[542,543] }[544,545] function[546,554] name[555,562] ([562,563] )[563,564] {[571,572] return[574,580] string[581,585|582,584]="on" ;[585,586] }[587,588] function[589,597] name[598,605] ([605,606] name[606,611] =[612,613] string[614,621|615,620]="it's" )[621,622] {[631,632] return[634,640] name[641,646] ;[646,647] }[648,649] function[650,658] name[659,668] ([668,669] name[669,674] =[675,676] `[677,678] template[678,679] `[679,680] )[680,681] {[690,691] return[693,699] name[700,705] ;[705,706] }[707,708] function[709,717] name[718,727] ([727,728] name[728,735] =[736,737] regexp[738,742|739,741]=/\)/ )[742,743] {[752,753] return[755,761] name[762,769] ;[769,770] }[771,772] const[773,778] name[779,784] =[785,786] ([787,788] name[788,789] =[798,799] string[800,803|801,802]=")" )[803,804] =>[813,815] name[816,817] ;[817,818] function[819,827] name[828,833] ([833,834] name[834,835] ,[843,844] comment[845,864|847,864|845,847]// name[866,867] )[875,876] {[885,886] return[888,894] name[895,896] +/-[897,898] name[899,900] ;[900,901] }[902,903] function[904,912] name[913,920]="ab" ([920,921] )[921,922] {[929,930] }[930,931] export[932,938] default[939,946] name[947,952] function[953,961] name[962,970] ([973,974] name[974,979] )[982,983] {[996,997] return[999,1005] name[1006,1011] ;[1011,1012] }[1013,1014] export[1015,1021] name[1022,1027] function[1028,1036] name[1037,1043] ([1043,1044] )[1044,1045] {[1061,1062] }[1062,1063] ;[1064,1065] export[1111,1117] name[1118,1123] function[1124,1132] name[1133,1139] ([1139,1140] )[1140,1141] {[1142,1143] }[1143,1144] export[1145,1151] const[1152,1157] name[1158,1163] =[1164,1165] num[1166,1167] ;[1167,1168] end=1169
```

## parses: tree

```
Program[0,1169] sourceType="module"
  body[0]: FunctionDeclaration[0,74]
    id: Identifier[9,16] name="defined"
    params: Identifier[43,48] name="value"
    body: BlockStatement[56,74]
      body: ReturnStatement[59,72]
        argument: Identifier[66,71] name="value"
  body[1]: FunctionDeclaration[125,179]
    id: Identifier[134,144] name="overloaded"
    params: Identifier[145,150] name="value"
    body: BlockStatement[161,179]
      body: ReturnStatement[164,177]
        argument: Identifier[171,176] name="value"
  body[2]: FunctionDeclaration[180,308]
    id: Identifier[189,200] name="constrained"
    params[0]: Identifier[269,274] name="value"
    params[1]: Identifier[279,282] name="map"
    body: BlockStatement[290,308]
      body: ReturnStatement[293,306]
        argument: Identifier[300,305] name="value"
  body[3]: FunctionDeclaration[309,383]
    id: Identifier[318,325] name="members"
    params: Identifier[352,357] name="value"
    body: BlockStatement[365,383]
      body: ReturnStatement[368,381]
        argument: Identifier[375,380] name="value"
  body[4]: FunctionDeclaration[384,545]
    id: Identifier[393,402] name="described"
    params[0]: AssignmentPattern[403,424]
      left: Identifier[403,408] name="label"
      right: Literal[419,424] value="a)b" raw="\"a)b\""
    params[1]: Identifier[441,446] name="count"
    body: BlockStatement[490,545]
      body: ReturnStatement[519,543]
        argument: ObjectExpression[526,542]
          properties[0]: Property[528,533] shorthand kind="init"
            key: Identifier[528,533] name="label"
            value: Identifier[528,533] name="label"
          properties[1]: Property[535,540] shorthand kind="init"
            key: Identifier[535,540] name="count"
            value: Identifier[535,540] name="count"
  body[5]: FunctionDeclaration[546,588]
    id: Identifier[555,562] name="literal"
    body: BlockStatement[571,588]
      body: ReturnStatement[574,586]
        argument: Literal[581,585] value="on" raw="\"on\""
  body[6]: FunctionDeclaration[589,649]
    id: Identifier[598,605] name="escaped"
    params: AssignmentPattern[606,621]
      left: Identifier[606,611] name="label"
      right: Literal[614,621] value="it's" raw="'it\\'s'"
    body: BlockStatement[631,649]
      body: ReturnStatement[634,647]
        argument: Identifier[641,646] name="label"
  body[7]: FunctionDeclaration[650,708]
    id: Identifier[659,668] name="templated"
    params: AssignmentPattern[669,680]
      left: Identifier[669,674] name="label"
      right: TemplateLiteral[677,680]
        quasis: TemplateElement[678,679] value={"raw":"x","cooked":"x"} tail
    body: BlockStatement[690,708]
      body: ReturnStatement[693,706]
        argument: Identifier[700,705] name="label"
  body[8]: FunctionDeclaration[709,772]
    id: Identifier[718,727] name="patterned"
    params: AssignmentPattern[728,742]
      left: Identifier[728,735] name="pattern"
      right: Literal[738,742] raw="/\\)/"
    body: BlockStatement[752,772]
      body: ReturnStatement[755,770]
        argument: Identifier[762,769] name="pattern"
  body[9]: VariableDeclaration[773,818] kind="const"
    declarations: VariableDeclarator[779,817]
      id: Identifier[779,784] name="arrow"
      init: ArrowFunctionExpression[787,817] expression
        params: AssignmentPattern[788,803]
          left: Identifier[788,789] name="a"
          right: Literal[800,803] value=")" raw="\")\""
        body: Identifier[816,817] name="a"
  body[10]: FunctionDeclaration[819,903]
    id: Identifier[828,833] name="lined"
    params[0]: Identifier[834,835] name="a"
    params[1]: Identifier[866,867] name="b"
    body: BlockStatement[885,903]
      body: ReturnStatement[888,901]
        argument: BinaryExpression[895,900] operator="+"
          left: Identifier[895,896] name="a"
          right: Identifier[899,900] name="b"
  body[11]: FunctionDeclaration[904,931]
    id: Identifier[913,920] name="ab"
    body: BlockStatement[929,931]
  body[12]: ExportDefaultDeclaration[932,1014]
    declaration: FunctionDeclaration[947,1014] async
      id: Identifier[962,970] name="exported"
      params: Identifier[974,979] name="value"
      body: BlockStatement[996,1014]
        body: ReturnStatement[999,1012]
          argument: Identifier[1006,1011] name="value"
  body[13]: ExportNamedDeclaration[1015,1063]
    declaration: FunctionDeclaration[1022,1063] async
      id: Identifier[1037,1043] name="loaded"
      body: BlockStatement[1061,1063]
  body[14]: ExportNamedDeclaration[1111,1144]
    declaration: FunctionDeclaration[1118,1144] async
      id: Identifier[1133,1139] name="waited"
      body: BlockStatement[1142,1144]
  body[15]: ExportNamedDeclaration[1145,1168]
    declaration: VariableDeclaration[1152,1168] kind="const"
      declarations: VariableDeclarator[1158,1167]
        id: Identifier[1158,1163] name="value"
        init: Literal[1166,1167] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function defined(value) {
  return value;
}
function overloaded(value) {
  return value;
}
function constrained(value, map) {
  return value;
}
function members(value) {
  return value;
}
function described(label = "a)b", count) {
  return { label: label, count: count };
}
function literal() {
  return "on";
}
function escaped(label = "it's") {
  return label;
}
function templated(label = `x`) {
  return label;
}
function patterned(pattern = /\)/) {
  return pattern;
}
const arrow = (a = ")") => a;
function lined(a, b) {
  return a + b;
}
function ab() {}
export default async function exported(value) {
  return value;
}
export async function loaded() {}
export async function waited() {}
export const value = 1;
```

## prints {"mode":"minify"}: code

```
function defined(value){return value}function overloaded(value){return value}function constrained(value,map){return value}function members(value){return value}function described(label="a)b",count){return{label:label,count:count}}function literal(){return"on"}function escaped(label="it's"){return label}function templated(label=`x`){return label}function patterned(pattern=/\)/){return pattern}const arrow=(a=")")=>a;function lined(a,b){return a+b}function ab(){}export default async function exported(value){return value}export async function loaded(){}export async function waited(){}export const value=1;
```

## prints {"mode":"copy"}: code

```
function defined                          (value   )    {
	return value;
}
;                                                
function overloaded(value         ) {
	return value;
}
function constrained                                                                    (value   , map   )    {
	return value;
}
function members                          (value   )    {
	return value;
}
function described(label         = "a)b", /* a ) here */ count        )                                   {
	// a line comment ) here
	return { label, count };
}
function literal()       {
	return "on";
}
function escaped(label = 'it\'s')         {
	return label;
}
function templated(label = `x`)         {
	return label;
}
function patterned(pattern = /\)/)         {
	return pattern;
}
const arrow = (a         = ")")         => a;
function lined(a        , // a ) in a comment
	b        )         {
	return a + b;
}
function \u0061b()       {}
export default async function exported   (value   )             {
	return value;
}
export async function loaded()                {}
;                                             
export async function waited() {}
export const value = 1;

```

## writes TypeScript's nodes: tree

```
Program[0,1169] sourceType="module"
  body[0]: FunctionDeclaration[0,74]
    id: Identifier[9,16] name="defined"
    typeParameters: TSTypeParameterDeclaration[16,42]
      params: TSTypeParameter[17,41]
        name: Identifier[17,18] name="T"
        constraint: TSTypeLiteral[27,41]
          members: TSPropertySignature[29,39]
            key: Identifier[29,31] name="id"
            typeAnnotation: TSTypeAnnotation[31,39]
              typeAnnotation: TSStringKeyword[33,39]
    params: Identifier[43,51] name="value"
      typeAnnotation: TSTypeAnnotation[48,51]
        typeAnnotation: TSTypeReference[50,51]
          typeName: Identifier[50,51] name="T"
    returnType: TSTypeAnnotation[52,55]
      typeAnnotation: TSTypeReference[54,55]
        typeName: Identifier[54,55] name="T"
    body: BlockStatement[56,74]
      body: ReturnStatement[59,72]
        argument: Identifier[66,71] name="value"
  body[1]: TSDeclareFunction[75,124]
    id: Identifier[84,94] name="overloaded"
    typeParameters: TSTypeParameterDeclaration[94,110]
      params: TSTypeParameter[95,109]
        name: Identifier[95,96] name="T"
        default: TSFunctionType[99,109]
          returnType: TSTypeAnnotation[102,109]
            typeAnnotation: TSVoidKeyword[105,109]
    params: Identifier[111,119] name="value"
      typeAnnotation: TSTypeAnnotation[116,119]
        typeAnnotation: TSTypeReference[118,119]
          typeName: Identifier[118,119] name="T"
    returnType: TSTypeAnnotation[120,123]
      typeAnnotation: TSTypeReference[122,123]
        typeName: Identifier[122,123] name="T"
  body[2]: FunctionDeclaration[125,179]
    id: Identifier[134,144] name="overloaded"
    params: Identifier[145,159] name="value"
      typeAnnotation: TSTypeAnnotation[150,159]
        typeAnnotation: TSUnknownKeyword[152,159]
    body: BlockStatement[161,179]
      body: ReturnStatement[164,177]
        argument: Identifier[171,176] name="value"
  body[3]: FunctionDeclaration[180,308]
    id: Identifier[189,200] name="constrained"
    typeParameters: TSTypeParameterDeclaration[200,268]
      params[0]: TSTypeParameter[201,220]
        name: Identifier[201,202] name="T"
        constraint: TSUnionType[211,220]
          types[0]: TSLiteralType[211,214]
            literal: Literal[211,214] value="a" raw="\"a\""
          types[1]: TSLiteralType[217,220]
            literal: Literal[217,220] value="b" raw="\"b\""
      params[1]: TSTypeParameter[222,267]
        name: Identifier[222,223] name="U"
        constraint: TSTypeReference[232,267]
          typeName: Identifier[232,238] name="Record"
          typeArguments: TSTypeParameterInstantiation[238,267]
            params[0]: TSStringKeyword[239,245]
            params[1]: TSFunctionType[247,266]
              params: Identifier[248,257] name="x"
                typeAnnotation: TSTypeAnnotation[249,257]
                  typeAnnotation: TSNumberKeyword[251,257]
              returnType: TSTypeAnnotation[259,266]
                typeAnnotation: TSVoidKeyword[262,266]
    params[0]: Identifier[269,277] name="value"
      typeAnnotation: TSTypeAnnotation[274,277]
        typeAnnotation: TSTypeReference[276,277]
          typeName: Identifier[276,277] name="T"
    params[1]: Identifier[279,285] name="map"
      typeAnnotation: TSTypeAnnotation[282,285]
        typeAnnotation: TSTypeReference[284,285]
          typeName: Identifier[284,285] name="U"
    returnType: TSTypeAnnotation[286,289]
      typeAnnotation: TSTypeReference[288,289]
        typeName: Identifier[288,289] name="T"
    body: BlockStatement[290,308]
      body: ReturnStatement[293,306]
        argument: Identifier[300,305] name="value"
  body[4]: FunctionDeclaration[309,383]
    id: Identifier[318,325] name="members"
    typeParameters: TSTypeParameterDeclaration[325,351]
      params: TSTypeParameter[326,350]
        name: Identifier[326,327] name="T"
        constraint: TSTypeLiteral[336,350]
          members[0]: TSPropertySignature[338,343]
            key: Identifier[338,339] name="a"
            typeAnnotation: TSTypeAnnotation[339,342]
              typeAnnotation: TSLiteralType[341,342]
                literal: Literal[341,342] value=1 raw="1"
          members[1]: TSPropertySignature[344,348]
            key: Identifier[344,345] name="b"
            typeAnnotation: TSTypeAnnotation[345,348]
              typeAnnotation: TSLiteralType[347,348]
                literal: Literal[347,348] value=2 raw="2"
    params: Identifier[352,360] name="value"
      typeAnnotation: TSTypeAnnotation[357,360]
        typeAnnotation: TSTypeReference[359,360]
          typeName: Identifier[359,360] name="T"
    returnType: TSTypeAnnotation[361,364]
      typeAnnotation: TSTypeReference[363,364]
        typeName: Identifier[363,364] name="T"
    body: BlockStatement[365,383]
      body: ReturnStatement[368,381]
        argument: Identifier[375,380] name="value"
  body[5]: FunctionDeclaration[384,545]
    id: Identifier[393,402] name="described"
    params[0]: AssignmentPattern[403,424]
      left: Identifier[403,416] name="label"
        typeAnnotation: TSTypeAnnotation[408,416]
          typeAnnotation: TSStringKeyword[410,416]
      right: Literal[419,424] value="a)b" raw="\"a)b\""
    params[1]: Identifier[441,454] name="count"
      typeAnnotation: TSTypeAnnotation[446,454]
        typeAnnotation: TSNumberKeyword[448,454]
    returnType: TSTypeAnnotation[455,489]
      typeAnnotation: TSTypeLiteral[457,489]
        members[0]: TSPropertySignature[459,473]
          key: Identifier[459,464] name="label"
          typeAnnotation: TSTypeAnnotation[464,472]
            typeAnnotation: TSStringKeyword[466,472]
        members[1]: TSPropertySignature[474,487]
          key: Identifier[474,479] name="count"
          typeAnnotation: TSTypeAnnotation[479,487]
            typeAnnotation: TSNumberKeyword[481,487]
    body: BlockStatement[490,545]
      body: ReturnStatement[519,543]
        argument: ObjectExpression[526,542]
          properties[0]: Property[528,533] shorthand kind="init"
            key: Identifier[528,533] name="label"
            value: Identifier[528,533] name="label"
          properties[1]: Property[535,540] shorthand kind="init"
            key: Identifier[535,540] name="count"
            value: Identifier[535,540] name="count"
  body[6]: FunctionDeclaration[546,588]
    id: Identifier[555,562] name="literal"
    returnType: TSTypeAnnotation[564,570]
      typeAnnotation: TSLiteralType[566,570]
        literal: Literal[566,570] value="on" raw="\"on\""
    body: BlockStatement[571,588]
      body: ReturnStatement[574,586]
        argument: Literal[581,585] value="on" raw="\"on\""
  body[7]: FunctionDeclaration[589,649]
    id: Identifier[598,605] name="escaped"
    params: AssignmentPattern[606,621]
      left: Identifier[606,611] name="label"
      right: Literal[614,621] value="it's" raw="'it\\'s'"
    returnType: TSTypeAnnotation[622,630]
      typeAnnotation: TSStringKeyword[624,630]
    body: BlockStatement[631,649]
      body: ReturnStatement[634,647]
        argument: Identifier[641,646] name="label"
  body[8]: FunctionDeclaration[650,708]
    id: Identifier[659,668] name="templated"
    params: AssignmentPattern[669,680]
      left: Identifier[669,674] name="label"
      right: TemplateLiteral[677,680]
        quasis: TemplateElement[678,679] value={"raw":"x","cooked":"x"} tail
    returnType: TSTypeAnnotation[681,689]
      typeAnnotation: TSStringKeyword[683,689]
    body: BlockStatement[690,708]
      body: ReturnStatement[693,706]
        argument: Identifier[700,705] name="label"
  body[9]: FunctionDeclaration[709,772]
    id: Identifier[718,727] name="patterned"
    params: AssignmentPattern[728,742]
      left: Identifier[728,735] name="pattern"
      right: Literal[738,742] raw="/\\)/"
    returnType: TSTypeAnnotation[743,751]
      typeAnnotation: TSTypeReference[745,751]
        typeName: Identifier[745,751] name="RegExp"
    body: BlockStatement[752,772]
      body: ReturnStatement[755,770]
        argument: Identifier[762,769] name="pattern"
  body[10]: VariableDeclaration[773,818] kind="const"
    declarations: VariableDeclarator[779,817]
      id: Identifier[779,784] name="arrow"
      init: ArrowFunctionExpression[787,817] expression
        params: AssignmentPattern[788,803]
          left: Identifier[788,797] name="a"
            typeAnnotation: TSTypeAnnotation[789,797]
              typeAnnotation: TSStringKeyword[791,797]
          right: Literal[800,803] value=")" raw="\")\""
        returnType: TSTypeAnnotation[804,812]
          typeAnnotation: TSStringKeyword[806,812]
        body: Identifier[816,817] name="a"
  body[11]: FunctionDeclaration[819,903]
    id: Identifier[828,833] name="lined"
    params[0]: Identifier[834,843] name="a"
      typeAnnotation: TSTypeAnnotation[835,843]
        typeAnnotation: TSNumberKeyword[837,843]
    params[1]: Identifier[866,875] name="b"
      typeAnnotation: TSTypeAnnotation[867,875]
        typeAnnotation: TSNumberKeyword[869,875]
    returnType: TSTypeAnnotation[876,884]
      typeAnnotation: TSNumberKeyword[878,884]
    body: BlockStatement[885,903]
      body: ReturnStatement[888,901]
        argument: BinaryExpression[895,900] operator="+"
          left: Identifier[895,896] name="a"
          right: Identifier[899,900] name="b"
  body[12]: FunctionDeclaration[904,931]
    id: Identifier[913,920] name="ab"
    returnType: TSTypeAnnotation[922,928]
      typeAnnotation: TSVoidKeyword[924,928]
    body: BlockStatement[929,931]
  body[13]: ExportDefaultDeclaration[932,1014] exportKind="value"
    declaration: FunctionDeclaration[947,1014] async
      id: Identifier[962,970] name="exported"
      typeParameters: TSTypeParameterDeclaration[970,973]
        params: TSTypeParameter[971,972]
          name: Identifier[971,972] name="T"
      params: Identifier[974,982] name="value"
        typeAnnotation: TSTypeAnnotation[979,982]
          typeAnnotation: TSTypeReference[981,982]
            typeName: Identifier[981,982] name="T"
      returnType: TSTypeAnnotation[983,995]
        typeAnnotation: TSTypeReference[985,995]
          typeName: Identifier[985,992] name="Promise"
          typeArguments: TSTypeParameterInstantiation[992,995]
            params: TSTypeReference[993,994]
              typeName: Identifier[993,994] name="T"
      body: BlockStatement[996,1014]
        body: ReturnStatement[999,1012]
          argument: Identifier[1006,1011] name="value"
  body[14]: ExportNamedDeclaration[1015,1063] exportKind="value"
    declaration: FunctionDeclaration[1022,1063] async
      id: Identifier[1037,1043] name="loaded"
      returnType: TSTypeAnnotation[1045,1060]
        typeAnnotation: TSTypeReference[1047,1060]
          typeName: Identifier[1047,1054] name="Promise"
          typeArguments: TSTypeParameterInstantiation[1054,1060]
            params: TSVoidKeyword[1055,1059]
      body: BlockStatement[1061,1063]
  body[15]: ExportNamedDeclaration[1064,1110] exportKind="value"
    declaration: TSDeclareFunction[1071,1110] async
      id: Identifier[1086,1092] name="waited"
      returnType: TSTypeAnnotation[1094,1109]
        typeAnnotation: TSTypeReference[1096,1109]
          typeName: Identifier[1096,1103] name="Promise"
          typeArguments: TSTypeParameterInstantiation[1103,1109]
            params: TSVoidKeyword[1104,1108]
  body[16]: ExportNamedDeclaration[1111,1144] exportKind="value"
    declaration: FunctionDeclaration[1118,1144] async
      id: Identifier[1133,1139] name="waited"
      body: BlockStatement[1142,1144]
  body[17]: ExportNamedDeclaration[1145,1168] exportKind="value"
    declaration: VariableDeclaration[1152,1168] kind="const"
      declarations: VariableDeclarator[1158,1167]
        id: Identifier[1158,1163] name="value"
        init: Literal[1166,1167] value=1 raw="1"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
function defined<T extends { id: string }>(value: T): T {
  return value;
}
function overloaded<T = () => void>(value: T): T;
function overloaded(value: unknown) {
  return value;
}
function constrained<
  T extends "a" | "b",
  U extends Record<string, (x: number) => void>,
>(value: T, map: U): T {
  return value;
}
function members<T extends { a: 1; b: 2 }>(value: T): T {
  return value;
}
function described(label: string = "a)b", count: number): {
  label: string;
  count: number;
} {
  return { label: label, count: count };
}
function literal(): "on" {
  return "on";
}
function escaped(label = "it's"): string {
  return label;
}
function templated(label = `x`): string {
  return label;
}
function patterned(pattern = /\)/): RegExp {
  return pattern;
}
const arrow = (a: string = ")"): string => a;
function lined(a: number, b: number): number {
  return a + b;
}
function ab(): void {}
export default async function exported<T>(value: T): Promise<T> {
  return value;
}
export async function loaded(): Promise<void> {}
export async function waited(): Promise<void>;
export async function waited() {}
export const value = 1;
```

## prints {"typescript":true,"mode":"minify"}: code

```
function defined<T extends{id:string}>(value:T):T{return value}function overloaded<T=()=>void>(value:T):T;function overloaded(value:unknown){return value}function constrained<T extends"a"|"b",U extends Record<string,(x:number)=>void>>(value:T,map:U):T{return value}function members<T extends{a:1;b:2}>(value:T):T{return value}function described(label:string="a)b",count:number):{label:string;count:number}{return{label:label,count:count}}function literal():"on"{return"on"}function escaped(label="it's"):string{return label}function templated(label=`x`):string{return label}function patterned(pattern=/\)/):RegExp{return pattern}const arrow=(a:string=")"):string=>a;function lined(a:number,b:number):number{return a+b}function ab():void{}export default async function exported<T>(value:T):Promise<T>{return value}export async function loaded():Promise<void>{}export async function waited():Promise<void>;export async function waited(){}export const value=1;
```
