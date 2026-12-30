## blanks: code

```
;                                    
function objectType()                {
	return { a: 1 };
}
function union()                         {
	return "";
}
function arrowType()                 {
	return () => ({ c: 1 });
}
function generic()                         {
	return Promise.resolve([]);
}
function conditional   ()                                      {
	return undefined         ;
}
function literal()         {
	return "text";
}
function predicate(value         )                    {
	return true;
}
function multiline() 
         
          {
	return 1;
}
function comment(/* a */ a        )       {}
;                                              
function overloadedNoSemicolon(a         ) {}
;                                            
export function exportedOverload() {
	return { f: 1 };
}
;                                                 
async function asyncOverload() {
	return { g: 1 };
}
class Members {
	field = 1;
	typed         = 2;
	;                  
	method() {
		return { h: 1 };
	}
	other(a = ")") {}
	;                 
	"quoted"()       {}
}
const arrow = (a = ")")       => {};
const arrowWithComment = (/* b */ b        ) => b;

```

## tokenizes: tokens

```
;[0,1] function[38,46] name[47,57] ([57,58] )[58,59] {[75,76] return[78,84] {[85,86] name[87,88] :[88,89] num[90,91] }[92,93] ;[93,94] }[95,96] function[97,105] name[106,111] ([111,112] )[112,113] {[138,139] return[141,147] string[148,150|149,149]="" ;[150,151] }[152,153] function[154,162] name[163,172] ([172,173] )[173,174] {[191,192] return[194,200] ([201,202] )[202,203] =>[204,206] ([207,208] {[208,209] name[210,211] :[211,212] num[213,214] }[215,216] )[216,217] ;[217,218] }[219,220] function[221,229] name[230,237] ([237,238] )[238,239] {[264,265] return[267,273] name[274,281] .[281,282] name[282,289] ([289,290] [[290,291] ][291,292] )[292,293] ;[293,294] }[295,296] function[297,305] name[306,317] ([320,321] )[321,322] {[360,361] return[363,369] name[370,379] ;[388,389] }[390,391] function[392,400] name[401,408] ([408,409] )[409,410] {[419,420] return[422,428] string[429,435|430,434]="text" ;[435,436] }[437,438] function[439,447] name[448,457] ([457,458] name[458,463] )[472,473] {[493,494] return[496,502] true[503,507] ;[507,508] }[509,510] function[511,519] name[520,529] ([529,530] )[530,531] {[553,554] return[556,562] num[563,564] ;[564,565] }[566,567] function[568,576] name[577,584] ([584,585] comment[585,592|587,590|585,587]/* name[593,594] )[602,603] {[610,611] }[611,612] ;[613,614] function[661,669] name[670,691] ([691,692] name[692,693] )[702,703] {[704,705] }[705,706] ;[707,708] export[753,759] function[760,768] name[769,785] ([785,786] )[786,787] {[788,789] return[791,797] {[798,799] name[800,801] :[801,802] num[803,804] }[805,806] ;[806,807] }[808,809] ;[810,811] name[861,866] function[867,875] name[876,889] ([889,890] )[890,891] {[892,893] return[895,901] {[902,903] name[904,905] :[905,906] num[907,908] }[909,910] ;[910,911] }[912,913] class[914,919] name[920,927] {[928,929] name[931,936] =[937,938] num[939,940] ;[940,941] name[943,948] =[957,958] num[959,960] ;[960,961] ;[963,964] name[984,990] ([990,991] )[991,992] {[993,994] return[997,1003] {[1004,1005] name[1006,1007] :[1007,1008] num[1009,1010] }[1011,1012] ;[1012,1013] }[1015,1016] name[1018,1023] ([1023,1024] name[1024,1025] =[1026,1027] string[1028,1031|1029,1030]=")" )[1031,1032] {[1033,1034] }[1034,1035] ;[1037,1038] string[1057,1065|1058,1064]="quoted" ([1065,1066] )[1066,1067] {[1074,1075] }[1075,1076] }[1077,1078] const[1079,1084] name[1085,1090] =[1091,1092] ([1093,1094] name[1094,1095] =[1096,1097] string[1098,1101|1099,1100]=")" )[1101,1102] =>[1109,1111] {[1112,1113] }[1113,1114] ;[1114,1115] const[1116,1121] name[1122,1138] =[1139,1140] ([1141,1142] comment[1142,1149|1144,1147|1142,1144]/* name[1150,1151] )[1159,1160] =>[1161,1163] name[1164,1165] ;[1165,1166] end=1167
```

