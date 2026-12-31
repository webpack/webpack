## blanks: code

```
;          
;             
;                              
;                                 
;                  
type
A = b;
type = 1;
type(1);
type.a;
type[1];
type;
type `a`;
;         
;         
;           
;             
;           
;              
;               
;                
;           ;          
;     
    
let type; type = 1;
{
	let type = 1, declare = 2, namespace = 3, module = 4, abstract = 5, readonly = 6, is = 7, infer = 8, keyof = 9, unique = 10, global = 11, asserts = 12, any = 13, override = 14, out = 15, accessor = 16, satisfies = 17;
}
type: a;
declare: a;
;             
;                
;                       
;                                  
;                                   
;                            
   
;                               
;                
;              
;                   
;                             
;             
;                 
;                                                   
;                  
;                    
;                                                                      
;                                                                             
;                                          
;                
;                                                     
;                                      
global;
global = 1;
global.a = 1;
global(a);
namespace;
namespace = 1;
namespace.a;
namespace(a);
module.exports = a;
module("a");
module;
module = 1;
module
A
{}
;                
;                   
;             
;                  
;                   
;                             
;                      
;                    
;                       
;                          
;                                          
;                               
;                     
;                  
declare;
declare = 1;
declare(a);
declare.a;
abstract;
abstract = 1;
abstract.a;
{
	let a   ;
}
{
	let a    = c;
}
{
	let a   , c    = e, f;
}
{
	let a    ;
}
{
	let a    , c    ;
}
{
	let { a }    = c;
}
{
	let { a, ...b }    = d;
}
{
	let [a, b]    = d;
}
let { a: { b } }    = d;
{
	const a    = c;
}
{
	const a       = d;
}
{
	const a      = d;
}
{
	const a         = e;
}
{
	const a      = [];
}
{
	const a           = d;
}
{
	let a        = d;
}
{
	let a          = c;
}
{
	let a             = c;
}
{
	using a    = c;
}
{
	await using a    = c;
}
for (let a    = 0; ; ) {}
for (const a of b     ) {}
for (const a in b     ) {}
for (let a = b   (d); ; ) {}
for (type of a) {}
for (type in a) {}
for (declare of a) {}
try {} catch (a     ) {}
try {} catch (a         ) {}
try {} catch ({ a }     ) {}
try {} catch {}
if (a) type
if (a) interface1
do type; while (a)
"use strict"; ;          
switch (a) { case 1: ;           ;              }
debugger; ;          
;;          ;
{
	/* a */ ;                                           // f
	let/**/a/**/      /**/=/**/c;
}
;                
           
           
  

```

## writes TypeScript's nodes: tree

