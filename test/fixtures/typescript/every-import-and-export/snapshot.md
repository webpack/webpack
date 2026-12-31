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
let a                = import("b");
;                      
;                          
;                                  
;                           
;                       
import {        } from "a";
import {         B,             } from "a";
import {         } from "a";
import { type as as } from "a";
import {               } from "a";
import {           } from "a";
import {                   } from "a";
import { type as b } from "a";
import {                 } from "a";
import { "a-b" as c } from "a";
import {                   } from "a";
import type from "a";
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
export {        };
export {         };
export {        } from "a";
export {              } from "a";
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
export          class A {}
;                    
;                            
export default          class {}
;                                     
export {                };
export {};
import {} from "a";
import from, { oneName } from "a";
import async, * as oneNamespace from "a";
import two, {        } from "a";
import three, * as threeNamespace from "a";
const exported = 1;
export { exported as type };

```

## writes TypeScript's nodes: tree

```
Program[0,2289] sourceType="module"
  body[0]: TSTypeAliasDeclaration[0,21]
    id: Identifier[5,6] name="A"
    typeAnnotation: TSImportType[9,20]
      source: Literal[16,19] value="a" raw="\"a\""
  body[1]: TSTypeAliasDeclaration[22,45]
    id: Identifier[27,28] name="A"
    typeAnnotation: TSImportType[31,44]
      source: Literal[38,41] value="a" raw="\"a\""
      qualifier: Identifier[43,44] name="b"
  body[2]: TSTypeAliasDeclaration[46,71]
    id: Identifier[51,52] name="A"
    typeAnnotation: TSImportType[55,70]
      source: Literal[62,65] value="a" raw="\"a\""
      qualifier: TSQualifiedName[67,70]
        left: Identifier[67,68] name="b"
        right: Identifier[69,70] name="c"
  body[3]: TSTypeAliasDeclaration[72,98]
    id: Identifier[77,78] name="A"
    typeAnnotation: TSImportType[81,97]
      source: Literal[88,91] value="a" raw="\"a\""
      qualifier: Identifier[93,94] name="b"
      typeArguments: TSTypeParameterInstantiation[94,97]
        params: TSTypeReference[95,96]
          typeName: Identifier[95,96] name="c"
  body[4]: TSTypeAliasDeclaration[99,123]
    id: Identifier[104,105] name="A"
    typeAnnotation: TSImportType[108,122]
      source: Literal[115,118] value="a" raw="\"a\""
      typeArguments: TSTypeParameterInstantiation[119,122]
        params: TSTypeReference[120,121]
          typeName: Identifier[120,121] name="c"
  body[5]: TSTypeAliasDeclaration[124,157]
    id: Identifier[129,130] name="A"
    typeAnnotation: TSArrayType[133,156]
      elementType: TSImportType[133,154]
        source: Literal[140,143] value="a" raw="\"a\""
        qualifier: TSQualifiedName[145,148]
          left: Identifier[145,146] name="b"
          right: Identifier[147,148] name="c"
        typeArguments: TSTypeParameterInstantiation[148,154]
          params[0]: TSTypeReference[149,150]
            typeName: Identifier[149,150] name="d"
          params[1]: TSTypeReference[152,153]
            typeName: Identifier[152,153] name="e"
  body[6]: TSTypeAliasDeclaration[158,187]
    id: Identifier[163,164] name="A"
    typeAnnotation: TSImportType[167,186]
      source: Literal[174,177] value="a" raw="\"a\""
      qualifier: Identifier[179,186] name="default"
  body[7]: TSTypeAliasDeclaration[188,252]
    id: Identifier[193,194] name="A"
    typeAnnotation: TSImportType[197,251]
      source: Literal[204,207] value="a" raw="\"a\""
      options: ObjectExpression[209,250]
        properties: Property[211,248] kind="init"
          key: Identifier[211,215] name="with"
          value: ObjectExpression[217,248]
            properties: Property[219,246] kind="init"
              key: Literal[219,236] value="resolution-mode" raw="\"resolution-mode\""
              value: Literal[238,246] value="import" raw="\"import\""
  body[8]: TSTypeAliasDeclaration[253,322]
    id: Identifier[258,259] name="A"
    typeAnnotation: TSImportType[262,321]
      source: Literal[269,272] value="a" raw="\"a\""
      options: ObjectExpression[274,315]
        properties: Property[276,313] kind="init"
          key: Identifier[276,280] name="with"
          value: ObjectExpression[282,313]
            properties: Property[284,311] kind="init"
              key: Literal[284,301] value="resolution-mode" raw="\"resolution-mode\""
              value: Literal[303,311] value="import" raw="\"import\""
      qualifier: Identifier[317,318] name="b"
      typeArguments: TSTypeParameterInstantiation[318,321]
        params: TSTypeReference[319,320]
          typeName: Identifier[319,320] name="c"
  body[9]: TSTypeAliasDeclaration[323,349]
    id: Identifier[328,329] name="A"
    typeAnnotation: TSIndexedAccessType[332,348]
      objectType: TSImportType[332,343]
        source: Literal[339,342] value="a" raw="\"a\""
      indexType: TSLiteralType[344,347]
        literal: Literal[344,347] value="b" raw="\"b\""
  body[10]: TSTypeAliasDeclaration[350,389]
    id: Identifier[355,356] name="A"
    typeAnnotation: TSUnionType[359,388]
      types[0]: TSImportType[359,372]
        source: Literal[366,369] value="a" raw="\"a\""
        qualifier: Identifier[371,372] name="b"
      types[1]: TSImportType[375,388]
        source: Literal[382,385] value="c" raw="\"c\""
        qualifier: Identifier[387,388] name="d"
  body[11]: TSTypeAliasDeclaration[390,417]
    id: Identifier[395,396] name="A"
    typeAnnotation: TSTypeOperator[399,416] operator="keyof"
      typeAnnotation: TSImportType[405,416]
        source: Literal[412,415] value="a" raw="\"a\""
  body[12]: TSTypeAliasDeclaration[418,448]
    id: Identifier[423,424] name="A"
    typeAnnotation: TSTypeReference[427,447]
      typeName: Identifier[427,432] name="Array"
      typeArguments: TSTypeParameterInstantiation[432,447]
        params: TSImportType[433,446]
          source: Literal[440,443] value="a" raw="\"a\""
          qualifier: Identifier[445,446] name="b"
  body[13]: VariableDeclaration[449,484] kind="let"
    declarations: VariableDeclarator[453,483]
      id: Identifier[453,469] name="a"
        typeAnnotation: TSTypeAnnotation[454,469]
          typeAnnotation: TSImportType[456,469]
            source: Literal[463,466] value="b" raw="\"b\""
            qualifier: Identifier[468,469] name="c"
      init: ImportExpression[472,483]
        source: Literal[479,482] value="b" raw="\"b\""
  body[14]: ImportDeclaration[485,508] importKind="type"
    specifiers: ImportDefaultSpecifier[497,498]
      local: Identifier[497,498] name="A"
    source: Literal[504,507] value="a" raw="\"a\""
  body[15]: ImportDeclaration[509,536] importKind="type"
    specifiers: ImportSpecifier[523,524] importKind="value"
      imported: Identifier[523,524] name="A"
      local: Identifier[523,524] name="A"
    source: Literal[532,535] value="a" raw="\"a\""
  body[16]: ImportDeclaration[537,572] importKind="type"
    specifiers[0]: ImportSpecifier[551,552] importKind="value"
      imported: Identifier[551,552] name="A"
      local: Identifier[551,552] name="A"
    specifiers[1]: ImportSpecifier[554,560] importKind="value"
      imported: Identifier[554,555] name="B"
      local: Identifier[559,560] name="C"
    source: Literal[568,571] value="a" raw="\"a\""
  body[17]: ImportDeclaration[573,601] importKind="type"
    specifiers: ImportNamespaceSpecifier[585,591]
      local: Identifier[590,591] name="A"
    source: Literal[597,600] value="a" raw="\"a\""
  body[18]: ImportDeclaration[602,626] importKind="type"
    source: Literal[622,625] value="a" raw="\"a\""
  body[19]: ImportDeclaration[627,654] importKind="value"
    specifiers: ImportSpecifier[636,642] importKind="type"
      imported: Identifier[641,642] name="A"
      local: Identifier[641,642] name="A"
    source: Literal[650,653] value="a" raw="\"a\""
  body[20]: ImportDeclaration[655,698] importKind="value"
    specifiers[0]: ImportSpecifier[664,670] importKind="type"
      imported: Identifier[669,670] name="A"
      local: Identifier[669,670] name="A"
    specifiers[1]: ImportSpecifier[672,673] importKind="value"
      imported: Identifier[672,673] name="B"
      local: Identifier[672,673] name="B"
    specifiers[2]: ImportSpecifier[675,686] importKind="type"
      imported: Identifier[680,681] name="C"
      local: Identifier[685,686] name="D"
    source: Literal[694,697] value="a" raw="\"a\""
  body[21]: ImportDeclaration[699,727] importKind="value"
    specifiers: ImportSpecifier[708,715] importKind="type"
      imported: Identifier[713,715] name="as"
      local: Identifier[713,715] name="as"
    source: Literal[723,726] value="a" raw="\"a\""
  body[22]: ImportDeclaration[728,759] importKind="value"
    specifiers: ImportSpecifier[737,747] importKind="value"
      imported: Identifier[737,741] name="type"
      local: Identifier[745,747] name="as"
    source: Literal[755,758] value="a" raw="\"a\""
  body[23]: ImportDeclaration[760,794] importKind="value"
    specifiers: ImportSpecifier[769,782] importKind="type"
      imported: Identifier[774,776] name="as"
      local: Identifier[780,782] name="as"
    source: Literal[790,793] value="a" raw="\"a\""
  body[24]: ImportDeclaration[795,825] importKind="value"
    specifiers: ImportSpecifier[804,813] importKind="type"
      imported: Identifier[809,813] name="type"
      local: Identifier[809,813] name="type"
    source: Literal[821,824] value="a" raw="\"a\""
  body[25]: ImportDeclaration[826,864] importKind="value"
    specifiers: ImportSpecifier[835,852] importKind="type"
      imported: Identifier[840,844] name="type"
      local: Identifier[848,852] name="type"
    source: Literal[860,863] value="a" raw="\"a\""
  body[26]: ImportDeclaration[865,895] importKind="value"
    specifiers: ImportSpecifier[874,883] importKind="value"
      imported: Identifier[874,878] name="type"
      local: Identifier[882,883] name="b"
    source: Literal[891,894] value="a" raw="\"a\""
  body[27]: ImportDeclaration[896,932] importKind="value"
    specifiers: ImportSpecifier[905,920] importKind="type"
      imported: Literal[910,915] value="a-b" raw="\"a-b\""
      local: Identifier[919,920] name="c"
    source: Literal[928,931] value="a" raw="\"a\""
  body[28]: ImportDeclaration[933,964] importKind="value"
    specifiers: ImportSpecifier[942,952] importKind="value"
      imported: Literal[942,947] value="a-b" raw="\"a-b\""
      local: Identifier[951,952] name="c"
    source: Literal[960,963] value="a" raw="\"a\""
  body[29]: ImportDeclaration[965,1003] importKind="value"
    specifiers: ImportSpecifier[974,991] importKind="type"
      imported: Identifier[979,986] name="default"
      local: Identifier[990,991] name="A"
    source: Literal[999,1002] value="a" raw="\"a\""
  body[30]: ImportDeclaration[1004,1025] importKind="value"
    specifiers: ImportDefaultSpecifier[1011,1015]
      local: Identifier[1011,1015] name="type"
    source: Literal[1021,1024] value="a" raw="\"a\""
  body[31]: ImportDeclaration[1026,1052] importKind="type"
    specifiers: ImportDefaultSpecifier[1038,1042]
      local: Identifier[1038,1042] name="type"
    source: Literal[1048,1051] value="a" raw="\"a\""
  body[32]: ImportDeclaration[1053,1079] importKind="type"
    specifiers: ImportDefaultSpecifier[1065,1069]
      local: Identifier[1065,1069] name="from"
    source: Literal[1075,1078] value="a" raw="\"a\""
  body[33]: ImportDeclaration[1080,1125] importKind="type"
    specifiers: ImportDefaultSpecifier[1092,1093]
      local: Identifier[1092,1093] name="A"
    source: Literal[1099,1102] value="a" raw="\"a\""
    attributes: ImportAttribute[1110,1122]
      key: Identifier[1110,1114] name="type"
      value: Literal[1116,1122] value="json" raw="\"json\""
  body[34]: ImportDeclaration[1126,1175] importKind="type"
    specifiers: ImportSpecifier[1140,1141] importKind="value"
      imported: Identifier[1140,1141] name="A"
      local: Identifier[1140,1141] name="A"
    source: Literal[1149,1152] value="a" raw="\"a\""
    attributes: ImportAttribute[1160,1172]
      key: Identifier[1160,1164] name="type"
      value: Literal[1166,1172] value="json" raw="\"json\""
  body[35]: TSImportEqualsDeclaration[1176,1205] importKind="type"
    id: Identifier[1188,1189] name="a"
    moduleReference: TSExternalModuleReference[1192,1204]
      expression: Literal[1200,1203] value="a" raw="\"a\""
  body[36]: TSImportEqualsDeclaration[1206,1238] importKind="type"
    id: Identifier[1218,1222] name="type"
    moduleReference: TSExternalModuleReference[1225,1237]
      expression: Literal[1233,1236] value="a" raw="\"a\""
  body[37]: ExportNamedDeclaration[1239,1257] exportKind="type"
    specifiers: ExportSpecifier[1253,1254] exportKind="value"
      local: Identifier[1253,1254] name="A"
      exported: Identifier[1253,1254] name="A"
  body[38]: ExportNamedDeclaration[1258,1284] exportKind="type"
    specifiers[0]: ExportSpecifier[1272,1273] exportKind="value"
      local: Identifier[1272,1273] name="A"
      exported: Identifier[1272,1273] name="A"
    specifiers[1]: ExportSpecifier[1275,1281] exportKind="value"
      local: Identifier[1275,1276] name="B"
      exported: Identifier[1280,1281] name="C"
  body[39]: ExportNamedDeclaration[1285,1312] exportKind="type"
    specifiers: ExportSpecifier[1299,1300] exportKind="value"
      local: Identifier[1299,1300] name="A"
      exported: Identifier[1299,1300] name="A"
    source: Literal[1308,1311] value="a" raw="\"a\""
  body[40]: ExportNamedDeclaration[1313,1346] exportKind="type"
    specifiers: ExportSpecifier[1327,1334] exportKind="value"
      local: Identifier[1327,1334] name="default"
      exported: Identifier[1327,1334] name="default"
    source: Literal[1342,1345] value="a" raw="\"a\""
  body[41]: ExportNamedDeclaration[1347,1396] exportKind="type"
    specifiers: ExportSpecifier[1361,1362] exportKind="value"
      local: Identifier[1361,1362] name="A"
      exported: Identifier[1361,1362] name="A"
    source: Literal[1370,1373] value="a" raw="\"a\""
    attributes: ImportAttribute[1381,1393]
      key: Identifier[1381,1385] name="type"
      value: Literal[1387,1393] value="json" raw="\"json\""
  body[42]: ExportAllDeclaration[1397,1420] exportKind="type"
    source: Literal[1416,1419] value="a" raw="\"a\""
  body[43]: ExportAllDeclaration[1421,1449] exportKind="type"
    exported: Identifier[1438,1439] name="A"
    source: Literal[1445,1448] value="a" raw="\"a\""
  body[44]: ExportNamedDeclaration[1450,1468] exportKind="value"
    specifiers: ExportSpecifier[1459,1465] exportKind="type"
      local: Identifier[1464,1465] name="A"
      exported: Identifier[1464,1465] name="A"
  body[45]: ExportNamedDeclaration[1469,1488] exportKind="value"
    specifiers: ExportSpecifier[1478,1485] exportKind="type"
      local: Identifier[1483,1485] name="as"
      exported: Identifier[1483,1485] name="as"
  body[46]: ExportNamedDeclaration[1489,1516] exportKind="value"
    specifiers: ExportSpecifier[1498,1504] exportKind="type"
      local: Identifier[1503,1504] name="A"
      exported: Identifier[1503,1504] name="A"
    source: Literal[1512,1515] value="a" raw="\"a\""
  body[47]: ExportNamedDeclaration[1517,1550] exportKind="value"
    specifiers: ExportSpecifier[1526,1538] exportKind="type"
      local: Identifier[1531,1538] name="default"
      exported: Identifier[1531,1538] name="default"
    source: Literal[1546,1549] value="a" raw="\"a\""
  body[48]: ExportNamedDeclaration[1551,1569] exportKind="type"
    declaration: TSTypeAliasDeclaration[1558,1569]
      id: Identifier[1563,1564] name="A"
      typeAnnotation: TSTypeReference[1567,1568]
        typeName: Identifier[1567,1568] name="b"
  body[49]: ExportNamedDeclaration[1570,1591] exportKind="type"
    declaration: TSTypeAliasDeclaration[1577,1591]
      id: Identifier[1582,1583] name="A"
      typeParameters: TSTypeParameterDeclaration[1583,1586]
        params: TSTypeParameter[1584,1585]
          name: Identifier[1584,1585] name="T"
      typeAnnotation: TSTypeReference[1589,1590]
        typeName: Identifier[1589,1590] name="b"
  body[50]: ExportNamedDeclaration[1592,1613] exportKind="type"
    declaration: TSInterfaceDeclaration[1599,1613]
      id: Identifier[1609,1610] name="A"
      body: TSInterfaceBody[1611,1613]
  body[51]: ExportNamedDeclaration[1614,1640] exportKind="type"
    declaration: VariableDeclaration[1621,1640] declare kind="const"
      declarations: VariableDeclarator[1635,1639]
        id: Identifier[1635,1639] name="a"
          typeAnnotation: TSTypeAnnotation[1636,1639]
            typeAnnotation: TSTypeReference[1638,1639]
              typeName: Identifier[1638,1639] name="b"
  body[52]: ExportNamedDeclaration[1641,1672] exportKind="type"
    declaration: TSDeclareFunction[1648,1672] declare
      id: Identifier[1665,1666] name="a"
      returnType: TSTypeAnnotation[1668,1671]
        typeAnnotation: TSTypeReference[1670,1671]
          typeName: Identifier[1670,1671] name="b"
  body[53]: ExportNamedDeclaration[1673,1698] exportKind="type"
    declaration: ClassDeclaration[1680,1698] declare
      id: Identifier[1694,1695] name="A"
      body: ClassBody[1696,1698]
  body[54]: ExportNamedDeclaration[1699,1723] exportKind="type"
    declaration: TSEnumDeclaration[1706,1723] declare
      id: Identifier[1719,1720] name="A"
      body: TSEnumBody[1721,1723]
  body[55]: ExportNamedDeclaration[1724,1754] exportKind="type"
    declaration: TSEnumDeclaration[1731,1754] declare const
      id: Identifier[1750,1751] name="A"
      body: TSEnumBody[1752,1754]
  body[56]: ExportNamedDeclaration[1755,1784] exportKind="type"
    declaration: TSModuleDeclaration[1762,1784] declare kind="namespace"
      id: Identifier[1780,1781] name="A"
      body: TSModuleBlock[1782,1784]
  body[57]: ExportNamedDeclaration[1785,1811] exportKind="type"
    declaration: TSTypeAliasDeclaration[1792,1811] declare
      id: Identifier[1805,1806] name="A"
      typeAnnotation: TSTypeReference[1809,1810]
        typeName: Identifier[1809,1810] name="b"
  body[58]: ExportNamedDeclaration[1812,1841] exportKind="type"
    declaration: TSInterfaceDeclaration[1819,1841] declare
      id: Identifier[1837,1838] name="A"
      body: TSInterfaceBody[1839,1841]
  body[59]: ExportNamedDeclaration[1842,1876] exportKind="type"
    declaration: ClassDeclaration[1849,1876] declare abstract
      id: Identifier[1872,1873] name="A"
      body: ClassBody[1874,1876]
  body[60]: ExportNamedDeclaration[1877,1903] exportKind="value"
    declaration: ClassDeclaration[1884,1903] abstract
      id: Identifier[1899,1900] name="A"
      body: ClassBody[1901,1903]
  body[61]: ExportNamedDeclaration[1904,1925] exportKind="value"
    declaration: TSModuleDeclaration[1911,1925] kind="namespace"
      id: Identifier[1921,1922] name="A"
      body: TSModuleBlock[1923,1925]
  body[62]: ExportDefaultDeclaration[1926,1955] exportKind="value"
    declaration: TSInterfaceDeclaration[1941,1955]
      id: Identifier[1951,1952] name="A"
      body: TSInterfaceBody[1953,1955]
  body[63]: ExportDefaultDeclaration[1956,1988] exportKind="value"
    declaration: ClassDeclaration[1971,1988] abstract
      body: ClassBody[1986,1988]
  body[64]: ExportDefaultDeclaration[1989,2027] exportKind="value"
    declaration: TSDeclareFunction[2004,2027]
      id: Identifier[2013,2014] name="f"
      typeParameters: TSTypeParameterDeclaration[2014,2017]
        params: TSTypeParameter[2015,2016]
          name: Identifier[2015,2016] name="T"
      params: Identifier[2018,2022] name="a"
        typeAnnotation: TSTypeAnnotation[2019,2022]
          typeAnnotation: TSTypeReference[2021,2022]
            typeName: Identifier[2021,2022] name="T"
      returnType: TSTypeAnnotation[2023,2026]
        typeAnnotation: TSTypeReference[2025,2026]
          typeName: Identifier[2025,2026] name="T"
  body[65]: ExportNamedDeclaration[2028,2054] exportKind="value"
    specifiers: ExportSpecifier[2037,2051] exportKind="type"
      local: Identifier[2042,2043] name="a"
      exported: Identifier[2047,2051] name="type"
  body[66]: ExportNamedDeclaration[2055,2065] exportKind="value"
  body[67]: ImportDeclaration[2066,2085] importKind="value"
    source: Literal[2081,2084] value="a" raw="\"a\""
  body[68]: ImportDeclaration[2086,2120] importKind="value"
    specifiers[0]: ImportDefaultSpecifier[2093,2097]
      local: Identifier[2093,2097] name="from"
    specifiers[1]: ImportSpecifier[2101,2108] importKind="value"
      imported: Identifier[2101,2108] name="oneName"
      local: Identifier[2101,2108] name="oneName"
    source: Literal[2116,2119] value="a" raw="\"a\""
  body[69]: ImportDeclaration[2121,2162] importKind="value"
    specifiers[0]: ImportDefaultSpecifier[2128,2133]
      local: Identifier[2128,2133] name="async"
    specifiers[1]: ImportNamespaceSpecifier[2135,2152]
      local: Identifier[2140,2152] name="oneNamespace"
    source: Literal[2158,2161] value="a" raw="\"a\""
  body[70]: ImportDeclaration[2163,2195] importKind="value"
    specifiers[0]: ImportDefaultSpecifier[2170,2173]
      local: Identifier[2170,2173] name="two"
    specifiers[1]: ImportSpecifier[2177,2183] importKind="type"
      imported: Identifier[2182,2183] name="B"
      local: Identifier[2182,2183] name="B"
    source: Literal[2191,2194] value="a" raw="\"a\""
  body[71]: ImportDeclaration[2196,2239] importKind="value"
    specifiers[0]: ImportDefaultSpecifier[2203,2208]
      local: Identifier[2203,2208] name="three"
    specifiers[1]: ImportNamespaceSpecifier[2210,2229]
      local: Identifier[2215,2229] name="threeNamespace"
    source: Literal[2235,2238] value="a" raw="\"a\""
  body[72]: VariableDeclaration[2240,2259] kind="const"
    declarations: VariableDeclarator[2246,2258]
      id: Identifier[2246,2254] name="exported"
      init: Literal[2257,2258] value=1 raw="1"
  body[73]: ExportNamedDeclaration[2260,2288] exportKind="value"
    specifiers: ExportSpecifier[2269,2285] exportKind="value"
      local: Identifier[2269,2277] name="exported"
      exported: Identifier[2281,2285] name="type"