## parses: tree

```
Program[0,1167] sourceType="module"
  body[0]: FunctionDeclaration[38,96]
    id: Identifier[47,57] name="objectType"
    body: BlockStatement[75,96]
      body: ReturnStatement[78,94]
        argument: ObjectExpression[85,93]
          properties: Property[87,91] kind="init"
            key: Identifier[87,88] name="a"
            value: Literal[90,91] value=1 raw="1"
  body[1]: FunctionDeclaration[97,153]
    id: Identifier[106,111] name="union"
    body: BlockStatement[138,153]
      body: ReturnStatement[141,151]
        argument: Literal[148,150] raw="\"\""
  body[2]: FunctionDeclaration[154,220]
    id: Identifier[163,172] name="arrowType"
    body: BlockStatement[191,220]
      body: ReturnStatement[194,218]
        argument: ArrowFunctionExpression[201,217] expression
          body: ObjectExpression[208,216]
            properties: Property[210,214] kind="init"
              key: Identifier[210,211] name="c"
              value: Literal[213,214] value=1 raw="1"
  body[3]: FunctionDeclaration[221,296]
    id: Identifier[230,237] name="generic"
    body: BlockStatement[264,296]
      body: ReturnStatement[267,294]
        argument: CallExpression[274,293]
          callee: MemberExpression[274,289]
            object: Identifier[274,281] name="Promise"
            property: Identifier[282,289] name="resolve"
          arguments: ArrayExpression[290,292]
  body[4]: FunctionDeclaration[297,391]
    id: Identifier[306,317] name="conditional"
    body: BlockStatement[360,391]
      body: ReturnStatement[363,389]
        argument: Identifier[370,379] name="undefined"
  body[5]: FunctionDeclaration[392,438]
    id: Identifier[401,408] name="literal"
    body: BlockStatement[419,438]
      body: ReturnStatement[422,436]
        argument: Literal[429,435] value="text" raw="\"text\""
  body[6]: FunctionDeclaration[439,510]
    id: Identifier[448,457] name="predicate"
    params: Identifier[458,463] name="value"
    body: BlockStatement[493,510]
      body: ReturnStatement[496,508]
        argument: Literal[503,507] value=true raw="true"
  body[7]: FunctionDeclaration[511,567]
    id: Identifier[520,529] name="multiline"
    body: BlockStatement[553,567]
      body: ReturnStatement[556,565]
        argument: Literal[563,564] value=1 raw="1"
  body[8]: FunctionDeclaration[568,612]
    id: Identifier[577,584] name="comment"
    params: Identifier[593,594] name="a"
    body: BlockStatement[610,612]
  body[9]: FunctionDeclaration[661,706]
    id: Identifier[670,691] name="overloadedNoSemicolon"
    params: Identifier[692,693] name="a"
    body: BlockStatement[704,706]
  body[10]: ExportNamedDeclaration[753,809]
    declaration: FunctionDeclaration[760,809]
      id: Identifier[769,785] name="exportedOverload"
      body: BlockStatement[788,809]
        body: ReturnStatement[791,807]
          argument: ObjectExpression[798,806]
            properties: Property[800,804] kind="init"
              key: Identifier[800,801] name="f"
              value: Literal[803,804] value=1 raw="1"
  body[11]: FunctionDeclaration[861,913] async
    id: Identifier[876,889] name="asyncOverload"
    body: BlockStatement[892,913]
      body: ReturnStatement[895,911]
        argument: ObjectExpression[902,910]
          properties: Property[904,908] kind="init"
            key: Identifier[904,905] name="g"
            value: Literal[907,908] value=1 raw="1"
  body[12]: ClassDeclaration[914,1078]
    id: Identifier[920,927] name="Members"
    body: ClassBody[928,1078]
      body[0]: PropertyDefinition[931,941]
        key: Identifier[931,936] name="field"
        value: Literal[939,940] value=1 raw="1"
      body[1]: PropertyDefinition[943,961]
        key: Identifier[943,948] name="typed"
        value: Literal[959,960] value=2 raw="2"
      body[2]: MethodDefinition[984,1016] kind="method"
        key: Identifier[984,990] name="method"
        value: FunctionExpression[990,1016]
          body: BlockStatement[993,1016]
            body: ReturnStatement[997,1013]
              argument: ObjectExpression[1004,1012]
                properties: Property[1006,1010] kind="init"
                  key: Identifier[1006,1007] name="h"
                  value: Literal[1009,1010] value=1 raw="1"
      body[3]: MethodDefinition[1018,1035] kind="method"
        key: Identifier[1018,1023] name="other"
        value: FunctionExpression[1023,1035]
          params: AssignmentPattern[1024,1031]
            left: Identifier[1024,1025] name="a"
            right: Literal[1028,1031] value=")" raw="\")\""
          body: BlockStatement[1033,1035]
      body[4]: MethodDefinition[1057,1076] kind="method"
        key: Literal[1057,1065] value="quoted" raw="\"quoted\""
        value: FunctionExpression[1065,1076]
          body: BlockStatement[1074,1076]
  body[13]: VariableDeclaration[1079,1115] kind="const"
    declarations: VariableDeclarator[1085,1114]
      id: Identifier[1085,1090] name="arrow"
      init: ArrowFunctionExpression[1093,1114]
        params: AssignmentPattern[1094,1101]
          left: Identifier[1094,1095] name="a"
          right: Literal[1098,1101] value=")" raw="\")\""
        body: BlockStatement[1112,1114]
  body[14]: VariableDeclaration[1116,1166] kind="const"
    declarations: VariableDeclarator[1122,1165]
      id: Identifier[1122,1138] name="arrowWithComment"
      init: ArrowFunctionExpression[1141,1165] expression
        params: Identifier[1150,1151] name="b"
        body: Identifier[1164,1165] name="b"
```