```
Program[0,2941] sourceType="module"
  body[0]: TSTypeAliasDeclaration[0,11]
    id: Identifier[5,6] name="A"
    typeAnnotation: TSTypeReference[9,10]
      typeName: Identifier[9,10] name="b"
  body[1]: TSTypeAliasDeclaration[12,26]
    id: Identifier[17,18] name="A"
    typeParameters: TSTypeParameterDeclaration[18,21]
      params: TSTypeParameter[19,20]
        name: Identifier[19,20] name="T"
    typeAnnotation: TSTypeReference[24,25]
      typeName: Identifier[24,25] name="b"
  body[2]: TSTypeAliasDeclaration[27,58]
    id: Identifier[32,33] name="A"
    typeParameters: TSTypeParameterDeclaration[33,53]
      params[0]: TSTypeParameter[34,35]
        name: Identifier[34,35] name="T"
      params[1]: TSTypeParameter[37,52]
        name: Identifier[37,38] name="U"
        constraint: TSTypeReference[47,48]
          typeName: Identifier[47,48] name="V"
        default: TSTypeReference[51,52]
          typeName: Identifier[51,52] name="W"
    typeAnnotation: TSTypeReference[56,57]
      typeName: Identifier[56,57] name="b"
  body[3]: TSTypeAliasDeclaration[59,93]
    id: Identifier[64,65] name="A"
    typeParameters: TSTypeParameterDeclaration[65,88]
      params[0]: TSTypeParameter[66,70] in
        name: Identifier[69,70] name="T"
      params[1]: TSTypeParameter[72,77] out
        name: Identifier[76,77] name="U"
      params[2]: TSTypeParameter[79,87] in out
        name: Identifier[86,87] name="V"
    typeAnnotation: TSTypeReference[91,92]
      typeName: Identifier[91,92] name="b"
  body[4]: TSTypeAliasDeclaration[94,113]
    id: Identifier[99,100] name="A"
    typeParameters: TSTypeParameterDeclaration[100,108]
      params: TSTypeParameter[101,107] in
        name: Identifier[104,107] name="out"
    typeAnnotation: TSTypeReference[111,112]
      typeName: Identifier[111,112] name="b"
  body[5]: ExpressionStatement[114,118]
    expression: Identifier[114,118] name="type"
  body[6]: ExpressionStatement[119,125]
    expression: AssignmentExpression[119,124] operator="="
      left: Identifier[119,120] name="A"
      right: Identifier[123,124] name="b"
  body[7]: ExpressionStatement[126,135]
    expression: AssignmentExpression[126,134] operator="="
      left: Identifier[126,130] name="type"
      right: Literal[133,134] value=1 raw="1"
  body[8]: ExpressionStatement[136,144]
    expression: CallExpression[136,143]
      callee: Identifier[136,140] name="type"
      arguments: Literal[141,142] value=1 raw="1"
  body[9]: ExpressionStatement[145,152]
    expression: MemberExpression[145,151]
      object: Identifier[145,149] name="type"
      property: Identifier[150,151] name="a"
  body[10]: ExpressionStatement[153,161]
    expression: MemberExpression[153,160] computed
      object: Identifier[153,157] name="type"
      property: Literal[158,159] value=1 raw="1"
  body[11]: ExpressionStatement[162,167]
    expression: Identifier[162,166] name="type"
  body[12]: ExpressionStatement[168,177]
    expression: TaggedTemplateExpression[168,176]
      tag: Identifier[168,172] name="type"
      quasi: TemplateLiteral[173,176]
        quasis: TemplateElement[174,175] value={"raw":"a","cooked":"a"} tail
  body[13]: TSTypeAliasDeclaration[178,188]
    id: Identifier[183,184] name="A"
    typeAnnotation: TSTypeReference[187,188]
      typeName: Identifier[187,188] name="b"
  body[14]: TSTypeAliasDeclaration[189,199]
    id: Identifier[194,195] name="B"
    typeAnnotation: TSTypeReference[198,199]
      typeName: Identifier[198,199] name="c"
  body[15]: TSTypeAliasDeclaration[200,212]
    id: Identifier[205,207] name="of"
    typeAnnotation: TSTypeReference[210,211]
      typeName: Identifier[210,211] name="a"
  body[16]: TSTypeAliasDeclaration[213,227]
    id: Identifier[218,222] name="type"
    typeAnnotation: TSTypeReference[225,226]
      typeName: Identifier[225,226] name="a"
  body[17]: TSTypeAliasDeclaration[228,240]
    id: Identifier[233,235] name="as"
    typeAnnotation: TSTypeReference[238,239]
      typeName: Identifier[238,239] name="a"
  body[18]: TSTypeAliasDeclaration[241,256]
    id: Identifier[246,251] name="async"
    typeAnnotation: TSTypeReference[254,255]
      typeName: Identifier[254,255] name="a"
  body[19]: TSTypeAliasDeclaration[257,273]
    id: Identifier[262,268] name="await1"
    typeAnnotation: TSTypeReference[271,272]
      typeName: Identifier[271,272] name="a"
  body[20]: TSTypeAliasDeclaration[274,291]
    id: Identifier[279,286] name="declare"
    typeAnnotation: TSTypeReference[289,290]
      typeName: Identifier[289,290] name="a"
  body[21]: TSTypeAliasDeclaration[292,303]
    id: Identifier[297,298] name="A"
    typeAnnotation: TSTypeReference[301,302]
      typeName: Identifier[301,302] name="b"
  body[22]: TSTypeAliasDeclaration[304,315]
    id: Identifier[309,310] name="C"
    typeAnnotation: TSTypeReference[313,314]
      typeName: Identifier[313,314] name="d"
  body[23]: TSTypeAliasDeclaration[316,327]
    id: Identifier[321,322] name="A"
    typeAnnotation: TSTypeReference[325,326]
      typeName: Identifier[325,326] name="b"
  body[24]: VariableDeclaration[328,337] kind="let"
    declarations: VariableDeclarator[332,336]
      id: Identifier[332,336] name="type"
  body[25]: ExpressionStatement[338,347]
    expression: AssignmentExpression[338,346] operator="="
      left: Identifier[338,342] name="type"
      right: Literal[345,346] value=1 raw="1"
  body[26]: BlockStatement[348,570]
    body: VariableDeclaration[351,568] kind="let"
      declarations[0]: VariableDeclarator[355,363]
        id: Identifier[355,359] name="type"
        init: Literal[362,363] value=1 raw="1"
      declarations[1]: VariableDeclarator[365,376]
        id: Identifier[365,372] name="declare"
        init: Literal[375,376] value=2 raw="2"
      declarations[2]: VariableDeclarator[378,391]
        id: Identifier[378,387] name="namespace"
        init: Literal[390,391] value=3 raw="3"
      declarations[3]: VariableDeclarator[393,403]
        id: Identifier[393,399] name="module"
        init: Literal[402,403] value=4 raw="4"
      declarations[4]: VariableDeclarator[405,417]
        id: Identifier[405,413] name="abstract"
        init: Literal[416,417] value=5 raw="5"
      declarations[5]: VariableDeclarator[419,431]
        id: Identifier[419,427] name="readonly"
        init: Literal[430,431] value=6 raw="6"
      declarations[6]: VariableDeclarator[433,439]
        id: Identifier[433,435] name="is"
        init: Literal[438,439] value=7 raw="7"
      declarations[7]: VariableDeclarator[441,450]
        id: Identifier[441,446] name="infer"
        init: Literal[449,450] value=8 raw="8"
      declarations[8]: VariableDeclarator[452,461]
        id: Identifier[452,457] name="keyof"
        init: Literal[460,461] value=9 raw="9"
      declarations[9]: VariableDeclarator[463,474]
        id: Identifier[463,469] name="unique"
        init: Literal[472,474] value=10 raw="10"
      declarations[10]: VariableDeclarator[476,487]
        id: Identifier[476,482] name="global"
        init: Literal[485,487] value=11 raw="11"
      declarations[11]: VariableDeclarator[489,501]
        id: Identifier[489,496] name="asserts"
        init: Literal[499,501] value=12 raw="12"
      declarations[12]: VariableDeclarator[503,511]
        id: Identifier[503,506] name="any"
        init: Literal[509,511] value=13 raw="13"
      declarations[13]: VariableDeclarator[513,526]
        id: Identifier[513,521] name="override"
        init: Literal[524,526] value=14 raw="14"
      declarations[14]: VariableDeclarator[528,536]
        id: Identifier[528,531] name="out"
        init: Literal[534,536] value=15 raw="15"
      declarations[15]: VariableDeclarator[538,551]
        id: Identifier[538,546] name="accessor"
        init: Literal[549,551] value=16 raw="16"
      declarations[16]: VariableDeclarator[553,567]
        id: Identifier[553,562] name="satisfies"
        init: Literal[565,567] value=17 raw="17"
  body[27]: LabeledStatement[571,579]
    label: Identifier[571,575] name="type"
    body: ExpressionStatement[577,579]
      expression: Identifier[577,578] name="a"
  body[28]: LabeledStatement[580,591]
    label: Identifier[580,587] name="declare"
    body: ExpressionStatement[589,591]
      expression: Identifier[589,590] name="a"
  body[29]: TSInterfaceDeclaration[592,606]
    id: Identifier[602,603] name="A"
    body: TSInterfaceBody[604,606]
  body[30]: TSInterfaceDeclaration[607,624]
    id: Identifier[617,618] name="A"
    typeParameters: TSTypeParameterDeclaration[618,621]
      params: TSTypeParameter[619,620]
        name: Identifier[619,620] name="T"
    body: TSInterfaceBody[622,624]
  body[31]: TSInterfaceDeclaration[625,649]
    id: Identifier[635,636] name="A"
    extends: TSInterfaceHeritage[645,646]
      expression: Identifier[645,646] name="B"
    body: TSInterfaceBody[647,649]
  body[32]: TSInterfaceDeclaration[650,685]
    id: Identifier[660,661] name="A"
    extends[0]: TSInterfaceHeritage[670,671]
      expression: Identifier[670,671] name="B"
    extends[1]: TSInterfaceHeritage[673,676]
      expression: MemberExpression[673,676]
        object: Identifier[673,674] name="C"
        property: Identifier[675,676] name="D"
    extends[2]: TSInterfaceHeritage[678,682]
      expression: Identifier[678,679] name="E"
      typeArguments: TSTypeParameterInstantiation[679,682]
        params: TSTypeReference[680,681]
          typeName: Identifier[680,681] name="f"
    body: TSInterfaceBody[683,685]
  body[33]: TSInterfaceDeclaration[686,722]
    id: Identifier[696,697] name="A"
    typeParameters: TSTypeParameterDeclaration[697,700]
      params: TSTypeParameter[698,699]
        name: Identifier[698,699] name="T"
    extends: TSInterfaceHeritage[709,713]
      expression: Identifier[709,710] name="B"
      typeArguments: TSTypeParameterInstantiation[710,713]
        params: TSTypeReference[711,712]
          typeName: Identifier[711,712] name="T"
    body: TSInterfaceBody[714,722]
      body: TSPropertySignature[716,720]
        key: Identifier[716,717] name="a"
        typeAnnotation: TSTypeAnnotation[717,720]
          typeAnnotation: TSTypeReference[719,720]
            typeName: Identifier[719,720] name="b"
  body[34]: TSInterfaceDeclaration[723,756]
    id: Identifier[733,734] name="A"
    body: TSInterfaceBody[735,756]
      body[0]: TSPropertySignature[737,742]
        key: Identifier[737,738] name="a"
        typeAnnotation: TSTypeAnnotation[738,741]
          typeAnnotation: TSTypeReference[740,741]
            typeName: Identifier[740,741] name="b"
      body[1]: TSMethodSignature[743,750] kind="method"
        key: Identifier[743,744] name="c"
        returnType: TSTypeAnnotation[746,749]
          typeAnnotation: TSTypeReference[748,749]
            typeName: Identifier[748,749] name="d"
      body[2]: TSPropertySignature[751,752]
        key: Identifier[751,752] name="e"
      body[3]: TSPropertySignature[753,754]
        key: Identifier[753,754] name="f"
  body[35]: TSInterfaceDeclaration[757,789]
    id: Identifier[767,768] name="A"
    extends[0]: TSInterfaceHeritage[777,783]
      expression: MemberExpression[777,780]
        object: Identifier[777,778] name="B"
        property: Identifier[779,780] name="C"
      typeArguments: TSTypeParameterInstantiation[780,783]
        params: TSTypeReference[781,782]
          typeName: Identifier[781,782] name="d"
    extends[1]: TSInterfaceHeritage[785,786]
      expression: Identifier[785,786] name="E"
    body: TSInterfaceBody[787,789]
  body[36]: TSInterfaceDeclaration[790,807]
    id: Identifier[800,804] name="type"
    body: TSInterfaceBody[805,807]
  body[37]: TSInterfaceDeclaration[808,823]
    id: Identifier[818,820] name="of"
    body: TSInterfaceBody[821,823]
  body[38]: TSEnumDeclaration[824,844] declare
    id: Identifier[837,838] name="A"
    body: TSEnumBody[839,844]
      members: TSEnumMember[841,842]
        id: Identifier[841,842] name="a"
  body[39]: TSEnumDeclaration[845,875] declare const
    id: Identifier[864,865] name="A"
    body: TSEnumBody[866,875]
      members: TSEnumMember[868,873]
        id: Identifier[868,869] name="a"
        initializer: Literal[872,873] value=1 raw="1"
  body[40]: TSModuleDeclaration[876,890] kind="namespace"
    id: Identifier[886,887] name="A"
    body: TSModuleBlock[888,890]
  body[41]: TSModuleDeclaration[891,909] kind="namespace"
    id: TSQualifiedName[901,906]
      left: TSQualifiedName[901,904]
        left: Identifier[901,902] name="A"
        right: Identifier[903,904] name="B"
      right: Identifier[905,906] name="C"
    body: TSModuleBlock[907,909]
  body[42]: TSModuleDeclaration[910,962] kind="namespace"
    id: Identifier[920,921] name="A"
    body: TSModuleBlock[922,962]
      body[0]: TSModuleDeclaration[924,938] kind="namespace"
        id: Identifier[934,935] name="B"
        body: TSModuleBlock[936,938]
      body[1]: ExportNamedDeclaration[939,960] exportKind="value"
        declaration: TSModuleDeclaration[946,960] kind="namespace"
          id: Identifier[956,957] name="C"
          body: TSModuleBlock[958,960]
  body[43]: TSModuleDeclaration[963,982] declare kind="module"
    id: Literal[978,981] value="a" raw="\"a\""
  body[44]: TSModuleDeclaration[983,1004] declare kind="module"
    id: Literal[998,1001] value="a" raw="\"a\""
    body: TSModuleBlock[1002,1004]
  body[45]: TSModuleDeclaration[1005,1076] declare kind="module"
    id: Literal[1020,1023] value="a" raw="'a'"
    body: TSModuleBlock[1024,1076]
      body[0]: ExportDefaultDeclaration[1026,1043] exportKind="value"
        declaration: Identifier[1041,1042] name="a"
      body[1]: TSExportAssignment[1044,1055]
        expression: Identifier[1053,1054] name="b"
      body[2]: ImportDeclaration[1056,1074] importKind="value"
        specifiers: ImportDefaultSpecifier[1063,1064]
          local: Identifier[1063,1064] name="c"
        source: Literal[1070,1073] value="d" raw="\"d\""
  body[46]: TSModuleDeclaration[1077,1155] declare kind="namespace"
    id: Identifier[1095,1096] name="A"
    body: TSModuleBlock[1097,1155]
      body[0]: VariableDeclaration[1099,1108] kind="let"
        declarations: VariableDeclarator[1103,1107]
          id: Identifier[1103,1107] name="a"
            typeAnnotation: TSTypeAnnotation[1104,1107]
              typeAnnotation: TSTypeReference[1106,1107]
                typeName: Identifier[1106,1107] name="b"
      body[1]: VariableDeclaration[1109,1117] kind="const"
        declarations: VariableDeclarator[1115,1116]
          id: Identifier[1115,1116] name="c"
      body[2]: TSDeclareFunction[1118,1134]
        id: Identifier[1127,1128] name="d"
        returnType: TSTypeAnnotation[1130,1133]
          typeAnnotation: TSTypeReference[1132,1133]
            typeName: Identifier[1132,1133] name="e"
      body[3]: ClassDeclaration[1135,1153]
        id: Identifier[1141,1142] name="F"
        body: ClassBody[1143,1153]
          body: MethodDefinition[1145,1151] kind="method"
            key: Identifier[1145,1146] name="g"
            value: TSEmptyBodyFunctionExpression[1146,1151]
              returnType: TSTypeAnnotation[1148,1151]
                typeAnnotation: TSTypeReference[1150,1151]
                  typeName: Identifier[1150,1151] name="h"
  body[47]: TSModuleDeclaration[1156,1199] declare kind="namespace"
    id: TSQualifiedName[1174,1177]
      left: Identifier[1174,1175] name="A"
      right: Identifier[1176,1177] name="B"
    body: TSModuleBlock[1178,1199]
      body: ExportNamedDeclaration[1180,1197] exportKind="type"
        declaration: TSTypeAliasDeclaration[1187,1197]
          id: Identifier[1192,1193] name="c"
          typeAnnotation: TSTypeReference[1196,1197]
            typeName: Identifier[1196,1197] name="d"
  body[48]: TSModuleDeclaration[1200,1217] declare global kind="global"
    id: Identifier[1208,1214] name="global"
    body: TSModuleBlock[1215,1217]
  body[49]: TSModuleDeclaration[1218,1272] declare global kind="global"
    id: Identifier[1226,1232] name="global"
    body: TSModuleBlock[1233,1272]
      body[0]: TSInterfaceDeclaration[1235,1260]
        id: Identifier[1245,1251] name="Window"
        body: TSInterfaceBody[1252,1260]
          body: TSPropertySignature[1254,1258]
            key: Identifier[1254,1255] name="a"
            typeAnnotation: TSTypeAnnotation[1255,1258]
              typeAnnotation: TSTypeReference[1257,1258]
                typeName: Identifier[1257,1258] name="b"
      body[1]: VariableDeclaration[1261,1270] kind="var"
        declarations: VariableDeclarator[1265,1269]
          id: Identifier[1265,1269] name="c"
            typeAnnotation: TSTypeAnnotation[1266,1269]
              typeAnnotation: TSTypeReference[1268,1269]
                typeName: Identifier[1268,1269] name="d"
  body[50]: TSModuleDeclaration[1273,1312] declare kind="module"
    id: Literal[1288,1291] value="a" raw="\"a\""
    body: TSModuleBlock[1292,1312]
      body: TSModuleDeclaration[1294,1310] global kind="global"
        id: Identifier[1294,1300] name="global"
        body: TSModuleBlock[1301,1310]
          body: VariableDeclaration[1303,1308] kind="let"
            declarations: VariableDeclarator[1307,1308]
              id: Identifier[1307,1308] name="b"
  body[51]: ExpressionStatement[1313,1320]
    expression: Identifier[1313,1319] name="global"
  body[52]: ExpressionStatement[1321,1332]
    expression: AssignmentExpression[1321,1331] operator="="
      left: Identifier[1321,1327] name="global"
      right: Literal[1330,1331] value=1 raw="1"
  body[53]: ExpressionStatement[1333,1346]
    expression: AssignmentExpression[1333,1345] operator="="
      left: MemberExpression[1333,1341]
        object: Identifier[1333,1339] name="global"
        property: Identifier[1340,1341] name="a"
      right: Literal[1344,1345] value=1 raw="1"
  body[54]: ExpressionStatement[1347,1357]
    expression: CallExpression[1347,1356]
      callee: Identifier[1347,1353] name="global"
      arguments: Identifier[1354,1355] name="a"
  body[55]: ExpressionStatement[1358,1368]
    expression: Identifier[1358,1367] name="namespace"
  body[56]: ExpressionStatement[1369,1383]
    expression: AssignmentExpression[1369,1382] operator="="
      left: Identifier[1369,1378] name="namespace"
      right: Literal[1381,1382] value=1 raw="1"
  body[57]: ExpressionStatement[1384,1396]
    expression: MemberExpression[1384,1395]
      object: Identifier[1384,1393] name="namespace"
      property: Identifier[1394,1395] name="a"
  body[58]: ExpressionStatement[1397,1410]
    expression: CallExpression[1397,1409]
      callee: Identifier[1397,1406] name="namespace"
      arguments: Identifier[1407,1408] name="a"
  body[59]: ExpressionStatement[1411,1430]
    expression: AssignmentExpression[1411,1429] operator="="
      left: MemberExpression[1411,1425]
        object: Identifier[1411,1417] name="module"
        property: Identifier[1418,1425] name="exports"
      right: Identifier[1428,1429] name="a"
  body[60]: ExpressionStatement[1431,1443]
    expression: CallExpression[1431,1442]
      callee: Identifier[1431,1437] name="module"
      arguments: Literal[1438,1441] value="a" raw="\"a\""
  body[61]: ExpressionStatement[1444,1451]
    expression: Identifier[1444,1450] name="module"
  body[62]: ExpressionStatement[1452,1463]
    expression: AssignmentExpression[1452,1462] operator="="
      left: Identifier[1452,1458] name="module"
      right: Literal[1461,1462] value=1 raw="1"
  body[63]: ExpressionStatement[1464,1470]
    expression: Identifier[1464,1470] name="module"
  body[64]: ExpressionStatement[1471,1472]
    expression: Identifier[1471,1472] name="A"
  body[65]: BlockStatement[1473,1475]
  body[66]: VariableDeclaration[1476,1493] declare kind="let"
    declarations: VariableDeclarator[1488,1492]
      id: Identifier[1488,1492] name="a"
        typeAnnotation: TSTypeAnnotation[1489,1492]
          typeAnnotation: TSTypeReference[1491,1492]
            typeName: Identifier[1491,1492] name="b"
  body[67]: VariableDeclaration[1494,1514] declare kind="let"
    declarations[0]: VariableDeclarator[1506,1507]
      id: Identifier[1506,1507] name="a"
    declarations[1]: VariableDeclarator[1509,1513]
      id: Identifier[1509,1513] name="b"
        typeAnnotation: TSTypeAnnotation[1510,1513]
          typeAnnotation: TSTypeReference[1512,1513]
            typeName: Identifier[1512,1513] name="c"
  body[68]: VariableDeclaration[1515,1529] declare kind="var"
    declarations: VariableDeclarator[1527,1528]
      id: Identifier[1527,1528] name="a"
  body[69]: VariableDeclaration[1530,1549] declare kind="const"
    declarations: VariableDeclarator[1544,1548]
      id: Identifier[1544,1548] name="a"
        typeAnnotation: TSTypeAnnotation[1545,1548]
          typeAnnotation: TSTypeReference[1547,1548]
            typeName: Identifier[1547,1548] name="b"
  body[70]: VariableDeclaration[1550,1570] declare kind="const"
    declarations: VariableDeclarator[1564,1569]
      id: Identifier[1564,1565] name="a"
      init: Literal[1568,1569] value=1 raw="1"
  body[71]: VariableDeclaration[1571,1601] declare kind="const"
    declarations[0]: VariableDeclarator[1585,1592]
      id: Identifier[1585,1586] name="a"
      init: Literal[1589,1592] value="b" raw="\"b\""
    declarations[1]: VariableDeclarator[1594,1600]
      id: Identifier[1594,1595] name="c"
      init: UnaryExpression[1598,1600] prefix operator="-"
        argument: Literal[1599,1600] value=1 raw="1"
  body[72]: VariableDeclaration[1602,1625] declare kind="const"
    declarations: VariableDeclarator[1616,1624]
      id: ObjectPattern[1616,1624]
        properties: Property[1618,1619] shorthand kind="init"
          key: Identifier[1618,1619] name="a"
          value: Identifier[1618,1619] name="a"
        typeAnnotation: TSTypeAnnotation[1621,1624]
          typeAnnotation: TSTypeReference[1623,1624]
            typeName: Identifier[1623,1624] name="b"
  body[73]: TSDeclareFunction[1626,1647] declare
    id: Identifier[1643,1644] name="f"
  body[74]: TSDeclareFunction[1648,1672] declare
    id: Identifier[1665,1666] name="f"
    returnType: TSTypeAnnotation[1668,1671]
      typeAnnotation: TSTypeReference[1670,1671]
        typeName: Identifier[1670,1671] name="a"
  body[75]: TSDeclareFunction[1673,1700] declare
    id: Identifier[1690,1691] name="f"
    params: Identifier[1692,1696] name="a"
      typeAnnotation: TSTypeAnnotation[1693,1696]
        typeAnnotation: TSTypeReference[1695,1696]
          typeName: Identifier[1695,1696] name="b"
    returnType: TSTypeAnnotation[1697,1700]
      typeAnnotation: TSTypeReference[1699,1700]
        typeName: Identifier[1699,1700] name="c"
  body[76]: TSDeclareFunction[1701,1744] declare
    id: Identifier[1718,1719] name="f"
    typeParameters: TSTypeParameterDeclaration[1719,1722]
      params: TSTypeParameter[1720,1721]
        name: Identifier[1720,1721] name="T"
    params[0]: Identifier[1723,1728] name="a" optional
      typeAnnotation: TSTypeAnnotation[1725,1728]
        typeAnnotation: TSTypeReference[1727,1728]
          typeName: Identifier[1727,1728] name="T"
    params[1]: RestElement[1730,1739]
      argument: Identifier[1733,1734] name="b"
      typeAnnotation: TSTypeAnnotation[1734,1739]
        typeAnnotation: TSArrayType[1736,1739]
          elementType: TSTypeReference[1736,1737]
            typeName: Identifier[1736,1737] name="c"
    returnType: TSTypeAnnotation[1740,1743]
      typeAnnotation: TSTypeReference[1742,1743]
        typeName: Identifier[1742,1743] name="d"
  body[77]: ClassDeclaration[1745,1777] declare
    id: Identifier[1759,1760] name="A"
    body: ClassBody[1761,1777]
      body[0]: PropertyDefinition[1763,1768]
        key: Identifier[1763,1764] name="a"
        typeAnnotation: TSTypeAnnotation[1764,1767]
          typeAnnotation: TSTypeReference[1766,1767]
            typeName: Identifier[1766,1767] name="b"
      body[1]: MethodDefinition[1769,1775] kind="method"
        key: Identifier[1769,1770] name="c"
        value: TSEmptyBodyFunctionExpression[1770,1775]
          returnType: TSTypeAnnotation[1772,1775]
            typeAnnotation: TSTypeReference[1774,1775]
              typeName: Identifier[1774,1775] name="d"
  body[78]: TSInterfaceDeclaration[1778,1800] declare
    id: Identifier[1796,1797] name="A"
    body: TSInterfaceBody[1798,1800]
  body[79]: TSTypeAliasDeclaration[1801,1820] declare
    id: Identifier[1814,1815] name="A"
    typeAnnotation: TSTypeReference[1818,1819]
      typeName: Identifier[1818,1819] name="b"
  body[80]: ExpressionStatement[1821,1829]
    expression: Identifier[1821,1828] name="declare"
  body[81]: ExpressionStatement[1830,1842]
    expression: AssignmentExpression[1830,1841] operator="="
      left: Identifier[1830,1837] name="declare"
      right: Literal[1840,1841] value=1 raw="1"
  body[82]: ExpressionStatement[1843,1854]
    expression: CallExpression[1843,1853]
      callee: Identifier[1843,1850] name="declare"
      arguments: Identifier[1851,1852] name="a"
  body[83]: ExpressionStatement[1855,1865]
    expression: MemberExpression[1855,1864]
      object: Identifier[1855,1862] name="declare"
      property: Identifier[1863,1864] name="a"
  body[84]: ExpressionStatement[1866,1875]
    expression: Identifier[1866,1874] name="abstract"
  body[85]: ExpressionStatement[1876,1889]
    expression: AssignmentExpression[1876,1888] operator="="
      left: Identifier[1876,1884] name="abstract"
      right: Literal[1887,1888] value=1 raw="1"
  body[86]: ExpressionStatement[1890,1901]
    expression: MemberExpression[1890,1900]
      object: Identifier[1890,1898] name="abstract"
      property: Identifier[1899,1900] name="a"
  body[87]: BlockStatement[1902,1916]
    body: VariableDeclaration[1905,1914] kind="let"
      declarations: VariableDeclarator[1909,1913]
        id: Identifier[1909,1913] name="a"
          typeAnnotation: TSTypeAnnotation[1910,1913]
            typeAnnotation: TSTypeReference[1912,1913]
              typeName: Identifier[1912,1913] name="b"
  body[88]: BlockStatement[1917,1935]
    body: VariableDeclaration[1920,1933] kind="let"
      declarations: VariableDeclarator[1924,1932]
        id: Identifier[1924,1928] name="a"
          typeAnnotation: TSTypeAnnotation[1925,1928]
            typeAnnotation: TSTypeReference[1927,1928]
              typeName: Identifier[1927,1928] name="b"
        init: Identifier[1931,1932] name="c"
  body[89]: BlockStatement[1936,1963]
    body: VariableDeclaration[1939,1961] kind="let"
      declarations[0]: VariableDeclarator[1943,1947]
        id: Identifier[1943,1947] name="a"
          typeAnnotation: TSTypeAnnotation[1944,1947]
            typeAnnotation: TSTypeReference[1946,1947]
              typeName: Identifier[1946,1947] name="b"
      declarations[1]: VariableDeclarator[1949,1957]
        id: Identifier[1949,1953] name="c"
          typeAnnotation: TSTypeAnnotation[1950,1953]
            typeAnnotation: TSTypeReference[1952,1953]
              typeName: Identifier[1952,1953] name="d"
        init: Identifier[1956,1957] name="e"
      declarations[2]: VariableDeclarator[1959,1960]
        id: Identifier[1959,1960] name="f"
  body[90]: BlockStatement[1964,1979]
    body: VariableDeclaration[1967,1977] kind="let"
      declarations: VariableDeclarator[1971,1976] definite
        id: Identifier[1971,1976] name="a"
          typeAnnotation: TSTypeAnnotation[1973,1976]
            typeAnnotation: TSTypeReference[1975,1976]
              typeName: Identifier[1975,1976] name="b"
  body[91]: BlockStatement[1980,2002]
    body: VariableDeclaration[1983,2000] kind="let"
      declarations[0]: VariableDeclarator[1987,1992] definite
        id: Identifier[1987,1992] name="a"
          typeAnnotation: TSTypeAnnotation[1989,1992]
            typeAnnotation: TSTypeReference[1991,1992]
              typeName: Identifier[1991,1992] name="b"
      declarations[1]: VariableDeclarator[1994,1999] definite
        id: Identifier[1994,1999] name="c"
          typeAnnotation: TSTypeAnnotation[1996,1999]
            typeAnnotation: TSTypeReference[1998,1999]
              typeName: Identifier[1998,1999] name="d"
  body[92]: BlockStatement[2003,2025]
    body: VariableDeclaration[2006,2023] kind="let"
      declarations: VariableDeclarator[2010,2022]
        id: ObjectPattern[2010,2018]
          properties: Property[2012,2013] shorthand kind="init"
            key: Identifier[2012,2013] name="a"
            value: Identifier[2012,2013] name="a"
          typeAnnotation: TSTypeAnnotation[2015,2018]
            typeAnnotation: TSTypeReference[2017,2018]
              typeName: Identifier[2017,2018] name="b"
        init: Identifier[2021,2022] name="c"
  body[93]: BlockStatement[2026,2054]
    body: VariableDeclaration[2029,2052] kind="let"
      declarations: VariableDeclarator[2033,2051]
        id: ObjectPattern[2033,2047]
          properties[0]: Property[2035,2036] shorthand kind="init"
            key: Identifier[2035,2036] name="a"
            value: Identifier[2035,2036] name="a"
          properties[1]: RestElement[2038,2042]
            argument: Identifier[2041,2042] name="b"
          typeAnnotation: TSTypeAnnotation[2044,2047]
            typeAnnotation: TSTypeReference[2046,2047]
              typeName: Identifier[2046,2047] name="c"
        init: Identifier[2050,2051] name="d"
  body[94]: BlockStatement[2055,2078]
    body: VariableDeclaration[2058,2076] kind="let"
      declarations: VariableDeclarator[2062,2075]
        id: ArrayPattern[2062,2071]
          elements[0]: Identifier[2063,2064] name="a"
          elements[1]: Identifier[2066,2067] name="b"
          typeAnnotation: TSTypeAnnotation[2068,2071]
            typeAnnotation: TSTypeReference[2070,2071]
              typeName: Identifier[2070,2071] name="c"
        init: Identifier[2074,2075] name="d"
  body[95]: VariableDeclaration[2079,2103] kind="let"
    declarations: VariableDeclarator[2083,2102]
      id: ObjectPattern[2083,2098]
        properties: Property[2085,2093] kind="init"
          key: Identifier[2085,2086] name="a"
          value: ObjectPattern[2088,2093]
            properties: Property[2090,2091] shorthand kind="init"
              key: Identifier[2090,2091] name="b"
              value: Identifier[2090,2091] name="b"
        typeAnnotation: TSTypeAnnotation[2095,2098]
          typeAnnotation: TSTypeReference[2097,2098]
            typeName: Identifier[2097,2098] name="c"
      init: Identifier[2101,2102] name="d"
  body[96]: BlockStatement[2104,2124]
    body: VariableDeclaration[2107,2122] kind="const"
      declarations: VariableDeclarator[2113,2121]
        id: Identifier[2113,2117] name="a"
          typeAnnotation: TSTypeAnnotation[2114,2117]
            typeAnnotation: TSTypeReference[2116,2117]
              typeName: Identifier[2116,2117] name="b"
        init: Identifier[2120,2121] name="c"
  body[97]: BlockStatement[2125,2148]
    body: VariableDeclaration[2128,2146] kind="const"
      declarations: VariableDeclarator[2134,2145]
        id: Identifier[2134,2141] name="a"
          typeAnnotation: TSTypeAnnotation[2135,2141]
            typeAnnotation: TSTypeReference[2137,2141]
              typeName: Identifier[2137,2138] name="b"
              typeArguments: TSTypeParameterInstantiation[2138,2141]
                params: TSTypeReference[2139,2140]
                  typeName: Identifier[2139,2140] name="c"
        init: Identifier[2144,2145] name="d"
  body[98]: BlockStatement[2149,2171]
    body: VariableDeclaration[2152,2169] kind="const"
      declarations: VariableDeclarator[2158,2168]
        id: Identifier[2158,2165] name="a"
          typeAnnotation: TSTypeAnnotation[2159,2165]
            typeAnnotation: TSTypeReference[2161,2165]
              typeName: Identifier[2161,2162] name="b"
              typeArguments: TSTypeParameterInstantiation[2162,2165]
                params: TSTypeReference[2163,2164]
                  typeName: Identifier[2163,2164] name="c"
        init: Identifier[2167,2168] name="d"
  body[99]: BlockStatement[2172,2197]
    body: VariableDeclaration[2175,2195] kind="const"
      declarations: VariableDeclarator[2181,2194]
        id: Identifier[2181,2191] name="a"
          typeAnnotation: TSTypeAnnotation[2182,2191]
            typeAnnotation: TSTypeReference[2184,2191]
              typeName: Identifier[2184,2185] name="b"
              typeArguments: TSTypeParameterInstantiation[2185,2191]
                params: TSTypeReference[2186,2190]
                  typeName: Identifier[2186,2187] name="c"
                  typeArguments: TSTypeParameterInstantiation[2187,2190]
                    params: TSTypeReference[2188,2189]
                      typeName: Identifier[2188,2189] name="d"
        init: Identifier[2193,2194] name="e"
  body[100]: BlockStatement[2198,2221]
    body: VariableDeclaration[2201,2219] kind="const"
      declarations: VariableDeclarator[2207,2218]
        id: Identifier[2207,2213] name="a"
          typeAnnotation: TSTypeAnnotation[2208,2213]
            typeAnnotation: TSArrayType[2210,2213]
              elementType: TSTypeReference[2210,2211]
                typeName: Identifier[2210,2211] name="b"
        init: ArrayExpression[2216,2218]
  body[101]: BlockStatement[2222,2249]
    body: VariableDeclaration[2225,2247] kind="const"
      declarations: VariableDeclarator[2231,2246]
        id: Identifier[2231,2242] name="a"
          typeAnnotation: TSTypeAnnotation[2232,2242]
            typeAnnotation: TSTypeLiteral[2234,2242]
              members: TSPropertySignature[2236,2240]
                key: Identifier[2236,2237] name="b"
                typeAnnotation: TSTypeAnnotation[2237,2240]
                  typeAnnotation: TSTypeReference[2239,2240]
                    typeName: Identifier[2239,2240] name="c"
        init: Identifier[2245,2246] name="d"
  body[102]: BlockStatement[2250,2272]
    body: VariableDeclaration[2253,2270] kind="let"
      declarations: VariableDeclarator[2257,2269]
        id: Identifier[2257,2265] name="a"
          typeAnnotation: TSTypeAnnotation[2258,2265]
            typeAnnotation: TSUnionType[2260,2265]
              types[0]: TSTypeReference[2260,2261]
                typeName: Identifier[2260,2261] name="b"
              types[1]: TSTypeReference[2264,2265]
                typeName: Identifier[2264,2265] name="c"
        init: Identifier[2268,2269] name="d"
  body[103]: BlockStatement[2273,2297]
    body: VariableDeclaration[2276,2295] kind="let"
      declarations: VariableDeclarator[2280,2294]
        id: Identifier[2280,2290] name="a"
          typeAnnotation: TSTypeAnnotation[2281,2290]
            typeAnnotation: TSFunctionType[2283,2290]
              returnType: TSTypeAnnotation[2286,2290]
                typeAnnotation: TSTypeReference[2289,2290]
                  typeName: Identifier[2289,2290] name="b"
        init: Identifier[2293,2294] name="c"
  body[104]: BlockStatement[2298,2325]
    body: VariableDeclaration[2301,2323] kind="let"
      declarations: VariableDeclarator[2305,2322]
        id: Identifier[2305,2318] name="a"
          typeAnnotation: TSTypeAnnotation[2306,2318]
            typeAnnotation: TSFunctionType[2308,2318]
              typeParameters: TSTypeParameterDeclaration[2308,2311]
                params: TSTypeParameter[2309,2310]
                  name: Identifier[2309,2310] name="T"
              returnType: TSTypeAnnotation[2314,2318]
                typeAnnotation: TSTypeReference[2317,2318]
                  typeName: Identifier[2317,2318] name="b"
        init: Identifier[2321,2322] name="c"
  body[105]: BlockStatement[2326,2346]
    body: VariableDeclaration[2329,2344] kind="using"
      declarations: VariableDeclarator[2335,2343]
        id: Identifier[2335,2339] name="a"
          typeAnnotation: TSTypeAnnotation[2336,2339]
            typeAnnotation: TSTypeReference[2338,2339]
              typeName: Identifier[2338,2339] name="b"
        init: Identifier[2342,2343] name="c"
  body[106]: BlockStatement[2347,2373]
    body: VariableDeclaration[2350,2371] kind="await using"
      declarations: VariableDeclarator[2362,2370]
        id: Identifier[2362,2366] name="a"
          typeAnnotation: TSTypeAnnotation[2363,2366]
            typeAnnotation: TSTypeReference[2365,2366]
              typeName: Identifier[2365,2366] name="b"
        init: Identifier[2369,2370] name="c"
  body[107]: ForStatement[2374,2399]
    init: VariableDeclaration[2379,2391] kind="let"
      declarations: VariableDeclarator[2383,2391]
        id: Identifier[2383,2387] name="a"
          typeAnnotation: TSTypeAnnotation[2384,2387]
            typeAnnotation: TSTypeReference[2386,2387]
              typeName: Identifier[2386,2387] name="b"
        init: Literal[2390,2391] value=0 raw="0"
    body: BlockStatement[2397,2399]
  body[108]: ForOfStatement[2400,2426]
    left: VariableDeclaration[2405,2412] kind="const"
      declarations: VariableDeclarator[2411,2412]
        id: Identifier[2411,2412] name="a"
    right: TSAsExpression[2416,2422]
      expression: Identifier[2416,2417] name="b"
      typeAnnotation: TSTypeReference[2421,2422]
        typeName: Identifier[2421,2422] name="c"
    body: BlockStatement[2424,2426]
  body[109]: ForInStatement[2427,2453]
    left: VariableDeclaration[2432,2439] kind="const"
      declarations: VariableDeclarator[2438,2439]
        id: Identifier[2438,2439] name="a"
    right: TSAsExpression[2443,2449]
      expression: Identifier[2443,2444] name="b"
      typeAnnotation: TSTypeReference[2448,2449]
        typeName: Identifier[2448,2449] name="c"
    body: BlockStatement[2451,2453]
  body[110]: ForStatement[2454,2482]
    init: VariableDeclaration[2459,2474] kind="let"
      declarations: VariableDeclarator[2463,2474]
        id: Identifier[2463,2464] name="a"
        init: CallExpression[2467,2474]
          callee: Identifier[2467,2468] name="b"
          typeArguments: TSTypeParameterInstantiation[2468,2471]
            params: TSTypeReference[2469,2470]
              typeName: Identifier[2469,2470] name="c"
          arguments: Identifier[2472,2473] name="d"
    body: BlockStatement[2480,2482]
  body[111]: ForOfStatement[2483,2501]
    left: Identifier[2488,2492] name="type"
    right: Identifier[2496,2497] name="a"
    body: BlockStatement[2499,2501]
  body[112]: ForInStatement[2502,2520]
    left: Identifier[2507,2511] name="type"
    right: Identifier[2515,2516] name="a"
    body: BlockStatement[2518,2520]
  body[113]: ForOfStatement[2521,2542]
    left: Identifier[2526,2533] name="declare"
    right: Identifier[2537,2538] name="a"
    body: BlockStatement[2540,2542]
  body[114]: TryStatement[2543,2567]
    block: BlockStatement[2547,2549]
    handler: CatchClause[2550,2567]
      param: Identifier[2557,2563] name="a"
        typeAnnotation: TSTypeAnnotation[2558,2563]
          typeAnnotation: TSAnyKeyword[2560,2563]
      body: BlockStatement[2565,2567]
  body[115]: TryStatement[2568,2596]
    block: BlockStatement[2572,2574]
    handler: CatchClause[2575,2596]
      param: Identifier[2582,2592] name="a"
        typeAnnotation: TSTypeAnnotation[2583,2592]
          typeAnnotation: TSUnknownKeyword[2585,2592]
      body: BlockStatement[2594,2596]
  body[116]: TryStatement[2597,2625]
    block: BlockStatement[2601,2603]
    handler: CatchClause[2604,2625]
      param: ObjectPattern[2611,2621]
        properties: Property[2613,2614] shorthand kind="init"
          key: Identifier[2613,2614] name="a"
          value: Identifier[2613,2614] name="a"
        typeAnnotation: TSTypeAnnotation[2616,2621]
          typeAnnotation: TSAnyKeyword[2618,2621]
      body: BlockStatement[2623,2625]
  body[117]: TryStatement[2626,2641]
    block: BlockStatement[2630,2632]
    handler: CatchClause[2633,2641]
      body: BlockStatement[2639,2641]
  body[118]: IfStatement[2642,2653]
    test: Identifier[2646,2647] name="a"
    consequent: ExpressionStatement[2649,2653]
      expression: Identifier[2649,2653] name="type"
  body[119]: IfStatement[2654,2671]
    test: Identifier[2658,2659] name="a"
    consequent: ExpressionStatement[2661,2671]
      expression: Identifier[2661,2671] name="interface1"
  body[120]: DoWhileStatement[2672,2690]
    body: ExpressionStatement[2675,2680]
      expression: Identifier[2675,2679] name="type"
    test: Identifier[2688,2689] name="a"
  body[121]: ExpressionStatement[2691,2704]
    expression: Literal[2691,2703] value="use strict" raw="\"use strict\""
  body[122]: TSTypeAliasDeclaration[2705,2716]
    id: Identifier[2710,2711] name="A"
    typeAnnotation: TSTypeReference[2714,2715]
      typeName: Identifier[2714,2715] name="b"
  body[123]: SwitchStatement[2717,2766]
    discriminant: Identifier[2725,2726] name="a"
    cases: SwitchCase[2730,2764]
      test: Literal[2735,2736] value=1 raw="1"
      consequent[0]: TSTypeAliasDeclaration[2738,2749]
        id: Identifier[2743,2744] name="A"
        typeAnnotation: TSTypeReference[2747,2748]
          typeName: Identifier[2747,2748] name="b"
      consequent[1]: TSInterfaceDeclaration[2750,2764]
        id: Identifier[2760,2761] name="C"
        body: TSInterfaceBody[2762,2764]
  body[124]: DebuggerStatement[2767,2776]
  body[125]: TSTypeAliasDeclaration[2777,2788]
    id: Identifier[2782,2783] name="A"
    typeAnnotation: TSTypeReference[2786,2787]
      typeName: Identifier[2786,2787] name="b"
  body[126]: EmptyStatement[2789,2790]
  body[127]: TSTypeAliasDeclaration[2790,2801]
    id: Identifier[2795,2796] name="A"
    typeAnnotation: TSTypeReference[2799,2800]
      typeName: Identifier[2799,2800] name="b"
  body[128]: EmptyStatement[2801,2802]
  body[129]: BlockStatement[2803,2895]
    body[0]: TSTypeAliasDeclaration[2814,2857]
      id: Identifier[2827,2828] name="A"
      typeAnnotation: TSTypeReference[2847,2848]
        typeName: Identifier[2847,2848] name="b"
    body[1]: VariableDeclaration[2864,2893] kind="let"
      declarations: VariableDeclarator[2871,2892]
        id: Identifier[2871,2882] name="a"
          typeAnnotation: TSTypeAnnotation[2876,2882]
            typeAnnotation: TSTypeReference[2881,2882]
              typeName: Identifier[2881,2882] name="b"
        init: Identifier[2891,2892] name="c"
  body[130]: ExportNamedDeclaration[2896,2940] exportKind="type"
    declaration: TSTypeAliasDeclaration[2903,2940]
      id: Identifier[2908,2909] name="A"
      typeAnnotation: TSTypeLiteral[2912,2939]
        members: TSPropertySignature[2927,2937]
          key: Identifier[2927,2928] name="a"
          typeAnnotation: TSTypeAnnotation[2928,2936]
            typeAnnotation: TSStringKeyword[2930,2936]
```

