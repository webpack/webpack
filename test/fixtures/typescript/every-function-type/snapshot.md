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
;                          
;                                                                    
;                                                   
let a             = () => {};
{
	let a            , b             ;
}
{
	let a = (b         )            => e;
}
{
	let a = ()           => d;
}
{
	let a = ()             => d;
}
;                          
;                               // d;
;                 
;                   
;         
         
           
                       
          

```

## writes TypeScript's nodes: tree

```
Program[0,1721] sourceType="module"
  body[0]: TSTypeAliasDeclaration[0,20]
    id: Identifier[5,6] name="A"
    typeAnnotation: TSFunctionType[9,19]
      returnType: TSTypeAnnotation[12,19]
        typeAnnotation: TSVoidKeyword[15,19]
  body[1]: TSTypeAliasDeclaration[21,39]
    id: Identifier[26,27] name="A"
    typeAnnotation: TSFunctionType[30,38]
      params: Identifier[31,32] name="a"
      returnType: TSTypeAnnotation[34,38]
        typeAnnotation: TSTypeReference[37,38]
          typeName: Identifier[37,38] name="b"
  body[2]: TSTypeAliasDeclaration[40,79]
    id: Identifier[45,46] name="A"
    typeAnnotation: TSFunctionType[49,78]
      params[0]: Identifier[50,54] name="a"
        typeAnnotation: TSTypeAnnotation[51,54]
          typeAnnotation: TSTypeReference[53,54]
            typeName: Identifier[53,54] name="b"
      params[1]: Identifier[56,61] name="c" optional
        typeAnnotation: TSTypeAnnotation[58,61]
          typeAnnotation: TSTypeReference[60,61]
            typeName: Identifier[60,61] name="d"
      params[2]: RestElement[63,72]
        argument: Identifier[66,67] name="e"
        typeAnnotation: TSTypeAnnotation[67,72]
          typeAnnotation: TSArrayType[69,72]
            elementType: TSTypeReference[69,70]
              typeName: Identifier[69,70] name="f"
      returnType: TSTypeAnnotation[74,78]
        typeAnnotation: TSTypeReference[77,78]
          typeName: Identifier[77,78] name="g"
  body[3]: TSTypeAliasDeclaration[80,110]
    id: Identifier[85,86] name="A"
    typeAnnotation: TSFunctionType[89,109]
      params[0]: Identifier[90,97] name="this"
        typeAnnotation: TSTypeAnnotation[94,97]
          typeAnnotation: TSTypeReference[96,97]
            typeName: Identifier[96,97] name="B"
      params[1]: Identifier[99,103] name="a"
        typeAnnotation: TSTypeAnnotation[100,103]
          typeAnnotation: TSTypeReference[102,103]
            typeName: Identifier[102,103] name="c"
      returnType: TSTypeAnnotation[105,109]
        typeAnnotation: TSTypeReference[108,109]
          typeName: Identifier[108,109] name="d"
  body[4]: TSTypeAliasDeclaration[111,135]
    id: Identifier[116,117] name="A"
    typeAnnotation: TSFunctionType[120,134]
      typeParameters: TSTypeParameterDeclaration[120,123]
        params: TSTypeParameter[121,122]
          name: Identifier[121,122] name="T"
      params: Identifier[124,128] name="a"
        typeAnnotation: TSTypeAnnotation[125,128]
          typeAnnotation: TSTypeReference[127,128]
            typeName: Identifier[127,128] name="T"
      returnType: TSTypeAnnotation[130,134]
        typeAnnotation: TSTypeReference[133,134]
          typeName: Identifier[133,134] name="T"
  body[5]: TSTypeAliasDeclaration[136,177]
    id: Identifier[141,142] name="A"
    typeAnnotation: TSFunctionType[145,176]
      typeParameters: TSTypeParameterDeclaration[145,169]
        params[0]: TSTypeParameter[146,161]
          name: Identifier[146,147] name="T"
          constraint: TSTypeReference[156,157]
            typeName: Identifier[156,157] name="U"
          default: TSTypeReference[160,161]
            typeName: Identifier[160,161] name="V"
        params[1]: TSTypeParameter[163,168]
          name: Identifier[163,164] name="W"
          default: TSTypeReference[167,168]
            typeName: Identifier[167,168] name="X"
      returnType: TSTypeAnnotation[172,176]
        typeAnnotation: TSTypeReference[175,176]
          typeName: Identifier[175,176] name="T"
  body[6]: TSTypeAliasDeclaration[178,208]
    id: Identifier[183,184] name="A"
    typeAnnotation: TSFunctionType[187,207]
      typeParameters: TSTypeParameterDeclaration[187,196]
        params: TSTypeParameter[188,195] const
          name: Identifier[194,195] name="T"
      params: Identifier[197,201] name="a"
        typeAnnotation: TSTypeAnnotation[198,201]
          typeAnnotation: TSTypeReference[200,201]
            typeName: Identifier[200,201] name="T"
      returnType: TSTypeAnnotation[203,207]
        typeAnnotation: TSTypeReference[206,207]
          typeName: Identifier[206,207] name="T"
  body[7]: TSTypeAliasDeclaration[209,230]
    id: Identifier[214,215] name="A"
    typeAnnotation: TSConstructorType[218,229]
      returnType: TSTypeAnnotation[225,229]
        typeAnnotation: TSTypeReference[228,229]
          typeName: Identifier[228,229] name="B"
  body[8]: TSTypeAliasDeclaration[231,262]
    id: Identifier[236,237] name="A"
    typeAnnotation: TSConstructorType[240,261]
      typeParameters: TSTypeParameterDeclaration[244,247]
        params: TSTypeParameter[245,246]
          name: Identifier[245,246] name="T"
      params: Identifier[248,252] name="a"
        typeAnnotation: TSTypeAnnotation[249,252]
          typeAnnotation: TSTypeReference[251,252]
            typeName: Identifier[251,252] name="T"
      returnType: TSTypeAnnotation[254,261]
        typeAnnotation: TSTypeReference[257,261]
          typeName: Identifier[257,258] name="B"
          typeArguments: TSTypeParameterInstantiation[258,261]
            params: TSTypeReference[259,260]
              typeName: Identifier[259,260] name="T"
  body[9]: TSTypeAliasDeclaration[263,293]
    id: Identifier[268,269] name="A"
    typeAnnotation: TSConstructorType[272,292] abstract
      returnType: TSTypeAnnotation[288,292]
        typeAnnotation: TSTypeReference[291,292]
          typeName: Identifier[291,292] name="B"
  body[10]: TSTypeAliasDeclaration[294,327]
    id: Identifier[299,300] name="A"
    typeAnnotation: TSConstructorType[303,326] abstract
      typeParameters: TSTypeParameterDeclaration[316,319]
        params: TSTypeParameter[317,318]
          name: Identifier[317,318] name="T"
      returnType: TSTypeAnnotation[322,326]
        typeAnnotation: TSTypeReference[325,326]
          typeName: Identifier[325,326] name="B"
  body[11]: TSTypeAliasDeclaration[328,359]
    id: Identifier[333,334] name="A"
    typeAnnotation: TSFunctionType[337,358]
      params: ObjectPattern[338,352]
        properties[0]: Property[340,341] shorthand kind="init"
          key: Identifier[340,341] name="a"
          value: Identifier[340,341] name="a"
        properties[1]: Property[343,347] kind="init"
          key: Identifier[343,344] name="b"
          value: Identifier[346,347] name="c"
        typeAnnotation: TSTypeAnnotation[349,352]
          typeAnnotation: TSTypeReference[351,352]
            typeName: Identifier[351,352] name="D"
      returnType: TSTypeAnnotation[354,358]
        typeAnnotation: TSTypeReference[357,358]
          typeName: Identifier[357,358] name="e"
  body[12]: TSTypeAliasDeclaration[360,388]
    id: Identifier[365,366] name="A"
    typeAnnotation: TSFunctionType[369,387]
      params: ArrayPattern[370,381]
        elements[0]: Identifier[371,372] name="a"
        elements[1]: null
        elements[2]: Identifier[376,377] name="b"
        typeAnnotation: TSTypeAnnotation[378,381]
          typeAnnotation: TSTypeReference[380,381]
            typeName: Identifier[380,381] name="D"
      returnType: TSTypeAnnotation[383,387]
        typeAnnotation: TSTypeReference[386,387]
          typeName: Identifier[386,387] name="e"
  body[13]: TSTypeAliasDeclaration[389,434]
    id: Identifier[394,395] name="A"
    typeAnnotation: TSFunctionType[398,433]
      params[0]: ObjectPattern[399,413]
        properties[0]: Property[401,402] shorthand kind="init"
          key: Identifier[401,402] name="a"
          value: Identifier[401,402] name="a"
        properties[1]: RestElement[404,408]
          argument: Identifier[407,408] name="b"
        typeAnnotation: TSTypeAnnotation[410,413]
          typeAnnotation: TSTypeReference[412,413]
            typeName: Identifier[412,413] name="D"
      params[1]: ArrayPattern[415,427]
        elements[0]: Identifier[416,417] name="c"
        elements[1]: RestElement[419,423]
          argument: Identifier[422,423] name="d"
        typeAnnotation: TSTypeAnnotation[424,427]
          typeAnnotation: TSTypeReference[426,427]
            typeName: Identifier[426,427] name="E"
      returnType: TSTypeAnnotation[429,433]
        typeAnnotation: TSTypeReference[432,433]
          typeName: Identifier[432,433] name="e"
  body[14]: TSTypeAliasDeclaration[435,454]
    id: Identifier[440,441] name="A"
    typeAnnotation: TSFunctionType[444,453]
      params: ObjectPattern[445,447]
      returnType: TSTypeAnnotation[449,453]
        typeAnnotation: TSTypeReference[452,453]
          typeName: Identifier[452,453] name="e"
  body[15]: TSTypeAliasDeclaration[455,474]
    id: Identifier[460,461] name="A"
    typeAnnotation: TSFunctionType[464,473]
      params: ArrayPattern[465,467]
      returnType: TSTypeAnnotation[469,473]
        typeAnnotation: TSTypeReference[472,473]
          typeName: Identifier[472,473] name="e"
  body[16]: TSTypeAliasDeclaration[475,498]
    id: Identifier[480,481] name="A"
    typeAnnotation: TSFunctionType[484,497]
      returnType: TSTypeAnnotation[487,497]
        typeAnnotation: TSFunctionType[490,497]
          returnType: TSTypeAnnotation[493,497]
            typeAnnotation: TSTypeReference[496,497]
              typeName: Identifier[496,497] name="a"
  body[17]: TSTypeAliasDeclaration[499,520]
    id: Identifier[504,505] name="A"
    typeAnnotation: TSFunctionType[508,519]
      returnType: TSTypeAnnotation[511,519]
        typeAnnotation: TSUnionType[514,519]
          types[0]: TSTypeReference[514,515]
            typeName: Identifier[514,515] name="a"
          types[1]: TSTypeReference[518,519]
            typeName: Identifier[518,519] name="b"
  body[18]: TSTypeAliasDeclaration[521,544]
    id: Identifier[526,527] name="A"
    typeAnnotation: TSUnionType[530,543]
      types[0]: TSFunctionType[531,538]
        returnType: TSTypeAnnotation[534,538]
          typeAnnotation: TSTypeReference[537,538]
            typeName: Identifier[537,538] name="a"
      types[1]: TSTypeReference[542,543]
        typeName: Identifier[542,543] name="b"
  body[19]: TSTypeAliasDeclaration[545,568]
    id: Identifier[550,551] name="A"
    typeAnnotation: TSUnionType[554,567]
      types[0]: TSTypeReference[554,555]
        typeName: Identifier[554,555] name="a"
      types[1]: TSFunctionType[559,566]
        returnType: TSTypeAnnotation[562,566]
          typeAnnotation: TSTypeReference[565,566]
            typeName: Identifier[565,566] name="b"
  body[20]: TSTypeAliasDeclaration[569,600]
    id: Identifier[574,575] name="A"
    typeAnnotation: TSFunctionType[578,599]
      params: Identifier[579,593] name="a"
        typeAnnotation: TSTypeAnnotation[580,593]
          typeAnnotation: TSFunctionType[582,593]
            params: Identifier[583,587] name="b"
              typeAnnotation: TSTypeAnnotation[584,587]
                typeAnnotation: TSTypeReference[586,587]
                  typeName: Identifier[586,587] name="c"
            returnType: TSTypeAnnotation[589,593]
              typeAnnotation: TSTypeReference[592,593]
                typeName: Identifier[592,593] name="d"
      returnType: TSTypeAnnotation[595,599]
        typeAnnotation: TSTypeReference[598,599]
          typeName: Identifier[598,599] name="e"
  body[21]: TSTypeAliasDeclaration[601,622]
    id: Identifier[606,607] name="A"
    typeAnnotation: TSFunctionType[610,621]
      params[0]: Identifier[611,612] name="a"
      params[1]: Identifier[614,615] name="b"
      returnType: TSTypeAnnotation[617,621]
        typeAnnotation: TSTypeReference[620,621]
          typeName: Identifier[620,621] name="c"
  body[22]: TSTypeAliasDeclaration[623,642]
    id: Identifier[628,629] name="A"
    typeAnnotation: TSFunctionType[632,641]
      params: Identifier[633,634] name="a"
      returnType: TSTypeAnnotation[637,641]
        typeAnnotation: TSTypeReference[640,641]
          typeName: Identifier[640,641] name="c"
  body[23]: TSTypeAliasDeclaration[643,665]
    id: Identifier[648,649] name="A"
    typeAnnotation: TSFunctionType[652,664]
      params: Identifier[653,657] name="a"
        typeAnnotation: TSTypeAnnotation[654,657]
          typeAnnotation: TSTypeReference[656,657]
            typeName: Identifier[656,657] name="b"
      returnType: TSTypeAnnotation[660,664]
        typeAnnotation: TSTypeReference[663,664]
          typeName: Identifier[663,664] name="c"
  body[24]: TSTypeAliasDeclaration[666,685]
    id: Identifier[671,672] name="A"
    typeAnnotation: TSFunctionType[675,684]
      params: Identifier[676,678] name="a" optional
      returnType: TSTypeAnnotation[680,684]
        typeAnnotation: TSTypeReference[683,684]
          typeName: Identifier[683,684] name="c"
  body[25]: TSTypeAliasDeclaration[686,707]
    id: Identifier[691,692] name="A"
    typeAnnotation: TSFunctionType[695,706]
      params: RestElement[696,700]
        argument: Identifier[699,700] name="a"
      returnType: TSTypeAnnotation[702,706]
        typeAnnotation: TSTypeReference[705,706]
          typeName: Identifier[705,706] name="c"
  body[26]: TSTypeAliasDeclaration[708,744]
    id: Identifier[713,714] name="A"
    typeAnnotation: TSFunctionType[717,743]
      params: Identifier[718,727] name="a"
        typeAnnotation: TSTypeAnnotation[719,727]
          typeAnnotation: TSStringKeyword[721,727]
      returnType: TSTypeAnnotation[729,743]
        typeAnnotation: TSTypePredicate[732,743]
          parameterName: Identifier[732,733] name="a"
          typeAnnotation: TSTypeAnnotation[737,743]
            typeAnnotation: TSStringKeyword[737,743]
  body[27]: TSTypeAliasDeclaration[745,789]
    id: Identifier[750,751] name="A"
    typeAnnotation: TSFunctionType[754,788]
      params: Identifier[755,764] name="a"
        typeAnnotation: TSTypeAnnotation[756,764]
          typeAnnotation: TSStringKeyword[758,764]
      returnType: TSTypeAnnotation[766,788]
        typeAnnotation: TSTypePredicate[769,788] asserts
          parameterName: Identifier[777,778] name="a"
          typeAnnotation: TSTypeAnnotation[782,788]
            typeAnnotation: TSStringKeyword[782,788]
  body[28]: TSTypeAliasDeclaration[790,824]
    id: Identifier[795,796] name="A"
    typeAnnotation: TSFunctionType[799,823]
      params: Identifier[800,809] name="a"
        typeAnnotation: TSTypeAnnotation[801,809]
          typeAnnotation: TSStringKeyword[803,809]
      returnType: TSTypeAnnotation[811,823]
        typeAnnotation: TSTypePredicate[814,823] asserts
          parameterName: Identifier[822,823] name="a"
  body[29]: TSTypeAliasDeclaration[825,857]
    id: Identifier[830,831] name="A"
    typeAnnotation: TSFunctionType[834,856]
      params: Identifier[835,842] name="this"
        typeAnnotation: TSTypeAnnotation[839,842]
          typeAnnotation: TSTypeReference[841,842]
            typeName: Identifier[841,842] name="B"
      returnType: TSTypeAnnotation[844,856]
        typeAnnotation: TSTypePredicate[847,856]
          parameterName: TSThisType[847,851]
          typeAnnotation: TSTypeAnnotation[855,856]
            typeAnnotation: TSTypeReference[855,856]
              typeName: Identifier[855,856] name="C"
  body[30]: TSTypeAliasDeclaration[858,893]
    id: Identifier[863,864] name="A"
    typeAnnotation: TSFunctionType[867,892]
      params: Identifier[868,875] name="this"
        typeAnnotation: TSTypeAnnotation[872,875]
          typeAnnotation: TSTypeReference[874,875]
            typeName: Identifier[874,875] name="B"
      returnType: TSTypeAnnotation[877,892]
        typeAnnotation: TSTypePredicate[880,892] asserts
          parameterName: TSThisType[888,892]
  body[31]: TSTypeAliasDeclaration[894,934]
    id: Identifier[899,900] name="A"
    typeAnnotation: TSFunctionType[903,933]
      params: Identifier[904,911] name="this"
        typeAnnotation: TSTypeAnnotation[908,911]
          typeAnnotation: TSTypeReference[910,911]
            typeName: Identifier[910,911] name="B"
      returnType: TSTypeAnnotation[913,933]
        typeAnnotation: TSTypePredicate[916,933] asserts
          parameterName: TSThisType[924,928]
          typeAnnotation: TSTypeAnnotation[932,933]
            typeAnnotation: TSTypeReference[932,933]
              typeName: Identifier[932,933] name="C"
  body[32]: TSTypeAliasDeclaration[935,981]
    id: Identifier[940,941] name="A"
    typeAnnotation: TSFunctionType[944,980]
      params: Identifier[945,960] name="asserts"
        typeAnnotation: TSTypeAnnotation[952,960]
          typeAnnotation: TSStringKeyword[954,960]
      returnType: TSTypeAnnotation[962,980]
        typeAnnotation: TSTypePredicate[965,980] asserts
          parameterName: Identifier[973,980] name="asserts"
  body[33]: TSTypeAliasDeclaration[982,1020]
    id: Identifier[987,988] name="A"
    typeAnnotation: TSFunctionType[991,1019]
      params: Identifier[992,1002] name="is"
        typeAnnotation: TSTypeAnnotation[994,1002]
          typeAnnotation: TSStringKeyword[996,1002]
      returnType: TSTypeAnnotation[1004,1019]
        typeAnnotation: TSTypePredicate[1007,1019]
          parameterName: Identifier[1007,1009] name="is"
          typeAnnotation: TSTypeAnnotation[1013,1019]
            typeAnnotation: TSStringKeyword[1013,1019]
  body[34]: TSTypeAliasDeclaration[1021,1045]
    id: Identifier[1026,1027] name="A"
    typeAnnotation: TSFunctionType[1030,1044]
      params: Identifier[1031,1032] name="a"
      returnType: TSTypeAnnotation[1034,1044]
        typeAnnotation: TSTypeReference[1037,1044]
          typeName: Identifier[1037,1044] name="asserts"
  body[35]: TSTypeAliasDeclaration[1046,1070]
    id: Identifier[1051,1052] name="A"
    typeAnnotation: TSFunctionType[1055,1069]
      returnType: TSTypeAnnotation[1058,1069]
        typeAnnotation: TSTypeQuery[1061,1069]
          exprName: Identifier[1068,1069] name="a"
  body[36]: TSTypeAliasDeclaration[1071,1094]
    id: Identifier[1076,1077] name="A"
    typeAnnotation: TSFunctionType[1080,1093]
      returnType: TSTypeAnnotation[1083,1093]
        typeAnnotation: TSTypeOperator[1086,1093] operator="keyof"
          typeAnnotation: TSTypeReference[1092,1093]
            typeName: Identifier[1092,1093] name="B"
  body[37]: TSTypeAliasDeclaration[1095,1130]
    id: Identifier[1100,1101] name="A"
    typeAnnotation: TSFunctionType[1104,1129]
      returnType: TSTypeAnnotation[1107,1129]
        typeAnnotation: TSConditionalType[1110,1129]
          checkType: TSTypeReference[1110,1111]
            typeName: Identifier[1110,1111] name="a"
          extendsType: TSTypeReference[1120,1121]
            typeName: Identifier[1120,1121] name="b"
          trueType: TSTypeReference[1124,1125]
            typeName: Identifier[1124,1125] name="c"
          falseType: TSTypeReference[1128,1129]
            typeName: Identifier[1128,1129] name="d"
  body[38]: TSTypeAliasDeclaration[1131,1170]
    id: Identifier[1136,1137] name="A"
    typeAnnotation: TSFunctionType[1140,1169]
      params: Identifier[1141,1163] name="a"
        typeAnnotation: TSTypeAnnotation[1142,1163]
          typeAnnotation: TSConditionalType[1144,1163]
            checkType: TSTypeReference[1144,1145]
              typeName: Identifier[1144,1145] name="b"
            extendsType: TSTypeReference[1154,1155]
              typeName: Identifier[1154,1155] name="c"
            trueType: TSTypeReference[1158,1159]
              typeName: Identifier[1158,1159] name="d"
            falseType: TSTypeReference[1162,1163]
              typeName: Identifier[1162,1163] name="e"
      returnType: TSTypeAnnotation[1165,1169]
        typeAnnotation: TSTypeReference[1168,1169]
          typeName: Identifier[1168,1169] name="f"
  body[39]: TSTypeAliasDeclaration[1171,1196]
    id: Identifier[1176,1177] name="A"
    typeAnnotation: TSArrayType[1180,1195]
      elementType: TSConstructorType[1181,1192]
        returnType: TSTypeAnnotation[1188,1192]
          typeAnnotation: TSTypeReference[1191,1192]
            typeName: Identifier[1191,1192] name="B"
  body[40]: TSTypeAliasDeclaration[1197,1216]
    id: Identifier[1202,1203] name="A"
    typeAnnotation: TSFunctionType[1206,1215]
      returnType: TSTypeAnnotation[1209,1215]
        typeAnnotation: TSArrayType[1212,1215]
          elementType: TSTypeReference[1212,1213]
            typeName: Identifier[1212,1213] name="B"
  body[41]: TSTypeAliasDeclaration[1217,1244]
    id: Identifier[1222,1223] name="A"
    typeAnnotation: TSFunctionType[1226,1243]
      params: Identifier[1227,1237] name="a"
        typeAnnotation: TSTypeAnnotation[1228,1237]
          typeAnnotation: TSUnionType[1230,1237]
            types[0]: TSLiteralType[1230,1233]
              literal: Literal[1230,1233] value="a" raw="\"a\""
            types[1]: TSLiteralType[1236,1237]
              literal: Literal[1236,1237] value=1 raw="1"
      returnType: TSTypeAnnotation[1239,1243]
        typeAnnotation: TSLiteralType[1242,1243]
          literal: Literal[1242,1243] value=1 raw="1"
  body[42]: TSTypeAliasDeclaration[1245,1314]
    id: Identifier[1250,1251] name="A"
    typeAnnotation: TSFunctionType[1254,1313]
      params[0]: Identifier[1255,1261] name="get"
        typeAnnotation: TSTypeAnnotation[1258,1261]
          typeAnnotation: TSTypeReference[1260,1261]
            typeName: Identifier[1260,1261] name="a"
      params[1]: Identifier[1263,1269] name="set"
        typeAnnotation: TSTypeAnnotation[1266,1269]
          typeAnnotation: TSTypeReference[1268,1269]
            typeName: Identifier[1268,1269] name="b"
      params[2]: Identifier[1271,1282] name="readonly"
        typeAnnotation: TSTypeAnnotation[1279,1282]
          typeAnnotation: TSTypeReference[1281,1282]
            typeName: Identifier[1281,1282] name="c"
      params[3]: Identifier[1284,1295] name="abstract"
        typeAnnotation: TSTypeAnnotation[1292,1295]
          typeAnnotation: TSTypeReference[1294,1295]
            typeName: Identifier[1294,1295] name="d"
      params[4]: Identifier[1297,1307] name="declare"
        typeAnnotation: TSTypeAnnotation[1304,1307]
          typeAnnotation: TSTypeReference[1306,1307]
            typeName: Identifier[1306,1307] name="e"
      returnType: TSTypeAnnotation[1309,1313]
        typeAnnotation: TSTypeReference[1312,1313]
          typeName: Identifier[1312,1313] name="f"
  body[43]: TSTypeAliasDeclaration[1315,1367]
    id: Identifier[1320,1321] name="A"
    typeAnnotation: TSFunctionType[1324,1366]
      params[0]: Identifier[1325,1332] name="type"
        typeAnnotation: TSTypeAnnotation[1329,1332]
          typeAnnotation: TSTypeReference[1331,1332]
            typeName: Identifier[1331,1332] name="a"
      params[1]: Identifier[1334,1339] name="of"
        typeAnnotation: TSTypeAnnotation[1336,1339]
          typeAnnotation: TSTypeReference[1338,1339]
            typeName: Identifier[1338,1339] name="b"
      params[2]: Identifier[1341,1346] name="as"
        typeAnnotation: TSTypeAnnotation[1343,1346]
          typeAnnotation: TSTypeReference[1345,1346]
            typeName: Identifier[1345,1346] name="c"
      params[3]: Identifier[1348,1360] name="satisfies"
        typeAnnotation: TSTypeAnnotation[1357,1360]
          typeAnnotation: TSTypeReference[1359,1360]
            typeName: Identifier[1359,1360] name="d"
      returnType: TSTypeAnnotation[1362,1366]
        typeAnnotation: TSTypeReference[1365,1366]
          typeName: Identifier[1365,1366] name="f"
  body[44]: VariableDeclaration[1368,1397] kind="let"
    declarations: VariableDeclarator[1372,1396]
      id: Identifier[1372,1385] name="a"
        typeAnnotation: TSTypeAnnotation[1373,1385]
          typeAnnotation: TSFunctionType[1375,1385]
            returnType: TSTypeAnnotation[1378,1385]
              typeAnnotation: TSVoidKeyword[1381,1385]
      init: ArrowFunctionExpression[1388,1396]
        body: BlockStatement[1394,1396]
  body[45]: BlockStatement[1398,1437]
    body: VariableDeclaration[1401,1435] kind="let"
      declarations[0]: VariableDeclarator[1405,1418]
        id: Identifier[1405,1418] name="a"
          typeAnnotation: TSTypeAnnotation[1406,1418]
            typeAnnotation: TSFunctionType[1408,1418]
              returnType: TSTypeAnnotation[1411,1418]
                typeAnnotation: TSVoidKeyword[1414,1418]
      declarations[1]: VariableDeclarator[1420,1434]
        id: Identifier[1420,1434] name="b"
          typeAnnotation: TSTypeAnnotation[1421,1434]
            typeAnnotation: TSConstructorType[1423,1434]
              returnType: TSTypeAnnotation[1430,1434]
                typeAnnotation: TSTypeReference[1433,1434]
                  typeName: Identifier[1433,1434] name="c"
  body[46]: BlockStatement[1438,1480]
    body: VariableDeclaration[1441,1478] kind="let"
      declarations: VariableDeclarator[1445,1477]
        id: Identifier[1445,1446] name="a"
        init: ArrowFunctionExpression[1449,1477] expression
          params: Identifier[1450,1460] name="b"
            typeAnnotation: TSTypeAnnotation[1451,1460]
              typeAnnotation: TSFunctionType[1453,1460]
                returnType: TSTypeAnnotation[1456,1460]
                  typeAnnotation: TSTypeReference[1459,1460]
                    typeName: Identifier[1459,1460] name="c"
          returnType: TSTypeAnnotation[1461,1472]
            typeAnnotation: TSFunctionType[1464,1471]
              returnType: TSTypeAnnotation[1467,1471]
                typeAnnotation: TSTypeReference[1470,1471]
                  typeName: Identifier[1470,1471] name="d"
          body: Identifier[1476,1477] name="e"
  body[47]: BlockStatement[1481,1512]
    body: VariableDeclaration[1484,1510] kind="let"
      declarations: VariableDeclarator[1488,1509]
        id: Identifier[1488,1489] name="a"
        init: ArrowFunctionExpression[1492,1509] expression
          returnType: TSTypeAnnotation[1494,1504]
            typeAnnotation: TSFunctionType[1496,1504]
              params: Identifier[1497,1498] name="b"
              returnType: TSTypeAnnotation[1500,1504]
                typeAnnotation: TSTypeReference[1503,1504]
                  typeName: Identifier[1503,1504] name="c"
          body: Identifier[1508,1509] name="d"
  body[48]: BlockStatement[1513,1546]
    body: VariableDeclaration[1516,1544] kind="let"
      declarations: VariableDeclarator[1520,1543]
        id: Identifier[1520,1521] name="a"
        init: ArrowFunctionExpression[1524,1543] expression
          returnType: TSTypeAnnotation[1526,1538]
            typeAnnotation: TSFunctionType[1529,1537]
              params: Identifier[1530,1531] name="b"
              returnType: TSTypeAnnotation[1533,1537]
                typeAnnotation: TSTypeReference[1536,1537]
                  typeName: Identifier[1536,1537] name="c"
          body: Identifier[1542,1543] name="d"
  body[49]: TSTypeAliasDeclaration[1547,1574]
    id: Identifier[1552,1553] name="A"
    typeAnnotation: TSFunctionType[1556,1573]
      returnType: TSTypeAnnotation[1566,1573]
        typeAnnotation: TSVoidKeyword[1569,1573]
  body[50]: TSTypeAliasDeclaration[1575,1606]
    id: Identifier[1580,1581] name="A"
    typeAnnotation: TSFunctionType[1584,1606]
      params: Identifier[1585,1589] name="a"
        typeAnnotation: TSTypeAnnotation[1586,1589]
          typeAnnotation: TSTypeReference[1588,1589]
            typeName: Identifier[1588,1589] name="b"
      returnType: TSTypeAnnotation[1599,1606]
        typeAnnotation: TSVoidKeyword[1602,1606]
  body[51]: TSTypeAliasDeclaration[1613,1631]
    id: Identifier[1618,1619] name="A"
    typeAnnotation: TSTypeReference[1622,1630]
      typeName: Identifier[1622,1630] name="abstract"
  body[52]: TSTypeAliasDeclaration[1632,1652]
    id: Identifier[1637,1638] name="A"
    typeAnnotation: TSTypeReference[1641,1651]
      typeName: TSQualifiedName[1641,1651]
        left: Identifier[1641,1649] name="abstract"
        right: Identifier[1650,1651] name="b"
  body[53]: TSTypeAliasDeclaration[1653,1720]
    id: Identifier[1658,1659] name="A"
    typeAnnotation: TSFunctionType[1662,1719]
      params[0]: Identifier[1675,1684] name="a"
        typeAnnotation: TSTypeAnnotation[1676,1684]
          typeAnnotation: TSStringKeyword[1678,1684]
      params[1]: Identifier[1700,1709] name="b"
        typeAnnotation: TSTypeAnnotation[1701,1709]
          typeAnnotation: TSNumberKeyword[1703,1709]
      returnType: TSTypeAnnotation[1712,1719]
        typeAnnotation: TSVoidKeyword[1715,1719]