## prints {"mode":"beautify"}: code

```
function objectType() {
  return { a: 1 };
}
function union() {
  return "";
}
function arrowType() {
  return () => ({ c: 1 });
}
function generic() {
  return Promise.resolve([]);
}
function conditional() {
  return undefined;
}
function literal() {
  return "text";
}
function predicate(value) {
  return true;
}
function multiline() {
  return 1;
}
function comment(a) {}
function overloadedNoSemicolon(a) {}
export function exportedOverload() {
  return { f: 1 };
}
async function asyncOverload() {
  return { g: 1 };
}
class Members {
  field=1;
  typed=2;
  method() {
    return { h: 1 };
  }
  other(a = ")") {}
  quoted() {}
}
const arrow = (a = ")") => {};
const arrowWithComment = (b) => b;
```

## prints {"mode":"minify"}: code

```
function objectType(){return{a:1}}function union(){return""}function arrowType(){return()=>({c:1})}function generic(){return Promise.resolve([])}function conditional(){return undefined}function literal(){return"text"}function predicate(value){return true}function multiline(){return 1}function comment(a){}function overloadedNoSemicolon(a){}export function exportedOverload(){return{f:1}}async function asyncOverload(){return{g:1}}class Members{field=1;typed=2;method(){return{h:1}}other(a=")"){}quoted(){}}const arrow=(a=")")=>{};const arrowWithComment=b=>b;
```

## prints {"mode":"copy"}: code