## tokenizes: tokens

```
;[0,1] ;[12,13] ;[27,28] ;[59,60] ;[94,95] name[114,118] name[119,120] =[121,122] name[123,124] ;[124,125] name[126,130] =[131,132] num[133,134] ;[134,135] name[136,140] ([140,141] num[141,142] )[142,143] ;[143,144] name[145,149] .[149,150] name[150,151] ;[151,152] name[153,157] [[157,158] num[158,159] ][159,160] ;[160,161] name[162,166] ;[166,167] name[168,172] `[173,174] template[174,175] `[175,176] ;[176,177] ;[178,179] ;[189,190] ;[200,201] ;[213,214] ;[228,229] ;[241,242] ;[257,258] ;[274,275] ;[292,293] ;[304,305] ;[316,317] name[328,331] name[332,336] ;[336,337] name[338,342] =[343,344] num[345,346] ;[346,347] {[348,349] name[351,354] name[355,359] =[360,361] num[362,363] ,[363,364] name[365,372] =[373,374] num[375,376] ,[376,377] name[378,387] =[388,389] num[390,391] ,[391,392] name[393,399] =[400,401] num[402,403] ,[403,404] name[405,413] =[414,415] num[416,417] ,[417,418] name[419,427] =[428,429] num[430,431] ,[431,432] name[433,435] =[436,437] num[438,439] ,[439,440] name[441,446] =[447,448] num[449,450] ,[450,451] name[452,457] =[458,459] num[460,461] ,[461,462] name[463,469] =[470,471] num[472,474] ,[474,475] name[476,482] =[483,484] num[485,487] ,[487,488] name[489,496] =[497,498] num[499,501] ,[501,502] name[503,506] =[507,508] num[509,511] ,[511,512] name[513,521] =[522,523] num[524,526] ,[526,527] name[528,531] =[532,533] num[534,536] ,[536,537] name[538,546] =[547,548] num[549,551] ,[551,552] name[553,562] =[563,564] num[565,567] ;[567,568] }[569,570] name[571,575] :[575,576] name[577,578] ;[578,579] name[580,587] :[587,588] name[589,590] ;[590,591] ;[592,593] ;[607,608] ;[625,626] ;[650,651] ;[686,687] ;[723,724] ;[757,758] ;[790,791] ;[808,809] ;[824,825] ;[845,846] ;[876,877] ;[891,892] ;[910,911] ;[963,964] ;[983,984] ;[1005,1006] ;[1077,1078] ;[1156,1157] ;[1200,1201] ;[1218,1219] ;[1273,1274] name[1313,1319] ;[1319,1320] name[1321,1327] =[1328,1329] num[1330,1331] ;[1331,1332] name[1333,1339] .[1339,1340] name[1340,1341] =[1342,1343] num[1344,1345] ;[1345,1346] name[1347,1353] ([1353,1354] name[1354,1355] )[1355,1356] ;[1356,1357] name[1358,1367] ;[1367,1368] name[1369,1378] =[1379,1380] num[1381,1382] ;[1382,1383] name[1384,1393] .[1393,1394] name[1394,1395] ;[1395,1396] name[1397,1406] ([1406,1407] name[1407,1408] )[1408,1409] ;[1409,1410] name[1411,1417] .[1417,1418] name[1418,1425] =[1426,1427] name[1428,1429] ;[1429,1430] name[1431,1437] ([1437,1438] string[1438,1441|1439,1440]="a" )[1441,1442] ;[1442,1443] name[1444,1450] ;[1450,1451] name[1452,1458] =[1459,1460] num[1461,1462] ;[1462,1463] name[1464,1470] name[1471,1472] {[1473,1474] }[1474,1475] ;[1476,1477] ;[1494,1495] ;[1515,1516] ;[1530,1531] ;[1550,1551] ;[1571,1572] ;[1602,1603] ;[1626,1627] ;[1648,1649] ;[1673,1674] ;[1701,1702] ;[1745,1746] ;[1778,1779] ;[1801,1802] name[1821,1828] ;[1828,1829] name[1830,1837] =[1838,1839] num[1840,1841] ;[1841,1842] name[1843,1850] ([1850,1851] name[1851,1852] )[1852,1853] ;[1853,1854] name[1855,1862] .[1862,1863] name[1863,1864] ;[1864,1865] name[1866,1874] ;[1874,1875] name[1876,1884] =[1885,1886] num[1887,1888] ;[1888,1889] name[1890,1898] .[1898,1899] name[1899,1900] ;[1900,1901] {[1902,1903] name[1905,1908] name[1909,1910] ;[1913,1914] }[1915,1916] {[1917,1918] name[1920,1923] name[1924,1925] =[1929,1930] name[1931,1932] ;[1932,1933] }[1934,1935] {[1936,1937] name[1939,1942] name[1943,1944] ,[1947,1948] name[1949,1950] =[1954,1955] name[1956,1957] ,[1957,1958] name[1959,1960] ;[1960,1961] }[1962,1963] {[1964,1965] name[1967,1970] name[1971,1972] ;[1976,1977] }[1978,1979] {[1980,1981] name[1983,1986] name[1987,1988] ,[1992,1993] name[1994,1995] ;[1999,2000] }[2001,2002] {[2003,2004] name[2006,2009] {[2010,2011] name[2012,2013] }[2014,2015] =[2019,2020] name[2021,2022] ;[2022,2023] }[2024,2025] {[2026,2027] name[2029,2032] {[2033,2034] name[2035,2036] ,[2036,2037] ...[2038,2041] name[2041,2042] }[2043,2044] =[2048,2049] name[2050,2051] ;[2051,2052] }[2053,2054] {[2055,2056] name[2058,2061] [[2062,2063] name[2063,2064] ,[2064,2065] name[2066,2067] ][2067,2068] =[2072,2073] name[2074,2075] ;[2075,2076] }[2077,2078] name[2079,2082] {[2083,2084] name[2085,2086] :[2086,2087] {[2088,2089] name[2090,2091] }[2092,2093] }[2094,2095] =[2099,2100] name[2101,2102] ;[2102,2103] {[2104,2105] const[2107,2112] name[2113,2114] =[2118,2119] name[2120,2121] ;[2121,2122] }[2123,2124] {[2125,2126] const[2128,2133] name[2134,2135] =[2142,2143] name[2144,2145] ;[2145,2146] }[2147,2148] {[2149,2150] const[2152,2157] name[2158,2159] =[2165,2166] name[2167,2168] ;[2168,2169] }[2170,2171] {[2172,2173] const[2175,2180] name[2181,2182] =[2191,2192] name[2193,2194] ;[2194,2195] }[2196,2197] {[2198,2199] const[2201,2206] name[2207,2208] =[2214,2215] [[2216,2217] ][2217,2218] ;[2218,2219] }[2220,2221] {[2222,2223] const[2225,2230] name[2231,2232] =[2243,2244] name[2245,2246] ;[2246,2247] }[2248,2249] {[2250,2251] name[2253,2256] name[2257,2258] =[2266,2267] name[2268,2269] ;[2269,2270] }[2271,2272] {[2273,2274] name[2276,2279] name[2280,2281] =[2291,2292] name[2293,2294] ;[2294,2295] }[2296,2297] {[2298,2299] name[2301,2304] name[2305,2306] =[2319,2320] name[2321,2322] ;[2322,2323] }[2324,2325] {[2326,2327] name[2329,2334] name[2335,2336] =[2340,2341] name[2342,2343] ;[2343,2344] }[2345,2346] {[2347,2348] name[2350,2355] name[2356,2361] name[2362,2363] =[2367,2368] name[2369,2370] ;[2370,2371] }[2372,2373] for[2374,2377] ([2378,2379] name[2379,2382] name[2383,2384] =[2388,2389] num[2390,2391] ;[2391,2392] ;[2393,2394] )[2395,2396] {[2397,2398] }[2398,2399] for[2400,2403] ([2404,2405] const[2405,2410] name[2411,2412] name[2413,2415] name[2416,2417] )[2422,2423] {[2424,2425] }[2425,2426] for[2427,2430] ([2431,2432] const[2432,2437] name[2438,2439] in[2440,2442] name[2443,2444] )[2449,2450] {[2451,2452] }[2452,2453] for[2454,2457] ([2458,2459] name[2459,2462] name[2463,2464] =[2465,2466] name[2467,2468] ([2471,2472] name[2472,2473] )[2473,2474] ;[2474,2475] ;[2476,2477] )[2478,2479] {[2480,2481] }[2481,2482] for[2483,2486] ([2487,2488] name[2488,2492] name[2493,2495] name[2496,2497] )[2497,2498] {[2499,2500] }[2500,2501] for[2502,2505] ([2506,2507] name[2507,2511] in[2512,2514] name[2515,2516] )[2516,2517] {[2518,2519] }[2519,2520] for[2521,2524] ([2525,2526] name[2526,2533] name[2534,2536] name[2537,2538] )[2538,2539] {[2540,2541] }[2541,2542] try[2543,2546] {[2547,2548] }[2548,2549] catch[2550,2555] ([2556,2557] name[2557,2558] )[2563,2564] {[2565,2566] }[2566,2567] try[2568,2571] {[2572,2573] }[2573,2574] catch[2575,2580] ([2581,2582] name[2582,2583] )[2592,2593] {[2594,2595] }[2595,2596] try[2597,2600] {[2601,2602] }[2602,2603] catch[2604,2609] ([2610,2611] {[2611,2612] name[2613,2614] }[2615,2616] )[2621,2622] {[2623,2624] }[2624,2625] try[2626,2629] {[2630,2631] }[2631,2632] catch[2633,2638] {[2639,2640] }[2640,2641] if[2642,2644] ([2645,2646] name[2646,2647] )[2647,2648] name[2649,2653] if[2654,2656] ([2657,2658] name[2658,2659] )[2659,2660] name[2661,2671] do[2672,2674] name[2675,2679] ;[2679,2680] while[2681,2686] ([2687,2688] name[2688,2689] )[2689,2690] string[2691,2703|2692,2702]="use strict" ;[2703,2704] ;[2705,2706] switch[2717,2723] ([2724,2725] name[2725,2726] )[2726,2727] {[2728,2729] case[2730,2734] num[2735,2736] :[2736,2737] ;[2738,2739] ;[2750,2751] }[2765,2766] debugger[2767,2775] ;[2775,2776] ;[2777,2778] ;[2789,2790] ;[2790,2791] ;[2801,2802] {[2803,2804] comment[2806,2813|2808,2811|2806,2808]/* ;[2814,2815] comment[2858,2862|2860,2862|2858,2860]// name[2864,2867] comment[2867,2871|2869,2869|2867,2869]/* name[2871,2872] comment[2872,2876|2874,2874|2872,2874]/* comment[2882,2886|2884,2884|2882,2884]/* =[2886,2887] comment[2887,2891|2889,2889|2887,2889]/* name[2891,2892] ;[2892,2893] }[2894,2895] ;[2896,2897] end=2941
```

