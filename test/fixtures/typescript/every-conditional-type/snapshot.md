## blanks: code

```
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
let a                      = f;
{
	let a = b                       ;
}
function f                               () {}
{
	function f()                      {}
}
;                                                   
;                               

```

## writes TypeScript's nodes: tree

```
Program[0,2155] sourceType="module"
  body[0]: TSTypeAliasDeclaration[0,29]
    id: Identifier[5,6] name="A"
    typeAnnotation: TSConditionalType[9,28]
      checkType: TSTypeReference[9,10]
        typeName: Identifier[9,10] name="a"
      extendsType: TSTypeReference[19,20]
        typeName: Identifier[19,20] name="b"
      trueType: TSTypeReference[23,24]
        typeName: Identifier[23,24] name="c"
      falseType: TSTypeReference[27,28]
        typeName: Identifier[27,28] name="d"
  body[1]: TSTypeAliasDeclaration[30,77]
    id: Identifier[35,36] name="A"
    typeAnnotation: TSConditionalType[39,76]
      checkType: TSTypeReference[39,40]
        typeName: Identifier[39,40] name="a"
      extendsType: TSTypeReference[49,50]
        typeName: Identifier[49,50] name="b"
      trueType: TSConditionalType[53,72]
        checkType: TSTypeReference[53,54]
          typeName: Identifier[53,54] name="c"
        extendsType: TSTypeReference[63,64]
          typeName: Identifier[63,64] name="d"
        trueType: TSTypeReference[67,68]
          typeName: Identifier[67,68] name="e"
        falseType: TSTypeReference[71,72]
          typeName: Identifier[71,72] name="f"
      falseType: TSTypeReference[75,76]
        typeName: Identifier[75,76] name="g"
  body[2]: TSTypeAliasDeclaration[78,125]
    id: Identifier[83,84] name="A"
    typeAnnotation: TSConditionalType[87,124]
      checkType: TSTypeReference[87,88]
        typeName: Identifier[87,88] name="a"
      extendsType: TSTypeReference[97,98]
        typeName: Identifier[97,98] name="b"
      trueType: TSTypeReference[101,102]
        typeName: Identifier[101,102] name="c"
      falseType: TSConditionalType[105,124]
        checkType: TSTypeReference[105,106]
          typeName: Identifier[105,106] name="d"
        extendsType: TSTypeReference[115,116]
          typeName: Identifier[115,116] name="e"
        trueType: TSTypeReference[119,120]
          typeName: Identifier[119,120] name="f"
        falseType: TSTypeReference[123,124]
          typeName: Identifier[123,124] name="g"
  body[3]: TSTypeAliasDeclaration[126,169]
    id: Identifier[131,132] name="A"
    typeAnnotation: TSConditionalType[135,168]
      checkType: TSTypeReference[135,136]
        typeName: Identifier[135,136] name="a"
      extendsType: TSArrayType[145,156]
        elementType: TSInferType[146,153]
          typeParameter: TSTypeParameter[152,153]
            name: Identifier[152,153] name="U"
      trueType: TSTypeReference[159,160]
        typeName: Identifier[159,160] name="U"
      falseType: TSNeverKeyword[163,168]
  body[4]: TSTypeAliasDeclaration[170,209]
    id: Identifier[175,176] name="A"
    typeAnnotation: TSConditionalType[179,208]
      checkType: TSTypeReference[179,180]
        typeName: Identifier[179,180] name="a"
      extendsType: TSInferType[189,196]
        typeParameter: TSTypeParameter[195,196]
          name: Identifier[195,196] name="U"
      trueType: TSTypeReference[199,200]
        typeName: Identifier[199,200] name="U"
      falseType: TSNeverKeyword[203,208]
  body[5]: TSTypeAliasDeclaration[210,264]
    id: Identifier[215,216] name="A"
    typeAnnotation: TSConditionalType[219,263]
      checkType: TSTypeReference[219,220]
        typeName: Identifier[219,220] name="a"
      extendsType: TSInferType[229,251]
        typeParameter: TSTypeParameter[235,251]
          name: Identifier[235,236] name="U"
          constraint: TSStringKeyword[245,251]
      trueType: TSTypeReference[254,255]
        typeName: Identifier[254,255] name="U"
      falseType: TSNeverKeyword[258,263]
  body[6]: TSTypeAliasDeclaration[265,314]
    id: Identifier[270,271] name="A"
    typeAnnotation: TSConditionalType[274,313]
      checkType: TSTypeReference[274,275]
        typeName: Identifier[274,275] name="a"
      extendsType: TSTupleType[284,305]
        elementTypes[0]: TSInferType[285,292]
          typeParameter: TSTypeParameter[291,292]
            name: Identifier[291,292] name="H"
        elementTypes[1]: TSRestType[294,304]
          typeAnnotation: TSInferType[297,304]
            typeParameter: TSTypeParameter[303,304]
              name: Identifier[303,304] name="T"
      trueType: TSTypeReference[308,309]
        typeName: Identifier[308,309] name="H"
      falseType: TSTypeReference[312,313]
        typeName: Identifier[312,313] name="T"
  body[7]: TSTypeAliasDeclaration[315,396]
    id: Identifier[320,321] name="A"
    typeAnnotation: TSConditionalType[324,395]
      checkType: TSTypeReference[324,325]
        typeName: Identifier[324,325] name="a"
      extendsType: TSTupleType[334,387]
        elementTypes[0]: TSInferType[335,357]
          typeParameter: TSTypeParameter[341,357]
            name: Identifier[341,342] name="H"
            constraint: TSStringKeyword[351,357]
        elementTypes[1]: TSRestType[359,386]
          typeAnnotation: TSInferType[362,386]
            typeParameter: TSTypeParameter[368,386]
              name: Identifier[368,369] name="T"
              constraint: TSArrayType[378,386]
                elementType: TSStringKeyword[378,384]
      trueType: TSTypeReference[390,391]
        typeName: Identifier[390,391] name="H"
      falseType: TSTypeReference[394,395]
        typeName: Identifier[394,395] name="T"
  body[8]: TSTypeAliasDeclaration[397,463]
    id: Identifier[402,403] name="A"
    typeAnnotation: TSConditionalType[406,462]
      checkType: TSTypeReference[406,407]
        typeName: Identifier[406,407] name="a"
      extendsType: TSFunctionType[416,445]
        params: RestElement[417,433]
          argument: Identifier[420,424] name="args"
          typeAnnotation: TSTypeAnnotation[424,433]
            typeAnnotation: TSInferType[426,433]
              typeParameter: TSTypeParameter[432,433]
                name: Identifier[432,433] name="P"
        returnType: TSTypeAnnotation[435,445]
          typeAnnotation: TSInferType[438,445]
            typeParameter: TSTypeParameter[444,445]
              name: Identifier[444,445] name="R"
      trueType: TSTupleType[448,454]
        elementTypes[0]: TSTypeReference[449,450]
          typeName: Identifier[449,450] name="P"
        elementTypes[1]: TSTypeReference[452,453]
          typeName: Identifier[452,453] name="R"
      falseType: TSNeverKeyword[457,462]
  body[9]: TSTypeAliasDeclaration[464,534]
    id: Identifier[469,470] name="A"
    typeAnnotation: TSConditionalType[473,533]
      checkType: TSTypeReference[473,474]
        typeName: Identifier[473,474] name="a"
      extendsType: TSConstructorType[483,516]
        params: RestElement[488,504]
          argument: Identifier[491,495] name="args"
          typeAnnotation: TSTypeAnnotation[495,504]
            typeAnnotation: TSInferType[497,504]
              typeParameter: TSTypeParameter[503,504]
                name: Identifier[503,504] name="P"
        returnType: TSTypeAnnotation[506,516]
          typeAnnotation: TSInferType[509,516]
            typeParameter: TSTypeParameter[515,516]
              name: Identifier[515,516] name="R"
      trueType: TSTupleType[519,525]
        elementTypes[0]: TSTypeReference[520,521]
          typeName: Identifier[520,521] name="P"
        elementTypes[1]: TSTypeReference[523,524]
          typeName: Identifier[523,524] name="R"
      falseType: TSNeverKeyword[528,533]
  body[10]: TSTypeAliasDeclaration[535,581]
    id: Identifier[540,541] name="A"
    typeAnnotation: TSConditionalType[544,580]
      checkType: TSTypeReference[544,545]
        typeName: Identifier[544,545] name="a"
      extendsType: TSTypeLiteral[554,568]
        members: TSPropertySignature[556,566]
          key: Identifier[556,557] name="b"
          typeAnnotation: TSTypeAnnotation[557,566]
            typeAnnotation: TSInferType[559,566]
              typeParameter: TSTypeParameter[565,566]
                name: Identifier[565,566] name="U"
      trueType: TSTypeReference[571,572]
        typeName: Identifier[571,572] name="U"
      falseType: TSNeverKeyword[575,580]
  body[11]: TSTypeAliasDeclaration[582,646]
    id: Identifier[587,588] name="A"
    typeAnnotation: TSConditionalType[591,645]
      checkType: TSTypeReference[591,592]
        typeName: Identifier[591,592] name="a"
      extendsType: TSTypeLiteral[601,633]
        members: TSPropertySignature[603,631]
          key: Identifier[603,604] name="b"
          typeAnnotation: TSTypeAnnotation[604,631]
            typeAnnotation: TSConditionalType[606,631]
              checkType: TSInferType[606,613]
                typeParameter: TSTypeParameter[612,613]
                  name: Identifier[612,613] name="U"
              extendsType: TSTypeReference[622,623]
                typeName: Identifier[622,623] name="c"
              trueType: TSTypeReference[626,627]
                typeName: Identifier[626,627] name="d"
              falseType: TSTypeReference[630,631]
                typeName: Identifier[630,631] name="e"
      trueType: TSTypeReference[636,637]
        typeName: Identifier[636,637] name="U"
      falseType: TSNeverKeyword[640,645]
  body[12]: TSTypeAliasDeclaration[647,702]
    id: Identifier[652,653] name="A"
    typeAnnotation: TSConditionalType[656,701]
      checkType: TSTypeReference[656,657]
        typeName: Identifier[656,657] name="a"
      extendsType: TSConditionalType[667,692]
        checkType: TSInferType[667,674]
          typeParameter: TSTypeParameter[673,674]
            name: Identifier[673,674] name="U"
        extendsType: TSTypeReference[683,684]
          typeName: Identifier[683,684] name="b"
        trueType: TSTypeReference[687,688]
          typeName: Identifier[687,688] name="c"
        falseType: TSTypeReference[691,692]
          typeName: Identifier[691,692] name="d"
      trueType: TSTypeReference[696,697]
        typeName: Identifier[696,697] name="e"
      falseType: TSTypeReference[700,701]
        typeName: Identifier[700,701] name="f"
  body[13]: TSTypeAliasDeclaration[703,748]
    id: Identifier[708,709] name="A"
    typeAnnotation: TSConditionalType[712,747]
      checkType: TSTypeReference[712,713]
        typeName: Identifier[712,713] name="a"
      extendsType: TSInferType[722,739]
        typeParameter: TSTypeParameter[728,739]
          name: Identifier[728,729] name="U"
          constraint: TSTypeReference[738,739]
            typeName: Identifier[738,739] name="b"
      trueType: TSTypeReference[742,743]
        typeName: Identifier[742,743] name="c"
      falseType: TSTypeReference[746,747]
        typeName: Identifier[746,747] name="d"
  body[14]: TSTypeAliasDeclaration[749,796]
    id: Identifier[754,755] name="A"
    typeAnnotation: TSConditionalType[758,795]
      checkType: TSTypeReference[758,759]
        typeName: Identifier[758,759] name="a"
      extendsType: TSInferType[769,786]
        typeParameter: TSTypeParameter[775,786]
          name: Identifier[775,776] name="U"
          constraint: TSTypeReference[785,786]
            typeName: Identifier[785,786] name="b"
      trueType: TSTypeReference[790,791]
        typeName: Identifier[790,791] name="c"
      falseType: TSTypeReference[794,795]
        typeName: Identifier[794,795] name="d"
  body[15]: TSTypeAliasDeclaration[797,848]
    id: Identifier[802,803] name="A"
    typeAnnotation: TSConditionalType[806,847]
      checkType: TSTypeReference[806,807]
        typeName: Identifier[806,807] name="a"
      extendsType: TSTemplateLiteralType[816,839]
        quasis[0]: TemplateElement[817,817] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[827,828] value={"raw":"-","cooked":"-"}
        quasis[2]: TemplateElement[838,838] value={"raw":"","cooked":""} tail
        types[0]: TSInferType[819,826]
          typeParameter: TSTypeParameter[825,826]
            name: Identifier[825,826] name="H"
        types[1]: TSInferType[830,837]
          typeParameter: TSTypeParameter[836,837]
            name: Identifier[836,837] name="T"
      trueType: TSTypeReference[842,843]
        typeName: Identifier[842,843] name="H"
      falseType: TSTypeReference[846,847]
        typeName: Identifier[846,847] name="T"
  body[16]: TSTypeAliasDeclaration[849,904]
    id: Identifier[854,855] name="A"
    typeAnnotation: TSConditionalType[858,903]
      checkType: TSTypeReference[858,859]
        typeName: Identifier[858,859] name="a"
      extendsType: TSTemplateLiteralType[868,895]
        quasis[0]: TemplateElement[869,869] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[894,894] value={"raw":"","cooked":""} tail
        types: TSInferType[871,893]
          typeParameter: TSTypeParameter[877,893]
            name: Identifier[877,878] name="H"
            constraint: TSNumberKeyword[887,893]
      trueType: TSTypeReference[898,899]
        typeName: Identifier[898,899] name="H"
      falseType: TSTypeReference[902,903]
        typeName: Identifier[902,903] name="T"
  body[17]: TSTypeAliasDeclaration[905,953]
    id: Identifier[910,911] name="A"
    typeAnnotation: TSConditionalType[914,952]
      checkType: TSTypeReference[914,915]
        typeName: Identifier[914,915] name="a"
      extendsType: TSTypeReference[924,940]
        typeName: Identifier[924,931] name="Promise"
        typeArguments: TSTypeParameterInstantiation[931,940]
          params: TSInferType[932,939]
            typeParameter: TSTypeParameter[938,939]
              name: Identifier[938,939] name="U"
      trueType: TSTypeReference[943,944]
        typeName: Identifier[943,944] name="U"
      falseType: TSNeverKeyword[947,952]
  body[18]: TSTypeAliasDeclaration[954,1003]
    id: Identifier[959,960] name="A"
    typeAnnotation: TSConditionalType[963,1002]
      checkType: TSTypeReference[963,964]
        typeName: Identifier[963,964] name="a"
      extendsType: TSTypeReference[973,994]
        typeName: Identifier[973,976] name="Map"
        typeArguments: TSTypeParameterInstantiation[976,994]
          params[0]: TSInferType[977,984]
            typeParameter: TSTypeParameter[983,984]
              name: Identifier[983,984] name="K"
          params[1]: TSInferType[986,993]
            typeParameter: TSTypeParameter[992,993]
              name: Identifier[992,993] name="V"
      trueType: TSTypeReference[997,998]
        typeName: Identifier[997,998] name="K"
      falseType: TSTypeReference[1001,1002]
        typeName: Identifier[1001,1002] name="V"
  body[19]: TSTypeAliasDeclaration[1004,1053]
    id: Identifier[1009,1010] name="A"
    typeAnnotation: TSConditionalType[1013,1052]
      checkType: TSTypeReference[1013,1014]
        typeName: Identifier[1013,1014] name="a"
      extendsType: TSConditionalType[1024,1043]
        checkType: TSTypeReference[1024,1025]
          typeName: Identifier[1024,1025] name="b"
        extendsType: TSTypeReference[1034,1035]
          typeName: Identifier[1034,1035] name="c"
        trueType: TSTypeReference[1038,1039]
          typeName: Identifier[1038,1039] name="d"
        falseType: TSTypeReference[1042,1043]
          typeName: Identifier[1042,1043] name="e"
      trueType: TSTypeReference[1047,1048]
        typeName: Identifier[1047,1048] name="f"
      falseType: TSTypeReference[1051,1052]
        typeName: Identifier[1051,1052] name="g"
  body[20]: TSTypeAliasDeclaration[1054,1087]
    id: Identifier[1059,1060] name="A"
    typeAnnotation: TSArrayType[1063,1086]
      elementType: TSConditionalType[1064,1083]
        checkType: TSTypeReference[1064,1065]
          typeName: Identifier[1064,1065] name="a"
        extendsType: TSTypeReference[1074,1075]
          typeName: Identifier[1074,1075] name="b"
        trueType: TSTypeReference[1078,1079]
          typeName: Identifier[1078,1079] name="c"
        falseType: TSTypeReference[1082,1083]
          typeName: Identifier[1082,1083] name="d"
  body[21]: TSTypeAliasDeclaration[1088,1137]
    id: Identifier[1093,1094] name="A"
    typeAnnotation: TSConditionalType[1097,1136]
      checkType: TSConditionalType[1098,1117]
        checkType: TSTypeReference[1098,1099]
          typeName: Identifier[1098,1099] name="a"
        extendsType: TSTypeReference[1108,1109]
          typeName: Identifier[1108,1109] name="b"
        trueType: TSTypeReference[1112,1113]
          typeName: Identifier[1112,1113] name="c"
        falseType: TSTypeReference[1116,1117]
          typeName: Identifier[1116,1117] name="d"
      extendsType: TSTypeReference[1127,1128]
        typeName: Identifier[1127,1128] name="e"
      trueType: TSTypeReference[1131,1132]
        typeName: Identifier[1131,1132] name="f"
      falseType: TSTypeReference[1135,1136]
        typeName: Identifier[1135,1136] name="g"
  body[22]: TSTypeAliasDeclaration[1138,1173]
    id: Identifier[1143,1144] name="A"
    typeAnnotation: TSConditionalType[1147,1172]
      checkType: TSTypeReference[1147,1148]
        typeName: Identifier[1147,1148] name="a"
      extendsType: TSFunctionType[1157,1164]
        returnType: TSTypeAnnotation[1160,1164]
          typeAnnotation: TSTypeReference[1163,1164]
            typeName: Identifier[1163,1164] name="b"
      trueType: TSTypeReference[1167,1168]
        typeName: Identifier[1167,1168] name="c"
      falseType: TSTypeReference[1171,1172]
        typeName: Identifier[1171,1172] name="d"
  body[23]: TSTypeAliasDeclaration[1174,1229]
    id: Identifier[1179,1180] name="A"
    typeAnnotation: TSConditionalType[1183,1228]
      checkType: TSTypeReference[1183,1184]
        typeName: Identifier[1183,1184] name="a"
      extendsType: TSFunctionType[1194,1219]
        returnType: TSTypeAnnotation[1197,1219]
          typeAnnotation: TSConditionalType[1200,1219]
            checkType: TSTypeReference[1200,1201]
              typeName: Identifier[1200,1201] name="b"
            extendsType: TSTypeReference[1210,1211]
              typeName: Identifier[1210,1211] name="c"
            trueType: TSTypeReference[1214,1215]
              typeName: Identifier[1214,1215] name="d"
            falseType: TSTypeReference[1218,1219]
              typeName: Identifier[1218,1219] name="e"
      trueType: TSTypeReference[1223,1224]
        typeName: Identifier[1223,1224] name="f"
      falseType: TSTypeReference[1227,1228]
        typeName: Identifier[1227,1228] name="g"
  body[24]: TSTypeAliasDeclaration[1230,1299]
    id: Identifier[1235,1236] name="A"
    typeAnnotation: TSConditionalType[1239,1298]
      checkType: TSTypeReference[1239,1240]
        typeName: Identifier[1239,1240] name="a"
      extendsType: TSFunctionType[1250,1285]
        params: Identifier[1251,1276] name="x"
          typeAnnotation: TSTypeAnnotation[1252,1276]
            typeAnnotation: TSInferType[1254,1276]
              typeParameter: TSTypeParameter[1260,1276]
                name: Identifier[1260,1261] name="U"
                constraint: TSStringKeyword[1270,1276]
        returnType: TSTypeAnnotation[1278,1285]
          typeAnnotation: TSVoidKeyword[1281,1285]
      trueType: TSTypeReference[1289,1290]
        typeName: Identifier[1289,1290] name="U"
      falseType: TSNeverKeyword[1293,1298]
  body[25]: TSTypeAliasDeclaration[1300,1335]
    id: Identifier[1305,1306] name="A"
    typeAnnotation: TSConditionalType[1309,1334]
      checkType: TSTypeReference[1309,1310]
        typeName: Identifier[1309,1310] name="a"
      extendsType: TSTypeOperator[1319,1326] operator="keyof"
        typeAnnotation: TSTypeReference[1325,1326]
          typeName: Identifier[1325,1326] name="b"
      trueType: TSTypeReference[1329,1330]
        typeName: Identifier[1329,1330] name="c"
      falseType: TSTypeReference[1333,1334]
        typeName: Identifier[1333,1334] name="d"
  body[26]: TSTypeAliasDeclaration[1336,1372]
    id: Identifier[1341,1342] name="A"
    typeAnnotation: TSConditionalType[1345,1371]
      checkType: TSTypeReference[1345,1346]
        typeName: Identifier[1345,1346] name="a"
      extendsType: TSTypeQuery[1355,1363]
        exprName: Identifier[1362,1363] name="b"
      trueType: TSTypeReference[1366,1367]
        typeName: Identifier[1366,1367] name="c"
      falseType: TSTypeReference[1370,1371]
        typeName: Identifier[1370,1371] name="d"
  body[27]: TSTypeAliasDeclaration[1373,1406]
    id: Identifier[1378,1379] name="A"
    typeAnnotation: TSConditionalType[1382,1405]
      checkType: TSTypeReference[1382,1383]
        typeName: Identifier[1382,1383] name="a"
      extendsType: TSUnionType[1392,1397]
        types[0]: TSTypeReference[1392,1393]
          typeName: Identifier[1392,1393] name="b"
        types[1]: TSTypeReference[1396,1397]
          typeName: Identifier[1396,1397] name="c"
      trueType: TSTypeReference[1400,1401]
        typeName: Identifier[1400,1401] name="d"
      falseType: TSTypeReference[1404,1405]
        typeName: Identifier[1404,1405] name="e"
  body[28]: TSTypeAliasDeclaration[1407,1440]
    id: Identifier[1412,1413] name="A"
    typeAnnotation: TSConditionalType[1416,1439]
      checkType: TSUnionType[1416,1421]
        types[0]: TSTypeReference[1416,1417]
          typeName: Identifier[1416,1417] name="a"
        types[1]: TSTypeReference[1420,1421]
          typeName: Identifier[1420,1421] name="b"
      extendsType: TSTypeReference[1430,1431]
        typeName: Identifier[1430,1431] name="c"
      trueType: TSTypeReference[1434,1435]
        typeName: Identifier[1434,1435] name="d"
      falseType: TSTypeReference[1438,1439]
        typeName: Identifier[1438,1439] name="e"
  body[29]: TSTypeAliasDeclaration[1441,1475]
    id: Identifier[1446,1447] name="A"
    typeAnnotation: TSConditionalType[1450,1474]
      checkType: TSTypeReference[1450,1451]
        typeName: Identifier[1450,1451] name="a"
      extendsType: TSIndexedAccessType[1460,1466]
        objectType: TSTypeReference[1460,1461]
          typeName: Identifier[1460,1461] name="b"
        indexType: TSLiteralType[1462,1465]
          literal: Literal[1462,1465] value="c" raw="\"c\""
      trueType: TSTypeReference[1469,1470]
        typeName: Identifier[1469,1470] name="d"
      falseType: TSTypeReference[1473,1474]
        typeName: Identifier[1473,1474] name="e"
  body[30]: TSTypeAliasDeclaration[1476,1507]
    id: Identifier[1481,1482] name="A"
    typeAnnotation: TSConditionalType[1485,1506]
      checkType: TSTypeReference[1485,1486]
        typeName: Identifier[1485,1486] name="a"
      extendsType: TSArrayType[1495,1498]
        elementType: TSTypeReference[1495,1496]
          typeName: Identifier[1495,1496] name="b"
      trueType: TSTypeReference[1501,1502]
        typeName: Identifier[1501,1502] name="d"
      falseType: TSTypeReference[1505,1506]
        typeName: Identifier[1505,1506] name="e"
  body[31]: TSTypeAliasDeclaration[1508,1539]
    id: Identifier[1513,1514] name="A"
    typeAnnotation: TSConditionalType[1517,1538]
      checkType: TSTypeReference[1517,1518]
        typeName: Identifier[1517,1518] name="a"
      extendsType: TSTypeReference[1527,1528]
        typeName: Identifier[1527,1528] name="b"
      trueType: TSTypeReference[1532,1533]
        typeName: Identifier[1532,1533] name="c"
      falseType: TSTypeReference[1537,1538]
        typeName: Identifier[1537,1538] name="d"
  body[32]: TSTypeAliasDeclaration[1540,1573]
    id: Identifier[1545,1546] name="A"
    typeAnnotation: TSConditionalType[1549,1572]
      checkType: TSTypeReference[1549,1550]
        typeName: Identifier[1549,1550] name="a"
      extendsType: TSTypeReference[1559,1560]
        typeName: Identifier[1559,1560] name="b"
      trueType: TSTypeReference[1564,1565]
        typeName: Identifier[1564,1565] name="c"
      falseType: TSTypeReference[1570,1571]
        typeName: Identifier[1570,1571] name="d"
  body[33]: TSTypeAliasDeclaration[1574,1610]
    id: Identifier[1579,1580] name="A"
    typeAnnotation: TSConditionalType[1583,1609]
      checkType: TSTypeReference[1583,1584]
        typeName: Identifier[1583,1584] name="a"
      extendsType: TSTypeReference[1593,1594]
        typeName: Identifier[1593,1594] name="b"
      trueType: TSFunctionType[1597,1605]
        params: Identifier[1598,1599] name="c"
        returnType: TSTypeAnnotation[1601,1605]
          typeAnnotation: TSTypeReference[1604,1605]
            typeName: Identifier[1604,1605] name="d"
      falseType: TSTypeReference[1608,1609]
        typeName: Identifier[1608,1609] name="e"
  body[34]: TSTypeAliasDeclaration[1611,1651]
    id: Identifier[1616,1617] name="A"
    typeAnnotation: TSConditionalType[1620,1650]
      checkType: TSTypeReference[1620,1621]
        typeName: Identifier[1620,1621] name="a"
      extendsType: TSTypeReference[1630,1631]
        typeName: Identifier[1630,1631] name="b"
      trueType: TSFunctionType[1634,1646]
        params: Identifier[1635,1640] name="c" optional
          typeAnnotation: TSTypeAnnotation[1637,1640]
            typeAnnotation: TSTypeReference[1639,1640]
              typeName: Identifier[1639,1640] name="d"
        returnType: TSTypeAnnotation[1642,1646]
          typeAnnotation: TSTypeReference[1645,1646]
            typeName: Identifier[1645,1646] name="e"
      falseType: TSTypeReference[1649,1650]
        typeName: Identifier[1649,1650] name="f"
  body[35]: TSTypeAliasDeclaration[1652,1692]
    id: Identifier[1657,1658] name="A"
    typeAnnotation: TSConditionalType[1661,1691]
      checkType: TSTypeReference[1661,1662]
        typeName: Identifier[1661,1662] name="a"
      extendsType: TSTypeReference[1671,1672]
        typeName: Identifier[1671,1672] name="b"
      trueType: TSTypeLiteral[1675,1684]
        members: TSPropertySignature[1677,1682] optional
          key: Identifier[1677,1678] name="c"
          typeAnnotation: TSTypeAnnotation[1679,1682]
            typeAnnotation: TSTypeReference[1681,1682]
              typeName: Identifier[1681,1682] name="d"
      falseType: TSTupleType[1687,1691]
        elementTypes: TSOptionalType[1688,1690]
          typeAnnotation: TSTypeReference[1688,1689]
            typeName: Identifier[1688,1689] name="e"
  body[36]: TSTypeAliasDeclaration[1693,1734]
    id: Identifier[1698,1699] name="A"
    typeAnnotation: TSConditionalType[1702,1733]
      checkType: TSTypeReference[1702,1703]
        typeName: Identifier[1702,1703] name="a"
      extendsType: TSTypeReference[1712,1713]
        typeName: Identifier[1712,1713] name="b"
      trueType: TSFunctionType[1716,1723]
        returnType: TSTypeAnnotation[1719,1723]
          typeAnnotation: TSTypeReference[1722,1723]
            typeName: Identifier[1722,1723] name="c"
      falseType: TSFunctionType[1726,1733]
        returnType: TSTypeAnnotation[1729,1733]
          typeAnnotation: TSTypeReference[1732,1733]
            typeName: Identifier[1732,1733] name="d"
  body[37]: TSTypeAliasDeclaration[1735,1774]
    id: Identifier[1740,1741] name="A"
    typeAnnotation: TSConditionalType[1744,1773]
      checkType: TSTypeReference[1744,1745]
        typeName: Identifier[1744,1745] name="a"
      extendsType: TSTypeReference[1754,1755]
        typeName: Identifier[1754,1755] name="b"
      trueType: TSConstructorType[1758,1769]
        returnType: TSTypeAnnotation[1765,1769]
          typeAnnotation: TSTypeReference[1768,1769]
            typeName: Identifier[1768,1769] name="c"
      falseType: TSTypeReference[1772,1773]
        typeName: Identifier[1772,1773] name="d"
  body[38]: TSTypeAliasDeclaration[1775,1810]
    id: Identifier[1780,1781] name="A"
    typeAnnotation: TSConditionalType[1784,1809]
      checkType: TSTypeOperator[1784,1791] operator="keyof"
        typeAnnotation: TSTypeReference[1790,1791]
          typeName: Identifier[1790,1791] name="a"
      extendsType: TSTypeReference[1800,1801]
        typeName: Identifier[1800,1801] name="b"
      trueType: TSTypeReference[1804,1805]
        typeName: Identifier[1804,1805] name="c"
      falseType: TSTypeReference[1808,1809]
        typeName: Identifier[1808,1809] name="d"
  body[39]: TSTypeAliasDeclaration[1811,1856]
    id: Identifier[1816,1817] name="A"
    typeAnnotation: TSConditionalType[1820,1855]
      checkType: TSTypeReference[1820,1821]
        typeName: Identifier[1820,1821] name="a"
      extendsType: TSInferType[1830,1842]
        typeParameter: TSTypeParameter[1836,1842]
          name: Identifier[1836,1842] name="infer1"
      trueType: TSTypeReference[1845,1851]
        typeName: Identifier[1845,1851] name="infer1"
      falseType: TSTypeReference[1854,1855]
        typeName: Identifier[1854,1855] name="b"
  body[40]: TSTypeAliasDeclaration[1857,1908]
    id: Identifier[1862,1863] name="A"
    typeAnnotation: TSConditionalType[1866,1907]
      checkType: TSTypeReference[1866,1867]
        typeName: Identifier[1866,1867] name="a"
      extendsType: TSInferType[1876,1899]
        typeParameter: TSTypeParameter[1882,1899]
          name: Identifier[1882,1883] name="U"
          constraint: TSInferType[1892,1899]
            typeParameter: TSTypeParameter[1898,1899]
              name: Identifier[1898,1899] name="V"
      trueType: TSTypeReference[1902,1903]
        typeName: Identifier[1902,1903] name="U"
      falseType: TSTypeReference[1906,1907]
        typeName: Identifier[1906,1907] name="V"
  body[41]: VariableDeclaration[1909,1940] kind="let"
    declarations: VariableDeclarator[1913,1939]
      id: Identifier[1913,1935] name="a"
        typeAnnotation: TSTypeAnnotation[1914,1935]
          typeAnnotation: TSConditionalType[1916,1935]
            checkType: TSTypeReference[1916,1917]
              typeName: Identifier[1916,1917] name="b"
            extendsType: TSTypeReference[1926,1927]
              typeName: Identifier[1926,1927] name="c"
            trueType: TSTypeReference[1930,1931]
              typeName: Identifier[1930,1931] name="d"
            falseType: TSTypeReference[1934,1935]
              typeName: Identifier[1934,1935] name="e"
      init: Identifier[1938,1939] name="f"
  body[42]: BlockStatement[1941,1979]
    body: VariableDeclaration[1944,1977] kind="let"
      declarations: VariableDeclarator[1948,1976]
        id: Identifier[1948,1949] name="a"
        init: TSAsExpression[1952,1976]
          expression: Identifier[1952,1953] name="b"
          typeAnnotation: TSConditionalType[1957,1976]
            checkType: TSTypeReference[1957,1958]
              typeName: Identifier[1957,1958] name="c"
            extendsType: TSTypeReference[1967,1968]
              typeName: Identifier[1967,1968] name="d"
            trueType: TSTypeReference[1971,1972]
              typeName: Identifier[1971,1972] name="e"
            falseType: TSTypeReference[1975,1976]
              typeName: Identifier[1975,1976] name="f"
  body[43]: FunctionDeclaration[1980,2026]
    id: Identifier[1989,1990] name="f"
    typeParameters: TSTypeParameterDeclaration[1990,2021]
      params: TSTypeParameter[1991,2020]
        name: Identifier[1991,1992] name="T"
        constraint: TSConditionalType[2001,2020]
          checkType: TSTypeReference[2001,2002]
            typeName: Identifier[2001,2002] name="a"
          extendsType: TSTypeReference[2011,2012]
            typeName: Identifier[2011,2012] name="b"
          trueType: TSTypeReference[2015,2016]
            typeName: Identifier[2015,2016] name="c"
          falseType: TSTypeReference[2019,2020]
            typeName: Identifier[2019,2020] name="d"
    body: BlockStatement[2024,2026]
  body[44]: BlockStatement[2027,2068]
    body: FunctionDeclaration[2030,2066]
      id: Identifier[2039,2040] name="f"
      returnType: TSTypeAnnotation[2042,2063]
        typeAnnotation: TSConditionalType[2044,2063]
          checkType: TSTypeReference[2044,2045]
            typeName: Identifier[2044,2045] name="a"
          extendsType: TSTypeReference[2054,2055]
            typeName: Identifier[2054,2055] name="b"
          trueType: TSTypeReference[2058,2059]
            typeName: Identifier[2058,2059] name="c"
          falseType: TSTypeReference[2062,2063]
            typeName: Identifier[2062,2063] name="d"
      body: BlockStatement[2064,2066]
  body[45]: TSTypeAliasDeclaration[2069,2121]
    id: Identifier[2074,2075] name="A"
    typeAnnotation: TSTupleType[2078,2120]
      elementTypes[0]: TSConditionalType[2079,2098]
        checkType: TSTypeReference[2079,2080]
          typeName: Identifier[2079,2080] name="a"
        extendsType: TSTypeReference[2089,2090]
          typeName: Identifier[2089,2090] name="b"
        trueType: TSTypeReference[2093,2094]
          typeName: Identifier[2093,2094] name="c"
        falseType: TSTypeReference[2097,2098]
          typeName: Identifier[2097,2098] name="d"
      elementTypes[1]: TSConditionalType[2100,2119]
        checkType: TSTypeReference[2100,2101]
          typeName: Identifier[2100,2101] name="e"
        extendsType: TSTypeReference[2110,2111]
          typeName: Identifier[2110,2111] name="f"
        trueType: TSTypeReference[2114,2115]
          typeName: Identifier[2114,2115] name="g"
        falseType: TSTypeReference[2118,2119]
          typeName: Identifier[2118,2119] name="h"
  body[46]: TSTypeAliasDeclaration[2122,2154]
    id: Identifier[2127,2128] name="A"
    typeAnnotation: TSTypeReference[2131,2153]
      typeName: Identifier[2131,2132] name="a"
      typeArguments: TSTypeParameterInstantiation[2132,2153]
        params: TSConditionalType[2133,2152]
          checkType: TSTypeReference[2133,2134]
            typeName: Identifier[2133,2134] name="b"
          extendsType: TSTypeReference[2143,2144]
            typeName: Identifier[2143,2144] name="c"
          trueType: TSTypeReference[2147,2148]
            typeName: Identifier[2147,2148] name="d"
          falseType: TSTypeReference[2151,2152]
            typeName: Identifier[2151,2152] name="e"
```