```

## tokenizes: tokens

```
;[0,1] ;[22,23] ;[46,47] ;[72,73] ;[99,100] ;[124,125] ;[158,159] ;[188,189] ;[253,254] ;[323,324] ;[350,351] ;[390,391] ;[418,419] name[449,452] name[453,454] =[470,471] import[472,478] ([478,479] string[479,482|480,481]="b" )[482,483] ;[483,484] ;[485,486] ;[509,510] ;[537,538] ;[573,574] ;[602,603] import[627,633] {[634,635] }[643,644] name[645,649] string[650,653|651,652]="a" ;[653,654] import[655,661] {[662,663] name[672,673] ,[673,674] }[687,688] name[689,693] string[694,697|695,696]="a" ;[697,698] import[699,705] {[706,707] }[716,717] name[718,722] string[723,726|724,725]="a" ;[726,727] import[728,734] {[735,736] name[737,741] name[742,744] name[745,747] }[748,749] name[750,754] string[755,758|756,757]="a" ;[758,759] import[760,766] {[767,768] }[783,784] name[785,789] string[790,793|791,792]="a" ;[793,794] import[795,801] {[802,803] }[814,815] name[816,820] string[821,824|822,823]="a" ;[824,825] import[826,832] {[833,834] }[853,854] name[855,859] string[860,863|861,862]="a" ;[863,864] import[865,871] {[872,873] name[874,878] name[879,881] name[882,883] }[884,885] name[886,890] string[891,894|892,893]="a" ;[894,895] import[896,902] {[903,904] }[921,922] name[923,927] string[928,931|929,930]="a" ;[931,932] import[933,939] {[940,941] string[942,947|943,946]="a-b" name[948,950] name[951,952] }[953,954] name[955,959] string[960,963|961,962]="a" ;[963,964] import[965,971] {[972,973] }[992,993] name[994,998] string[999,1002|1000,1001]="a" ;[1002,1003] import[1004,1010] name[1011,1015] name[1016,1020] string[1021,1024|1022,1023]="a" ;[1024,1025] ;[1026,1027] ;[1053,1054] ;[1080,1081] ;[1126,1127] ;[1176,1177] ;[1206,1207] ;[1239,1240] ;[1258,1259] ;[1285,1286] ;[1313,1314] ;[1347,1348] ;[1397,1398] ;[1421,1422] export[1450,1456] {[1457,1458] }[1466,1467] ;[1467,1468] export[1469,1475] {[1476,1477] }[1486,1487] ;[1487,1488] export[1489,1495] {[1496,1497] }[1505,1506] name[1507,1511] string[1512,1515|1513,1514]="a" ;[1515,1516] export[1517,1523] {[1524,1525] }[1539,1540] name[1541,1545] string[1546,1549|1547,1548]="a" ;[1549,1550] ;[1551,1552] ;[1570,1571] ;[1592,1593] ;[1614,1615] ;[1641,1642] ;[1673,1674] ;[1699,1700] ;[1724,1725] ;[1755,1756] ;[1785,1786] ;[1812,1813] ;[1842,1843] export[1877,1883] class[1893,1898] name[1899,1900] {[1901,1902] }[1902,1903] ;[1904,1905] ;[1926,1927] export[1956,1962] default[1963,1970] class[1980,1985] {[1986,1987] }[1987,1988] ;[1989,1990] export[2028,2034] {[2035,2036] }[2052,2053] ;[2053,2054] export[2055,2061] {[2062,2063] }[2063,2064] ;[2064,2065] import[2066,2072] {[2073,2074] }[2074,2075] name[2076,2080] string[2081,2084|2082,2083]="a" ;[2084,2085] import[2086,2092] name[2093,2097] ,[2097,2098] {[2099,2100] name[2101,2108] }[2109,2110] name[2111,2115] string[2116,2119|2117,2118]="a" ;[2119,2120] import[2121,2127] name[2128,2133] ,[2133,2134] *[2135,2136] name[2137,2139] name[2140,2152] name[2153,2157] string[2158,2161|2159,2160]="a" ;[2161,2162] import[2163,2169] name[2170,2173] ,[2173,2174] {[2175,2176] }[2184,2185] name[2186,2190] string[2191,2194|2192,2193]="a" ;[2194,2195] import[2196,2202] name[2203,2208] ,[2208,2209] *[2210,2211] name[2212,2214] name[2215,2229] name[2230,2234] string[2235,2238|2236,2237]="a" ;[2238,2239] const[2240,2245] name[2246,2254] =[2255,2256] num[2257,2258] ;[2258,2259] export[2260,2266] {[2267,2268] name[2269,2277] name[2278,2280] name[2281,2285] }[2286,2287] ;[2287,2288] end=2289
```

## parses: tree

```
Program[0,2289] sourceType="module"
  body[0]: VariableDeclaration[449,484] kind="let"
    declarations: VariableDeclarator[453,483]
      id: Identifier[453,454] name="a"
      init: ImportExpression[472,483]
        source: Literal[479,482] value="b" raw="\"b\""
  body[1]: ImportDeclaration[627,654]
    source: Literal[650,653] value="a" raw="\"a\""
  body[2]: ImportDeclaration[655,698]
    specifiers: ImportSpecifier[672,673]
      imported: Identifier[672,673] name="B"
      local: Identifier[672,673] name="B"
    source: Literal[694,697] value="a" raw="\"a\""
  body[3]: ImportDeclaration[699,727]
    source: Literal[723,726] value="a" raw="\"a\""
  body[4]: ImportDeclaration[728,759]
    specifiers: ImportSpecifier[737,747]
      imported: Identifier[737,741] name="type"
      local: Identifier[745,747] name="as"
    source: Literal[755,758] value="a" raw="\"a\""
  body[5]: ImportDeclaration[760,794]
    source: Literal[790,793] value="a" raw="\"a\""
  body[6]: ImportDeclaration[795,825]
    source: Literal[821,824] value="a" raw="\"a\""
  body[7]: ImportDeclaration[826,864]
    source: Literal[860,863] value="a" raw="\"a\""
  body[8]: ImportDeclaration[865,895]
    specifiers: ImportSpecifier[874,883]
      imported: Identifier[874,878] name="type"
      local: Identifier[882,883] name="b"
    source: Literal[891,894] value="a" raw="\"a\""
  body[9]: ImportDeclaration[896,932]
    source: Literal[928,931] value="a" raw="\"a\""
  body[10]: ImportDeclaration[933,964]
    specifiers: ImportSpecifier[942,952]
      imported: Literal[942,947] value="a-b" raw="\"a-b\""
      local: Identifier[951,952] name="c"
    source: Literal[960,963] value="a" raw="\"a\""
  body[11]: ImportDeclaration[965,1003]
    source: Literal[999,1002] value="a" raw="\"a\""
  body[12]: ImportDeclaration[1004,1025]
    specifiers: ImportDefaultSpecifier[1011,1015]
      local: Identifier[1011,1015] name="type"
    source: Literal[1021,1024] value="a" raw="\"a\""
  body[13]: ExportNamedDeclaration[1450,1468]
  body[14]: ExportNamedDeclaration[1469,1488]
  body[15]: ExportNamedDeclaration[1489,1516]
    source: Literal[1512,1515] value="a" raw="\"a\""
  body[16]: ExportNamedDeclaration[1517,1550]
    source: Literal[1546,1549] value="a" raw="\"a\""
  body[17]: ExportNamedDeclaration[1877,1903]
    declaration: ClassDeclaration[1893,1903]
      id: Identifier[1899,1900] name="A"
      body: ClassBody[1901,1903]
  body[18]: ExportDefaultDeclaration[1956,1988]
    declaration: ClassDeclaration[1980,1988]
      body: ClassBody[1986,1988]
  body[19]: ExportNamedDeclaration[2028,2054]
  body[20]: ExportNamedDeclaration[2055,2065]
  body[21]: ImportDeclaration[2066,2085]
    source: Literal[2081,2084] value="a" raw="\"a\""
  body[22]: ImportDeclaration[2086,2120]
    specifiers[0]: ImportDefaultSpecifier[2093,2097]
      local: Identifier[2093,2097] name="from"
    specifiers[1]: ImportSpecifier[2101,2108]
      imported: Identifier[2101,2108] name="oneName"
      local: Identifier[2101,2108] name="oneName"
    source: Literal[2116,2119] value="a" raw="\"a\""
  body[23]: ImportDeclaration[2121,2162]
    specifiers[0]: ImportDefaultSpecifier[2128,2133]
      local: Identifier[2128,2133] name="async"
    specifiers[1]: ImportNamespaceSpecifier[2135,2152]
      local: Identifier[2140,2152] name="oneNamespace"
    source: Literal[2158,2161] value="a" raw="\"a\""
  body[24]: ImportDeclaration[2163,2195]
    specifiers: ImportDefaultSpecifier[2170,2173]
      local: Identifier[2170,2173] name="two"
    source: Literal[2191,2194] value="a" raw="\"a\""
  body[25]: ImportDeclaration[2196,2239]
    specifiers[0]: ImportDefaultSpecifier[2203,2208]
      local: Identifier[2203,2208] name="three"
    specifiers[1]: ImportNamespaceSpecifier[2210,2229]
      local: Identifier[2215,2229] name="threeNamespace"
    source: Literal[2235,2238] value="a" raw="\"a\""
  body[26]: VariableDeclaration[2240,2259] kind="const"
    declarations: VariableDeclarator[2246,2258]
      id: Identifier[2246,2254] name="exported"
      init: Literal[2257,2258] value=1 raw="1"
  body[27]: ExportNamedDeclaration[2260,2288]
    specifiers: ExportSpecifier[2269,2285]
      local: Identifier[2269,2277] name="exported"
      exported: Identifier[2281,2285] name="type"