## parses: tree

```
Program[0,2941] sourceType="module"
  body[0]: ExpressionStatement[114,118]
    expression: Identifier[114,118] name="type"
  body[1]: ExpressionStatement[119,125]
    expression: AssignmentExpression[119,124] operator="="
      left: Identifier[119,120] name="A"
      right: Identifier[123,124] name="b"
  body[2]: ExpressionStatement[126,135]
    expression: AssignmentExpression[126,134] operator="="
      left: Identifier[126,130] name="type"
      right: Literal[133,134] value=1 raw="1"
  body[3]: ExpressionStatement[136,144]
    expression: CallExpression[136,143]
      callee: Identifier[136,140] name="type"
      arguments: Literal[141,142] value=1 raw="1"
  body[4]: ExpressionStatement[145,152]
    expression: MemberExpression[145,151]
      object: Identifier[145,149] name="type"
      property: Identifier[150,151] name="a"
  body[5]: ExpressionStatement[153,161]
    expression: MemberExpression[153,160] computed
      object: Identifier[153,157] name="type"
      property: Literal[158,159] value=1 raw="1"
  body[6]: ExpressionStatement[162,167]
    expression: Identifier[162,166] name="type"
  body[7]: ExpressionStatement[168,177]
    expression: TaggedTemplateExpression[168,176]
      tag: Identifier[168,172] name="type"
      quasi: TemplateLiteral[173,176]
        quasis: TemplateElement[174,175] value={"raw":"a","cooked":"a"} tail
  body[8]: VariableDeclaration[328,337] kind="let"
    declarations: VariableDeclarator[332,336]
      id: Identifier[332,336] name="type"
  body[9]: ExpressionStatement[338,347]
    expression: AssignmentExpression[338,346] operator="="
      left: Identifier[338,342] name="type"
      right: Literal[345,346] value=1 raw="1"
  body[10]: BlockStatement[348,570]
    body: VariableDeclaration[351,568] kind="let"
      declarations[0]: VariableDeclarator[355,363]
        id: Identifier[355,359] name="type"
        init: Literal[362,363] value=1 raw="1"
      declarations[1]: VariableDeclarator[365,376]
        id: Identifier[365,372] name="declare"
        init: Literal[375,376] value=2 raw="2"
      declarations[2]: VariableDeclarator[378,391]
        id: Identifier[378,387] name="namespace"
        init: Literal[390,391] value=3 raw="3"
      declarations[3]: VariableDeclarator[393,403]
        id: Identifier[393,399] name="module"
        init: Literal[402,403] value=4 raw="4"
      declarations[4]: VariableDeclarator[405,417]
        id: Identifier[405,413] name="abstract"
        init: Literal[416,417] value=5 raw="5"
      declarations[5]: VariableDeclarator[419,431]
        id: Identifier[419,427] name="readonly"
        init: Literal[430,431] value=6 raw="6"
      declarations[6]: VariableDeclarator[433,439]
        id: Identifier[433,435] name="is"
        init: Literal[438,439] value=7 raw="7"
      declarations[7]: VariableDeclarator[441,450]
        id: Identifier[441,446] name="infer"
        init: Literal[449,450] value=8 raw="8"
      declarations[8]: VariableDeclarator[452,461]
        id: Identifier[452,457] name="keyof"
        init: Literal[460,461] value=9 raw="9"
      declarations[9]: VariableDeclarator[463,474]
        id: Identifier[463,469] name="unique"
        init: Literal[472,474] value=10 raw="10"
      declarations[10]: VariableDeclarator[476,487]
        id: Identifier[476,482] name="global"
        init: Literal[485,487] value=11 raw="11"
      declarations[11]: VariableDeclarator[489,501]
        id: Identifier[489,496] name="asserts"
        init: Literal[499,501] value=12 raw="12"
      declarations[12]: VariableDeclarator[503,511]
        id: Identifier[503,506] name="any"
        init: Literal[509,511] value=13 raw="13"
      declarations[13]: VariableDeclarator[513,526]
        id: Identifier[513,521] name="override"
        init: Literal[524,526] value=14 raw="14"
      declarations[14]: VariableDeclarator[528,536]
        id: Identifier[528,531] name="out"
        init: Literal[534,536] value=15 raw="15"
      declarations[15]: VariableDeclarator[538,551]
        id: Identifier[538,546] name="accessor"
        init: Literal[549,551] value=16 raw="16"
      declarations[16]: VariableDeclarator[553,567]
        id: Identifier[553,562] name="satisfies"
        init: Literal[565,567] value=17 raw="17"
  body[11]: LabeledStatement[571,579]
    label: Identifier[571,575] name="type"
    body: ExpressionStatement[577,579]
      expression: Identifier[577,578] name="a"
  body[12]: LabeledStatement[580,591]
    label: Identifier[580,587] name="declare"
    body: ExpressionStatement[589,591]
      expression: Identifier[589,590] name="a"
  body[13]: ExpressionStatement[1313,1320]
    expression: Identifier[1313,1319] name="global"
  body[14]: ExpressionStatement[1321,1332]
    expression: AssignmentExpression[1321,1331] operator="="
      left: Identifier[1321,1327] name="global"
      right: Literal[1330,1331] value=1 raw="1"
  body[15]: ExpressionStatement[1333,1346]
    expression: AssignmentExpression[1333,1345] operator="="
      left: MemberExpression[1333,1341]
        object: Identifier[1333,1339] name="global"
        property: Identifier[1340,1341] name="a"
      right: Literal[1344,1345] value=1 raw="1"
  body[16]: ExpressionStatement[1347,1357]
    expression: CallExpression[1347,1356]
      callee: Identifier[1347,1353] name="global"
      arguments: Identifier[1354,1355] name="a"
  body[17]: ExpressionStatement[1358,1368]
    expression: Identifier[1358,1367] name="namespace"
  body[18]: ExpressionStatement[1369,1383]
    expression: AssignmentExpression[1369,1382] operator="="
      left: Identifier[1369,1378] name="namespace"
      right: Literal[1381,1382] value=1 raw="1"
  body[19]: ExpressionStatement[1384,1396]
    expression: MemberExpression[1384,1395]
      object: Identifier[1384,1393] name="namespace"
      property: Identifier[1394,1395] name="a"
  body[20]: ExpressionStatement[1397,1410]
    expression: CallExpression[1397,1409]
      callee: Identifier[1397,1406] name="namespace"
      arguments: Identifier[1407,1408] name="a"
  body[21]: ExpressionStatement[1411,1430]
    expression: AssignmentExpression[1411,1429] operator="="
      left: MemberExpression[1411,1425]
        object: Identifier[1411,1417] name="module"
        property: Identifier[1418,1425] name="exports"
      right: Identifier[1428,1429] name="a"
  body[22]: ExpressionStatement[1431,1443]
    expression: CallExpression[1431,1442]
      callee: Identifier[1431,1437] name="module"
      arguments: Literal[1438,1441] value="a" raw="\"a\""
  body[23]: ExpressionStatement[1444,1451]
    expression: Identifier[1444,1450] name="module"
  body[24]: ExpressionStatement[1452,1463]
    expression: AssignmentExpression[1452,1462] operator="="
      left: Identifier[1452,1458] name="module"
      right: Literal[1461,1462] value=1 raw="1"
  body[25]: ExpressionStatement[1464,1470]
    expression: Identifier[1464,1470] name="module"
  body[26]: ExpressionStatement[1471,1472]
    expression: Identifier[1471,1472] name="A"
  body[27]: BlockStatement[1473,1475]
  body[28]: ExpressionStatement[1821,1829]
    expression: Identifier[1821,1828] name="declare"
  body[29]: ExpressionStatement[1830,1842]
    expression: AssignmentExpression[1830,1841] operator="="
      left: Identifier[1830,1837] name="declare"
      right: Literal[1840,1841] value=1 raw="1"
  body[30]: ExpressionStatement[1843,1854]
    expression: CallExpression[1843,1853]
      callee: Identifier[1843,1850] name="declare"
      arguments: Identifier[1851,1852] name="a"
  body[31]: ExpressionStatement[1855,1865]
    expression: MemberExpression[1855,1864]
      object: Identifier[1855,1862] name="declare"
      property: Identifier[1863,1864] name="a"
  body[32]: ExpressionStatement[1866,1875]
    expression: Identifier[1866,1874] name="abstract"
  body[33]: ExpressionStatement[1876,1889]
    expression: AssignmentExpression[1876,1888] operator="="
      left: Identifier[1876,1884] name="abstract"
      right: Literal[1887,1888] value=1 raw="1"
  body[34]: ExpressionStatement[1890,1901]
    expression: MemberExpression[1890,1900]
      object: Identifier[1890,1898] name="abstract"
      property: Identifier[1899,1900] name="a"
  body[35]: BlockStatement[1902,1916]
    body: VariableDeclaration[1905,1914] kind="let"
      declarations: VariableDeclarator[1909,1910]
        id: Identifier[1909,1910] name="a"
  body[36]: BlockStatement[1917,1935]
    body: VariableDeclaration[1920,1933] kind="let"
      declarations: VariableDeclarator[1924,1932]
        id: Identifier[1924,1925] name="a"
        init: Identifier[1931,1932] name="c"
  body[37]: BlockStatement[1936,1963]
    body: VariableDeclaration[1939,1961] kind="let"
      declarations[0]: VariableDeclarator[1943,1944]
        id: Identifier[1943,1944] name="a"
      declarations[1]: VariableDeclarator[1949,1957]
        id: Identifier[1949,1950] name="c"
        init: Identifier[1956,1957] name="e"
      declarations[2]: VariableDeclarator[1959,1960]
        id: Identifier[1959,1960] name="f"
  body[38]: BlockStatement[1964,1979]
    body: VariableDeclaration[1967,1977] kind="let"
      declarations: VariableDeclarator[1971,1972]
        id: Identifier[1971,1972] name="a"
  body[39]: BlockStatement[1980,2002]
    body: VariableDeclaration[1983,2000] kind="let"
      declarations[0]: VariableDeclarator[1987,1988]
        id: Identifier[1987,1988] name="a"
      declarations[1]: VariableDeclarator[1994,1995]
        id: Identifier[1994,1995] name="c"
  body[40]: BlockStatement[2003,2025]
    body: VariableDeclaration[2006,2023] kind="let"
      declarations: VariableDeclarator[2010,2022]
        id: ObjectPattern[2010,2015]
          properties: Property[2012,2013] shorthand kind="init"
            key: Identifier[2012,2013] name="a"
            value: Identifier[2012,2013] name="a"
        init: Identifier[2021,2022] name="c"
  body[41]: BlockStatement[2026,2054]
    body: VariableDeclaration[2029,2052] kind="let"
      declarations: VariableDeclarator[2033,2051]
        id: ObjectPattern[2033,2044]
          properties[0]: Property[2035,2036] shorthand kind="init"
            key: Identifier[2035,2036] name="a"
            value: Identifier[2035,2036] name="a"
          properties[1]: RestElement[2038,2042]
            argument: Identifier[2041,2042] name="b"
        init: Identifier[2050,2051] name="d"
  body[42]: BlockStatement[2055,2078]
    body: VariableDeclaration[2058,2076] kind="let"
      declarations: VariableDeclarator[2062,2075]
        id: ArrayPattern[2062,2068]
          elements[0]: Identifier[2063,2064] name="a"
          elements[1]: Identifier[2066,2067] name="b"
        init: Identifier[2074,2075] name="d"
  body[43]: VariableDeclaration[2079,2103] kind="let"
    declarations: VariableDeclarator[2083,2102]
      id: ObjectPattern[2083,2095]
        properties: Property[2085,2093] kind="init"
          key: Identifier[2085,2086] name="a"
          value: ObjectPattern[2088,2093]
            properties: Property[2090,2091] shorthand kind="init"
              key: Identifier[2090,2091] name="b"
              value: Identifier[2090,2091] name="b"
      init: Identifier[2101,2102] name="d"
  body[44]: BlockStatement[2104,2124]
    body: VariableDeclaration[2107,2122] kind="const"
      declarations: VariableDeclarator[2113,2121]
        id: Identifier[2113,2114] name="a"
        init: Identifier[2120,2121] name="c"
  body[45]: BlockStatement[2125,2148]
    body: VariableDeclaration[2128,2146] kind="const"
      declarations: VariableDeclarator[2134,2145]
        id: Identifier[2134,2135] name="a"
        init: Identifier[2144,2145] name="d"
  body[46]: BlockStatement[2149,2171]
    body: VariableDeclaration[2152,2169] kind="const"
      declarations: VariableDeclarator[2158,2168]
        id: Identifier[2158,2159] name="a"
        init: Identifier[2167,2168] name="d"
  body[47]: BlockStatement[2172,2197]
    body: VariableDeclaration[2175,2195] kind="const"
      declarations: VariableDeclarator[2181,2194]
        id: Identifier[2181,2182] name="a"
        init: Identifier[2193,2194] name="e"
  body[48]: BlockStatement[2198,2221]
    body: VariableDeclaration[2201,2219] kind="const"
      declarations: VariableDeclarator[2207,2218]
        id: Identifier[2207,2208] name="a"
        init: ArrayExpression[2216,2218]
  body[49]: BlockStatement[2222,2249]
    body: VariableDeclaration[2225,2247] kind="const"
      declarations: VariableDeclarator[2231,2246]
        id: Identifier[2231,2232] name="a"
        init: Identifier[2245,2246] name="d"
  body[50]: BlockStatement[2250,2272]
    body: VariableDeclaration[2253,2270] kind="let"
      declarations: VariableDeclarator[2257,2269]
        id: Identifier[2257,2258] name="a"
        init: Identifier[2268,2269] name="d"
  body[51]: BlockStatement[2273,2297]
    body: VariableDeclaration[2276,2295] kind="let"
      declarations: VariableDeclarator[2280,2294]
        id: Identifier[2280,2281] name="a"
        init: Identifier[2293,2294] name="c"
  body[52]: BlockStatement[2298,2325]
    body: VariableDeclaration[2301,2323] kind="let"
      declarations: VariableDeclarator[2305,2322]
        id: Identifier[2305,2306] name="a"
        init: Identifier[2321,2322] name="c"
  body[53]: BlockStatement[2326,2346]
    body: VariableDeclaration[2329,2344] kind="using"
      declarations: VariableDeclarator[2335,2343]
        id: Identifier[2335,2336] name="a"
        init: Identifier[2342,2343] name="c"
  body[54]: BlockStatement[2347,2373]
    body: VariableDeclaration[2350,2371] kind="await using"
      declarations: VariableDeclarator[2362,2370]
        id: Identifier[2362,2363] name="a"
        init: Identifier[2369,2370] name="c"
  body[55]: ForStatement[2374,2399]
    init: VariableDeclaration[2379,2391] kind="let"
      declarations: VariableDeclarator[2383,2391]
        id: Identifier[2383,2384] name="a"
        init: Literal[2390,2391] value=0 raw="0"
    body: BlockStatement[2397,2399]
  body[56]: ForOfStatement[2400,2426]
    left: VariableDeclaration[2405,2412] kind="const"
      declarations: VariableDeclarator[2411,2412]
        id: Identifier[2411,2412] name="a"
    right: Identifier[2416,2417] name="b"
    body: BlockStatement[2424,2426]
  body[57]: ForInStatement[2427,2453]
    left: VariableDeclaration[2432,2439] kind="const"
      declarations: VariableDeclarator[2438,2439]
        id: Identifier[2438,2439] name="a"
    right: Identifier[2443,2444] name="b"
    body: BlockStatement[2451,2453]
  body[58]: ForStatement[2454,2482]
    init: VariableDeclaration[2459,2474] kind="let"
      declarations: VariableDeclarator[2463,2474]
        id: Identifier[2463,2464] name="a"
        init: CallExpression[2467,2474]
          callee: Identifier[2467,2468] name="b"
          arguments: Identifier[2472,2473] name="d"
    body: BlockStatement[2480,2482]
  body[59]: ForOfStatement[2483,2501]
    left: Identifier[2488,2492] name="type"
    right: Identifier[2496,2497] name="a"
    body: BlockStatement[2499,2501]
  body[60]: ForInStatement[2502,2520]
    left: Identifier[2507,2511] name="type"
    right: Identifier[2515,2516] name="a"
    body: BlockStatement[2518,2520]
  body[61]: ForOfStatement[2521,2542]
    left: Identifier[2526,2533] name="declare"
    right: Identifier[2537,2538] name="a"
    body: BlockStatement[2540,2542]
  body[62]: TryStatement[2543,2567]
    block: BlockStatement[2547,2549]
    handler: CatchClause[2550,2567]
      param: Identifier[2557,2558] name="a"
      body: BlockStatement[2565,2567]
  body[63]: TryStatement[2568,2596]
    block: BlockStatement[2572,2574]
    handler: CatchClause[2575,2596]
      param: Identifier[2582,2583] name="a"
      body: BlockStatement[2594,2596]
  body[64]: TryStatement[2597,2625]
    block: BlockStatement[2601,2603]
    handler: CatchClause[2604,2625]
      param: ObjectPattern[2611,2616]
        properties: Property[2613,2614] shorthand kind="init"
          key: Identifier[2613,2614] name="a"
          value: Identifier[2613,2614] name="a"
      body: BlockStatement[2623,2625]
  body[65]: TryStatement[2626,2641]
    block: BlockStatement[2630,2632]
    handler: CatchClause[2633,2641]
      body: BlockStatement[2639,2641]
  body[66]: IfStatement[2642,2653]
    test: Identifier[2646,2647] name="a"
    consequent: ExpressionStatement[2649,2653]
      expression: Identifier[2649,2653] name="type"
  body[67]: IfStatement[2654,2671]
    test: Identifier[2658,2659] name="a"
    consequent: ExpressionStatement[2661,2671]
      expression: Identifier[2661,2671] name="interface1"
  body[68]: DoWhileStatement[2672,2690]
    body: ExpressionStatement[2675,2680]
      expression: Identifier[2675,2679] name="type"
    test: Identifier[2688,2689] name="a"
  body[69]: ExpressionStatement[2691,2704]
    expression: Literal[2691,2703] value="use strict" raw="\"use strict\""
  body[70]: SwitchStatement[2717,2766]
    discriminant: Identifier[2725,2726] name="a"
    cases: SwitchCase[2730,2737]
      test: Literal[2735,2736] value=1 raw="1"
  body[71]: DebuggerStatement[2767,2776]
  body[72]: EmptyStatement[2789,2790]
  body[73]: EmptyStatement[2801,2802]
  body[74]: BlockStatement[2803,2895]
    body: VariableDeclaration[2864,2893] kind="let"
      declarations: VariableDeclarator[2871,2892]
        id: Identifier[2871,2872] name="a"
        init: Identifier[2891,2892] name="c"
```

