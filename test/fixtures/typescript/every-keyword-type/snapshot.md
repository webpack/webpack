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
let a          ;
{
	let a              ;
}
{
	let a                  ;
}
{
	let a                              ;
}
{
	let a             ;
}
{
	let a                 ;
}
{
	let a                    ;
}
{
	let a                           ;
}
{
	let a                  ;
}
{
	let a               ;
}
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

```

## writes TypeScript's nodes: tree

```
Program[0,1311] sourceType="module"
  body[0]: TSTypeAliasDeclaration[0,112]
    id: Identifier[5,6] name="A"
    typeAnnotation: TSUnionType[9,111]
      types[0]: TSAnyKeyword[9,12]
      types[1]: TSUnknownKeyword[15,22]
      types[2]: TSNeverKeyword[25,30]
      types[3]: TSVoidKeyword[33,37]
      types[4]: TSNullKeyword[40,44]
      types[5]: TSUndefinedKeyword[47,56]
      types[6]: TSStringKeyword[59,65]
      types[7]: TSNumberKeyword[68,74]
      types[8]: TSBooleanKeyword[77,84]
      types[9]: TSBigIntKeyword[87,93]
      types[10]: TSSymbolKeyword[96,102]
      types[11]: TSObjectKeyword[105,111]
  body[1]: TSTypeAliasDeclaration[113,132]
    id: Identifier[118,119] name="A"
    typeAnnotation: TSIntrinsicKeyword[122,131]
  body[2]: TSTypeAliasDeclaration[133,154]
    id: Identifier[138,139] name="A"
    typeAnnotation: TSTypeReference[142,153]
      typeName: TSQualifiedName[142,153]
        left: Identifier[142,151] name="intrinsic"
        right: Identifier[152,153] name="b"
  body[3]: TSTypeAliasDeclaration[155,169]
    id: Identifier[160,161] name="A"
    typeAnnotation: TSThisType[164,168]
  body[4]: TSTypeAliasDeclaration[170,189]
    id: Identifier[175,176] name="A"
    typeAnnotation: TSIndexedAccessType[179,188]
      objectType: TSThisType[179,183]
      indexType: TSLiteralType[184,187]
        literal: Literal[184,187] value="a" raw="\"a\""
  body[5]: TSTypeAliasDeclaration[190,250]
    id: Identifier[195,196] name="A"
    typeAnnotation: TSUnionType[199,249]
      types[0]: TSLiteralType[199,202]
        literal: Literal[199,202] value="a" raw="\"a\""
      types[1]: TSLiteralType[205,208]
        literal: Literal[205,208] value="b" raw="'b'"
      types[2]: TSLiteralType[211,212]
        literal: Literal[211,212] value=1 raw="1"
      types[3]: TSLiteralType[215,217]
        literal: UnaryExpression[215,217] prefix operator="-"
          argument: Literal[216,217] value=1 raw="1"
      types[4]: TSLiteralType[220,222]
        literal: Literal[220,222] value=1n raw="1n"
      types[5]: TSLiteralType[225,228]
        literal: UnaryExpression[225,228] prefix operator="-"
          argument: Literal[226,228] value=1n raw="1n"
      types[6]: TSLiteralType[231,235]
        literal: Literal[231,235] value=true raw="true"
      types[7]: TSLiteralType[238,243]
        literal: Literal[238,243] value=false raw="false"
      types[8]: TSLiteralType[246,249]
        literal: TemplateLiteral[246,249]
          quasis: TemplateElement[247,248] value={"raw":"a","cooked":"a"} tail
  body[6]: TSTypeAliasDeclaration[251,290]
    id: Identifier[256,257] name="A"
    typeAnnotation: TSUnionType[260,289]
      types[0]: TSLiteralType[260,264]
        literal: Literal[260,264] value=31 raw="0x1f"
      types[1]: TSLiteralType[267,270]
        literal: Literal[267,270] value=1000 raw="1e3"
      types[2]: TSLiteralType[273,275]
        literal: Literal[273,275] value=0.5 raw=".5"
      types[3]: TSLiteralType[278,283]
        literal: Literal[278,283] value=1000 raw="1_000"
      types[4]: TSLiteralType[286,289]
        literal: UnaryExpression[286,289] prefix operator="-"
          argument: Literal[287,289] value=0.5 raw=".5"
  body[7]: TSTypeAliasDeclaration[291,306]
    id: Identifier[296,297] name="A"
    typeAnnotation: TSTypeReference[300,305]
      typeName: TSQualifiedName[300,305]
        left: Identifier[300,303] name="any"
        right: Identifier[304,305] name="b"
  body[8]: TSTypeAliasDeclaration[307,325]
    id: Identifier[312,313] name="A"
    typeAnnotation: TSArrayType[316,324]
      elementType: TSStringKeyword[316,322]
  body[9]: TSTypeAliasDeclaration[326,346]
    id: Identifier[331,332] name="A"
    typeAnnotation: TSArrayType[335,345]
      elementType: TSArrayType[335,343]
        elementType: TSStringKeyword[335,341]
  body[10]: TSTypeAliasDeclaration[347,371]
    id: Identifier[352,353] name="A"
    typeAnnotation: TSIndexedAccessType[356,370]
      objectType: TSStringKeyword[356,362]
      indexType: TSNumberKeyword[363,369]
  body[11]: TSTypeAliasDeclaration[372,395]
    id: Identifier[377,378] name="A"
    typeAnnotation: TSArrayType[381,394]
      elementType: TSIndexedAccessType[381,392]
        objectType: TSIndexedAccessType[381,387]
          objectType: TSTypeReference[381,382]
            typeName: Identifier[381,382] name="A"
          indexType: TSLiteralType[383,386]
            literal: Literal[383,386] value="a" raw="\"a\""
        indexType: TSLiteralType[388,391]
          literal: Literal[388,391] value="b" raw="\"b\""
  body[12]: TSTypeAliasDeclaration[396,416]
    id: Identifier[401,402] name="A"
    typeAnnotation: TSArrayType[405,415]
      elementType: TSTypeReference[405,413]
        typeName: TSQualifiedName[405,410]
          left: TSQualifiedName[405,408]
            left: Identifier[405,406] name="a"
            right: Identifier[407,408] name="b"
          right: Identifier[409,410] name="c"
        typeArguments: TSTypeParameterInstantiation[410,413]
          params: TSTypeReference[411,412]
            typeName: Identifier[411,412] name="d"
  body[13]: TSTypeAliasDeclaration[417,433]
    id: Identifier[422,426] name="any1"
    typeAnnotation: TSAnyKeyword[429,432]
  body[14]: VariableDeclaration[434,450] kind="let"
    declarations: VariableDeclarator[438,449]
      id: Identifier[438,449] name="a"
        typeAnnotation: TSTypeAnnotation[439,449]
          typeAnnotation: TSTypeQuery[441,449]
            exprName: Identifier[448,449] name="b"
  body[15]: BlockStatement[451,476]
    body: VariableDeclaration[454,474] kind="let"
      declarations: VariableDeclarator[458,473]
        id: Identifier[458,473] name="a"
          typeAnnotation: TSTypeAnnotation[459,473]
            typeAnnotation: TSTypeQuery[461,473]
              exprName: TSQualifiedName[468,473]
                left: TSQualifiedName[468,471]
                  left: Identifier[468,469] name="b"
                  right: Identifier[470,471] name="c"
                right: Identifier[472,473] name="d"
  body[16]: BlockStatement[477,506]
    body: VariableDeclaration[480,504] kind="let"
      declarations: VariableDeclarator[484,503]
        id: Identifier[484,503] name="a"
          typeAnnotation: TSTypeAnnotation[485,503]
            typeAnnotation: TSTypeQuery[487,503]
              exprName: Identifier[494,495] name="b"
              typeArguments: TSTypeParameterInstantiation[495,503]
                params: TSStringKeyword[496,502]
  body[17]: BlockStatement[507,548]
    body: VariableDeclaration[510,546] kind="let"
      declarations: VariableDeclarator[514,545]
        id: Identifier[514,545] name="a"
          typeAnnotation: TSTypeAnnotation[515,545]
            typeAnnotation: TSArrayType[517,545]
              elementType: TSTypeQuery[517,543]
                exprName: TSQualifiedName[524,527]
                  left: Identifier[524,525] name="b"
                  right: Identifier[526,527] name="c"
                typeArguments: TSTypeParameterInstantiation[527,543]
                  params[0]: TSStringKeyword[528,534]
                  params[1]: TSNumberKeyword[536,542]
  body[18]: BlockStatement[549,573]
    body: VariableDeclaration[552,571] kind="let"
      declarations: VariableDeclarator[556,570]
        id: Identifier[556,570] name="a"
          typeAnnotation: TSTypeAnnotation[557,570]
            typeAnnotation: TSTypeQuery[559,570]
              exprName: ThisExpression[566,570]
  body[19]: BlockStatement[574,602]
    body: VariableDeclaration[577,600] kind="let"
      declarations: VariableDeclarator[581,599]
        id: Identifier[581,599] name="a"
          typeAnnotation: TSTypeAnnotation[582,599]
            typeAnnotation: TSTypeQuery[584,599]
              exprName: TSQualifiedName[591,599]
                left: TSQualifiedName[591,597]
                  left: ThisExpression[591,595]
                  right: Identifier[596,597] name="a"
                right: Identifier[598,599] name="b"
  body[20]: BlockStatement[603,634]
    body: VariableDeclaration[606,632] kind="let"
      declarations: VariableDeclarator[610,631]
        id: Identifier[610,631] name="a"
          typeAnnotation: TSTypeAnnotation[611,631]
            typeAnnotation: TSTypeQuery[613,631]
              exprName: TSImportType[620,631]
                source: Literal[627,630] value="a" raw="\"a\""
  body[21]: BlockStatement[635,673]
    body: VariableDeclaration[638,671] kind="let"
      declarations: VariableDeclarator[642,670]
        id: Identifier[642,670] name="a"
          typeAnnotation: TSTypeAnnotation[643,670]
            typeAnnotation: TSTypeQuery[645,670]
              exprName: TSImportType[652,670]
                source: Literal[659,662] value="a" raw="\"a\""
                qualifier: TSQualifiedName[664,667]
                  left: Identifier[664,665] name="b"
                  right: Identifier[666,667] name="c"
                typeArguments: TSTypeParameterInstantiation[667,670]
                  params: TSTypeReference[668,669]
                    typeName: Identifier[668,669] name="d"
  body[22]: BlockStatement[674,703]
    body: VariableDeclaration[677,701] kind="let"
      declarations: VariableDeclarator[681,700]
        id: Identifier[681,700] name="a"
          typeAnnotation: TSTypeAnnotation[682,700]
            typeAnnotation: TSTypeQuery[684,700]
              exprName: TSQualifiedName[691,700]
                left: Identifier[691,692] name="b"
                right: Identifier[693,700] name="default"
  body[23]: BlockStatement[704,730]
    body: VariableDeclaration[707,728] kind="let"
      declarations: VariableDeclarator[711,727]
        id: Identifier[711,727] name="a"
          typeAnnotation: TSTypeAnnotation[712,727]
            typeAnnotation: TSIndexedAccessType[714,727]
              objectType: TSTypeQuery[714,722]
                exprName: Identifier[721,722] name="b"
              indexType: TSLiteralType[723,726]
                literal: Literal[723,726] value="c" raw="\"c\""
  body[24]: TSTypeAliasDeclaration[731,748]
    id: Identifier[736,737] name="A"
    typeAnnotation: TSTypeOperator[740,747] operator="keyof"
      typeAnnotation: TSTypeReference[746,747]
        typeName: Identifier[746,747] name="B"
  body[25]: TSTypeAliasDeclaration[749,773]
    id: Identifier[754,755] name="A"
    typeAnnotation: TSTypeOperator[758,772] operator="keyof"
      typeAnnotation: TSTypeQuery[764,772]
        exprName: Identifier[771,772] name="b"
  body[26]: TSTypeAliasDeclaration[774,793]
    id: Identifier[779,780] name="A"
    typeAnnotation: TSTypeOperator[783,792] operator="keyof"
      typeAnnotation: TSArrayType[789,792]
        elementType: TSTypeReference[789,790]
          typeName: Identifier[789,790] name="B"
  body[27]: TSTypeAliasDeclaration[794,815]
    id: Identifier[799,800] name="A"
    typeAnnotation: TSArrayType[803,814]
      elementType: TSTypeOperator[804,811] operator="keyof"
        typeAnnotation: TSTypeReference[810,811]
          typeName: Identifier[810,811] name="B"
  body[28]: TSTypeAliasDeclaration[816,843]
    id: Identifier[821,822] name="A"
    typeAnnotation: TSTypeOperator[825,842] operator="readonly"
      typeAnnotation: TSArrayType[834,842]
        elementType: TSStringKeyword[834,840]
  body[29]: TSTypeAliasDeclaration[844,869]
    id: Identifier[849,850] name="A"
    typeAnnotation: TSTypeOperator[853,868] operator="readonly"
      typeAnnotation: TSTupleType[862,868]
        elementTypes[0]: TSTypeReference[863,864]
          typeName: Identifier[863,864] name="a"
        elementTypes[1]: TSTypeReference[866,867]
          typeName: Identifier[866,867] name="b"
  body[30]: TSTypeAliasDeclaration[870,893]
    id: Identifier[875,876] name="A"
    typeAnnotation: TSTypeOperator[879,892] operator="unique"
      typeAnnotation: TSSymbolKeyword[886,892]
  body[31]: TSTypeAliasDeclaration[894,927]
    id: Identifier[899,900] name="A"
    typeAnnotation: TSTypeOperator[903,926] operator="keyof"
      typeAnnotation: TSTypeOperator[909,926] operator="readonly"
        typeAnnotation: TSArrayType[918,926]
          elementType: TSStringKeyword[918,924]
  body[32]: TSTypeAliasDeclaration[928,946]
    id: Identifier[933,934] name="A"
    typeAnnotation: TSStringKeyword[938,944]
  body[33]: TSTypeAliasDeclaration[947,967]
    id: Identifier[952,953] name="A"
    typeAnnotation: TSStringKeyword[958,964]
  body[34]: TSTypeAliasDeclaration[968,997]
    id: Identifier[973,974] name="A"
    typeAnnotation: TSArrayType[977,996]
      elementType: TSUnionType[978,993]
        types[0]: TSStringKeyword[978,984]
        types[1]: TSNumberKeyword[987,993]
  body[35]: TSTypeAliasDeclaration[998,1011]
    id: Identifier[1003,1004] name="A"
    typeAnnotation: TSUnionType[1007,1010]
      types: TSTypeReference[1009,1010]
        typeName: Identifier[1009,1010] name="a"
  body[36]: TSTypeAliasDeclaration[1012,1029]
    id: Identifier[1017,1018] name="A"
    typeAnnotation: TSUnionType[1021,1028]
      types[0]: TSTypeReference[1023,1024]
        typeName: Identifier[1023,1024] name="a"
      types[1]: TSTypeReference[1027,1028]
        typeName: Identifier[1027,1028] name="b"
  body[37]: TSTypeAliasDeclaration[1030,1047]
    id: Identifier[1035,1036] name="A"
    typeAnnotation: TSIntersectionType[1039,1046]
      types[0]: TSTypeReference[1041,1042]
        typeName: Identifier[1041,1042] name="a"
      types[1]: TSTypeReference[1045,1046]
        typeName: Identifier[1045,1046] name="b"
  body[38]: TSTypeAliasDeclaration[1048,1061]
    id: Identifier[1053,1054] name="A"
    typeAnnotation: TSIntersectionType[1057,1060]
      types: TSTypeReference[1059,1060]
        typeName: Identifier[1059,1060] name="a"
  body[39]: TSTypeAliasDeclaration[1062,1085]
    id: Identifier[1067,1068] name="A"
    typeAnnotation: TSUnionType[1071,1084]
      types[0]: TSTypeReference[1071,1072]
        typeName: Identifier[1071,1072] name="a"
      types[1]: TSIntersectionType[1075,1080]
        types[0]: TSTypeReference[1075,1076]
          typeName: Identifier[1075,1076] name="b"
        types[1]: TSTypeReference[1079,1080]
          typeName: Identifier[1079,1080] name="c"
      types[2]: TSTypeReference[1083,1084]
        typeName: Identifier[1083,1084] name="d"
  body[40]: TSTypeAliasDeclaration[1086,1107]
    id: Identifier[1091,1092] name="A"
    typeAnnotation: TSIntersectionType[1095,1106]
      types[0]: TSUnionType[1096,1101]
        types[0]: TSTypeReference[1096,1097]
          typeName: Identifier[1096,1097] name="a"
        types[1]: TSTypeReference[1100,1101]
          typeName: Identifier[1100,1101] name="b"
      types[1]: TSTypeReference[1105,1106]
        typeName: Identifier[1105,1106] name="c"
  body[41]: TSTypeAliasDeclaration[1108,1125]
    id: Identifier[1113,1114] name="A"
    typeAnnotation: TSUnionType[1117,1124]
      types: TSIntersectionType[1120,1123]
        types: TSTypeReference[1122,1123]
          typeName: Identifier[1122,1123] name="a"
  body[42]: TSTypeAliasDeclaration[1126,1143]
    id: Identifier[1131,1132] name="A"
    typeAnnotation: TSTypeReference[1135,1142]
      typeName: Identifier[1135,1142] name="asserts"
  body[43]: TSTypeAliasDeclaration[1144,1163]
    id: Identifier[1149,1150] name="A"
    typeAnnotation: TSTypeReference[1153,1162]
      typeName: TSQualifiedName[1153,1162]
        left: Identifier[1153,1160] name="asserts"
        right: Identifier[1161,1162] name="b"
  body[44]: TSTypeAliasDeclaration[1164,1176]
    id: Identifier[1169,1170] name="A"
    typeAnnotation: TSTypeReference[1173,1175]
      typeName: Identifier[1173,1175] name="is"
  body[45]: TSTypeAliasDeclaration[1177,1193]
    id: Identifier[1182,1183] name="A"
    typeAnnotation: TSTypeReference[1186,1192]
      typeName: Identifier[1186,1192] name="infer1"
  body[46]: TSTypeAliasDeclaration[1194,1213]
    id: Identifier[1199,1200] name="A"
    typeAnnotation: TSTypeReference[1203,1212]
      typeName: Identifier[1203,1212] name="readonly1"
  body[47]: TSTypeAliasDeclaration[1214,1239]
    id: Identifier[1219,1220] name="A"
    typeAnnotation: TSTypeReference[1223,1238]
      typeName: Identifier[1223,1229] name="keyof1"
      typeArguments: TSTypeParameterInstantiation[1229,1238]
        params: TSTypeReference[1230,1237]
          typeName: Identifier[1230,1237] name="unique1"
  body[48]: TSTypeAliasDeclaration[1240,1258]
    id: Identifier[1245,1246] name="A"
    typeAnnotation: TSTypeReference[1249,1257]
      typeName: TSQualifiedName[1249,1257]
        left: Identifier[1249,1255] name="object"
        right: Identifier[1256,1257] name="b"
  body[49]: TSTypeAliasDeclaration[1259,1278]
    id: Identifier[1264,1265] name="A"
    typeAnnotation: TSUndefinedKeyword[1268,1277]
  body[50]: TSTypeAliasDeclaration[1279,1295]
    id: Identifier[1284,1285] name="A"
    typeAnnotation: TSArrayType[1288,1294]
      elementType: TSNullKeyword[1288,1292]
  body[51]: TSTypeAliasDeclaration[1296,1310]
    id: Identifier[1301,1302] name="A"
    typeAnnotation: TSVoidKeyword[1305,1309]