## tokenizes: tokens

```
;[0,1] ;[30,31] ;[78,79] ;[126,127] ;[170,171] ;[210,211] ;[265,266] ;[315,316] ;[397,398] ;[464,465] ;[535,536] ;[582,583] ;[647,648] ;[703,704] ;[749,750] ;[797,798] ;[849,850] ;[905,906] ;[954,955] ;[1004,1005] ;[1054,1055] ;[1088,1089] ;[1138,1139] ;[1174,1175] ;[1230,1231] ;[1300,1301] ;[1336,1337] ;[1373,1374] ;[1407,1408] ;[1441,1442] ;[1476,1477] ;[1508,1509] ;[1540,1541] ;[1574,1575] ;[1611,1612] ;[1652,1653] ;[1693,1694] ;[1735,1736] ;[1775,1776] ;[1811,1812] ;[1857,1858] name[1909,1912] name[1913,1914] =[1936,1937] name[1938,1939] ;[1939,1940] {[1941,1942] name[1944,1947] name[1948,1949] =[1950,1951] name[1952,1953] ;[1976,1977] }[1978,1979] function[1980,1988] name[1989,1990] ([2021,2022] )[2022,2023] {[2024,2025] }[2025,2026] {[2027,2028] function[2030,2038] name[2039,2040] ([2040,2041] )[2041,2042] {[2064,2065] }[2065,2066] }[2067,2068] ;[2069,2070] ;[2122,2123] end=2155
```