## prints {"mode":"beautify"}: code

```
type;
A = b;
type = 1;
type(1);
type.a;
type[1];
type;
type`a`;

let type;
type = 1;
{
  let type = 1,
  declare = 2,
  namespace = 3,
  module = 4,
  abstract = 5,
  readonly = 6,
  is = 7,
  infer = 8,
  keyof = 9,
  unique = 10,
  global = 11,
  asserts = 12,
  any = 13,
  override = 14,
  out = 15,
  accessor = 16,
  satisfies = 17;
}
type: a;
declare: a;
global;
global = 1;
global.a = 1;
global(a);
namespace;
namespace = 1;
namespace.a;
namespace(a);
module.exports = a;
module("a");
module;
module = 1;
module;
A;
{}
declare;
declare = 1;
declare(a);
declare.a;
abstract;
abstract = 1;
abstract.a;
{
  let a;
}
{
  let a = c;
}
{
  let a, c = e, f;
}
{
  let a;
}
{
  let a, c;
}
{
  let { a } = c;
}
{
  let { a, ...b } = d;
}
{
  let [a, b] = d;
}
let { a: { b } } = d;
{
  const a = c;
}
{
  const a = d;
}
{
  const a = d;
}
{
  const a = e;
}
{
  const a = [];
}
{
  const a = d;
}
{
  let a = d;
}
{
  let a = c;
}
{
  let a = c;
}
{
  using a = c;
}
{
  await using a = c;
}
for (let a = 0; ;) {}
for (const a of b) {}
for (const a in b) {}
for (let a = b(d); ;) {}
for (type of a) {}
for (type in a) {}
for (declare of a) {}
try {} catch (a) {}
try {} catch (a) {}
try {} catch ({ a }) {}
try {} catch {}
if (a) type;
if (a) interface1;
do {
  type;
} while (a);
"use strict";
switch (a) {
  case 1:
    ;
    ;
}
debugger;
{
  let a = c;
}
```

