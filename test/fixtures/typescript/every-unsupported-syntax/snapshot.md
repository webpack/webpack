## blanks: errors

```
error[0,6]:unsupported-typescript-syntax
```

## writes TypeScript's nodes: tree

```
Program[0,2005] sourceType="module"
  body[0]: TSImportEqualsDeclaration[0,24] importKind="value"
    id: Identifier[7,8] name="a"
    moduleReference: TSExternalModuleReference[11,23]
      expression: Literal[19,22] value="a" raw="\"a\""
  body[1]: TSImportEqualsDeclaration[25,52] importKind="value"
    id: Identifier[32,36] name="type"
    moduleReference: TSExternalModuleReference[39,51]
      expression: Literal[47,50] value="a" raw="\"a\""
  body[2]: TSImportEqualsDeclaration[53,66] importKind="value"
    id: Identifier[60,61] name="a"
    moduleReference: Identifier[64,65] name="b"
  body[3]: TSImportEqualsDeclaration[67,84] importKind="value"
    id: Identifier[74,75] name="a"
    moduleReference: TSQualifiedName[78,83]
      left: TSQualifiedName[78,81]
        left: Identifier[78,79] name="b"
        right: Identifier[80,81] name="c"
      right: Identifier[82,83] name="d"
  body[4]: ExportNamedDeclaration[85,107] exportKind="value"
    declaration: TSImportEqualsDeclaration[92,107] importKind="value"
      id: Identifier[99,100] name="a"
      moduleReference: TSQualifiedName[103,106]
        left: Identifier[103,104] name="b"
        right: Identifier[105,106] name="c"
  body[5]: ExportNamedDeclaration[108,139] exportKind="value"
    declaration: TSImportEqualsDeclaration[115,139] importKind="value"
      id: Identifier[122,123] name="a"
      moduleReference: TSExternalModuleReference[126,138]
        expression: Literal[134,137] value="a" raw="\"a\""
  body[6]: ExportNamedDeclaration[140,156] exportKind="value"
    declaration: TSEnumDeclaration[147,156]
      id: Identifier[152,153] name="A"
      body: TSEnumBody[154,156]
  body[7]: ExportNamedDeclaration[157,179] exportKind="value"
    declaration: TSEnumDeclaration[164,179] const
      id: Identifier[175,176] name="A"
      body: TSEnumBody[177,179]
  body[8]: ExportNamedDeclaration[180,198] exportKind="value"
    declaration: TSModuleDeclaration[187,198] kind="module"
      id: Identifier[194,195] name="A"
      body: TSModuleBlock[196,198]
  body[9]: TSExportAssignment[199,210]
    expression: Identifier[208,209] name="a"
  body[10]: TSExportAssignment[211,224]
    expression: MemberExpression[220,223]
      object: Identifier[220,221] name="a"
      property: Identifier[222,223] name="b"
  body[11]: TSExportAssignment[225,243]
    expression: ObjectExpression[234,242]
      properties: Property[236,240] kind="init"
        key: Identifier[236,237] name="a"
        value: Literal[239,240] value=1 raw="1"
  body[12]: TSExportAssignment[244,262]
    expression: ClassExpression[253,261]
      body: ClassBody[259,261]
  body[13]: ExpressionStatement[263,278]
    expression: TemplateLiteral[263,277]
      quasis[0]: TemplateElement[264,264] value={"raw":"","cooked":""}
      quasis[1]: TemplateElement[269,269] value={"raw":"","cooked":""}
      quasis[2]: TemplateElement[276,276] value={"raw":"","cooked":""} tail
      expressions[0]: TSNonNullExpression[266,268]
        expression: Identifier[266,267] name="a"
      expressions[1]: TSTypeAssertion[271,275]
        typeAnnotation: TSTypeReference[272,273]
          typeName: Identifier[272,273] name="b"
        expression: Identifier[274,275] name="c"
  body[14]: ExpressionStatement[279,290]
    expression: AssignmentExpression[279,289] operator="="
      left: TSTypeAssertion[280,284]
        typeAnnotation: TSTypeReference[281,282]
          typeName: Identifier[281,282] name="a"
        expression: Identifier[283,284] name="b"
      right: Identifier[288,289] name="c"
  body[15]: ExpressionStatement[291,296]
    expression: TSTypeAssertion[291,295]
      typeAnnotation: TSTypeReference[292,293]
        typeName: Identifier[292,293] name="a"
      expression: Identifier[294,295] name="b"
  body[16]: ExpressionStatement[297,305]
    expression: TSTypeAssertion[297,304]
      typeAnnotation: TSTypeReference[298,299]
        typeName: Identifier[298,299] name="a"
      expression: TSTypeAssertion[300,304]
        typeAnnotation: TSTypeReference[301,302]
          typeName: Identifier[301,302] name="c"
        expression: Identifier[303,304] name="b"
  body[17]: ExpressionStatement[306,313]
    expression: TSTypeAssertion[306,312]
      typeAnnotation: TSTypeReference[307,308]
        typeName: Identifier[307,308] name="a"
      expression: MemberExpression[309,312]
        object: Identifier[309,310] name="b"
        property: Identifier[311,312] name="c"
  body[18]: ExpressionStatement[314,321]
    expression: TSTypeAssertion[314,320]
      typeAnnotation: TSTypeReference[315,316]
        typeName: Identifier[315,316] name="a"
      expression: CallExpression[317,320]
        callee: Identifier[317,318] name="b"
  body[19]: ExpressionStatement[322,331]
    expression: BinaryExpression[322,330] operator="+"
      left: TSTypeAssertion[322,326]
        typeAnnotation: TSTypeReference[323,324]
          typeName: Identifier[323,324] name="a"
        expression: Identifier[325,326] name="b"
      right: Identifier[329,330] name="c"
  body[20]: ExpressionStatement[332,342]
    expression: TSAsExpression[332,341]
      expression: TSTypeAssertion[332,336]
        typeAnnotation: TSTypeReference[333,334]
          typeName: Identifier[333,334] name="a"
        expression: Identifier[335,336] name="b"
      typeAnnotation: TSTypeReference[340,341]
        typeName: Identifier[340,341] name="c"
  body[21]: ExpressionStatement[343,349]
    expression: TSTypeAssertion[343,348]
      typeAnnotation: TSTypeReference[344,345]
        typeName: Identifier[344,345] name="a"
      expression: ObjectExpression[346,348]
  body[22]: ExpressionStatement[350,362]
    expression: TSTypeAssertion[350,361]
      typeAnnotation: TSTypeReference[351,352]
        typeName: Identifier[351,352] name="a"
      expression: ObjectExpression[353,361]
        properties: Property[355,359] kind="init"
          key: Identifier[355,356] name="b"
          value: Literal[358,359] value=1 raw="1"
  body[23]: ExpressionStatement[363,370]
    expression: TSTypeAssertion[363,369]
      typeAnnotation: TSTypeReference[364,365]
        typeName: Identifier[364,365] name="a"
      expression: Identifier[367,368] name="b"
  body[24]: ExpressionStatement[371,381]
    expression: TSTypeAssertion[371,380]
      typeAnnotation: TSTypeReference[372,373]
        typeName: Identifier[372,373] name="a"
      expression: SequenceExpression[375,379]
        expressions[0]: Identifier[375,376] name="b"
        expressions[1]: Identifier[378,379] name="c"
  body[25]: ExpressionStatement[382,400]
    expression: TSTypeAssertion[382,399]
      typeAnnotation: TSTypeReference[383,384]
        typeName: Identifier[383,384] name="a"
      expression: FunctionExpression[385,399]
        body: BlockStatement[397,399]
  body[26]: ExpressionStatement[401,410]
    expression: TSTypeAssertion[401,409]
      typeAnnotation: TSUnionType[402,407]
        types[0]: TSTypeReference[402,403]
          typeName: Identifier[402,403] name="a"
        types[1]: TSTypeReference[406,407]
          typeName: Identifier[406,407] name="b"
      expression: Identifier[408,409] name="c"
  body[27]: ExpressionStatement[411,419]
    expression: TSTypeAssertion[411,418]
      typeAnnotation: TSTypeReference[412,416]
        typeName: Identifier[412,413] name="a"
        typeArguments: TSTypeParameterInstantiation[413,416]
          params: TSTypeReference[414,415]
            typeName: Identifier[414,415] name="b"
      expression: Identifier[417,418] name="c"
  body[28]: ExpressionStatement[420,431]
    expression: TSTypeAssertion[420,430]
      typeAnnotation: TSTypeReference[421,428]
        typeName: Identifier[421,422] name="a"
        typeArguments: TSTypeParameterInstantiation[422,428]
          params: TSTypeReference[423,427]
            typeName: Identifier[423,424] name="b"
            typeArguments: TSTypeParameterInstantiation[424,427]
              params: TSTypeReference[425,426]
                typeName: Identifier[425,426] name="c"
      expression: Identifier[429,430] name="d"
  body[29]: ExpressionStatement[432,443]
    expression: TSTypeAssertion[432,442]
      typeAnnotation: TSFunctionType[433,440]
        returnType: TSTypeAnnotation[436,440]
          typeAnnotation: TSTypeReference[439,440]
            typeName: Identifier[439,440] name="a"
      expression: Identifier[441,442] name="b"
  body[30]: ExpressionStatement[444,456]
    expression: TSTypeAssertion[444,455]
      typeAnnotation: TSTypeLiteral[445,453]
        members: TSPropertySignature[447,451]
          key: Identifier[447,448] name="a"
          typeAnnotation: TSTypeAnnotation[448,451]
            typeAnnotation: TSTypeReference[450,451]
              typeName: Identifier[450,451] name="b"
      expression: Identifier[454,455] name="c"
  body[31]: ExpressionStatement[457,469]
    expression: UnaryExpression[457,468] prefix operator="typeof"
      argument: TSTypeAssertion[464,468]
        typeAnnotation: TSTypeReference[465,466]
          typeName: Identifier[465,466] name="a"
        expression: Identifier[467,468] name="b"
  body[32]: ExpressionStatement[470,476]
    expression: UnaryExpression[470,475] prefix operator="!"
      argument: TSTypeAssertion[471,475]
        typeAnnotation: TSTypeReference[472,473]
          typeName: Identifier[472,473] name="a"
        expression: Identifier[474,475] name="b"
  body[33]: ExpressionStatement[477,483]
    expression: TSTypeAssertion[477,482]
      typeAnnotation: TSTypeReference[478,479]
        typeName: Identifier[478,479] name="a"
      expression: UnaryExpression[480,482] prefix operator="!"
        argument: Identifier[481,482] name="b"
  body[34]: ExpressionStatement[484,490]
    expression: TSTypeAssertion[484,489]
      typeAnnotation: TSTypeReference[485,486]
        typeName: Identifier[485,486] name="a"
      expression: UnaryExpression[487,489] prefix operator="-"
        argument: Identifier[488,489] name="b"
  body[35]: ExpressionStatement[491,502]
    expression: TSTypeAssertion[491,501]
      typeAnnotation: TSTypeReference[492,493]
        typeName: Identifier[492,493] name="a"
      expression: AwaitExpression[494,501]
        argument: Identifier[500,501] name="b"
  body[36]: ExpressionStatement[503,518]
    expression: ConditionalExpression[503,517]
      test: TSTypeAssertion[503,509]
        typeAnnotation: TSAnyKeyword[504,507]
        expression: Identifier[508,509] name="a"
      consequent: Identifier[512,513] name="b"
      alternate: Identifier[516,517] name="c"
  body[37]: ExpressionStatement[519,528]
    expression: AssignmentExpression[519,527] operator="="
      left: Identifier[519,520] name="a"
      right: TSTypeAssertion[523,527]
        typeAnnotation: TSTypeReference[524,525]
          typeName: Identifier[524,525] name="b"
        expression: Identifier[526,527] name="c"
  body[38]: ExpressionStatement[529,541]
    expression: ArrowFunctionExpression[529,540] expression
      body: TSTypeAssertion[535,540]
        typeAnnotation: TSTypeReference[536,537]
          typeName: Identifier[536,537] name="a"
        expression: ObjectExpression[538,540]
  body[39]: VariableDeclaration[542,555] kind="let"
    declarations: VariableDeclarator[546,554]
      id: Identifier[546,547] name="a"
      init: TSTypeAssertion[550,554]
        typeAnnotation: TSTypeReference[551,552]
          typeName: Identifier[551,552] name="b"
        expression: Identifier[553,554] name="c"
  body[40]: ClassDeclaration[556,665]
    id: Identifier[562,563] name="A"
    body: ClassBody[564,665]
      body: MethodDefinition[566,663] kind="constructor"
        key: Identifier[566,577] name="constructor"
        value: FunctionExpression[577,663]
          params[0]: TSParameterProperty[578,586] accessibility="public"
            parameter: Identifier[585,586] name="a"
          params[1]: TSParameterProperty[588,600] accessibility="private"
            parameter: Identifier[596,600] name="b"
              typeAnnotation: TSTypeAnnotation[597,600]
                typeAnnotation: TSTypeReference[599,600]
                  typeName: Identifier[599,600] name="c"
          params[2]: TSParameterProperty[602,617] accessibility="protected"
            parameter: AssignmentPattern[612,617]
              left: Identifier[612,613] name="d"
              right: Identifier[616,617] name="e"
          params[3]: TSParameterProperty[619,633] readonly
            parameter: Identifier[628,633] name="f" optional
              typeAnnotation: TSTypeAnnotation[630,633]
                typeAnnotation: TSTypeReference[632,633]
                  typeName: Identifier[632,633] name="g"
          params[4]: TSParameterProperty[635,659] readonly accessibility="public"
            parameter: AssignmentPattern[651,659]
              left: Identifier[651,655] name="h"
                typeAnnotation: TSTypeAnnotation[652,655]
                  typeAnnotation: TSTypeReference[654,655]
                    typeName: Identifier[654,655] name="i"
              right: Identifier[658,659] name="j"
          body: BlockStatement[661,663]
  body[41]: ClassDeclaration[666,744]
    id: Identifier[672,673] name="A"
    body: ClassBody[674,744]
      body: MethodDefinition[676,742] kind="constructor"
        key: Identifier[676,687] name="constructor"
        value: FunctionExpression[687,742]
          params[0]: TSParameterProperty[688,698] override
            parameter: Identifier[697,698] name="a"
          params[1]: TSParameterProperty[700,717] override accessibility="public"
            parameter: Identifier[716,717] name="b"
          params[2]: TSParameterProperty[719,738] override readonly
            parameter: Identifier[737,738] name="c"
          body: BlockStatement[740,742]
  body[42]: ClassDeclaration[745,806]
    id: Identifier[751,752] name="A"
    body: ClassBody[753,806]
      body: MethodDefinition[755,804] kind="constructor"
        key: Identifier[755,766] name="constructor"
        value: FunctionExpression[766,804]
          params[0]: TSParameterProperty[767,782] accessibility="public"
            parameter: Identifier[774,782] name="readonly"
          params[1]: TSParameterProperty[784,800] accessibility="private"
            parameter: Identifier[792,800] name="override"
          body: BlockStatement[802,804]
  body[43]: ClassDeclaration[807,844]
    id: Identifier[813,814] name="A"
    body: ClassBody[815,844]
      body: MethodDefinition[817,842] kind="constructor"
        key: Identifier[817,828] name="constructor"
        value: FunctionExpression[828,842]
          params: TSParameterProperty[829,838] accessibility="public"
            parameter: Identifier[836,838] name="a" optional
          body: BlockStatement[840,842]
  body[44]: ClassDeclaration[845,892]
    id: Identifier[851,852] name="A"
    body: ClassBody[853,892]
      body: MethodDefinition[855,890] kind="constructor" accessibility="protected"
        key: Identifier[865,876] name="constructor"
        value: FunctionExpression[876,890]
          params: TSParameterProperty[877,886] accessibility="private"
            parameter: Identifier[885,886] name="a"
          body: BlockStatement[888,890]
  body[45]: ClassDeclaration[893,933]
    id: Identifier[899,900] name="A"
    body: ClassBody[901,933]
      body[0]: PropertyDefinition[903,912]
        key: Identifier[903,904] name="a"
        value: TSTypeAssertion[907,911]
          typeAnnotation: TSTypeReference[908,909]
            typeName: Identifier[908,909] name="b"
          expression: Identifier[910,911] name="c"
      body[1]: PropertyDefinition[913,924]
        key: Identifier[913,914] name="d"
        value: CallExpression[917,923]
          callee: Identifier[917,918] name="e"
          typeArguments: TSTypeParameterInstantiation[918,921]
            params: TSTypeReference[919,920]
              typeName: Identifier[919,920] name="f"
      body[2]: PropertyDefinition[925,931]
        key: Identifier[925,926] name="g"
        value: TSNonNullExpression[929,931]
          expression: Identifier[929,930] name="h"
  body[46]: VariableDeclaration[934,981] kind="let"
    declarations: VariableDeclarator[938,980]
      id: Identifier[938,939] name="a"
      init: ClassExpression[942,980]
        body: ClassBody[948,980]
          body: MethodDefinition[950,978] kind="constructor"
            key: Identifier[950,961] name="constructor"
            value: FunctionExpression[961,978]
              params: TSParameterProperty[962,974] accessibility="private"
                parameter: Identifier[970,974] name="b"
                  typeAnnotation: TSTypeAnnotation[971,974]
                    typeAnnotation: TSTypeReference[973,974]
                      typeName: Identifier[973,974] name="c"
              body: BlockStatement[976,978]
  body[47]: TSEnumDeclaration[982,991]
    id: Identifier[987,988] name="A"
    body: TSEnumBody[989,991]
  body[48]: TSEnumDeclaration[992,1004]
    id: Identifier[997,998] name="A"
    body: TSEnumBody[999,1004]
      members: TSEnumMember[1001,1002]
        id: Identifier[1001,1002] name="a"
  body[49]: TSEnumDeclaration[1005,1018]
    id: Identifier[1010,1011] name="A"
    body: TSEnumBody[1012,1018]
      members: TSEnumMember[1014,1015]
        id: Identifier[1014,1015] name="a"
  body[50]: TSEnumDeclaration[1019,1037]
    id: Identifier[1024,1025] name="A"
    body: TSEnumBody[1026,1037]
      members[0]: TSEnumMember[1028,1029]
        id: Identifier[1028,1029] name="a"
      members[1]: TSEnumMember[1031,1032]
        id: Identifier[1031,1032] name="b"
      members[2]: TSEnumMember[1034,1035]
        id: Identifier[1034,1035] name="c"
  body[51]: TSEnumDeclaration[1038,1082]
    id: Identifier[1043,1044] name="A"
    body: TSEnumBody[1045,1082]
      members[0]: TSEnumMember[1047,1052]
        id: Identifier[1047,1048] name="a"
        initializer: Literal[1051,1052] value=1 raw="1"
      members[1]: TSEnumMember[1054,1064]
        id: Identifier[1054,1055] name="b"
        initializer: BinaryExpression[1058,1064] operator="<<"
          left: Identifier[1058,1059] name="a"
          right: Literal[1063,1064] value=1 raw="1"
      members[2]: TSEnumMember[1066,1080]
        id: Identifier[1066,1067] name="c"
        initializer: MemberExpression[1070,1080]
          object: Literal[1070,1073] value="x" raw="\"x\""
          property: Identifier[1074,1080] name="length"
  body[52]: TSEnumDeclaration[1083,1113]
    id: Identifier[1088,1089] name="A"
    body: TSEnumBody[1090,1113]
      members[0]: TSEnumMember[1092,1095]
        id: Literal[1092,1095] value="a" raw="\"a\""
      members[1]: TSEnumMember[1097,1104]
        id: Literal[1097,1100] value="b" raw="'b'"
        initializer: Literal[1103,1104] value=1 raw="1"
      members[2]: TSEnumMember[1106,1111]
        id: Literal[1106,1111] value="c-d" raw="\"c-d\""
  body[53]: TSEnumDeclaration[1114,1148]
    id: Identifier[1119,1120] name="A"
    body: TSEnumBody[1121,1148]
      members[0]: TSEnumMember[1123,1129]
        id: Identifier[1123,1124] name="a"
        initializer: UnaryExpression[1127,1129] prefix operator="-"
          argument: Literal[1128,1129] value=1 raw="1"
      members[1]: TSEnumMember[1131,1137]
        id: Identifier[1131,1132] name="b"
        initializer: UnaryExpression[1135,1137] prefix operator="~"
          argument: Literal[1136,1137] value=1 raw="1"
      members[2]: TSEnumMember[1139,1146]
        id: Identifier[1139,1140] name="c"
        initializer: TemplateLiteral[1143,1146]
          quasis: TemplateElement[1144,1145] value={"raw":"x","cooked":"x"} tail
  body[54]: TSEnumDeclaration[1149,1179]
    id: Identifier[1154,1155] name="A"
    body: TSEnumBody[1156,1179]
      members[0]: TSEnumMember[1158,1160]
        id: Identifier[1158,1160] name="if"
      members[1]: TSEnumMember[1162,1171]
        id: Identifier[1162,1167] name="class"
        initializer: Literal[1170,1171] value=2 raw="2"
      members[2]: TSEnumMember[1173,1177]
        id: Identifier[1173,1177] name="enum"
  body[55]: TSEnumDeclaration[1180,1195] const
    id: Identifier[1191,1192] name="A"
    body: TSEnumBody[1193,1195]
  body[56]: TSEnumDeclaration[1196,1218] const
    id: Identifier[1207,1208] name="A"
    body: TSEnumBody[1209,1218]
      members: TSEnumMember[1211,1216]
        id: Identifier[1211,1212] name="a"
        initializer: Literal[1215,1216] value=1 raw="1"
  body[57]: TSEnumDeclaration[1219,1231]
    id: Identifier[1224,1228] name="type"
    body: TSEnumBody[1229,1231]
  body[58]: TSEnumDeclaration[1232,1284]
    id: Identifier[1237,1238] name="A"
    body: TSEnumBody[1239,1284]
      members[0]: TSEnumMember[1241,1256]
        id: Identifier[1241,1242] name="a"
        initializer: CallExpression[1245,1256]
          callee: ArrowFunctionExpression[1246,1253] expression
            body: Literal[1252,1253] value=1 raw="1"
      members[1]: TSEnumMember[1258,1268]
        id: Identifier[1258,1259] name="b"
        initializer: TSTypeAssertion[1262,1268]
          typeAnnotation: TSAnyKeyword[1263,1266]
          expression: Literal[1267,1268] value=1 raw="1"
      members[2]: TSEnumMember[1270,1282]
        id: Identifier[1270,1271] name="c"
        initializer: TSAsExpression[1274,1282]
          expression: Literal[1274,1275] value=1 raw="1"
          typeAnnotation: TSAnyKeyword[1279,1282]
  body[59]: TSEnumDeclaration[1285,1336]
    id: Identifier[1290,1291] name="A"
    body: TSEnumBody[1292,1336]
      members[0]: TSEnumMember[1305,1306]
        id: Identifier[1305,1306] name="a"
      members[1]: TSEnumMember[1320,1325]
        id: Identifier[1320,1321] name="b"
        initializer: Literal[1324,1325] value=2 raw="2"
  body[60]: TSEnumDeclaration[1337,1355] const
    id: Identifier[1348,1349] name="A"
    body: TSEnumBody[1350,1355]
      members: TSEnumMember[1352,1353]
        id: Identifier[1352,1353] name="a"
  body[61]: TSModuleDeclaration[1356,1407] kind="namespace"
    id: Identifier[1366,1367] name="A"
    body: TSModuleBlock[1368,1407]
      body[0]: ExportNamedDeclaration[1370,1389] exportKind="value"
        declaration: VariableDeclaration[1377,1389] kind="const"
          declarations: VariableDeclarator[1383,1388]
            id: Identifier[1383,1384] name="a"
            init: Literal[1387,1388] value=1 raw="1"
      body[1]: VariableDeclaration[1390,1405] kind="const"
        declarations: VariableDeclarator[1396,1404]
          id: Identifier[1396,1400] name="b"
            typeAnnotation: TSTypeAnnotation[1397,1400]
              typeAnnotation: TSTypeReference[1399,1400]
                typeName: Identifier[1399,1400] name="c"
          init: Identifier[1403,1404] name="d"
  body[62]: TSModuleDeclaration[1408,1460] kind="namespace"
    id: Identifier[1418,1419] name="A"
    body: TSModuleBlock[1420,1460]
      body[0]: ExportNamedDeclaration[1422,1444] exportKind="value"
        declaration: TSImportEqualsDeclaration[1429,1444] importKind="value"
          id: Identifier[1436,1437] name="a"
          moduleReference: TSQualifiedName[1440,1443]
            left: Identifier[1440,1441] name="b"
            right: Identifier[1442,1443] name="c"
      body[1]: TSImportEqualsDeclaration[1445,1458] importKind="value"
        id: Identifier[1452,1453] name="d"
        moduleReference: Identifier[1456,1457] name="e"
  body[63]: TSModuleDeclaration[1461,1494] kind="namespace"
    id: Identifier[1471,1472] name="A"
    body: TSModuleBlock[1473,1494]
      body: ExportDefaultDeclaration[1475,1492] exportKind="value"
        declaration: Literal[1490,1491] value=1 raw="1"
  body[64]: TSModuleDeclaration[1495,1524] kind="namespace"
    id: Identifier[1505,1506] name="A"
    body: TSModuleBlock[1507,1524]
      body: ExportNamedDeclaration[1509,1522] exportKind="value"
        specifiers: ExportSpecifier[1518,1519] exportKind="value"
          local: Identifier[1518,1519] name="a"
          exported: Identifier[1518,1519] name="a"
  body[65]: TSModuleDeclaration[1525,1605] kind="namespace"
    id: Identifier[1535,1536] name="A"
    body: TSModuleBlock[1537,1605]
      body[0]: TSTypeAliasDeclaration[1539,1550]
        id: Identifier[1544,1545] name="b"
        typeAnnotation: TSTypeReference[1548,1549]
          typeName: Identifier[1548,1549] name="c"
      body[1]: TSInterfaceDeclaration[1551,1565]
        id: Identifier[1561,1562] name="D"
        body: TSInterfaceBody[1563,1565]
      body[2]: TSEnumDeclaration[1566,1575]
        id: Identifier[1571,1572] name="E"
        body: TSEnumBody[1573,1575]
      body[3]: ClassDeclaration[1576,1586]
        id: Identifier[1582,1583] name="F"
        body: ClassBody[1584,1586]
      body[4]: TSDeclareFunction[1587,1603]
        id: Identifier[1596,1597] name="g"
        returnType: TSTypeAnnotation[1599,1602]
          typeAnnotation: TSTypeReference[1601,1602]
            typeName: Identifier[1601,1602] name="h"
  body[66]: TSModuleDeclaration[1606,1628] kind="namespace"
    id: Identifier[1616,1617] name="A"
    body: TSModuleBlock[1618,1628]
      body: VariableDeclaration[1620,1626] kind="let"
        declarations: VariableDeclarator[1624,1625]
          id: Identifier[1624,1625] name="a"
  body[67]: TSModuleDeclaration[1629,1651] kind="namespace"
    id: Identifier[1639,1640] name="A"
    body: TSModuleBlock[1641,1651]
      body: VariableDeclaration[1643,1649] kind="let"
        declarations: VariableDeclarator[1647,1648]
          id: Identifier[1647,1648] name="a"
  body[68]: TSModuleDeclaration[1652,1663] kind="module"
    id: Identifier[1659,1660] name="A"
    body: TSModuleBlock[1661,1663]
  body[69]: TSModuleDeclaration[1664,1677] kind="module"
    id: TSQualifiedName[1671,1674]
      left: Identifier[1671,1672] name="A"
      right: Identifier[1673,1674] name="B"
    body: TSModuleBlock[1675,1677]
  body[70]: TSModuleDeclaration[1678,1707] declare kind="module"
    id: Identifier[1693,1694] name="A"
    body: TSModuleBlock[1695,1707]
      body: VariableDeclaration[1697,1705] kind="let"
        declarations: VariableDeclarator[1701,1705]
          id: Identifier[1701,1705] name="a"
            typeAnnotation: TSTypeAnnotation[1702,1705]
              typeAnnotation: TSTypeReference[1704,1705]
                typeName: Identifier[1704,1705] name="b"
  body[71]: ForOfStatement[1708,1732]
    left: VariableDeclaration[1713,1720] kind="const"
      declarations: VariableDeclarator[1719,1720]
        id: Identifier[1719,1720] name="a"
    right: TSTypeAssertion[1724,1728]
      typeAnnotation: TSTypeReference[1725,1726]
        typeName: Identifier[1725,1726] name="b"
      expression: Identifier[1727,1728] name="c"
    body: BlockStatement[1730,1732]
  body[72]: ForStatement[1733,1778]
    init: VariableDeclaration[1738,1762] kind="let"
      declarations[0]: VariableDeclarator[1742,1752]
        id: Identifier[1742,1743] name="a"
        init: TSAsExpression[1746,1752]
          expression: Identifier[1746,1747] name="b"
          typeAnnotation: TSTypeReference[1751,1752]
            typeName: Identifier[1751,1752] name="c"
      declarations[1]: VariableDeclarator[1754,1762]
        id: Identifier[1754,1755] name="d"
        init: TSTypeAssertion[1758,1762]
          typeAnnotation: TSTypeReference[1759,1760]
            typeName: Identifier[1759,1760] name="e"
          expression: Identifier[1761,1762] name="f"
    test: BinaryExpression[1764,1769] operator="<"
      left: Identifier[1764,1765] name="a"
      right: Identifier[1768,1769] name="d"
    update: UpdateExpression[1771,1774] operator="++"
      argument: Identifier[1771,1772] name="a"
    body: BlockStatement[1776,1778]
  body[73]: BlockStatement[1779,1819]
    body[0]: TSTypeAliasDeclaration[1781,1792]
      id: Identifier[1786,1787] name="A"
      typeAnnotation: TSTypeReference[1790,1791]
        typeName: Identifier[1790,1791] name="b"
    body[1]: TSInterfaceDeclaration[1793,1807]
      id: Identifier[1803,1804] name="C"
      body: TSInterfaceBody[1805,1807]
    body[2]: TSEnumDeclaration[1808,1817]
      id: Identifier[1813,1814] name="D"
      body: TSEnumBody[1815,1817]
  body[74]: FunctionDeclaration[1820,1908]
    id: Identifier[1829,1830] name="f"
    body: BlockStatement[1833,1908]
      body[0]: TSTypeAliasDeclaration[1835,1846]
        id: Identifier[1840,1841] name="A"
        typeAnnotation: TSTypeReference[1844,1845]
          typeName: Identifier[1844,1845] name="b"
      body[1]: TSInterfaceDeclaration[1847,1861]
        id: Identifier[1857,1858] name="C"
        body: TSInterfaceBody[1859,1861]
      body[2]: TSEnumDeclaration[1862,1871]
        id: Identifier[1867,1868] name="D"
        body: TSEnumBody[1869,1871]
      body[3]: ClassDeclaration[1872,1891] abstract
        id: Identifier[1887,1888] name="E"
        body: ClassBody[1889,1891]
      body[4]: VariableDeclaration[1892,1906] declare kind="let"
        declarations: VariableDeclarator[1904,1905]
          id: Identifier[1904,1905] name="g"
  body[75]: IfStatement[1909,1953]
    test: Identifier[1913,1914] name="a"
    consequent: BlockStatement[1916,1929]
      body: TSEnumDeclaration[1918,1927]
        id: Identifier[1923,1924] name="B"
        body: TSEnumBody[1925,1927]
    alternate: BlockStatement[1935,1953]
      body: TSModuleDeclaration[1937,1951] kind="namespace"
        id: Identifier[1947,1948] name="C"
        body: TSModuleBlock[1949,1951]
  body[76]: ExpressionStatement[1954,1967]
    expression: TSTypeAssertion[1954,1966]
      typeAnnotation: TSTypeReference[1955,1960]
        typeName: Identifier[1955,1960] name="const"
      expression: ArrayExpression[1961,1966]
        elements: Literal[1962,1965] value="a" raw="\"a\""
  body[77]: ExportNamedDeclaration[1968,2004] exportKind="value"
    declaration: TSImportEqualsDeclaration[1975,2004] importKind="type"
      id: Identifier[1987,1988] name="a"
      moduleReference: TSExternalModuleReference[1991,2003]
        expression: Literal[1999,2002] value="a" raw="\"a\""
```