## parses: tree

```
Program[0,2155] sourceType="module"
  body[0]: VariableDeclaration[1909,1940] kind="let"
    declarations: VariableDeclarator[1913,1939]
      id: Identifier[1913,1914] name="a"
      init: Identifier[1938,1939] name="f"
  body[1]: BlockStatement[1941,1979]
    body: VariableDeclaration[1944,1977] kind="let"
      declarations: VariableDeclarator[1948,1953]
        id: Identifier[1948,1949] name="a"
        init: Identifier[1952,1953] name="b"
  body[2]: FunctionDeclaration[1980,2026]
    id: Identifier[1989,1990] name="f"
    body: BlockStatement[2024,2026]
  body[3]: BlockStatement[2027,2068]
    body: FunctionDeclaration[2030,2066]
      id: Identifier[2039,2040] name="f"
      body: BlockStatement[2064,2066]
```

## prints {"mode":"beautify"}: code

```
let a = f;
{
  let a = b;
}
function f() {}
{
  function f() {}
}
```

## prints {"mode":"minify"}: code

```
let a=f;{let a=b}function f(){}{function f(){}}
```

## prints {"mode":"copy"}: code

```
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
let a                      = f;
{
	let a = b                       ;
}
function f                               () {}
{
	function f()                      {}
}
;                                                   
;                               

```