```
;                                    
function objectType()                {
	return { a: 1 };
}
function union()                         {
	return "";
}
function arrowType()                 {
	return () => ({ c: 1 });
}
function generic()                         {
	return Promise.resolve([]);
}
function conditional   ()                                      {
	return undefined         ;
}
function literal()         {
	return "text";
}
function predicate(value         )                    {
	return true;
}
function multiline() 
         
          {
	return 1;
}
function comment(/* a */ a        )       {}
;                                              
function overloadedNoSemicolon(a         ) {}
;                                            
export function exportedOverload() {
	return { f: 1 };
}
;                                                 
async function asyncOverload() {
	return { g: 1 };
}
class Members {
	field = 1;
	typed         = 2;
	;                  
	method() {
		return { h: 1 };
	}
	other(a = ")") {}
	;                 
	"quoted"()       {}
}
const arrow = (a = ")")       => {};
const arrowWithComment = (/* b */ b        ) => b;

```

## writes TypeScript's nodes: tree

```
Program[0,1167] sourceType="module"
  body[0]: TSDeclareFunction[0,37]
    id: Identifier[9,19] name="objectType"
    returnType: TSTypeAnnotation[21,36]
      typeAnnotation: TSTypeLiteral[23,36]
        members: TSPropertySignature[25,34]
          key: Identifier[25,26] name="a"
          typeAnnotation: TSTypeAnnotation[26,34]
            typeAnnotation: TSNumberKeyword[28,34]
  body[1]: FunctionDeclaration[38,96]
    id: Identifier[47,57] name="objectType"
    returnType: TSTypeAnnotation[59,74]
      typeAnnotation: TSTypeLiteral[61,74]
        members: TSPropertySignature[63,72]
          key: Identifier[63,64] name="a"
          typeAnnotation: TSTypeAnnotation[64,72]
            typeAnnotation: TSNumberKeyword[66,72]
    body: BlockStatement[75,96]
      body: ReturnStatement[78,94]
        argument: ObjectExpression[85,93]
          properties: Property[87,91] kind="init"
            key: Identifier[87,88] name="a"
            value: Literal[90,91] value=1 raw="1"
  body[2]: FunctionDeclaration[97,153]
    id: Identifier[106,111] name="union"
    returnType: TSTypeAnnotation[113,137]
      typeAnnotation: TSUnionType[115,137]
        types[0]: TSStringKeyword[115,121]
        types[1]: TSTypeLiteral[124,137]
          members: TSPropertySignature[126,135]
            key: Identifier[126,127] name="b"
            typeAnnotation: TSTypeAnnotation[127,135]
              typeAnnotation: TSStringKeyword[129,135]
    body: BlockStatement[138,153]
      body: ReturnStatement[141,151]
        argument: Literal[148,150] raw="\"\""
  body[3]: FunctionDeclaration[154,220]
    id: Identifier[163,172] name="arrowType"
    returnType: TSTypeAnnotation[174,190]
      typeAnnotation: TSFunctionType[176,190]
        returnType: TSTypeAnnotation[179,190]
          typeAnnotation: TSTypeLiteral[182,190]
            members: TSPropertySignature[184,188]
              key: Identifier[184,185] name="c"
              typeAnnotation: TSTypeAnnotation[185,188]
                typeAnnotation: TSLiteralType[187,188]
                  literal: Literal[187,188] value=1 raw="1"
    body: BlockStatement[191,220]
      body: ReturnStatement[194,218]
        argument: ArrowFunctionExpression[201,217] expression
          body: ObjectExpression[208,216]
            properties: Property[210,214] kind="init"
              key: Identifier[210,211] name="c"
              value: Literal[213,214] value=1 raw="1"
  body[4]: FunctionDeclaration[221,296]
    id: Identifier[230,237] name="generic"
    returnType: TSTypeAnnotation[239,263]
      typeAnnotation: TSTypeReference[241,263]
        typeName: Identifier[241,248] name="Promise"
        typeArguments: TSTypeParameterInstantiation[248,263]
          params: TSTypeReference[249,262]
            typeName: Identifier[249,254] name="Array"
            typeArguments: TSTypeParameterInstantiation[254,262]
              params: TSNumberKeyword[255,261]
    body: BlockStatement[264,296]
      body: ReturnStatement[267,294]
        argument: CallExpression[274,293]
          callee: MemberExpression[274,289]
            object: Identifier[274,281] name="Promise"
            property: Identifier[282,289] name="resolve"
          arguments: ArrayExpression[290,292]
  body[5]: FunctionDeclaration[297,391]
    id: Identifier[306,317] name="conditional"
    typeParameters: TSTypeParameterDeclaration[317,320]
      params: TSTypeParameter[318,319]
        name: Identifier[318,319] name="T"
    returnType: TSTypeAnnotation[322,359]
      typeAnnotation: TSConditionalType[324,359]
        checkType: TSTypeReference[324,325]
          typeName: Identifier[324,325] name="T"
        extendsType: TSStringKeyword[334,340]
        trueType: TSTypeLiteral[343,351]
          members: TSPropertySignature[345,349]
            key: Identifier[345,346] name="d"
            typeAnnotation: TSTypeAnnotation[346,349]
              typeAnnotation: TSTypeReference[348,349]
                typeName: Identifier[348,349] name="T"
        falseType: TSNeverKeyword[354,359]
    body: BlockStatement[360,391]
      body: ReturnStatement[363,389]
        argument: TSAsExpression[370,388]
          expression: Identifier[370,379] name="undefined"
          typeAnnotation: TSNeverKeyword[383,388]
  body[6]: FunctionDeclaration[392,438]
    id: Identifier[401,408] name="literal"
    returnType: TSTypeAnnotation[410,418]
      typeAnnotation: TSLiteralType[412,418]
        literal: Literal[412,418] value="text" raw="\"text\""
    body: BlockStatement[419,438]
      body: ReturnStatement[422,436]
        argument: Literal[429,435] value="text" raw="\"text\""
  body[7]: FunctionDeclaration[439,510]
    id: Identifier[448,457] name="predicate"
    params: Identifier[458,472] name="value"
      typeAnnotation: TSTypeAnnotation[463,472]
        typeAnnotation: TSUnknownKeyword[465,472]
    returnType: TSTypeAnnotation[473,492]
      typeAnnotation: TSTypePredicate[475,492]
        parameterName: Identifier[475,480] name="value"
        typeAnnotation: TSTypeAnnotation[484,492]
          typeAnnotation: TSTypeLiteral[484,492]
            members: TSPropertySignature[486,490]
              key: Identifier[486,487] name="e"
              typeAnnotation: TSTypeAnnotation[487,490]
                typeAnnotation: TSLiteralType[489,490]
                  literal: Literal[489,490] value=1 raw="1"
    body: BlockStatement[493,510]
      body: ReturnStatement[496,508]
        argument: Literal[503,507] value=true raw="true"
  body[8]: FunctionDeclaration[511,567]
    id: Identifier[520,529] name="multiline"
    returnType: TSTypeAnnotation[531,552]
      typeAnnotation: TSUnionType[534,552]
        types[0]: TSNumberKeyword[536,542]
        types[1]: TSStringKeyword[546,552]
    body: BlockStatement[553,567]
      body: ReturnStatement[556,565]
        argument: Literal[563,564] value=1 raw="1"
  body[9]: FunctionDeclaration[568,612]
    id: Identifier[577,584] name="comment"
    params: Identifier[593,602] name="a"
      typeAnnotation: TSTypeAnnotation[594,602]
        typeAnnotation: TSNumberKeyword[596,602]
    returnType: TSTypeAnnotation[603,609]
      typeAnnotation: TSVoidKeyword[605,609]
    body: BlockStatement[610,612]
  body[10]: TSDeclareFunction[613,660]
    id: Identifier[622,643] name="overloadedNoSemicolon"
    params: Identifier[644,653] name="a"
      typeAnnotation: TSTypeAnnotation[645,653]
        typeAnnotation: TSStringKeyword[647,653]
    returnType: TSTypeAnnotation[654,660]
      typeAnnotation: TSVoidKeyword[656,660]
  body[11]: FunctionDeclaration[661,706]
    id: Identifier[670,691] name="overloadedNoSemicolon"
    params: Identifier[692,702] name="a"
      typeAnnotation: TSTypeAnnotation[693,702]
        typeAnnotation: TSUnknownKeyword[695,702]
    body: BlockStatement[704,706]
  body[12]: ExportNamedDeclaration[707,752] exportKind="value"
    declaration: TSDeclareFunction[714,752]
      id: Identifier[723,739] name="exportedOverload"
      returnType: TSTypeAnnotation[741,751]
        typeAnnotation: TSTypeLiteral[743,751]
          members: TSPropertySignature[745,749]
            key: Identifier[745,746] name="f"
            typeAnnotation: TSTypeAnnotation[746,749]
              typeAnnotation: TSLiteralType[748,749]
                literal: Literal[748,749] value=1 raw="1"
  body[13]: ExportNamedDeclaration[753,809] exportKind="value"
    declaration: FunctionDeclaration[760,809]
      id: Identifier[769,785] name="exportedOverload"
      body: BlockStatement[788,809]
        body: ReturnStatement[791,807]
          argument: ObjectExpression[798,806]
            properties: Property[800,804] kind="init"
              key: Identifier[800,801] name="f"
              value: Literal[803,804] value=1 raw="1"
  body[14]: TSDeclareFunction[810,860] async
    id: Identifier[825,838] name="asyncOverload"
    returnType: TSTypeAnnotation[840,859]
      typeAnnotation: TSTypeReference[842,859]
        typeName: Identifier[842,849] name="Promise"
        typeArguments: TSTypeParameterInstantiation[849,859]
          params: TSTypeLiteral[850,858]
            members: TSPropertySignature[852,856]
              key: Identifier[852,853] name="g"
              typeAnnotation: TSTypeAnnotation[853,856]
                typeAnnotation: TSLiteralType[855,856]
                  literal: Literal[855,856] value=1 raw="1"
  body[15]: FunctionDeclaration[861,913] async
    id: Identifier[876,889] name="asyncOverload"
    body: BlockStatement[892,913]
      body: ReturnStatement[895,911]
        argument: ObjectExpression[902,910]
          properties: Property[904,908] kind="init"
            key: Identifier[904,905] name="g"
            value: Literal[907,908] value=1 raw="1"
  body[16]: ClassDeclaration[914,1078]
    id: Identifier[920,927] name="Members"
    body: ClassBody[928,1078]
      body[0]: PropertyDefinition[931,941]
        key: Identifier[931,936] name="field"
        value: Literal[939,940] value=1 raw="1"
      body[1]: PropertyDefinition[943,961]
        key: Identifier[943,948] name="typed"
        typeAnnotation: TSTypeAnnotation[948,956]
          typeAnnotation: TSNumberKeyword[950,956]
        value: Literal[959,960] value=2 raw="2"
      body[2]: MethodDefinition[963,982] kind="method"
        key: Identifier[963,969] name="method"
        value: TSEmptyBodyFunctionExpression[969,982]
          returnType: TSTypeAnnotation[971,981]
            typeAnnotation: TSTypeLiteral[973,981]
              members: TSPropertySignature[975,979]
                key: Identifier[975,976] name="h"
                typeAnnotation: TSTypeAnnotation[976,979]
                  typeAnnotation: TSLiteralType[978,979]
                    literal: Literal[978,979] value=1 raw="1"
      body[3]: MethodDefinition[984,1016] kind="method"
        key: Identifier[984,990] name="method"
        value: FunctionExpression[990,1016]
          body: BlockStatement[993,1016]
            body: ReturnStatement[997,1013]
              argument: ObjectExpression[1004,1012]
                properties: Property[1006,1010] kind="init"
                  key: Identifier[1006,1007] name="h"
                  value: Literal[1009,1010] value=1 raw="1"
      body[4]: MethodDefinition[1018,1035] kind="method"
        key: Identifier[1018,1023] name="other"
        value: FunctionExpression[1023,1035]
          params: AssignmentPattern[1024,1031]
            left: Identifier[1024,1025] name="a"
            right: Literal[1028,1031] value=")" raw="\")\""
          body: BlockStatement[1033,1035]
      body[5]: MethodDefinition[1037,1055] optional kind="method"
        key: Identifier[1037,1045] name="optional"
        value: TSEmptyBodyFunctionExpression[1046,1055]
          returnType: TSTypeAnnotation[1048,1054]
            typeAnnotation: TSVoidKeyword[1050,1054]
      body[6]: MethodDefinition[1057,1076] kind="method"
        key: Literal[1057,1065] value="quoted" raw="\"quoted\""
        value: FunctionExpression[1065,1076]
          returnType: TSTypeAnnotation[1067,1073]
            typeAnnotation: TSVoidKeyword[1069,1073]
          body: BlockStatement[1074,1076]
  body[17]: VariableDeclaration[1079,1115] kind="const"
    declarations: VariableDeclarator[1085,1114]
      id: Identifier[1085,1090] name="arrow"
      init: ArrowFunctionExpression[1093,1114]
        params: AssignmentPattern[1094,1101]
          left: Identifier[1094,1095] name="a"
          right: Literal[1098,1101] value=")" raw="\")\""
        returnType: TSTypeAnnotation[1102,1108]
          typeAnnotation: TSVoidKeyword[1104,1108]
        body: BlockStatement[1112,1114]
  body[18]: VariableDeclaration[1116,1166] kind="const"
    declarations: VariableDeclarator[1122,1165]
      id: Identifier[1122,1138] name="arrowWithComment"
      init: ArrowFunctionExpression[1141,1165] expression
        params: Identifier[1150,1159] name="b"
          typeAnnotation: TSTypeAnnotation[1151,1159]
            typeAnnotation: TSNumberKeyword[1153,1159]
        body: Identifier[1164,1165] name="b"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
function objectType(): { a: number };
function objectType(): { a: number } {
  return { a: 1 };
}
function union(): string | { b: string } {
  return "";
}
function arrowType(): () => { c: 1 } {
  return () => ({ c: 1 });
}
function generic(): Promise<Array<number>> {
  return Promise.resolve([]);
}
function conditional<T>(): T extends string ? { d: T } : never {
  return undefined as never;
}
function literal(): "text" {
  return "text";
}
function predicate(value: unknown): value is { e: 1 } {
  return true;
}
function multiline(): number | string {
  return 1;
}
function comment(a: number): void {}
function overloadedNoSemicolon(a: string): void;
function overloadedNoSemicolon(a: unknown) {}
export function exportedOverload(): { f: 1 };
export function exportedOverload() {
  return { f: 1 };
}
async function asyncOverload(): Promise<{ g: 1 }>;
async function asyncOverload() {
  return { g: 1 };
}
class Members {
  field = 1;
  typed: number = 2;
  method(): { h: 1 };
  method() {
    return { h: 1 };
  }
  other(a = ")") {}
  optional?(): void;
  quoted(): void {}
}
const arrow = (a = ")"): void => {};
const arrowWithComment = (b: number) => b;
```

## prints {"typescript":true,"mode":"minify"}: code

```
function objectType():{a:number};function objectType():{a:number}{return{a:1}}function union():string|{b:string}{return""}function arrowType():()=>{c:1}{return()=>({c:1})}function generic():Promise<Array<number>>{return Promise.resolve([])}function conditional<T>():T extends string?{d:T}:never{return undefined as never}function literal():"text"{return"text"}function predicate(value:unknown):value is{e:1}{return true}function multiline():number|string{return 1}function comment(a:number):void{}function overloadedNoSemicolon(a:string):void;function overloadedNoSemicolon(a:unknown){}export function exportedOverload():{f:1};export function exportedOverload(){return{f:1}}async function asyncOverload():Promise<{g:1}>;async function asyncOverload(){return{g:1}}class Members{field=1;typed:number=2;method():{h:1};method(){return{h:1}}other(a=")"){}optional?():void;quoted():void{}}const arrow=(a=")"):void=>{};const arrowWithComment=(b:number)=>b;
```