## prints {"typescript":true,"mode":"beautify"}: code

```
import a = require("a");
import type = require("a");
import a = b;
import a = b.c.d;
export import a = b.c;
export import a = require("a");
export enum A {}
export const enum A {}
export module A {}
export = a;
export = a.b;
export = { a: 1 };
export = class {};
`${a!}${<b>c}`;
(<a>b) = c;
<a>b;
<a><c>b;
<a>b.c;
<a>b();
<a>b + c;
<a>b as c;
<a>{};
<a>{ b: 1 };
<a>b;
<a>(b, c);
<a>function () {};
<a | b>c;
<a<b>>c;
<a<b<c>>>d;
<() => a>b;
<{ a: b }>c;
typeof <a>b;
!<a>b;
<a>!b;
<a>-b;
<a>await b;
<any>a ? b : c;
a = <b>c;
() => <a>{};
let a = <b>c;
class A {
  constructor(
    public a,
    private b: c,
    protected d = e,
    readonly f?: g,
    public readonly h: i = j,
  ) {}
}
class A {
  constructor(
    override a,
    public override b,
    override readonly c,
  ) {}
}
class A {
  constructor(
    public readonly,
    private override,
  ) {}
}
class A {
  constructor(public a?) {}
}
class A {
  protected constructor(private a) {}
}
class A {
  a = <b>c;
  d = e<f>();
  g = h!;
}
let a = class {
  constructor(private b: c) {}
};
enum A {}
enum A {
  a,
}
enum A {
  a,
}
enum A {
  a,
  b,
  c,
}
enum A {
  a = 1,
  b = a << 1,
  c = "x".length,
}
enum A {
  a,
  b = 1,
  "c-d",
}
enum A {
  a = -1,
  b = ~1,
  c = `x`,
}
enum A {
  if,
  class = 2,
  enum,
}
const enum A {}
const enum A {
  a = 1,
}
enum type {}
enum A {
  a = (() => 1)(),
  b = <any>1,
  c = 1 as any,
}
enum A {
  a,
  b = 2,
}
const enum A {
  a,
}
namespace A {
  export const a = 1;
  const b: c = d;
}
namespace A {
  export import a = b.c;
  import d = e;
}
namespace A {
  export default 1;
}
namespace A {
  export { a };
}
namespace A {
  type b = c;
  interface D {}
  enum E {}
  class F {}
  function g(): h;
}
namespace A {
  let a;
}
namespace A {
  let a;
}
module A {}
module A.B {}
declare module A {
  let a: b;
}
for (const a of <b>c) {}
for (let a = b as c, d = <e>f; a < d; a++) {}
{
  type A = b;
  interface C {}
  enum D {}
}
function f() {
  type A = b;
  interface C {}
  enum D {}
  abstract class E {}
  declare let g;
}
if (a) {
  enum B {}
} else {
  namespace C {}
}
<const>["a"];
export import type a = require("a");
```

