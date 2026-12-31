## blanks: errors

```
error[1872,1879]:unsupported-typescript-syntax
```

## writes TypeScript's nodes: tree

```
Program[0,4113] sourceType="module"
  body[0]: TSTypeAliasDeclaration[0,107]
    id: Identifier[5,14] name="LongUnion"
    typeAnnotation: TSUnionType[17,106]
      types[0]: TSLiteralType[17,38]
        literal: Literal[17,38] value="aaaaaaaaaaaaaaaaaaa" raw="\"aaaaaaaaaaaaaaaaaaa\""
      types[1]: TSLiteralType[41,66]
        literal: Literal[41,66] value="bbbbbbbbbbbbbbbbbbbbbbb" raw="\"bbbbbbbbbbbbbbbbbbbbbbb\""
      types[2]: TSLiteralType[69,92]
        literal: Literal[69,92] value="ccccccccccccccccccccc" raw="\"ccccccccccccccccccccc\""
      types[3]: TSLiteralType[95,106]
        literal: Literal[95,106] value="ddddddddd" raw="\"ddddddddd\""
  body[1]: TSTypeAliasDeclaration[108,218]
    id: Identifier[113,119] name="Shapes"
    typeAnnotation: TSUnionType[122,217]
      types[0]: TSTypeLiteral[122,171]
        members[0]: TSPropertySignature[124,139]
          key: Identifier[124,128] name="kind"
          typeAnnotation: TSTypeAnnotation[128,138]
            typeAnnotation: TSLiteralType[130,138]
              literal: Literal[130,138] value="circle" raw="\"circle\""
        members[1]: TSPropertySignature[140,155]
          key: Identifier[140,146] name="radius"
          typeAnnotation: TSTypeAnnotation[146,154]
            typeAnnotation: TSNumberKeyword[148,154]
        members[2]: TSPropertySignature[156,169]
          key: Identifier[156,162] name="center"
          typeAnnotation: TSTypeAnnotation[162,169]
            typeAnnotation: TSTypeReference[164,169]
              typeName: Identifier[164,169] name="Point"
      types[1]: TSTypeLiteral[174,217]
        members[0]: TSPropertySignature[176,191]
          key: Identifier[176,180] name="kind"
          typeAnnotation: TSTypeAnnotation[180,190]
            typeAnnotation: TSLiteralType[182,190]
              literal: Literal[182,190] value="square" raw="\"square\""
        members[1]: TSPropertySignature[192,205]
          key: Identifier[192,196] name="side"
          typeAnnotation: TSTypeAnnotation[196,204]
            typeAnnotation: TSNumberKeyword[198,204]
        members[2]: TSPropertySignature[206,215]
          key: Identifier[206,208] name="at"
          typeAnnotation: TSTypeAnnotation[208,215]
            typeAnnotation: TSTypeReference[210,215]
              typeName: Identifier[210,215] name="Point"
  body[2]: TSTypeAliasDeclaration[219,326]
    id: Identifier[224,229] name="Mixed"
    typeAnnotation: TSIntersectionType[232,325]
      types[0]: TSTypeReference[232,236]
        typeName: Identifier[232,236] name="Base"
      types[1]: TSTypeLiteral[239,272]
        members[0]: TSPropertySignature[241,255]
          key: Identifier[241,246] name="first"
          typeAnnotation: TSTypeAnnotation[246,254]
            typeAnnotation: TSStringKeyword[248,254]
        members[1]: TSPropertySignature[256,270]
          key: Identifier[256,262] name="second"
          typeAnnotation: TSTypeAnnotation[262,270]
            typeAnnotation: TSNumberKeyword[264,270]
      types[2]: TSTypeReference[275,303]
        typeName: Identifier[275,303] name="AnotherVeryLongInterfaceName"
      types[3]: TSTypeReference[306,325]
        typeName: Identifier[306,325] name="YetAnotherOneOfThem"
  body[3]: TSTypeAliasDeclaration[327,426]
    id: Identifier[332,337] name="Names"
    typeAnnotation: TSIntersectionType[340,425]
      types[0]: TSTypeReference[340,366]
        typeName: Identifier[340,366] name="FirstVeryLongInterfaceName"
      types[1]: TSTypeReference[369,396]
        typeName: Identifier[369,396] name="SecondVeryLongInterfaceName"
      types[2]: TSTypeReference[399,425]
        typeName: Identifier[399,425] name="ThirdVeryLongInterfaceName"
  body[4]: TSTypeAliasDeclaration[427,540]
    id: Identifier[432,436] name="Kind"
    typeParameters: TSTypeParameterDeclaration[436,439]
      params: TSTypeParameter[437,438]
        name: Identifier[437,438] name="T"
    typeAnnotation: TSConditionalType[442,539]
      checkType: TSTypeReference[442,443]
        typeName: Identifier[442,443] name="T"
      extendsType: TSStringKeyword[452,458]
      trueType: TSLiteralType[461,469]
        literal: Literal[461,469] value="string" raw="\"string\""
      falseType: TSConditionalType[472,539]
        checkType: TSTypeReference[472,473]
          typeName: Identifier[472,473] name="T"
        extendsType: TSNumberKeyword[482,488]
        trueType: TSLiteralType[491,499]
          literal: Literal[491,499] value="number" raw="\"number\""
        falseType: TSConditionalType[502,539]
          checkType: TSTypeReference[502,503]
            typeName: Identifier[502,503] name="T"
          extendsType: TSBooleanKeyword[512,519]
          trueType: TSLiteralType[522,531]
            literal: Literal[522,531] value="boolean" raw="\"boolean\""
          falseType: TSNeverKeyword[534,539]
  body[5]: TSTypeAliasDeclaration[541,651]
    id: Identifier[546,549] name="One"
    typeParameters: TSTypeParameterDeclaration[549,552]
      params: TSTypeParameter[550,551]
        name: Identifier[550,551] name="T"
    typeAnnotation: TSConditionalType[555,650]
      checkType: TSTypeReference[555,556]
        typeName: Identifier[555,556] name="T"
      extendsType: TSTypeReference[565,597]
        typeName: Identifier[565,578] name="ReadonlyArray"
        typeArguments: TSTypeParameterInstantiation[578,597]
          params: TSInferType[579,596]
            typeParameter: TSTypeParameter[585,596]
              name: Identifier[585,596] name="ElementType"
      trueType: TSTypeReference[600,629]
        typeName: Identifier[600,616] name="ProcessedElement"
        typeArguments: TSTypeParameterInstantiation[616,629]
          params: TSTypeReference[617,628]
            typeName: Identifier[617,628] name="ElementType"
      falseType: TSTypeReference[632,650]
        typeName: Identifier[632,647] name="NotAnArrayAtAll"
        typeArguments: TSTypeParameterInstantiation[647,650]
          params: TSTypeReference[648,649]
            typeName: Identifier[648,649] name="T"
  body[6]: TSTypeAliasDeclaration[652,759]
    id: Identifier[657,664] name="Handler"
    typeAnnotation: TSFunctionType[667,758]
      params[0]: Identifier[668,692] name="request"
        typeAnnotation: TSTypeAnnotation[675,692]
          typeAnnotation: TSTypeReference[677,692]
            typeName: Identifier[677,692] name="IncomingMessage"
      params[1]: Identifier[694,718] name="response"
        typeAnnotation: TSTypeAnnotation[702,718]
          typeAnnotation: TSTypeReference[704,718]
            typeName: Identifier[704,718] name="ServerResponse"
      params[2]: Identifier[720,749] name="next"
        typeAnnotation: TSTypeAnnotation[724,749]
          typeAnnotation: TSFunctionType[726,749]
            params: Identifier[727,740] name="error" optional
              typeAnnotation: TSTypeAnnotation[733,740]
                typeAnnotation: TSTypeReference[735,740]
                  typeName: Identifier[735,740] name="Error"
            returnType: TSTypeAnnotation[742,749]
              typeAnnotation: TSVoidKeyword[745,749]
      returnType: TSTypeAnnotation[751,758]
        typeAnnotation: TSVoidKeyword[754,758]
  body[7]: TSTypeAliasDeclaration[760,864]
    id: Identifier[765,770] name="Tuple"
    typeAnnotation: TSTupleType[773,863]
      elementTypes[0]: TSNamedTupleMember[774,794]
        label: Identifier[774,786] name="firstElement"
        elementType: TSStringKeyword[788,794]
      elementTypes[1]: TSNamedTupleMember[796,817]
        label: Identifier[796,809] name="secondElement"
        elementType: TSNumberKeyword[811,817]
      elementTypes[2]: TSNamedTupleMember[819,840]
        label: Identifier[819,831] name="thirdElement"
        elementType: TSBooleanKeyword[833,840]
      elementTypes[3]: TSRestType[842,862]
        typeAnnotation: TSNamedTupleMember[845,862]
          label: Identifier[845,851] name="others"
          elementType: TSArrayType[853,862]
            elementType: TSUnknownKeyword[853,860]
  body[8]: TSTypeAliasDeclaration[865,972]
    id: Identifier[870,876] name="Mapped"
    typeParameters: TSTypeParameterDeclaration[876,879]
      params: TSTypeParameter[877,878]
        name: Identifier[877,878] name="T"
    typeAnnotation: TSMappedType[882,971] readonly=true optional=true
      key: Identifier[894,897] name="Key"
      constraint: TSTypeOperator[901,908] operator="keyof"
        typeAnnotation: TSTypeReference[907,908]
          typeName: Identifier[907,908] name="T"
      nameType: TSTemplateLiteralType[912,944]
        quasis[0]: TemplateElement[913,916] value={"raw":"get","cooked":"get"}
        quasis[1]: TemplateElement[943,943] value={"raw":"","cooked":""} tail
        types: TSTypeReference[918,942]
          typeName: Identifier[918,928] name="Capitalize"
          typeArguments: TSTypeParameterInstantiation[928,942]
            params: TSIntersectionType[929,941]
              types[0]: TSTypeReference[929,932]
                typeName: Identifier[929,932] name="Key"
              types[1]: TSStringKeyword[935,941]
      typeAnnotation: TSFunctionType[948,969]
        returnType: TSTypeAnnotation[951,969]
          typeAnnotation: TSTypeReference[954,969]
            typeName: Identifier[954,961] name="Promise"
            typeArguments: TSTypeParameterInstantiation[961,969]
              params: TSIndexedAccessType[962,968]
                objectType: TSTypeReference[962,963]
                  typeName: Identifier[962,963] name="T"
                indexType: TSTypeReference[964,967]
                  typeName: Identifier[964,967] name="Key"
  body[9]: TSTypeAliasDeclaration[973,1077]
    id: Identifier[978,986] name="Nullable"
    typeAnnotation: TSUnionType[989,1076]
      types[0]: TSTypeLiteral[989,1069]
        members[0]: TSPropertySignature[991,1005]
          key: Identifier[991,996] name="first"
          typeAnnotation: TSTypeAnnotation[996,1004]
            typeAnnotation: TSStringKeyword[998,1004]
        members[1]: TSPropertySignature[1006,1021]
          key: Identifier[1006,1012] name="second"
          typeAnnotation: TSTypeAnnotation[1012,1020]
            typeAnnotation: TSNumberKeyword[1014,1020]
        members[2]: TSPropertySignature[1022,1037]
          key: Identifier[1022,1027] name="third"
          typeAnnotation: TSTypeAnnotation[1027,1036]
            typeAnnotation: TSBooleanKeyword[1029,1036]
        members[3]: TSPropertySignature[1038,1053]
          key: Identifier[1038,1044] name="fourth"
          typeAnnotation: TSTypeAnnotation[1044,1052]
            typeAnnotation: TSStringKeyword[1046,1052]
        members[4]: TSPropertySignature[1054,1067]
          key: Identifier[1054,1059] name="fifth"
          typeAnnotation: TSTypeAnnotation[1059,1067]
            typeAnnotation: TSStringKeyword[1061,1067]
      types[1]: TSNullKeyword[1072,1076]
  body[10]: TSTypeAliasDeclaration[1078,1187]
    id: Identifier[1083,1090] name="Generic"
    typeAnnotation: TSTypeReference[1093,1186]
      typeName: Identifier[1093,1108] name="SomeGenericType"
      typeArguments: TSTypeParameterInstantiation[1108,1186]
        params[0]: TSTypeReference[1109,1126]
          typeName: Identifier[1109,1126] name="FirstTypeArgument"
        params[1]: TSTypeReference[1128,1146]
          typeName: Identifier[1128,1146] name="SecondTypeArgument"
        params[2]: TSTypeReference[1148,1165]
          typeName: Identifier[1148,1165] name="ThirdTypeArgument"
        params[3]: TSTypeReference[1167,1185]
          typeName: Identifier[1167,1185] name="FourthTypeArgument"
  body[11]: TSTypeAliasDeclaration[1188,1301]
    id: Identifier[1193,1205] name="WithDefaults"
    typeParameters: TSTypeParameterDeclaration[1205,1292]
      params[0]: TSTypeParameter[1206,1240]
        name: Identifier[1206,1220] name="FirstParameter"
        constraint: TSObjectKeyword[1229,1235]
        default: TSTypeLiteral[1238,1240]
      params[1]: TSTypeParameter[1242,1266]
        name: Identifier[1242,1257] name="SecondParameter"
        default: TSStringKeyword[1260,1266]
      params[2]: TSTypeParameter[1268,1291]
        name: Identifier[1268,1282] name="ThirdParameter"
        default: TSNumberKeyword[1285,1291]
    typeAnnotation: TSNeverKeyword[1295,1300]
  body[12]: TSInterfaceDeclaration[1302,1738]
    id: Identifier[1312,1319] name="Service"
    typeParameters: TSTypeParameterDeclaration[1319,1336]
      params[0]: TSTypeParameter[1320,1326]
        name: Identifier[1320,1326] name="TInput"
      params[1]: TSTypeParameter[1328,1335]
        name: Identifier[1328,1335] name="TOutput"
    extends[0]: TSInterfaceHeritage[1345,1364]
      expression: Identifier[1345,1356] name="BaseService"
      typeArguments: TSTypeParameterInstantiation[1356,1364]
        params: TSTypeReference[1357,1363]
          typeName: Identifier[1357,1363] name="TInput"
    extends[1]: TSInterfaceHeritage[1366,1376]
      expression: Identifier[1366,1376] name="Disposable"
    extends[2]: TSInterfaceHeritage[1378,1405]
      expression: Identifier[1378,1390] name="EventEmitter"
      typeArguments: TSTypeParameterInstantiation[1390,1405]
        params: TSTypeReference[1391,1404]
          typeName: Identifier[1391,1404] name="ServiceEvents"
    extends[3]: TSInterfaceHeritage[1407,1412]
      expression: Identifier[1407,1412] name="Other"
    body: TSInterfaceBody[1413,1738]
      body[0]: TSMethodSignature[1417,1526] kind="method"
        key: Identifier[1417,1420] name="run"
        params[0]: Identifier[1421,1434] name="input"
          typeAnnotation: TSTypeAnnotation[1426,1434]
            typeAnnotation: TSTypeReference[1428,1434]
              typeName: Identifier[1428,1434] name="TInput"
        params[1]: Identifier[1436,1506] name="options" optional
          typeAnnotation: TSTypeAnnotation[1444,1506]
            typeAnnotation: TSTypeLiteral[1446,1506]
              members[0]: TSPropertySignature[1448,1469] optional
                key: Identifier[1448,1454] name="signal"
                typeAnnotation: TSTypeAnnotation[1455,1468]
                  typeAnnotation: TSTypeReference[1457,1468]
                    typeName: Identifier[1457,1468] name="AbortSignal"
              members[1]: TSPropertySignature[1470,1487] optional
                key: Identifier[1470,1477] name="timeout"
                typeAnnotation: TSTypeAnnotation[1478,1486]
                  typeAnnotation: TSNumberKeyword[1480,1486]
              members[2]: TSPropertySignature[1488,1504] optional
                key: Identifier[1488,1495] name="retries"
                typeAnnotation: TSTypeAnnotation[1496,1504]
                  typeAnnotation: TSNumberKeyword[1498,1504]
        returnType: TSTypeAnnotation[1507,1525]
          typeAnnotation: TSTypeReference[1509,1525]
            typeName: Identifier[1509,1516] name="Promise"
            typeArguments: TSTypeParameterInstantiation[1516,1525]
              params: TSTypeReference[1517,1524]
                typeName: Identifier[1517,1524] name="TOutput"
      body[1]: TSPropertySignature[1530,1552] readonly
        key: Identifier[1539,1543] name="name"
        typeAnnotation: TSTypeAnnotation[1543,1551]
          typeAnnotation: TSStringKeyword[1545,1551]
      body[2]: TSMethodSignature[1555,1661] kind="method"
        key: Identifier[1555,1557] name="on"
        params[0]: Identifier[1558,1580] name="event"
          typeAnnotation: TSTypeAnnotation[1563,1580]
            typeAnnotation: TSUnionType[1565,1580]
              types[0]: TSLiteralType[1565,1568]
                literal: Literal[1565,1568] value="a" raw="\"a\""
              types[1]: TSLiteralType[1571,1574]
                literal: Literal[1571,1574] value="b" raw="\"b\""
              types[2]: TSLiteralType[1577,1580]
                literal: Literal[1577,1580] value="c" raw="\"c\""
        params[1]: Identifier[1582,1653] name="listener"
          typeAnnotation: TSTypeAnnotation[1590,1653]
            typeAnnotation: TSFunctionType[1592,1653]
              params: Identifier[1593,1628] name="payload"
                typeAnnotation: TSTypeAnnotation[1600,1628]
                  typeAnnotation: TSTypeReference[1602,1628]
                    typeName: Identifier[1602,1611] name="PayloadOf"
                    typeArguments: TSTypeParameterInstantiation[1611,1628]
                      params: TSUnionType[1612,1627]
                        types[0]: TSLiteralType[1612,1615]
                          literal: Literal[1612,1615] value="a" raw="\"a\""
                        types[1]: TSLiteralType[1618,1621]
                          literal: Literal[1618,1621] value="b" raw="\"b\""
                        types[2]: TSLiteralType[1624,1627]
                          literal: Literal[1624,1627] value="c" raw="\"c\""
              returnType: TSTypeAnnotation[1630,1653]
                typeAnnotation: TSUnionType[1633,1653]
                  types[0]: TSVoidKeyword[1633,1637]
                  types[1]: TSTypeReference[1640,1653]
                    typeName: Identifier[1640,1647] name="Promise"
                    typeArguments: TSTypeParameterInstantiation[1647,1653]
                      params: TSVoidKeyword[1648,1652]
        returnType: TSTypeAnnotation[1654,1660]
          typeAnnotation: TSThisType[1656,1660]
      body[3]: TSConstructSignatureDeclaration[1664,1710]
        params: Identifier[1669,1682] name="value"
          typeAnnotation: TSTypeAnnotation[1674,1682]
            typeAnnotation: TSStringKeyword[1676,1682]
        returnType: TSTypeAnnotation[1683,1709]
          typeAnnotation: TSTypeReference[1685,1709]
            typeName: Identifier[1685,1692] name="Service"
            typeArguments: TSTypeParameterInstantiation[1692,1709]
              params[0]: TSTypeReference[1693,1699]
                typeName: Identifier[1693,1699] name="TInput"
              params[1]: TSTypeReference[1701,1708]
                typeName: Identifier[1701,1708] name="TOutput"
      body[4]: TSIndexSignature[1713,1736]
        parameters: Identifier[1714,1725] name="key"
          typeAnnotation: TSTypeAnnotation[1717,1725]
            typeAnnotation: TSStringKeyword[1719,1725]
        typeAnnotation: TSTypeAnnotation[1726,1735]
          typeAnnotation: TSUnknownKeyword[1728,1735]
  body[13]: ClassDeclaration[1739,2124]
    id: Identifier[1745,1755] name="Repository"
    typeParameters: TSTypeParameterDeclaration[1755,1779]
      params: TSTypeParameter[1756,1778]
        name: Identifier[1756,1763] name="TEntity"
        constraint: TSTypeReference[1772,1778]
          typeName: Identifier[1772,1778] name="Entity"
    superClass: Identifier[1788,1802] name="BaseRepository"
    superTypeArguments: TSTypeParameterInstantiation[1802,1811]
      params: TSTypeReference[1803,1810]
        typeName: Identifier[1803,1810] name="TEntity"
    implements[0]: TSClassImplements[1823,1838]
      expression: Identifier[1823,1829] name="Reader"
      typeArguments: TSTypeParameterInstantiation[1829,1838]
        params: TSTypeReference[1830,1837]
          typeName: Identifier[1830,1837] name="TEntity"
    implements[1]: TSClassImplements[1840,1855]
      expression: Identifier[1840,1846] name="Writer"
      typeArguments: TSTypeParameterInstantiation[1846,1855]
        params: TSTypeReference[1847,1854]
          typeName: Identifier[1847,1854] name="TEntity"
    body: ClassBody[1856,2124]
      body[0]: MethodDefinition[1860,1952] kind="constructor"
        key: Identifier[1860,1871] name="constructor"
        value: FunctionExpression[1871,1952]
          params[0]: TSParameterProperty[1872,1911] readonly accessibility="private"
            parameter: Identifier[1889,1911] name="connection"
              typeAnnotation: TSTypeAnnotation[1899,1911]
                typeAnnotation: TSTypeReference[1901,1911]
                  typeName: Identifier[1901,1911] name="Connection"
          params[1]: TSParameterProperty[1913,1932] accessibility="public"
            parameter: Identifier[1920,1932] name="name"
              typeAnnotation: TSTypeAnnotation[1924,1932]
                typeAnnotation: TSStringKeyword[1926,1932]
          body: BlockStatement[1934,1952]
            body: ExpressionStatement[1940,1948]
              expression: CallExpression[1940,1947]
                callee: Super[1940,1945]
      body[1]: MethodDefinition[1955,2122] kind="method"
        key: Identifier[1955,1959] name="find"
        value: FunctionExpression[1959,2122]
          params[0]: Identifier[1960,1983] name="where"
            typeAnnotation: TSTypeAnnotation[1965,1983]
              typeAnnotation: TSTypeReference[1967,1983]
                typeName: Identifier[1967,1974] name="Partial"
                typeArguments: TSTypeParameterInstantiation[1974,1983]
                  params: TSTypeReference[1975,1982]
                    typeName: Identifier[1975,1982] name="TEntity"
          params[1]: AssignmentPattern[1985,2019]
            left: Identifier[1985,2014] name="options"
              typeAnnotation: TSTypeAnnotation[1992,2014]
                typeAnnotation: TSTypeReference[1994,2014]
                  typeName: Identifier[1994,2005] name="FindOptions"
                  typeArguments: TSTypeParameterInstantiation[2005,2014]
                    params: TSTypeReference[2006,2013]
                      typeName: Identifier[2006,2013] name="TEntity"
            right: ObjectExpression[2017,2019]
          params[2]: Identifier[2021,2046] name="transaction" optional
            typeAnnotation: TSTypeAnnotation[2033,2046]
              typeAnnotation: TSTypeReference[2035,2046]
                typeName: Identifier[2035,2046] name="Transaction"
          returnType: TSTypeAnnotation[2047,2067]
            typeAnnotation: TSTypeReference[2049,2067]
              typeName: Identifier[2049,2056] name="Promise"
              typeArguments: TSTypeParameterInstantiation[2056,2067]
                params: TSArrayType[2057,2066]
                  elementType: TSTypeReference[2057,2064]
                    typeName: Identifier[2057,2064] name="TEntity"
          body: BlockStatement[2068,2122]
            body: ReturnStatement[2074,2118]
              argument: CallExpression[2081,2117]
                callee: MemberExpression[2081,2091]
                  object: ThisExpression[2081,2085]
                  property: Identifier[2086,2091] name="query"
                arguments[0]: TSAsExpression[2092,2106]
                  expression: Identifier[2092,2097] name="where"
                  typeAnnotation: TSTypeReference[2101,2106]
                    typeName: Identifier[2101,2106] name="Where"
                arguments[1]: TSNonNullExpression[2108,2116]
                  expression: Identifier[2108,2115] name="options"
  body[14]: ClassDeclaration[2125,2165]
    id: Identifier[2131,2136] name="Small"
    superClass: Identifier[2145,2149] name="Base"
    implements: TSClassImplements[2161,2162]
      expression: Identifier[2161,2162] name="A"
    body: ClassBody[2163,2165]
  body[15]: FunctionDeclaration[2166,2296]
    id: Identifier[2175,2184] name="component"
    params: ObjectPattern[2185,2275]
      properties[0]: Property[2187,2192] shorthand kind="init"
        key: Identifier[2187,2192] name="title"
        value: Identifier[2187,2192] name="title"
      properties[1]: Property[2194,2202] shorthand kind="init"
        key: Identifier[2194,2202] name="children"
        value: Identifier[2194,2202] name="children"
      properties[2]: Property[2204,2211] shorthand kind="init"
        key: Identifier[2204,2211] name="onClick"
        value: Identifier[2204,2211] name="onClick"
      typeAnnotation: TSTypeAnnotation[2213,2275]
        typeAnnotation: TSTypeLiteral[2215,2275]
          members[0]: TSPropertySignature[2217,2231]
            key: Identifier[2217,2222] name="title"
            typeAnnotation: TSTypeAnnotation[2222,2230]
              typeAnnotation: TSStringKeyword[2224,2230]
          members[1]: TSPropertySignature[2232,2253] optional
            key: Identifier[2232,2240] name="children"
            typeAnnotation: TSTypeAnnotation[2241,2252]
              typeAnnotation: TSTypeReference[2243,2252]
                typeName: Identifier[2243,2252] name="ReactNode"
          members[2]: TSPropertySignature[2254,2273]
            key: Identifier[2254,2261] name="onClick"
            typeAnnotation: TSTypeAnnotation[2261,2273]
              typeAnnotation: TSFunctionType[2263,2273]
                returnType: TSTypeAnnotation[2266,2273]
                  typeAnnotation: TSVoidKeyword[2269,2273]
    body: BlockStatement[2277,2296]
      body: ReturnStatement[2281,2294]
        argument: Identifier[2288,2293] name="title"
  body[16]: FunctionDeclaration[2297,2414]
    id: Identifier[2306,2310] name="long"
    params[0]: Identifier[2311,2324] name="first"
      typeAnnotation: TSTypeAnnotation[2316,2324]
        typeAnnotation: TSStringKeyword[2318,2324]
    params[1]: Identifier[2326,2353] name="second"
      typeAnnotation: TSTypeAnnotation[2332,2353]
        typeAnnotation: TSTypeReference[2334,2353]
          typeName: Identifier[2334,2337] name="Map"
          typeArguments: TSTypeParameterInstantiation[2337,2353]
            params[0]: TSStringKeyword[2338,2344]
            params[1]: TSNumberKeyword[2346,2352]
    params[2]: Identifier[2355,2383] name="third"
      typeAnnotation: TSTypeAnnotation[2360,2383]
        typeAnnotation: TSTypeReference[2362,2383]
          typeName: Identifier[2362,2375] name="ReadonlyArray"
          typeArguments: TSTypeParameterInstantiation[2375,2383]
            params: TSStringKeyword[2376,2382]
    params[3]: AssignmentPattern[2385,2395]
      left: Identifier[2385,2391] name="fourth"
      right: Literal[2394,2395] value=1 raw="1"
    returnType: TSTypeAnnotation[2396,2411]
      typeAnnotation: TSTypePredicate[2398,2411] asserts
        parameterName: Identifier[2406,2411] name="first"
    body: BlockStatement[2412,2414]
  body[17]: VariableDeclaration[2415,2530] kind="let"
    declarations: VariableDeclarator[2419,2529]
      id: Identifier[2419,2514] name="value"
        typeAnnotation: TSTypeAnnotation[2424,2514]
          typeAnnotation: TSUnionType[2426,2514]
            types[0]: TSLiteralType[2426,2452]
              literal: Literal[2426,2452] value="aaaaaaaaaaaaaaaaaaaaaaaa" raw="\"aaaaaaaaaaaaaaaaaaaaaaaa\""
            types[1]: TSLiteralType[2455,2487]
              literal: Literal[2455,2487] value="bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb" raw="\"bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb\""
            types[2]: TSLiteralType[2490,2514]
              literal: Literal[2490,2514] value="cccccccccccccccccccccc" raw="\"cccccccccccccccccccccc\""
      init: TSAsExpression[2517,2529]
        expression: Literal[2517,2520] value="a" raw="\"a\""
        typeAnnotation: TSNeverKeyword[2524,2529]
  body[18]: VariableDeclaration[2531,2642] kind="const"
    declarations: VariableDeclarator[2537,2641]
      id: Identifier[2537,2587] name="map"
        typeAnnotation: TSTypeAnnotation[2540,2587]
          typeAnnotation: TSTypeReference[2542,2587]
            typeName: Identifier[2542,2545] name="Map"
            typeArguments: TSTypeParameterInstantiation[2545,2587]
              params[0]: TSStringKeyword[2546,2552]
              params[1]: TSTypeLiteral[2554,2586]
                members[0]: TSPropertySignature[2556,2570]
                  key: Identifier[2556,2561] name="count"
                  typeAnnotation: TSTypeAnnotation[2561,2569]
                    typeAnnotation: TSNumberKeyword[2563,2569]
                members[1]: TSPropertySignature[2571,2584]
                  key: Identifier[2571,2576] name="label"
                  typeAnnotation: TSTypeAnnotation[2576,2584]
                    typeAnnotation: TSStringKeyword[2578,2584]
      init: NewExpression[2590,2641]
        callee: Identifier[2594,2597] name="Map"
        typeArguments: TSTypeParameterInstantiation[2597,2639]
          params[0]: TSStringKeyword[2598,2604]
          params[1]: TSTypeLiteral[2606,2638]
            members[0]: TSPropertySignature[2608,2622]
              key: Identifier[2608,2613] name="count"
              typeAnnotation: TSTypeAnnotation[2613,2621]
                typeAnnotation: TSNumberKeyword[2615,2621]
            members[1]: TSPropertySignature[2623,2636]
              key: Identifier[2623,2628] name="label"
              typeAnnotation: TSTypeAnnotation[2628,2636]
                typeAnnotation: TSStringKeyword[2630,2636]
  body[19]: TSModuleDeclaration[2643,2768] declare kind="module"
    id: Literal[2658,2661] value="a" raw="\"a\""
    body: TSModuleBlock[2662,2768]
      body[0]: ExportNamedDeclaration[2666,2689] exportKind="type"
        declaration: TSTypeAliasDeclaration[2673,2689]
          id: Identifier[2678,2679] name="B"
          typeAnnotation: TSStringKeyword[2682,2688]
      body[1]: TSDeclareFunction[2693,2728]
        id: Identifier[2702,2710] name="overload"
        params: Identifier[2711,2720] name="a"
          typeAnnotation: TSTypeAnnotation[2712,2720]
            typeAnnotation: TSStringKeyword[2714,2720]
        returnType: TSTypeAnnotation[2721,2727]
          typeAnnotation: TSVoidKeyword[2723,2727]
      body[2]: TSDeclareFunction[2731,2766]
        id: Identifier[2740,2748] name="overload"
        params: Identifier[2749,2758] name="a"
          typeAnnotation: TSTypeAnnotation[2750,2758]
            typeAnnotation: TSNumberKeyword[2752,2758]
        returnType: TSTypeAnnotation[2759,2765]
          typeAnnotation: TSVoidKeyword[2761,2765]
  body[20]: TSEnumDeclaration[2769,2812]
    id: Identifier[2774,2779] name="Color"
    body: TSEnumBody[2780,2812]
      members[0]: TSEnumMember[2782,2793]
        id: Identifier[2782,2785] name="Red"
        initializer: Literal[2788,2793] value="red" raw="\"red\""
      members[1]: TSEnumMember[2795,2810]
        id: Identifier[2795,2800] name="Green"
        initializer: Literal[2803,2810] value="green" raw="\"green\""
  body[21]: TSTypeAliasDeclaration[2813,2918]
    id: Identifier[2818,2822] name="Read"
    typeAnnotation: TSTypeReference[2825,2917]
      typeName: Identifier[2825,2830] name="Array"
      typeArguments: TSTypeParameterInstantiation[2830,2917]
        params: TSUnionType[2831,2916]
          types[0]: TSLiteralType[2831,2858]
            literal: Literal[2831,2858] value="aaaaaaaaaaaaaaaaaaaaaaaaa" raw="\"aaaaaaaaaaaaaaaaaaaaaaaaa\""
          types[1]: TSLiteralType[2861,2888]
            literal: Literal[2861,2888] value="bbbbbbbbbbbbbbbbbbbbbbbbb" raw="\"bbbbbbbbbbbbbbbbbbbbbbbbb\""
          types[2]: TSLiteralType[2891,2916]
            literal: Literal[2891,2916] value="ccccccccccccccccccccccc" raw="\"ccccccccccccccccccccccc\""
  body[22]: TSTypeAliasDeclaration[2919,3023]
    id: Identifier[2924,2930] name="Parted"
    typeAnnotation: TSArrayType[2933,3022]
      elementType: TSUnionType[2934,3019]
        types[0]: TSLiteralType[2934,2961]
          literal: Literal[2934,2961] value="aaaaaaaaaaaaaaaaaaaaaaaaa" raw="\"aaaaaaaaaaaaaaaaaaaaaaaaa\""
        types[1]: TSLiteralType[2964,2991]
          literal: Literal[2964,2991] value="bbbbbbbbbbbbbbbbbbbbbbbbb" raw="\"bbbbbbbbbbbbbbbbbbbbbbbbb\""
        types[2]: TSLiteralType[2994,3019]
          literal: Literal[2994,3019] value="ccccccccccccccccccccccc" raw="\"ccccccccccccccccccccccc\""
  body[23]: TSTypeAliasDeclaration[3024,3139]
    id: Identifier[3029,3035] name="Spread"
    typeAnnotation: TSIntersectionType[3038,3138]
      types[0]: TSTypeReference[3038,3042]
        typeName: Identifier[3038,3042] name="Base"
      types[1]: TSTypeLiteral[3045,3094]
        members[0]: TSPropertySignature[3047,3061]
          key: Identifier[3047,3052] name="first"
          typeAnnotation: TSTypeAnnotation[3052,3060]
            typeAnnotation: TSStringKeyword[3054,3060]
        members[1]: TSPropertySignature[3062,3077]
          key: Identifier[3062,3068] name="second"
          typeAnnotation: TSTypeAnnotation[3068,3076]
            typeAnnotation: TSNumberKeyword[3070,3076]
        members[2]: TSPropertySignature[3078,3092]
          key: Identifier[3078,3083] name="third"
          typeAnnotation: TSTypeAnnotation[3083,3092]
            typeAnnotation: TSBooleanKeyword[3085,3092]
      types[2]: TSTypeLiteral[3097,3130]
        members[0]: TSPropertySignature[3099,3114]
          key: Identifier[3099,3105] name="fourth"
          typeAnnotation: TSTypeAnnotation[3105,3113]
            typeAnnotation: TSStringKeyword[3107,3113]
        members[1]: TSPropertySignature[3115,3128]
          key: Identifier[3115,3120] name="fifth"
          typeAnnotation: TSTypeAnnotation[3120,3128]
            typeAnnotation: TSNumberKeyword[3122,3128]
      types[3]: TSTypeReference[3133,3138]
        typeName: Identifier[3133,3138] name="Other"
  body[24]: TSTypeAliasDeclaration[3140,3194]
    id: Identifier[3145,3151] name="Broken"
    typeAnnotation: TSTypeLiteral[3154,3193]
      members[0]: TSPropertySignature[3158,3167]
        key: Identifier[3158,3159] name="a"
        typeAnnotation: TSTypeAnnotation[3159,3167]
          typeAnnotation: TSStringKeyword[3161,3167]
      members[1]: TSIndexSignature[3170,3191]
        parameters: Identifier[3171,3182] name="Key"
          typeAnnotation: TSTypeAnnotation[3174,3182]
            typeAnnotation: TSStringKeyword[3176,3182]
        typeAnnotation: TSTypeAnnotation[3183,3191]
          typeAnnotation: TSStringKeyword[3185,3191]
  body[25]: TSTypeAliasDeclaration[3195,3258]
    id: Identifier[3200,3209] name="BrokenMap"
    typeParameters: TSTypeParameterDeclaration[3209,3212]
      params: TSTypeParameter[3210,3211]
        name: Identifier[3210,3211] name="T"
    typeAnnotation: TSMappedType[3215,3257] readonly="-" optional="-"
      key: Identifier[3230,3233] name="Key"
      constraint: TSTypeOperator[3237,3244] operator="keyof"
        typeAnnotation: TSTypeReference[3243,3244]
          typeName: Identifier[3243,3244] name="T"
      typeAnnotation: TSIndexedAccessType[3249,3255]
        objectType: TSTypeReference[3249,3250]
          typeName: Identifier[3249,3250] name="T"
        indexType: TSTypeReference[3251,3254]
          typeName: Identifier[3251,3254] name="Key"
  body[26]: TSTypeAliasDeclaration[3259,3316]
    id: Identifier[3264,3269] name="Added"
    typeParameters: TSTypeParameterDeclaration[3269,3272]
      params: TSTypeParameter[3270,3271]
        name: Identifier[3270,3271] name="T"
    typeAnnotation: TSMappedType[3275,3315] readonly="+" optional="+"
      key: Identifier[3288,3291] name="Key"
      constraint: TSTypeOperator[3295,3302] operator="keyof"
        typeAnnotation: TSTypeReference[3301,3302]
          typeName: Identifier[3301,3302] name="T"
      typeAnnotation: TSIndexedAccessType[3307,3313]
        objectType: TSTypeReference[3307,3308]
          typeName: Identifier[3307,3308] name="T"
        indexType: TSTypeReference[3309,3312]
          typeName: Identifier[3309,3312] name="Key"
  body[27]: TSTypeAliasDeclaration[3317,3356]
    id: Identifier[3322,3327] name="Calls"
    typeAnnotation: TSTypeReference[3330,3355]
      typeName: Identifier[3330,3335] name="Array"
      typeArguments: TSTypeParameterInstantiation[3335,3355]
        params: TSFunctionType[3336,3354]
          typeParameters: TSTypeParameterDeclaration[3336,3339]
            params: TSTypeParameter[3337,3338]
              name: Identifier[3337,3338] name="T"
          params: Identifier[3340,3348] name="value"
            typeAnnotation: TSTypeAnnotation[3345,3348]
              typeAnnotation: TSTypeReference[3347,3348]
                typeName: Identifier[3347,3348] name="T"
          returnType: TSTypeAnnotation[3350,3354]
            typeAnnotation: TSTypeReference[3353,3354]
              typeName: Identifier[3353,3354] name="T"
  body[28]: VariableDeclaration[3357,3401] kind="let"
    declarations: VariableDeclarator[3361,3400]
      id: Identifier[3361,3400] name="query"
        typeAnnotation: TSTypeAnnotation[3366,3400]
          typeAnnotation: TSTypeQuery[3368,3400]
            exprName: Identifier[3375,3379] name="make"
            typeArguments: TSTypeParameterInstantiation[3379,3400]
              params: TSFunctionType[3381,3399]
                typeParameters: TSTypeParameterDeclaration[3381,3384]
                  params: TSTypeParameter[3382,3383]
                    name: Identifier[3382,3383] name="T"
                params: Identifier[3385,3393] name="value"
                  typeAnnotation: TSTypeAnnotation[3390,3393]
                    typeAnnotation: TSTypeReference[3392,3393]
                      typeName: Identifier[3392,3393] name="T"
                returnType: TSTypeAnnotation[3395,3399]
                  typeAnnotation: TSTypeReference[3398,3399]
                    typeName: Identifier[3398,3399] name="T"
  body[29]: VariableDeclaration[3402,3490] kind="let"
    declarations[0]: VariableDeclarator[3406,3433]
      id: Identifier[3406,3414] name="compared"
      init: BinaryExpression[3417,3433] operator=">"
        left: BinaryExpression[3418,3423] operator="<"
          left: Identifier[3418,3419] name="a"
          right: Identifier[3422,3423] name="b"
        right: SequenceExpression[3428,3432]
          expressions[0]: Identifier[3428,3429] name="c"
          expressions[1]: Identifier[3431,3432] name="d"
    declarations[1]: VariableDeclarator[3435,3464]
      id: Identifier[3435,3441] name="listed"
      init: CallExpression[3444,3464]
        callee: Identifier[3444,3445] name="f"
        arguments: CallExpression[3446,3463]
          callee: Identifier[3446,3447] name="a"
          typeArguments: TSTypeParameterInstantiation[3448,3456]
            params[0]: TSTypeReference[3450,3451]
              typeName: Identifier[3450,3451] name="b"
            params[1]: TSTypeReference[3453,3454]
              typeName: Identifier[3453,3454] name="c"
          arguments[0]: Identifier[3458,3459] name="d"
          arguments[1]: Identifier[3461,3462] name="e"
    declarations[2]: VariableDeclarator[3466,3489]
      id: Identifier[3466,3470] name="both"
      init: ArrayExpression[3473,3489]
        elements: CallExpression[3474,3488]
          callee: Identifier[3474,3475] name="a"
          typeArguments: TSTypeParameterInstantiation[3476,3484]
            params[0]: TSTypeReference[3478,3479]
              typeName: Identifier[3478,3479] name="b"
            params[1]: TSTypeReference[3481,3482]
              typeName: Identifier[3481,3482] name="c"
          arguments: Identifier[3486,3487] name="d"
  body[30]: VariableDeclaration[3491,3512] kind="let"
    declarations: VariableDeclarator[3495,3511]
      id: Identifier[3495,3511] name="own"
        typeAnnotation: TSTypeAnnotation[3498,3511]
          typeAnnotation: TSTypeReference[3501,3510]
            typeName: Identifier[3501,3510] name="intrinsic"
  body[31]: TSTypeAliasDeclaration[3513,3536]
    id: Identifier[3518,3521] name="Own"
    typeAnnotation: TSTypeReference[3525,3534]
      typeName: Identifier[3525,3534] name="intrinsic"
  body[32]: TSTypeAliasDeclaration[3537,3625]
    id: Identifier[3542,3548] name="Tested"
    typeParameters: TSTypeParameterDeclaration[3548,3551]
      params: TSTypeParameter[3549,3550]
        name: Identifier[3549,3550] name="T"
    typeAnnotation: TSConditionalType[3554,3624]
      checkType: TSTypeReference[3554,3555]
        typeName: Identifier[3554,3555] name="T"
      extendsType: TSFunctionType[3565,3606]
        params: Identifier[3566,3574] name="value"
          typeAnnotation: TSTypeAnnotation[3571,3574]
            typeAnnotation: TSTypeReference[3573,3574]
              typeName: Identifier[3573,3574] name="T"
        returnType: TSTypeAnnotation[3576,3606]
          typeAnnotation: TSInferType[3579,3606]
            typeParameter: TSTypeParameter[3585,3606]
              name: Identifier[3585,3591] name="Result"
              constraint: TSStringKeyword[3600,3606]
      trueType: TSTypeReference[3610,3616]
        typeName: Identifier[3610,3616] name="Result"
      falseType: TSNeverKeyword[3619,3624]
  body[33]: TSTypeAliasDeclaration[3626,3722]
    id: Identifier[3631,3636] name="Guard"
    typeParameters: TSTypeParameterDeclaration[3636,3639]
      params: TSTypeParameter[3637,3638]
        name: Identifier[3637,3638] name="T"
    typeAnnotation: TSConditionalType[3642,3721]
      checkType: TSTypeReference[3642,3643]
        typeName: Identifier[3642,3643] name="T"
      extendsType: TSFunctionType[3653,3703]
        params: Identifier[3654,3662] name="value"
          typeAnnotation: TSTypeAnnotation[3659,3662]
            typeAnnotation: TSTypeReference[3661,3662]
              typeName: Identifier[3661,3662] name="T"
        returnType: TSTypeAnnotation[3664,3703]
          typeAnnotation: TSTypePredicate[3667,3703]
            parameterName: Identifier[3667,3672] name="value"
            typeAnnotation: TSTypeAnnotation[3676,3703]
              typeAnnotation: TSInferType[3676,3703]
                typeParameter: TSTypeParameter[3682,3703]
                  name: Identifier[3682,3688] name="Result"
                  constraint: TSStringKeyword[3697,3703]
      trueType: TSTypeReference[3707,3713]
        typeName: Identifier[3707,3713] name="Result"
      falseType: TSNeverKeyword[3716,3721]
  body[34]: ExpressionStatement[3723,3822]
    expression: NewExpression[3723,3821]
      callee: CallExpression[3728,3810]
        callee: Identifier[3728,3756] name="makeAVeryLongConstructorName"
        arguments[0]: Identifier[3757,3778] name="firstVeryLongArgument"
        arguments[1]: Identifier[3780,3802] name="secondVeryLongArgument"
        arguments[2]: Identifier[3804,3809] name="third"
      typeArguments: TSTypeParameterInstantiation[3811,3819]
        params: TSStringKeyword[3812,3818]
  body[35]: ExpressionStatement[3823,3945]
    expression: CallExpression[3823,3944]
      callee: FunctionExpression[3824,3941]
        params[0]: Identifier[3834,3846] name="this"
          typeAnnotation: TSTypeAnnotation[3838,3846]
            typeAnnotation: TSTypeReference[3840,3846]
              typeName: Identifier[3840,3846] name="Window"
        params[1]: Identifier[3848,3878] name="firstVeryLongParameter"
          typeAnnotation: TSTypeAnnotation[3870,3878]
            typeAnnotation: TSStringKeyword[3872,3878]
        params[2]: Identifier[3880,3911] name="secondVeryLongParameter"
          typeAnnotation: TSTypeAnnotation[3903,3911]
            typeAnnotation: TSNumberKeyword[3905,3911]
        params[3]: Identifier[3913,3926] name="third"
          typeAnnotation: TSTypeAnnotation[3918,3926]
            typeAnnotation: TSNumberKeyword[3920,3926]
        body: BlockStatement[3928,3941]
          body: ReturnStatement[3930,3939]
            argument: Literal[3937,3938] value=1 raw="1"
  body[36]: ExpressionStatement[3946,4058]
    expression: CallExpression[3946,4057]
      callee: ArrowFunctionExpression[3947,4054] expression
        params[0]: Identifier[3948,3978] name="firstVeryLongParameter"
          typeAnnotation: TSTypeAnnotation[3970,3978]
            typeAnnotation: TSStringKeyword[3972,3978]
        params[1]: Identifier[3980,4011] name="secondVeryLongParameter"
          typeAnnotation: TSTypeAnnotation[4003,4011]
            typeAnnotation: TSNumberKeyword[4005,4011]
        params[2]: Identifier[4013,4039] name="thirdLongParameter"
          typeAnnotation: TSTypeAnnotation[4031,4039]
            typeAnnotation: TSNumberKeyword[4033,4039]
        body: ObjectExpression[4045,4053]
          properties: Property[4047,4051] kind="init"
            key: Identifier[4047,4048] name="a"
            value: Literal[4050,4051] value=1 raw="1"
  body[37]: VariableDeclaration[4059,4112] kind="let"
    declarations[0]: VariableDeclarator[4063,4087]
      id: Identifier[4063,4070] name="pattern"
      init: TSAsExpression[4073,4087]
        expression: Literal[4073,4076] raw="/a/"
        typeAnnotation: TSUnknownKeyword[4080,4087]
    declarations[1]: VariableDeclarator[4089,4111]
      id: Identifier[4089,4093] name="kept"
      init: UnaryExpression[4096,4111] prefix operator="!"
        argument: TSInstantiationExpression[4098,4110]
          expression: Identifier[4098,4102] name="make"
          typeArguments: TSTypeParameterInstantiation[4102,4110]
            params: TSStringKeyword[4103,4109]
```