## prints {"typescript":true,"mode":"beautify"}: code

```
type A = a extends b ? c : d;
type A = a extends b ? c extends d ? e : f : g;
type A = a extends b ? c : d extends e ? f : g;
type A = a extends (infer U)[] ? U : never;
type A = a extends infer U ? U : never;
type A = a extends infer U extends string ? U : never;
type A = a extends [infer H, ...infer T] ? H : T;
type A = a extends [infer H extends string, ...infer T extends string[]]
  ? H
  : T;
type A = a extends (...args: infer P) => infer R ? [P, R] : never;
type A = a extends new (...args: infer P) => infer R ? [P, R] : never;
type A = a extends { b: infer U } ? U : never;
type A = a extends { b: infer U extends c ? d : e } ? U : never;
type A = a extends (infer U extends b ? c : d) ? e : f;
type A = a extends infer U extends b ? c : d;
type A = a extends infer U extends b ? c : d;
type A = a extends `${infer H}-${infer T}` ? H : T;
type A = a extends `${infer H extends number}` ? H : T;
type A = a extends Promise<infer U> ? U : never;
type A = a extends Map<infer K, infer V> ? K : V;
type A = a extends (b extends c ? d : e) ? f : g;
type A = (a extends b ? c : d)[];
type A = (a extends b ? c : d) extends e ? f : g;
type A = a extends () => b ? c : d;
type A = a extends (() => b extends c ? d : e) ? f : g;
type A = a extends (x: infer U extends string) => void ? U : never;
type A = a extends keyof b ? c : d;
type A = a extends typeof b ? c : d;
type A = a extends b | c ? d : e;
type A = a | b extends c ? d : e;
type A = a extends b["c"] ? d : e;
type A = a extends b[] ? d : e;
type A = a extends b ? c : d;
type A = a extends b ? c : d;
type A = a extends b ? (c) => d : e;
type A = a extends b ? (c?: d) => e : f;
type A = a extends b ? { c?: d } : [e?];
type A = a extends b ? () => c : () => d;
type A = a extends b ? new () => c : d;
type A = keyof a extends b ? c : d;
type A = a extends infer infer1 ? infer1 : b;
type A = a extends infer U extends infer V ? U : V;
let a: b extends c ? d : e = f;
{
  let a = b as c extends d ? e : f;
}
function f<T extends a extends b ? c : d>() {}
{
  function f(): a extends b ? c : d {}
}
type A = [a extends b ? c : d, e extends f ? g : h];
type A = a<b extends c ? d : e>;
```

