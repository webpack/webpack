## tokenizes: tokens

```
name[0,1] =[2,3] name[4,11] ([11,12] name[15,46] ||[47,49] name[50,81] ||[82,84] name[85,116] ,[116,117] )[118,119] ;[119,120] name[121,122] =[123,124] name[125,132] ([132,133] name[136,167] ||[168,170] name[171,202] ||[203,205] name[206,237] ,[237,238] )[239,240] ?.[240,242] name[242,250] ([250,251] )[251,252] ;[252,253] name[254,255] =[256,257] new[258,261] name[262,269] ([269,270] name[273,304] ||[305,307] name[308,339] ||[340,342] name[343,374] ,[374,375] )[376,377] ;[377,378] name[379,380] =[381,382] !/~[383,384] ([384,385] name[388,419] ||[420,422] name[423,454] ||[455,457] name[458,489] )[490,491] ;[491,492] name[493,494] =[495,496] !/~[497,498] !/~[498,499] ([499,500] name[503,534] ||[535,537] name[538,569] ||[570,572] name[573,604] )[605,606] ;[606,607] name[609,610] =[611,612] name[613,620] ([620,621] name[624,655] ||[656,658] name[659,690] ||[691,693] name[694,725] ,[725,726] name[729,744] ,[744,745] )[746,747] ;[747,748] name[749,750] =[751,752] name[753,760] ([760,761] name[764,795] ||[796,798] name[799,830] ||[831,833] name[834,865] ,[865,866] name[869,884] ,[884,885] )[886,887] ;[887,888] name[889,890] =[891,892] new[893,896] name[897,900] ([900,901] name[904,935] ||[936,938] name[939,970] ||[971,973] name[974,1005] ,[1005,1006] name[1009,1024] ,[1024,1025] )[1026,1027] ;[1027,1028] comment[1030,1052|1032,1052|1030,1032]// name[1053,1054] =[1055,1056] name[1057,1064] ([1064,1065] name[1068,1099] &&[1100,1102] name[1103,1134] &&[1135,1137] name[1138,1169] ,[1169,1170] )[1171,1172] ;[1172,1173] name[1174,1175] =[1176,1177] name[1178,1185] ([1185,1186] name[1189,1220] ??[1221,1223] name[1224,1255] ??[1256,1258] name[1259,1290] ,[1290,1291] )[1292,1293] ;[1293,1294] name[1295,1296] =[1297,1298] name[1299,1306] ([1306,1307] name[1310,1341] +/-[1342,1343] name[1344,1375] +/-[1376,1377] name[1378,1409] ,[1409,1410] )[1411,1412] ;[1412,1413] comment[1415,1430|1417,1430|1415,1417]// name[1431,1432] =[1433,1434] ([1435,1436] name[1439,1470] ||[1471,1473] name[1474,1505] ||[1506,1508] name[1509,1540] )[1541,1542] ([1542,1543] name[1543,1550] )[1550,1551] ;[1551,1552] name[1553,1554] =[1555,1556] new[1557,1560] ([1561,1562] name[1565,1596] ||[1597,1599] name[1600,1631] ||[1632,1634] name[1635,1666] )[1667,1668] ([1668,1669] name[1669,1672] )[1672,1673] ;[1673,1674] comment[1676,1692|1678,1692|1676,1678]// name[1693,1694] =[1695,1696] name[1697,1708] ([1708,1709] name[1712,1743] ||[1744,1746] name[1747,1778] ||[1779,1781] name[1782,1813] ,[1813,1814] )[1815,1816] ;[1816,1817] comment[1819,1828|1821,1828|1819,1821]// name[1829,1830] =[1831,1832] name[1833,1840] ([1840,1841] ([1844,1845] name[1845,1876] ||[1877,1879] name[1880,1911] ||[1912,1914] name[1915,1946] )[1946,1947] &&[1950,1952] ([1955,1956] name[1956,1987] ||[1988,1990] name[1991,2022] ||[2023,2025] name[2026,2057] )[2057,2058] )[2059,2060] ;[2060,2061] name[2062,2063] =[2064,2065] name[2066,2073] ([2073,2074] ([2077,2078] name[2078,2109] ||[2110,2112] name[2113,2144] ||[2145,2147] name[2148,2179] )[2179,2180] ||[2183,2185] ([2188,2189] name[2189,2220] ||[2221,2223] name[2224,2255] ||[2256,2258] name[2259,2290] )[2290,2291] )[2292,2293] ;[2293,2294] name[2295,2296] =[2297,2298] name[2299,2306] ([2306,2307] name[2307,2314] ([2314,2315] name[2318,2349] ||[2350,2352] name[2353,2384] ||[2385,2387] name[2388,2419] ,[2419,2420] )[2421,2422] )[2422,2423] ;[2423,2424] end=2425
```