## prints {"typescript":true,"mode":"beautify"}: code

```
type LongUnion =
  | "aaaaaaaaaaaaaaaaaaa"
  | "bbbbbbbbbbbbbbbbbbbbbbb"
  | "ccccccccccccccccccccc"
  | "ddddddddd";
type Shapes =
  | { kind: "circle"; radius: number; center: Point }
  | { kind: "square"; side: number; at: Point };
type Mixed = Base & {
  first: string;
  second: number;
} & AnotherVeryLongInterfaceName &
  YetAnotherOneOfThem;
type Names = FirstVeryLongInterfaceName &
  SecondVeryLongInterfaceName &
  ThirdVeryLongInterfaceName;
type Kind<T> = T extends string
  ? "string"
  : T extends number
    ? "number"
    : T extends boolean
      ? "boolean"
      : never;
type One<T> =
  T extends ReadonlyArray<infer ElementType>
    ? ProcessedElement<ElementType>
    : NotAnArrayAtAll<T>;
type Handler = (
  request: IncomingMessage,
  response: ServerResponse,
  next: (error?: Error) => void,
) => void;
type Tuple = [
  firstElement: string,
  secondElement: number,
  thirdElement: boolean,
  ...others: unknown[],
];
type Mapped<T> = {
  readonly [Key in keyof T as `get${Capitalize<Key & string>}`]?: () => Promise<
    T[Key]
  >;
};
type Nullable = {
  first: string;
  second: number;
  third: boolean;
  fourth: string;
  fifth: string;
} | null;
type Generic = SomeGenericType<
  FirstTypeArgument,
  SecondTypeArgument,
  ThirdTypeArgument,
  FourthTypeArgument
>;
type WithDefaults<
  FirstParameter extends object = {},
  SecondParameter = string,
  ThirdParameter = number,
> = never;
interface Service<TInput, TOutput>
  extends BaseService<TInput>, Disposable, EventEmitter<ServiceEvents>, Other {
  run(
    input: TInput,
    options?: { signal?: AbortSignal; timeout?: number; retries?: number },
  ): Promise<TOutput>;

  readonly name: string;
  on(
    event: "a" | "b" | "c",
    listener: (payload: PayloadOf<"a" | "b" | "c">) => void | Promise<void>,
  ): this;
  new (value: string): Service<TInput, TOutput>;
  [key: string]: unknown;
}
class Repository<TEntity extends Entity>
  extends BaseRepository<TEntity>
  implements Reader<TEntity>, Writer<TEntity>
{
  constructor(
    private readonly connection: Connection,
    public name: string,
  ) {
    super();
  }
  find(
    where: Partial<TEntity>,
    options: FindOptions<TEntity> = {},
    transaction?: Transaction,
  ): Promise<TEntity[]> {
    return this.query(where as Where, options!);
  }
}
class Small extends Base implements A {}
function component({ title, children, onClick }: {
  title: string;
  children?: ReactNode;
  onClick: () => void;
}) {
  return title;
}
function long(
  first: string,
  second: Map<string, number>,
  third: ReadonlyArray<string>,
  fourth = 1,
): asserts first {}
let value:
  | "aaaaaaaaaaaaaaaaaaaaaaaa"
  | "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb"
  | "cccccccccccccccccccccc" =
  "a" as never;
const map: Map<string, { count: number; label: string }> =
  new Map<string, { count: number; label: string }>();
declare module "a" {
  export type B = string;

  function overload(a: string): void;
  function overload(a: number): void;
}
enum Color {
  Red = "red",
  Green = "green",
}
type Read = Array<
  | "aaaaaaaaaaaaaaaaaaaaaaaaa"
  | "bbbbbbbbbbbbbbbbbbbbbbbbb"
  | "ccccccccccccccccccccccc"
>;
type Parted = (
  | "aaaaaaaaaaaaaaaaaaaaaaaaa"
  | "bbbbbbbbbbbbbbbbbbbbbbbbb"
  | "ccccccccccccccccccccccc"
)[];
type Spread = Base & { first: string; second: number; third: boolean } & {
  fourth: string;
  fifth: number;
} & Other;
type Broken = {
  a: string;
  [Key: string]: string;
};
type BrokenMap<T> = {
  -readonly [Key in keyof T]-?: T[Key];
};
type Added<T> = { +readonly [Key in keyof T]+?: T[Key] };
type Calls = Array<<T>(value: T) => T>;
let query: typeof make< <T>(value: T) => T>;
let compared = (a < b) > (c, d), listed = f(a<b, c>(d, e)), both = [a<b, c>(d)];
let own: intrinsic;
type Own = (intrinsic);
type Tested<T> =
  T extends ((value: T) => infer Result extends string) ? Result : never;
type Guard<T> =
  T extends ((value: T) => value is infer Result extends string)
    ? Result
    : never;
new (
  makeAVeryLongConstructorName(
    firstVeryLongArgument,
    secondVeryLongArgument,
    third
  )
)<string>();
(
  function (
    this: Window,
    firstVeryLongParameter: string,
    secondVeryLongParameter: number,
    third: number,
  ) {
    return 1;
  }
)();
(
  (
    firstVeryLongParameter: string,
    secondVeryLongParameter: number,
    thirdLongParameter: number,
  ) => ({ a: 1 })
)();
let pattern = /a/ as unknown, kept = !(make<string>);
```