## prints {"typescript":true,"mode":"minify"}: code

```
import a=require("a");import type=require("a");import a=b;import a=b.c.d;export import a=b.c;export import a=require("a");export enum A{}export const enum A{}export module A{}export=a;export=a.b;export={a:1};export=class{};`${a!}${<b>c}`;(<a>b)=c;<a>b;<a><c>b;<a>b.c;<a>b();<a>b+c;<a>b as c;<a>{};<a>{b:1};<a>b;<a>(b,c);<a>function(){};<a|b>c;<a<b>>c;<a<b<c>>>d;<()=>a>b;<{a:b}>c;typeof<a>b;!<a>b;<a>!b;<a>-b;<a>await b;<any>a?b:c;a=<b>c;()=><a>{};let a=<b>c;class A{constructor(public a,private b:c,protected d=e,readonly f?:g,public readonly h:i=j){}}class A{constructor(override a,public override b,override readonly c){}}class A{constructor(public readonly,private override){}}class A{constructor(public a?){}}class A{protected constructor(private a){}}class A{a=<b>c;d=e<f>();g=h!}let a=class{constructor(private b:c){}};enum A{}enum A{a}enum A{a}enum A{a,b,c}enum A{a=1,b=a<<1,c="x".length}enum A{a,b=1,"c-d"}enum A{a=-1,b=~1,c=`x`}enum A{if,class=2,enum}const enum A{}const enum A{a=1}enum type{}enum A{a=(()=>1)(),b=<any>1,c=1 as any}enum A{a,b=2}const enum A{a}namespace A{export const a=1;const b:c=d}namespace A{export import a=b.c;import d=e}namespace A{export default 1}namespace A{export{a}}namespace A{type b=c;interface D{}enum E{}class F{}function g():h}namespace A{let a}namespace A{let a}module A{}module A.B{}declare module A{let a:b}for(const a of<b>c){}for(let a=b as c,d=<e>f;a<d;a++){}{type A=b;interface C{}enum D{}}function f(){type A=b;interface C{}enum D{}abstract class E{}declare let g}if(a){enum B{}}else{namespace C{}}<const>["a"];export import type a=require("a");
```