## parses: tree

```
Program[0,2425] sourceType="module"
  body[0]: ExpressionStatement[0,120]
    expression: AssignmentExpression[0,119] operator="="
      left: Identifier[0,1] name="a"
      right: CallExpression[4,119]
        callee: Identifier[4,11] name="Boolean"
        arguments: LogicalExpression[15,116] operator="||"
          left: LogicalExpression[15,81] operator="||"
            left: Identifier[15,46] name="a_long_long_long_long_condition"
            right: Identifier[50,81] name="a_long_long_long_long_condition"
          right: Identifier[85,116] name="a_long_long_long_long_condition"
  body[1]: ExpressionStatement[121,253]
    expression: AssignmentExpression[121,252] operator="="
      left: Identifier[121,122] name="a"
      right: ChainExpression[125,252]
        expression: CallExpression[125,252]
          callee: MemberExpression[125,250] optional
            object: CallExpression[125,240]
              callee: Identifier[125,132] name="Boolean"
              arguments: LogicalExpression[136,237] operator="||"
                left: LogicalExpression[136,202] operator="||"
                  left: Identifier[136,167] name="a_long_long_long_long_condition"
                  right: Identifier[171,202] name="a_long_long_long_long_condition"
                right: Identifier[206,237] name="a_long_long_long_long_condition"
            property: Identifier[242,250] name="toString"
  body[2]: ExpressionStatement[254,378]
    expression: AssignmentExpression[254,377] operator="="
      left: Identifier[254,255] name="a"
      right: NewExpression[258,377]
        callee: Identifier[262,269] name="Boolean"
        arguments: LogicalExpression[273,374] operator="||"
          left: LogicalExpression[273,339] operator="||"
            left: Identifier[273,304] name="a_long_long_long_long_condition"
            right: Identifier[308,339] name="a_long_long_long_long_condition"
          right: Identifier[343,374] name="a_long_long_long_long_condition"
  body[3]: ExpressionStatement[379,492]
    expression: AssignmentExpression[379,491] operator="="
      left: Identifier[379,380] name="a"
      right: UnaryExpression[383,491] prefix operator="!"
        argument: LogicalExpression[388,489] operator="||"
          left: LogicalExpression[388,454] operator="||"
            left: Identifier[388,419] name="a_long_long_long_long_condition"
            right: Identifier[423,454] name="a_long_long_long_long_condition"
          right: Identifier[458,489] name="a_long_long_long_long_condition"
  body[4]: ExpressionStatement[493,607]
    expression: AssignmentExpression[493,606] operator="="
      left: Identifier[493,494] name="a"
      right: UnaryExpression[497,606] prefix operator="!"
        argument: UnaryExpression[498,606] prefix operator="!"
          argument: LogicalExpression[503,604] operator="||"
            left: LogicalExpression[503,569] operator="||"
              left: Identifier[503,534] name="a_long_long_long_long_condition"
              right: Identifier[538,569] name="a_long_long_long_long_condition"
            right: Identifier[573,604] name="a_long_long_long_long_condition"
  body[5]: ExpressionStatement[609,748]
    expression: AssignmentExpression[609,747] operator="="
      left: Identifier[609,610] name="a"
      right: CallExpression[613,747]
        callee: Identifier[613,620] name="Boolean"
        arguments[0]: LogicalExpression[624,725] operator="||"
          left: LogicalExpression[624,690] operator="||"
            left: Identifier[624,655] name="a_long_long_long_long_condition"
            right: Identifier[659,690] name="a_long_long_long_long_condition"
          right: Identifier[694,725] name="a_long_long_long_long_condition"
        arguments[1]: Identifier[729,744] name="anotherArgument"
  body[6]: ExpressionStatement[749,888]
    expression: AssignmentExpression[749,887] operator="="
      left: Identifier[749,750] name="a"
      right: CallExpression[753,887]
        callee: Identifier[753,760] name="Boolean"
        arguments[0]: LogicalExpression[764,865] operator="||"
          left: LogicalExpression[764,830] operator="||"
            left: Identifier[764,795] name="a_long_long_long_long_condition"
            right: Identifier[799,830] name="a_long_long_long_long_condition"
          right: Identifier[834,865] name="a_long_long_long_long_condition"
        arguments[1]: Identifier[869,884] name="anotherArgument"
  body[7]: ExpressionStatement[889,1028]
    expression: AssignmentExpression[889,1027] operator="="
      left: Identifier[889,890] name="a"
      right: NewExpression[893,1027]
        callee: Identifier[897,900] name="Foo"
        arguments[0]: LogicalExpression[904,1005] operator="||"
          left: LogicalExpression[904,970] operator="||"
            left: Identifier[904,935] name="a_long_long_long_long_condition"
            right: Identifier[939,970] name="a_long_long_long_long_condition"
          right: Identifier[974,1005] name="a_long_long_long_long_condition"
        arguments[1]: Identifier[1009,1024] name="anotherArgument"
  body[8]: ExpressionStatement[1053,1173]
    expression: AssignmentExpression[1053,1172] operator="="
      left: Identifier[1053,1054] name="a"
      right: CallExpression[1057,1172]
        callee: Identifier[1057,1064] name="Boolean"
        arguments: LogicalExpression[1068,1169] operator="&&"
          left: LogicalExpression[1068,1134] operator="&&"
            left: Identifier[1068,1099] name="a_long_long_long_long_condition"
            right: Identifier[1103,1134] name="a_long_long_long_long_condition"
          right: Identifier[1138,1169] name="a_long_long_long_long_condition"
  body[9]: ExpressionStatement[1174,1294]
    expression: AssignmentExpression[1174,1293] operator="="
      left: Identifier[1174,1175] name="a"
      right: CallExpression[1178,1293]
        callee: Identifier[1178,1185] name="Boolean"
        arguments: LogicalExpression[1189,1290] operator="??"
          left: LogicalExpression[1189,1255] operator="??"
            left: Identifier[1189,1220] name="a_long_long_long_long_condition"
            right: Identifier[1224,1255] name="a_long_long_long_long_condition"
          right: Identifier[1259,1290] name="a_long_long_long_long_condition"
  body[10]: ExpressionStatement[1295,1413]
    expression: AssignmentExpression[1295,1412] operator="="
      left: Identifier[1295,1296] name="a"
      right: CallExpression[1299,1412]
        callee: Identifier[1299,1306] name="Boolean"
        arguments: BinaryExpression[1310,1409] operator="+"
          left: BinaryExpression[1310,1375] operator="+"
            left: Identifier[1310,1341] name="a_long_long_long_long_condition"
            right: Identifier[1344,1375] name="a_long_long_long_long_condition"
          right: Identifier[1378,1409] name="a_long_long_long_long_condition"
  body[11]: ExpressionStatement[1431,1552]
    expression: AssignmentExpression[1431,1551] operator="="
      left: Identifier[1431,1432] name="a"
      right: CallExpression[1435,1551]
        callee: LogicalExpression[1439,1540] operator="||"
          left: LogicalExpression[1439,1505] operator="||"
            left: Identifier[1439,1470] name="a_long_long_long_long_condition"
            right: Identifier[1474,1505] name="a_long_long_long_long_condition"
          right: Identifier[1509,1540] name="a_long_long_long_long_condition"
        arguments: Identifier[1543,1550] name="Boolean"
  body[12]: ExpressionStatement[1553,1674]
    expression: AssignmentExpression[1553,1673] operator="="
      left: Identifier[1553,1554] name="a"
      right: NewExpression[1557,1673]
        callee: LogicalExpression[1565,1666] operator="||"
          left: LogicalExpression[1565,1631] operator="||"
            left: Identifier[1565,1596] name="a_long_long_long_long_condition"
            right: Identifier[1600,1631] name="a_long_long_long_long_condition"
          right: Identifier[1635,1666] name="a_long_long_long_long_condition"
        arguments: Identifier[1669,1672] name="Foo"
  body[13]: ExpressionStatement[1693,1817]
    expression: AssignmentExpression[1693,1816] operator="="
      left: Identifier[1693,1694] name="a"
      right: CallExpression[1697,1816]
        callee: Identifier[1697,1708] name="not_Boolean"
        arguments: LogicalExpression[1712,1813] operator="||"
          left: LogicalExpression[1712,1778] operator="||"
            left: Identifier[1712,1743] name="a_long_long_long_long_condition"
            right: Identifier[1747,1778] name="a_long_long_long_long_condition"
          right: Identifier[1782,1813] name="a_long_long_long_long_condition"
  body[14]: ExpressionStatement[1829,2061]
    expression: AssignmentExpression[1829,2060] operator="="
      left: Identifier[1829,1830] name="a"
      right: CallExpression[1833,2060]
        callee: Identifier[1833,1840] name="Boolean"
        arguments: LogicalExpression[1844,2058] operator="&&"
          left: LogicalExpression[1845,1946] operator="||"
            left: LogicalExpression[1845,1911] operator="||"
              left: Identifier[1845,1876] name="a_long_long_long_long_condition"
              right: Identifier[1880,1911] name="a_long_long_long_long_condition"
            right: Identifier[1915,1946] name="a_long_long_long_long_condition"
          right: LogicalExpression[1956,2057] operator="||"
            left: LogicalExpression[1956,2022] operator="||"
              left: Identifier[1956,1987] name="a_long_long_long_long_condition"
              right: Identifier[1991,2022] name="a_long_long_long_long_condition"
            right: Identifier[2026,2057] name="a_long_long_long_long_condition"
  body[15]: ExpressionStatement[2062,2294]
    expression: AssignmentExpression[2062,2293] operator="="
      left: Identifier[2062,2063] name="a"
      right: CallExpression[2066,2293]
        callee: Identifier[2066,2073] name="Boolean"
        arguments: LogicalExpression[2077,2291] operator="||"
          left: LogicalExpression[2078,2179] operator="||"
            left: LogicalExpression[2078,2144] operator="||"
              left: Identifier[2078,2109] name="a_long_long_long_long_condition"
              right: Identifier[2113,2144] name="a_long_long_long_long_condition"
            right: Identifier[2148,2179] name="a_long_long_long_long_condition"
          right: LogicalExpression[2189,2290] operator="||"
            left: LogicalExpression[2189,2255] operator="||"
              left: Identifier[2189,2220] name="a_long_long_long_long_condition"
              right: Identifier[2224,2255] name="a_long_long_long_long_condition"
            right: Identifier[2259,2290] name="a_long_long_long_long_condition"
  body[16]: ExpressionStatement[2295,2424]
    expression: AssignmentExpression[2295,2423] operator="="
      left: Identifier[2295,2296] name="a"
      right: CallExpression[2299,2423]
        callee: Identifier[2299,2306] name="Boolean"
        arguments: CallExpression[2307,2422]
          callee: Identifier[2307,2314] name="Boolean"
          arguments: LogicalExpression[2318,2419] operator="||"
            left: LogicalExpression[2318,2384] operator="||"
              left: Identifier[2318,2349] name="a_long_long_long_long_condition"
              right: Identifier[2353,2384] name="a_long_long_long_long_condition"
            right: Identifier[2388,2419] name="a_long_long_long_long_condition"
```