## prints {"mode":"minify"}: code

```
type;A=b;type=1;type(1);type.a;type[1];type;type`a`;let type;type=1;{let type=1,declare=2,namespace=3,module=4,abstract=5,readonly=6,is=7,infer=8,keyof=9,unique=10,global=11,asserts=12,any=13,override=14,out=15,accessor=16,satisfies=17}type:a;declare:a;global;global=1;global.a=1;global(a);namespace;namespace=1;namespace.a;namespace(a);module.exports=a;module("a");module;module=1;module;A;{}declare;declare=1;declare(a);declare.a;abstract;abstract=1;abstract.a;{let a}{let a=c}{let a,c=e,f}{let a}{let a,c}{let{a}=c}{let{a,...b}=d}{let[a,b]=d}let{a:{b}}=d;{const a=c}{const a=d}{const a=d}{const a=e}{const a=[]}{const a=d}{let a=d}{let a=c}{let a=c}{using a=c}{await using a=c}for(let a=0;;){}for(const a of b){}for(const a in b){}for(let a=b(d);;){}for(type of a){}for(type in a){}for(declare of a){}try{}catch(a){}try{}catch(a){}try{}catch({a}){}try{}catch{}if(a)type;if(a)interface1;do{type}while(a);"use strict";switch(a){case 1:;}debugger;{let a=c}
```