## prints {"typescript":true,"mode":"minify"}: code

```
type LongUnion="aaaaaaaaaaaaaaaaaaa"|"bbbbbbbbbbbbbbbbbbbbbbb"|"ccccccccccccccccccccc"|"ddddddddd";type Shapes={kind:"circle";radius:number;center:Point}|{kind:"square";side:number;at:Point};type Mixed=Base&{first:string;second:number}&AnotherVeryLongInterfaceName&YetAnotherOneOfThem;type Names=FirstVeryLongInterfaceName&SecondVeryLongInterfaceName&ThirdVeryLongInterfaceName;type Kind<T>=T extends string?"string":T extends number?"number":T extends boolean?"boolean":never;type One<T>=T extends ReadonlyArray<infer ElementType>?ProcessedElement<ElementType>:NotAnArrayAtAll<T>;type Handler=(request:IncomingMessage,response:ServerResponse,next:(error?:Error)=>void)=>void;type Tuple=[firstElement:string,secondElement:number,thirdElement:boolean,...others:unknown[]];type Mapped<T>={readonly[Key in keyof T as`get${Capitalize<Key&string>}`]?:()=>Promise<T[Key]>};type Nullable={first:string;second:number;third:boolean;fourth:string;fifth:string}|null;type Generic=SomeGenericType<FirstTypeArgument,SecondTypeArgument,ThirdTypeArgument,FourthTypeArgument>;type WithDefaults<FirstParameter extends object={},SecondParameter=string,ThirdParameter=number>=never;interface Service<TInput,TOutput>extends BaseService<TInput>,Disposable,EventEmitter<ServiceEvents>,Other{run(input:TInput,options?:{signal?:AbortSignal;timeout?:number;retries?:number}):Promise<TOutput>;readonly name:string;on(event:"a"|"b"|"c",listener:(payload:PayloadOf<"a"|"b"|"c">)=>void|Promise<void>):this;new(value:string):Service<TInput,TOutput>;[key:string]:unknown}class Repository<TEntity extends Entity>extends BaseRepository<TEntity>implements Reader<TEntity>,Writer<TEntity>{constructor(private readonly connection:Connection,public name:string){super()}find(where:Partial<TEntity>,options:FindOptions<TEntity>={},transaction?:Transaction):Promise<TEntity[]>{return this.query(where as Where,options!)}}class Small extends Base implements A{}function component({title,children,onClick}:{title:string;children?:ReactNode;onClick:()=>void}){return title}function long(first:string,second:Map<string,number>,third:ReadonlyArray<string>,fourth=1):asserts first{}let value:"aaaaaaaaaaaaaaaaaaaaaaaa"|"bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb"|"cccccccccccccccccccccc"="a"as never;const map:Map<string,{count:number;label:string}>=new Map<string,{count:number;label:string}>();declare module"a"{export type B=string;function overload(a:string):void;function overload(a:number):void}enum Color{Red="red",Green="green"}type Read=Array<"aaaaaaaaaaaaaaaaaaaaaaaaa"|"bbbbbbbbbbbbbbbbbbbbbbbbb"|"ccccccccccccccccccccccc">;type Parted=("aaaaaaaaaaaaaaaaaaaaaaaaa"|"bbbbbbbbbbbbbbbbbbbbbbbbb"|"ccccccccccccccccccccccc")[];type Spread=Base&{first:string;second:number;third:boolean}&{fourth:string;fifth:number}&Other;type Broken={a:string;[Key:string]:string};type BrokenMap<T>={-readonly[Key in keyof T]-?:T[Key]};type Added<T>={+readonly[Key in keyof T]+?:T[Key]};type Calls=Array<<T>(value:T)=>T>;let query:typeof make< <T>(value:T)=>T>;let compared=(a<b)>(c,d),listed=f(a<b,c>(d,e)),both=[a<b,c>(d)];let own:intrinsic;type Own=(intrinsic);type Tested<T>=T extends((value:T)=>infer Result extends string)?Result:never;type Guard<T>=T extends((value:T)=>value is infer Result extends string)?Result:never;new(makeAVeryLongConstructorName(firstVeryLongArgument,secondVeryLongArgument,third))<string>();(function(this:Window,firstVeryLongParameter:string,secondVeryLongParameter:number,third:number){return 1})();((firstVeryLongParameter:string,secondVeryLongParameter:number,thirdLongParameter:number)=>({a:1}))();let pattern=/a/ as unknown,kept=!(make<string>);
```