```

## tokenizes: tokens

```
;[0,1] ;[21,22] ;[40,41] ;[80,81] ;[111,112] ;[136,137] ;[178,179] ;[209,210] ;[231,232] ;[263,264] ;[294,295] ;[328,329] ;[360,361] ;[389,390] ;[435,436] ;[455,456] ;[475,476] ;[499,500] ;[521,522] ;[545,546] ;[569,570] ;[601,602] ;[623,624] ;[643,644] ;[666,667] ;[686,687] ;[708,709] ;[745,746] ;[790,791] ;[825,826] ;[858,859] ;[894,895] ;[935,936] ;[982,983] ;[1021,1022] ;[1046,1047] ;[1071,1072] ;[1095,1096] ;[1131,1132] ;[1171,1172] ;[1197,1198] ;[1217,1218] ;[1245,1246] ;[1315,1316] name[1368,1371] name[1372,1373] =[1386,1387] ([1388,1389] )[1389,1390] =>[1391,1393] {[1394,1395] }[1395,1396] ;[1396,1397] {[1398,1399] name[1401,1404] name[1405,1406] ,[1418,1419] name[1420,1421] ;[1434,1435] }[1436,1437] {[1438,1439] name[1441,1444] name[1445,1446] =[1447,1448] ([1449,1450] name[1450,1451] )[1460,1461] =>[1473,1475] name[1476,1477] ;[1477,1478] }[1479,1480] {[1481,1482] name[1484,1487] name[1488,1489] =[1490,1491] ([1492,1493] )[1493,1494] =>[1505,1507] name[1508,1509] ;[1509,1510] }[1511,1512] {[1513,1514] name[1516,1519] name[1520,1521] =[1522,1523] ([1524,1525] )[1525,1526] =>[1539,1541] name[1542,1543] ;[1543,1544] }[1545,1546] ;[1547,1548] ;[1575,1576] comment[1607,1612|1609,1612|1607,1609]// ;[1613,1614] ;[1632,1633] ;[1653,1654] end=1721
```

## parses: tree

```
Program[0,1721] sourceType="module"
  body[0]: VariableDeclaration[1368,1397] kind="let"
    declarations: VariableDeclarator[1372,1396]
      id: Identifier[1372,1373] name="a"
      init: ArrowFunctionExpression[1388,1396]
        body: BlockStatement[1394,1396]
  body[1]: BlockStatement[1398,1437]
    body: VariableDeclaration[1401,1435] kind="let"
      declarations[0]: VariableDeclarator[1405,1406]
        id: Identifier[1405,1406] name="a"
      declarations[1]: VariableDeclarator[1420,1421]
        id: Identifier[1420,1421] name="b"
  body[2]: BlockStatement[1438,1480]
    body: VariableDeclaration[1441,1478] kind="let"
      declarations: VariableDeclarator[1445,1477]
        id: Identifier[1445,1446] name="a"
        init: ArrowFunctionExpression[1449,1477] expression
          params: Identifier[1450,1451] name="b"
          body: Identifier[1476,1477] name="e"
  body[3]: BlockStatement[1481,1512]
    body: VariableDeclaration[1484,1510] kind="let"
      declarations: VariableDeclarator[1488,1509]
        id: Identifier[1488,1489] name="a"
        init: ArrowFunctionExpression[1492,1509] expression
          body: Identifier[1508,1509] name="d"
  body[4]: BlockStatement[1513,1546]
    body: VariableDeclaration[1516,1544] kind="let"
      declarations: VariableDeclarator[1520,1543]
        id: Identifier[1520,1521] name="a"
        init: ArrowFunctionExpression[1524,1543] expression
          body: Identifier[1542,1543] name="d"