## prints {"mode":"beautify"}: code

```
a =
  Boolean(
    a_long_long_long_long_condition || a_long_long_long_long_condition ||
      a_long_long_long_long_condition
  );
a =
  Boolean(
    a_long_long_long_long_condition || a_long_long_long_long_condition ||
      a_long_long_long_long_condition
  )
    ?.toString();
a =
  new Boolean(
    a_long_long_long_long_condition || a_long_long_long_long_condition ||
      a_long_long_long_long_condition
  );
a =
  !(
      a_long_long_long_long_condition ||
      a_long_long_long_long_condition || a_long_long_long_long_condition
    );
a =
  !!(
      a_long_long_long_long_condition ||
      a_long_long_long_long_condition || a_long_long_long_long_condition
    );

a =
  Boolean(
    a_long_long_long_long_condition || a_long_long_long_long_condition ||
      a_long_long_long_long_condition,
    anotherArgument
  );
a =
  Boolean(
    a_long_long_long_long_condition || a_long_long_long_long_condition ||
      a_long_long_long_long_condition,
    anotherArgument
  );
a =
  new Foo(
    a_long_long_long_long_condition || a_long_long_long_long_condition ||
      a_long_long_long_long_condition,
    anotherArgument
  );
a =
  Boolean(
    a_long_long_long_long_condition && a_long_long_long_long_condition &&
      a_long_long_long_long_condition
  );
a =
  Boolean(
    a_long_long_long_long_condition ?? a_long_long_long_long_condition ??
      a_long_long_long_long_condition
  );
a =
  Boolean(
    a_long_long_long_long_condition + a_long_long_long_long_condition +
      a_long_long_long_long_condition
  );
a =
  (
      a_long_long_long_long_condition ||
      a_long_long_long_long_condition || a_long_long_long_long_condition
    )(Boolean);
a =
  new (
      a_long_long_long_long_condition ||
      a_long_long_long_long_condition || a_long_long_long_long_condition
    )(Foo);
a =
  not_Boolean(
    a_long_long_long_long_condition || a_long_long_long_long_condition ||
      a_long_long_long_long_condition
  );
a =
  Boolean(
    (
          a_long_long_long_long_condition ||
          a_long_long_long_long_condition || a_long_long_long_long_condition
        ) &&
      (
          a_long_long_long_long_condition ||
          a_long_long_long_long_condition || a_long_long_long_long_condition
        )
  );
a =
  Boolean(
    a_long_long_long_long_condition || a_long_long_long_long_condition ||
      a_long_long_long_long_condition ||
      (
        a_long_long_long_long_condition ||
        a_long_long_long_long_condition || a_long_long_long_long_condition
      )
  );
a =
  Boolean(
    Boolean(
      a_long_long_long_long_condition || a_long_long_long_long_condition ||
        a_long_long_long_long_condition
    )
  );
```