```

## prints {"mode":"beautify"}: code

```
let a = import("b");
import "a";
import { B } from "a";
import "a";
import { type as as } from "a";
import "a";
import "a";
import "a";
import { type as b } from "a";
import "a";
import { "a-b" as c } from "a";
import "a";
import type from "a";
export {};
export {};
export {} from "a";
export {} from "a";
export class A {}
export default class {}
export {};
export {};
import "a";
import from, { oneName } from "a";
import async, * as oneNamespace from "a";
import two from "a";
import three, * as threeNamespace from "a";
const exported = 1;
export { exported as type };
```

## prints {"mode":"minify"}: code

```
let a=import("b");import"a";import{B}from"a";import"a";import{type as as}from"a";import"a";import"a";import"a";import{type as b}from"a";import"a";import{"a-b"as c}from"a";import"a";import type from"a";export{};export{};export{}from"a";export{}from"a";export class A{}export default class{}export{};export{};import"a";import from,{oneName}from"a";import async,*as oneNamespace from"a";import two from"a";import three,*as threeNamespace from"a";const exported=1;export{exported as type};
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
let a                = import("b");
;                      
;                          
;                                  
;                           
;                       
import {        } from "a";
import {         B,             } from "a";
import {         } from "a";
import { type as as } from "a";
import {               } from "a";
import {           } from "a";
import {                   } from "a";
import { type as b } from "a";
import {                 } from "a";
import { "a-b" as c } from "a";
import {                   } from "a";
import type from "a";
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
export {        };
export {         };
export {        } from "a";
export {              } from "a";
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
export          class A {}
;                    
;                            
export default          class {}
;                                     
export {                };
export {};
import {} from "a";
import from, { oneName } from "a";
import async, * as oneNamespace from "a";
import two, {        } from "a";
import three, * as threeNamespace from "a";
const exported = 1;
export { exported as type };