```

## prints {"mode":"beautify"}: code

```
let a = () => {};
{
  let a, b;
}
{
  let a = (b) => e;
}
{
  let a = () => d;
}
{
  let a = () => d;
}
```

## prints {"mode":"minify"}: code

```
let a=()=>{};{let a,b}{let a=b=>e}{let a=()=>d}{let a=()=>d}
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
;                          
;                                                                    
;                                                   
let a             = () => {};
{
	let a            , b             ;
}
{
	let a = (b         )            => e;
}
{
	let a = ()           => d;
}
{
	let a = ()             => d;
}
;                          
;                               // d;
;                 
;                   
;         
         
           
                       
          

```

## prints {"typescript":true,"mode":"beautify"}: code

```
type A = () => void;
type A = (a) => b;
type A = (a: b, c?: d, ...e: f[]) => g;
type A = (this: B, a: c) => d;
type A = <T>(a: T) => T;
type A = <T extends U = V, W = X>() => T;
type A = <const T>(a: T) => T;
type A = new () => B;
type A = new <T>(a: T) => B<T>;
type A = abstract new () => B;
type A = abstract new <T>() => B;
type A = ({ a, b: c }: D) => e;
type A = ([a, , b]: D) => e;
type A = ({ a, ...b }: D, [c, ...d]: E) => e;
type A = ({}) => e;
type A = ([]) => e;
type A = () => () => a;
type A = () => a | b;
type A = (() => a) | b;
type A = a | (() => b);
type A = (a: (b: c) => d) => e;
type A = (a, b) => c;
type A = (a) => c;
type A = (a: b) => c;
type A = (a?) => c;
type A = (...a) => c;
type A = (a: string) => a is string;
type A = (a: string) => asserts a is string;
type A = (a: string) => asserts a;
type A = (this: B) => this is C;
type A = (this: B) => asserts this;
type A = (this: B) => asserts this is C;
type A = (asserts: string) => asserts asserts;
type A = (is: string) => is is string;
type A = (a) => asserts;
type A = () => typeof a;
type A = () => keyof B;
type A = () => a extends b ? c : d;
type A = (a: b extends c ? d : e) => f;
type A = (new () => B)[];
type A = () => B[];
type A = (a: "a" | 1) => 1;
type A = (get: a, set: b, readonly: c, abstract: d, declare: e) => f;
type A = (type: a, of: b, as: c, satisfies: d) => f;
let a: () => void = () => {};
{
  let a: () => void, b: new () => c;
}
{
  let a = (b: () => c): (() => d) => e;
}
{
  let a = (): ((b) => c) => d;
}
{
  let a = (): ((b) => c) => d;
}
type A = () => void;
type A = (a: b) => void;
type A = abstract;
type A = abstract.b;
type A = (a: string, b: number) => void;
```

## prints {"typescript":true,"mode":"minify"}: code

```
type A=()=>void;type A=(a)=>b;type A=(a:b,c?:d,...e:f[])=>g;type A=(this:B,a:c)=>d;type A=<T>(a:T)=>T;type A=<T extends U=V,W=X>()=>T;type A=<const T>(a:T)=>T;type A=new()=>B;type A=new<T>(a:T)=>B<T>;type A=abstract new()=>B;type A=abstract new<T>()=>B;type A=({a,b:c}:D)=>e;type A=([a,,b]:D)=>e;type A=({a,...b}:D,[c,...d]:E)=>e;type A=({})=>e;type A=([])=>e;type A=()=>()=>a;type A=()=>a|b;type A=(()=>a)|b;type A=a|(()=>b);type A=(a:(b:c)=>d)=>e;type A=(a,b)=>c;type A=(a)=>c;type A=(a:b)=>c;type A=(a?)=>c;type A=(...a)=>c;type A=(a:string)=>a is string;type A=(a:string)=>asserts a is string;type A=(a:string)=>asserts a;type A=(this:B)=>this is C;type A=(this:B)=>asserts this;type A=(this:B)=>asserts this is C;type A=(asserts:string)=>asserts asserts;type A=(is:string)=>is is string;type A=(a)=>asserts;type A=()=>typeof a;type A=()=>keyof B;type A=()=>a extends b?c:d;type A=(a:b extends c?d:e)=>f;type A=(new()=>B)[];type A=()=>B[];type A=(a:"a"|1)=>1;type A=(get:a,set:b,readonly:c,abstract:d,declare:e)=>f;type A=(type:a,of:b,as:c,satisfies:d)=>f;let a:()=>void=()=>{};{let a:()=>void,b:new()=>c}{let a=(b:()=>c):(()=>d)=>e}{let a=():((b)=>c)=>d}{let a=():((b)=>c)=>d}type A=()=>void;type A=(a:b)=>void;type A=abstract;type A=abstract.b;type A=(a:string,b:number)=>void;
```