## prints {"mode":"minify"}: code

```
a=Boolean(a_long_long_long_long_condition||a_long_long_long_long_condition||a_long_long_long_long_condition);a=Boolean(a_long_long_long_long_condition||a_long_long_long_long_condition||a_long_long_long_long_condition)?.toString();a=new Boolean(a_long_long_long_long_condition||a_long_long_long_long_condition||a_long_long_long_long_condition);a=!(a_long_long_long_long_condition||a_long_long_long_long_condition||a_long_long_long_long_condition);a=!!(a_long_long_long_long_condition||a_long_long_long_long_condition||a_long_long_long_long_condition);a=Boolean(a_long_long_long_long_condition||a_long_long_long_long_condition||a_long_long_long_long_condition,anotherArgument);a=Boolean(a_long_long_long_long_condition||a_long_long_long_long_condition||a_long_long_long_long_condition,anotherArgument);a=new Foo(a_long_long_long_long_condition||a_long_long_long_long_condition||a_long_long_long_long_condition,anotherArgument);a=Boolean(a_long_long_long_long_condition&&a_long_long_long_long_condition&&a_long_long_long_long_condition);a=Boolean(a_long_long_long_long_condition??a_long_long_long_long_condition??a_long_long_long_long_condition);a=Boolean(a_long_long_long_long_condition+a_long_long_long_long_condition+a_long_long_long_long_condition);a=(a_long_long_long_long_condition||a_long_long_long_long_condition||a_long_long_long_long_condition)(Boolean);a=new(a_long_long_long_long_condition||a_long_long_long_long_condition||a_long_long_long_long_condition)(Foo);a=not_Boolean(a_long_long_long_long_condition||a_long_long_long_long_condition||a_long_long_long_long_condition);a=Boolean((a_long_long_long_long_condition||a_long_long_long_long_condition||a_long_long_long_long_condition)&&(a_long_long_long_long_condition||a_long_long_long_long_condition||a_long_long_long_long_condition));a=Boolean(a_long_long_long_long_condition||a_long_long_long_long_condition||a_long_long_long_long_condition||(a_long_long_long_long_condition||a_long_long_long_long_condition||a_long_long_long_long_condition));a=Boolean(Boolean(a_long_long_long_long_condition||a_long_long_long_long_condition||a_long_long_long_long_condition));
```