## prints {"mode":"copy"}: code

```
;          
;             
;                              
;                                 
;                  
type
A = b;
type = 1;
type(1);
type.a;
type[1];
type;
type `a`;
;         
;         
;           
;             
;           
;              
;               
;                
;           ;          
;     
    
let type; type = 1;
{
	let type = 1, declare = 2, namespace = 3, module = 4, abstract = 5, readonly = 6, is = 7, infer = 8, keyof = 9, unique = 10, global = 11, asserts = 12, any = 13, override = 14, out = 15, accessor = 16, satisfies = 17;
}
type: a;
declare: a;
;             
;                
;                       
;                                  
;                                   
;                            
   
;                               
;                
;              
;                   
;                             
;             
;                 
;                                                   
;                  
;                    
;                                                                      
;                                                                             
;                                          
;                
;                                                     
;                                      
global;
global = 1;
global.a = 1;
global(a);
namespace;
namespace = 1;
namespace.a;
namespace(a);
module.exports = a;
module("a");
module;
module = 1;
module
A
{}
;                
;                   
;             
;                  
;                   
;                             
;                      
;                    
;                       
;                          
;                                          
;                               
;                     
;                  
declare;
declare = 1;
declare(a);
declare.a;
abstract;
abstract = 1;
abstract.a;
{
	let a   ;
}
{
	let a    = c;
}
{
	let a   , c    = e, f;
}
{
	let a    ;
}
{
	let a    , c    ;
}
{
	let { a }    = c;
}
{
	let { a, ...b }    = d;
}
{
	let [a, b]    = d;
}
let { a: { b } }    = d;
{
	const a    = c;
}
{
	const a       = d;
}
{
	const a      = d;
}
{
	const a         = e;
}
{
	const a      = [];
}
{
	const a           = d;
}
{
	let a        = d;
}
{
	let a          = c;
}
{
	let a             = c;
}
{
	using a    = c;
}
{
	await using a    = c;
}
for (let a    = 0; ; ) {}
for (const a of b     ) {}
for (const a in b     ) {}
for (let a = b   (d); ; ) {}
for (type of a) {}
for (type in a) {}
for (declare of a) {}
try {} catch (a     ) {}
try {} catch (a         ) {}
try {} catch ({ a }     ) {}
try {} catch {}
if (a) type
if (a) interface1
do type; while (a)
"use strict"; ;          
switch (a) { case 1: ;           ;              }
debugger; ;          
;;          ;
{
	/* a */ ;                                           // f
	let/**/a/**/      /**/=/**/c;
}
;                
           
           
  

```