```

## tokenizes: tokens

```
;[0,1] ;[113,114] ;[133,134] ;[155,156] ;[170,171] ;[190,191] ;[251,252] ;[291,292] ;[307,308] ;[326,327] ;[347,348] ;[372,373] ;[396,397] ;[417,418] name[434,437] name[438,439] ;[449,450] {[451,452] name[454,457] name[458,459] ;[473,474] }[475,476] {[477,478] name[480,483] name[484,485] ;[503,504] }[505,506] {[507,508] name[510,513] name[514,515] ;[545,546] }[547,548] {[549,550] name[552,555] name[556,557] ;[570,571] }[572,573] {[574,575] name[577,580] name[581,582] ;[599,600] }[601,602] {[603,604] name[606,609] name[610,611] ;[631,632] }[633,634] {[635,636] name[638,641] name[642,643] ;[670,671] }[672,673] {[674,675] name[677,680] name[681,682] ;[700,701] }[702,703] {[704,705] name[707,710] name[711,712] ;[727,728] }[729,730] ;[731,732] ;[749,750] ;[774,775] ;[794,795] ;[816,817] ;[844,845] ;[870,871] ;[894,895] ;[928,929] ;[947,948] ;[968,969] ;[998,999] ;[1012,1013] ;[1030,1031] ;[1048,1049] ;[1062,1063] ;[1086,1087] ;[1108,1109] ;[1126,1127] ;[1144,1145] ;[1164,1165] ;[1177,1178] ;[1194,1195] ;[1214,1215] ;[1240,1241] ;[1259,1260] ;[1279,1280] ;[1296,1297] end=1311
```

## parses: tree

```
Program[0,1311] sourceType="module"
  body[0]: VariableDeclaration[434,450] kind="let"
    declarations: VariableDeclarator[438,439]
      id: Identifier[438,439] name="a"
  body[1]: BlockStatement[451,476]
    body: VariableDeclaration[454,474] kind="let"
      declarations: VariableDeclarator[458,459]
        id: Identifier[458,459] name="a"
  body[2]: BlockStatement[477,506]
    body: VariableDeclaration[480,504] kind="let"
      declarations: VariableDeclarator[484,485]
        id: Identifier[484,485] name="a"
  body[3]: BlockStatement[507,548]
    body: VariableDeclaration[510,546] kind="let"
      declarations: VariableDeclarator[514,515]
        id: Identifier[514,515] name="a"
  body[4]: BlockStatement[549,573]
    body: VariableDeclaration[552,571] kind="let"
      declarations: VariableDeclarator[556,557]
        id: Identifier[556,557] name="a"
  body[5]: BlockStatement[574,602]
    body: VariableDeclaration[577,600] kind="let"
      declarations: VariableDeclarator[581,582]
        id: Identifier[581,582] name="a"
  body[6]: BlockStatement[603,634]
    body: VariableDeclaration[606,632] kind="let"
      declarations: VariableDeclarator[610,611]
        id: Identifier[610,611] name="a"
  body[7]: BlockStatement[635,673]
    body: VariableDeclaration[638,671] kind="let"
      declarations: VariableDeclarator[642,643]
        id: Identifier[642,643] name="a"
  body[8]: BlockStatement[674,703]
    body: VariableDeclaration[677,701] kind="let"
      declarations: VariableDeclarator[681,682]
        id: Identifier[681,682] name="a"
  body[9]: BlockStatement[704,730]
    body: VariableDeclaration[707,728] kind="let"
      declarations: VariableDeclarator[711,712]
        id: Identifier[711,712] name="a"