## prints {"mode":"copy"}: code

```
a = Boolean(
  a_long_long_long_long_condition || a_long_long_long_long_condition || a_long_long_long_long_condition,
);
a = Boolean(
  a_long_long_long_long_condition || a_long_long_long_long_condition || a_long_long_long_long_condition,
)?.toString();
a = new Boolean(
  a_long_long_long_long_condition || a_long_long_long_long_condition || a_long_long_long_long_condition,
);
a = !(
  a_long_long_long_long_condition || a_long_long_long_long_condition || a_long_long_long_long_condition
);
a = !!(
  a_long_long_long_long_condition || a_long_long_long_long_condition || a_long_long_long_long_condition
);

a = Boolean(
  a_long_long_long_long_condition || a_long_long_long_long_condition || a_long_long_long_long_condition,
  anotherArgument,
);
a = Boolean(
  a_long_long_long_long_condition || a_long_long_long_long_condition || a_long_long_long_long_condition,
  anotherArgument,
);
a = new Foo(
  a_long_long_long_long_condition || a_long_long_long_long_condition || a_long_long_long_long_condition,
  anotherArgument,
);

// Different operators
a = Boolean(
  a_long_long_long_long_condition && a_long_long_long_long_condition && a_long_long_long_long_condition,
);
a = Boolean(
  a_long_long_long_long_condition ?? a_long_long_long_long_condition ?? a_long_long_long_long_condition,
);
a = Boolean(
  a_long_long_long_long_condition + a_long_long_long_long_condition + a_long_long_long_long_condition,
);

// Not argument
a = (
  a_long_long_long_long_condition || a_long_long_long_long_condition || a_long_long_long_long_condition
)(Boolean);
a = new (
  a_long_long_long_long_condition || a_long_long_long_long_condition || a_long_long_long_long_condition
)(Foo);

// Not `Boolean`
a = not_Boolean(
  a_long_long_long_long_condition || a_long_long_long_long_condition || a_long_long_long_long_condition,
);

// Nested
a = Boolean(
  (a_long_long_long_long_condition || a_long_long_long_long_condition || a_long_long_long_long_condition)
  &&
  (a_long_long_long_long_condition || a_long_long_long_long_condition || a_long_long_long_long_condition)
);
a = Boolean(
  (a_long_long_long_long_condition || a_long_long_long_long_condition || a_long_long_long_long_condition)
  ||
  (a_long_long_long_long_condition || a_long_long_long_long_condition || a_long_long_long_long_condition)
);
a = Boolean(Boolean(
  a_long_long_long_long_condition || a_long_long_long_long_condition || a_long_long_long_long_condition,
));

```