## prints {"typescript":true,"mode":"beautify"}: code

```
type A = b;
type A<T> = b;
type A<T, U extends V = W> = b;
type A<in T, out U, in out V> = b;
type A<in out> = b;
type;
A = b;
type = 1;
type(1);
type.a;
type[1];
type;
type`a`;
type A = b;
type B = c;
type of = a;
type type = a;
type as = a;
type async = a;
type await1 = a;
type declare = a;
type A = b;
type C = d;
type A = b;
let type;
type = 1;
{
  let type = 1,
  declare = 2,
  namespace = 3,
  module = 4,
  abstract = 5,
  readonly = 6,
  is = 7,
  infer = 8,
  keyof = 9,
  unique = 10,
  global = 11,
  asserts = 12,
  any = 13,
  override = 14,
  out = 15,
  accessor = 16,
  satisfies = 17;
}
type: a;
declare: a;
interface A {}
interface A<T> {}
interface A extends B {}
interface A extends B, C.D, E<f> {}
interface A<T> extends B<T> {
  a: b;
}
interface A {
  a: b;
  c(): d;
  e;
  f;
}
interface A extends B.C<d>, E {}
interface type {}
interface of {}
declare enum A {
  a,
}
declare const enum A {
  a = 1,
}
namespace A {}
namespace A.B.C {}
namespace A {
  namespace B {}
  export namespace C {}
}
declare module "a";
declare module "a" {}
declare module "a" {
  export default a;
  export = b;
  import c from "d";
}
declare namespace A {
  let a: b;
  const c;
  function d(): e;
  class F {
    g(): h;
  }
}
declare namespace A.B {
  export type c = d;
}
declare global {}
declare global {
  interface Window {
    a: b;
  }
  var c: d;
}
declare module "a" {
  global {
    let b;
  }
}
global;
global = 1;
global.a = 1;
global(a);
namespace;
namespace = 1;
namespace.a;
namespace(a);
module.exports = a;
module("a");
module;
module = 1;
module;
A;
{}
declare let a: b;
declare let a, b: c;
declare var a;
declare const a: b;
declare const a = 1;
declare const a = "b", c = -1;
declare const { a }: b;
declare function f();
declare function f(): a;
declare function f(a: b): c;
declare function f<T>(a?: T, ...b: c[]): d;
declare class A {
  a: b;
  c(): d;
}
declare interface A {}
declare type A = b;
declare;
declare = 1;
declare(a);
declare.a;
abstract;
abstract = 1;
abstract.a;
{
  let a: b;
}
{
  let a: b = c;
}
{
  let a: b, c: d = e, f;
}
{
  let a!: b;
}
{
  let a!: b, c!: d;
}
{
  let { a }: b = c;
}
{
  let { a, ...b }: c = d;
}
{
  let [a, b]: c = d;
}
let { a: { b } }: c = d;
{
  const a: b = c;
}
{
  const a: b<c> = d;
}
{
  const a: b<c> = d;
}
{
  const a: b<c<d>> = e;
}
{
  const a: b[] = [];
}
{
  const a: { b: c } = d;
}
{
  let a: b | c = d;
}
{
  let a: () => b = c;
}
{
  let a: <T>() => b = c;
}
{
  using a: b = c;
}
{
  await using a: b = c;
}
for (let a: b = 0; ;) {}
for (const a of b as c) {}
for (const a in b as c) {}
for (let a = b<c>(d); ;) {}
for (type of a) {}
for (type in a) {}
for (declare of a) {}
try {} catch (a: any) {}
try {} catch (a: unknown) {}
try {} catch ({ a }: any) {}
try {} catch {}
if (a) type;
if (a) interface1;
do {
  type;
} while (a);
"use strict";
type A = b;
switch (a) {
  case 1:
    type A = b;
    interface C {}
}
debugger;
type A = b;
type A = b;
{
  type A = b;
  let a: b = c;
}
export type A = {
  a: string;
};
```

## prints {"typescript":true,"mode":"minify"}: code

```
type A=b;type A<T>=b;type A<T,U extends V=W>=b;type A<in T,out U,in out V>=b;type A<in out>=b;type;A=b;type=1;type(1);type.a;type[1];type;type`a`;type A=b;type B=c;type of=a;type type=a;type as=a;type async=a;type await1=a;type declare=a;type A=b;type C=d;type A=b;let type;type=1;{let type=1,declare=2,namespace=3,module=4,abstract=5,readonly=6,is=7,infer=8,keyof=9,unique=10,global=11,asserts=12,any=13,override=14,out=15,accessor=16,satisfies=17}type:a;declare:a;interface A{}interface A<T>{}interface A extends B{}interface A extends B,C.D,E<f>{}interface A<T>extends B<T>{a:b}interface A{a:b;c():d;e;f}interface A extends B.C<d>,E{}interface type{}interface of{}declare enum A{a}declare const enum A{a=1}namespace A{}namespace A.B.C{}namespace A{namespace B{}export namespace C{}}declare module"a";declare module"a"{}declare module"a"{export default a;export=b;import c from"d"}declare namespace A{let a:b;const c;function d():e;class F{g():h}}declare namespace A.B{export type c=d}declare global{}declare global{interface Window{a:b}var c:d}declare module"a"{global{let b}}global;global=1;global.a=1;global(a);namespace;namespace=1;namespace.a;namespace(a);module.exports=a;module("a");module;module=1;module;A;{}declare let a:b;declare let a,b:c;declare var a;declare const a:b;declare const a=1;declare const a="b",c=-1;declare const{a}:b;declare function f();declare function f():a;declare function f(a:b):c;declare function f<T>(a?:T,...b:c[]):d;declare class A{a:b;c():d}declare interface A{}declare type A=b;declare;declare=1;declare(a);declare.a;abstract;abstract=1;abstract.a;{let a:b}{let a:b=c}{let a:b,c:d=e,f}{let a!:b}{let a!:b,c!:d}{let{a}:b=c}{let{a,...b}:c=d}{let[a,b]:c=d}let{a:{b}}:c=d;{const a:b=c}{const a:b<c>=d}{const a:b<c>=d}{const a:b<c<d>>=e}{const a:b[]=[]}{const a:{b:c}=d}{let a:b|c=d}{let a:()=>b=c}{let a:<T>()=>b=c}{using a:b=c}{await using a:b=c}for(let a:b=0;;){}for(const a of b as c){}for(const a in b as c){}for(let a=b<c>(d);;){}for(type of a){}for(type in a){}for(declare of a){}try{}catch(a:any){}try{}catch(a:unknown){}try{}catch({a}:any){}try{}catch{}if(a)type;if(a)interface1;do{type}while(a);"use strict";type A=b;switch(a){case 1:type A=b;interface C{}}debugger;type A=b;type A=b;{type A=b;let a:b=c}export type A={a:string};
```