```

## prints {"mode":"beautify"}: code

```
let a;
{
  let a;
}
{
  let a;
}
{
  let a;
}
{
  let a;
}
{
  let a;
}
{
  let a;
}
{
  let a;
}
{
  let a;
}
{
  let a;
}
```

## prints {"mode":"minify"}: code

```
let a;{let a}{let a}{let a}{let a}{let a}{let a}{let a}{let a}{let a}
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
let a          ;
{
	let a              ;
}
{
	let a                  ;
}
{
	let a                              ;
}
{
	let a             ;
}
{
	let a                 ;
}
{
	let a                    ;
}
{
	let a                           ;
}
{
	let a                  ;
}
{
	let a               ;
}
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

```

## prints {"typescript":true,"mode":"beautify"}: code

```
type A =
  | any
  | unknown
  | never
  | void
  | null
  | undefined
  | string
  | number
  | boolean
  | bigint
  | symbol
  | object;
type A = intrinsic;
type A = intrinsic.b;
type A = this;
type A = this["a"];
type A = "a" | "b" | 1 | -1 | 1n | -1n | true | false | `a`;
type A = 31 | 1e3 | .5 | 1e3 | -.5;
type A = any.b;
type A = string[];
type A = string[][];
type A = string[number];
type A = A["a"]["b"][];
type A = a.b.c<d>[];
type any1 = any;
let a: typeof b;
{
  let a: typeof b.c.d;
}
{
  let a: typeof b<string>;
}
{
  let a: (typeof b.c<string, number>)[];
}
{
  let a: typeof this;
}
{
  let a: typeof this.a.b;
}
{
  let a: typeof import("a");
}
{
  let a: typeof import("a").b.c<d>;
}
{
  let a: typeof b.default;
}
{
  let a: (typeof b)["c"];
}
type A = keyof B;
type A = keyof typeof b;
type A = keyof B[];
type A = (keyof B)[];
type A = readonly string[];
type A = readonly [a, b];
type A = unique symbol;
type A = keyof (readonly string[]);
type A = string;
type A = string;
type A = (string | number)[];
type A = | a;
type A = a | b;
type A = a & b;
type A = & a;
type A = a | (b & c) | d;
type A = (a | b) & c;
type A = | (& a);
type A = asserts;
type A = asserts.b;
type A = is;
type A = infer1;
type A = readonly1;
type A = keyof1<unique1>;
type A = object.b;
type A = undefined;
type A = null[];
type A = void;
```

## prints {"typescript":true,"mode":"minify"}: code

```
type A=any|unknown|never|void|null|undefined|string|number|boolean|bigint|symbol|object;type A=intrinsic;type A=intrinsic.b;type A=this;type A=this["a"];type A="a"|"b"|1|-1|1n|-1n|true|false|`a`;type A=31|1e3|.5|1e3|-.5;type A=any.b;type A=string[];type A=string[][];type A=string[number];type A=A["a"]["b"][];type A=a.b.c<d>[];type any1=any;let a:typeof b;{let a:typeof b.c.d}{let a:typeof b<string>}{let a:(typeof b.c<string,number>)[]}{let a:typeof this}{let a:typeof this.a.b}{let a:typeof import("a")}{let a:typeof import("a").b.c<d>}{let a:typeof b.default}{let a:(typeof b)["c"]}type A=keyof B;type A=keyof typeof b;type A=keyof B[];type A=(keyof B)[];type A=readonly string[];type A=readonly[a,b];type A=unique symbol;type A=keyof readonly string[];type A=string;type A=string;type A=(string|number)[];type A=|a;type A=a|b;type A=a&b;type A=&a;type A=a|b&c|d;type A=(a|b)&c;type A=|&a;type A=asserts;type A=asserts.b;type A=is;type A=infer1;type A=readonly1;type A=keyof1<unique1>;type A=object.b;type A=undefined;type A=null[];type A=void;
```