```

## prints {"typescript":true,"mode":"beautify"}: code

```
type A = import("a");
type A = import("a").b;
type A = import("a").b.c;
type A = import("a").b<c>;
type A = import("a")<c>;
type A = import("a").b.c<d, e>[];
type A = import("a").default;
type A = import("a", { with: { "resolution-mode": "import" } });
type A = import("a", { with: { "resolution-mode": "import" } }).b<c>;
type A = import("a")["b"];
type A = import("a").b | import("c").d;
type A = keyof import("a");
type A = Array<import("a").b>;
let a: import("b").c = import("b");
import type A from "a";
import type { A } from "a";
import type { A, B as C } from "a";
import type * as A from "a";
import type {} from "a";
import { type A } from "a";
import { type A, B, type C as D } from "a";
import { type as } from "a";
import { type as as } from "a";
import { type as } from "a";
import { type type } from "a";
import { type type } from "a";
import { type as b } from "a";
import { type "a-b" as c } from "a";
import { "a-b" as c } from "a";
import { type default as A } from "a";
import type from "a";
import type type from "a";
import type from from "a";
import type A from "a" with { type: "json" };
import type { A } from "a" with { type: "json" };
import type a = require("a");
import type type = require("a");
export type { A };
export type { A, B as C };
export type { A } from "a";
export type { default } from "a";
export type { A } from "a" with { type: "json" };
export type * from "a";
export type * as A from "a";
export { type A };
export { type as };
export { type A } from "a";
export { type default } from "a";
export type A = b;
export type A<T> = b;
export interface A {}
export declare const a: b;
export declare function a(): b;
export declare class A {}
export declare enum A {}
export declare const enum A {}
export declare namespace A {}
export declare type A = b;
export declare interface A {}
export declare abstract class A {}
export abstract class A {}
export namespace A {}
export default interface A {}
export default abstract class {}
export default function f<T>(a: T): T;
export { type a as type };
export {};
import "a";
import from, { oneName } from "a";
import async, * as oneNamespace from "a";
import two, { type B } from "a";
import three, * as threeNamespace from "a";
const exported = 1;
export { exported as type };
```

## prints {"typescript":true,"mode":"minify"}: code

```
type A=import("a");type A=import("a").b;type A=import("a").b.c;type A=import("a").b<c>;type A=import("a")<c>;type A=import("a").b.c<d,e>[];type A=import("a").default;type A=import("a",{with:{"resolution-mode":"import"}});type A=import("a",{with:{"resolution-mode":"import"}}).b<c>;type A=import("a")["b"];type A=import("a").b|import("c").d;type A=keyof import("a");type A=Array<import("a").b>;let a:import("b").c=import("b");import type A from"a";import type{A}from"a";import type{A,B as C}from"a";import type*as A from"a";import type{}from"a";import{type A}from"a";import{type A,B,type C as D}from"a";import{type as}from"a";import{type as as}from"a";import{type as}from"a";import{type type}from"a";import{type type}from"a";import{type as b}from"a";import{type"a-b"as c}from"a";import{"a-b"as c}from"a";import{type default as A}from"a";import type from"a";import type type from"a";import type from from"a";import type A from"a"with{type:"json"};import type{A}from"a"with{type:"json"};import type a=require("a");import type type=require("a");export type{A};export type{A,B as C};export type{A}from"a";export type{default}from"a";export type{A}from"a"with{type:"json"};export type*from"a";export type*as A from"a";export{type A};export{type as};export{type A}from"a";export{type default}from"a";export type A=b;export type A<T>=b;export interface A{}export declare const a:b;export declare function a():b;export declare class A{}export declare enum A{}export declare const enum A{}export declare namespace A{}export declare type A=b;export declare interface A{}export declare abstract class A{}export abstract class A{}export namespace A{}export default interface A{}export default abstract class{}export default function f<T>(a:T):T;export{type a as type};export{};import"a";import from,{oneName}from"a";import async,*as oneNamespace from"a";import two,{type B}from"a";import three,*as threeNamespace from"a";const exported=1;export{exported as type};
```