## prints {"typescript":true,"mode":"minify"}: code

```
type A=a extends b?c:d;type A=a extends b?c extends d?e:f:g;type A=a extends b?c:d extends e?f:g;type A=a extends(infer U)[]?U:never;type A=a extends infer U?U:never;type A=a extends infer U extends string?U:never;type A=a extends[infer H,...infer T]?H:T;type A=a extends[infer H extends string,...infer T extends string[]]?H:T;type A=a extends(...args:infer P)=>infer R?[P,R]:never;type A=a extends new(...args:infer P)=>infer R?[P,R]:never;type A=a extends{b:infer U}?U:never;type A=a extends{b:infer U extends c?d:e}?U:never;type A=a extends(infer U extends b?c:d)?e:f;type A=a extends infer U extends b?c:d;type A=a extends infer U extends b?c:d;type A=a extends`${infer H}-${infer T}`?H:T;type A=a extends`${infer H extends number}`?H:T;type A=a extends Promise<infer U>?U:never;type A=a extends Map<infer K,infer V>?K:V;type A=a extends(b extends c?d:e)?f:g;type A=(a extends b?c:d)[];type A=(a extends b?c:d)extends e?f:g;type A=a extends()=>b?c:d;type A=a extends(()=>b extends c?d:e)?f:g;type A=a extends(x:infer U extends string)=>void?U:never;type A=a extends keyof b?c:d;type A=a extends typeof b?c:d;type A=a extends b|c?d:e;type A=a|b extends c?d:e;type A=a extends b["c"]?d:e;type A=a extends b[]?d:e;type A=a extends b?c:d;type A=a extends b?c:d;type A=a extends b?(c)=>d:e;type A=a extends b?(c?:d)=>e:f;type A=a extends b?{c?:d}:[e?];type A=a extends b?()=>c:()=>d;type A=a extends b?new()=>c:d;type A=keyof a extends b?c:d;type A=a extends infer infer1?infer1:b;type A=a extends infer U extends infer V?U:V;let a:b extends c?d:e=f;{let a=b as c extends d?e:f}function f<T extends a extends b?c:d>(){}{function f():a extends b?c:d{}}type A=[a extends b?c:d,e extends f?g:h];type A=a<b extends c?d:e>;
```
