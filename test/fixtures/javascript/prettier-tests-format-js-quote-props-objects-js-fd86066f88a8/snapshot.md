## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[8,9] :[9,10] string[11,14|12,13]="a" }[15,16] ;[16,17] name[19,20] =[21,22] {[23,24] string[27,30|28,29]="b" :[30,31] string[32,35|33,34]="b" }[36,37] ;[37,38] name[40,41] =[42,43] {[44,45] comment[48,102|50,102|48,50]// string[105,113|106,112]="b" :[113,114] string[115,118|116,117]="b" ,[118,119] string[122,130|123,129]="1" :[130,131] string[132,135|133,134]="1" }[136,137] ;[137,138] name[140,141] =[142,143] {[144,145] name[148,150] :[150,151] string[152,156|153,155]="c1" ,[156,157] string[160,164|161,163]="c2" :[164,165] string[166,170|167,169]="c2" }[171,172] ;[172,173] name[175,176] =[177,178] {[179,180] name[183,185] :[185,186] string[187,191|188,190]="d1" ,[191,192] string[195,200|196,199]="d-2" :[200,201] string[202,206|203,205]="d2" }[207,208] ;[208,209] comment[211,285|213,285|211,213]// name[286,287] =[288,289] {[290,291] name[294,297] :[297,298] null[299,303] ,[303,304] num[307,308] :[308,309] null[310,314] ,[314,315] num[318,321] :[321,322] null[323,327] ,[327,328] num[331,333]=0.1 :[333,334] null[335,339] ,[339,340] num[343,345]=1 :[345,346] null[347,351] ,[351,352] num[355,358]=1 :[358,359] null[360,364] ,[364,365] num[368,389]=1e+21 :[389,390] null[391,395] ,[395,396] num[399,418]=1 :[418,419] null[420,424] ,[424,425] num[428,431]=100 :[431,432] null[433,437] ,[437,438] num[441,445]=1000 :[445,446] null[447,451] ,[451,452] num[455,461] :[461,462] null[463,467] ,[467,468] num[471,475]=2 :[475,476] null[477,481] ,[481,482] num[485,489]=8 :[489,490] null[491,495] ,[495,496] num[499,502]=15 :[502,503] null[504,508] ,[508,509] num[512,514]=2n :[514,515] null[516,520] ,[520,521] }[522,523] name[525,526] =[527,528] {[529,530] comment[533,586|535,586|533,535]// string[589,594|590,593]="NaN" :[594,595] null[596,600] ,[600,601] string[604,607|605,606]="1" :[607,608] null[609,613] ,[613,614] string[617,622|618,621]="1.5" :[622,623] null[624,628] ,[628,629] comment[632,708|634,708|632,634]// comment[711,785|713,785|711,713]// comment[788,813|790,813|788,790]// string[816,820|817,819]=".1" :[820,821] null[822,826] ,[826,827] string[830,834|831,833]="1." :[834,835] null[836,840] ,[840,841] string[844,849|845,848]="1.0" :[849,850] null[851,855] ,[855,856] string[859,882|860,881]="999999999999999999999" :[882,883] null[884,888] ,[888,889] string[892,913|893,912]="0.99999999999999999" :[913,914] null[915,919] ,[919,920] string[923,928|924,927]="1E2" :[928,929] null[930,934] ,[934,935] string[938,944|939,943]="1e+3" :[944,945] null[946,950] ,[950,951] string[954,962|955,961]="1e+100" :[962,963] null[964,968] ,[968,969] string[972,978|973,977]="0b10" :[978,979] null[980,984] ,[984,985] string[988,994|989,993]="0o10" :[994,995] null[996,1000] ,[1000,1001] string[1004,1009|1005,1008]="0xf" :[1009,1010] null[1011,1015] ,[1015,1016] string[1019,1023|1020,1022]="2n" :[1023,1024] null[1025,1029] ,[1029,1030] }[1031,1032] name[1034,1040] .[1040,1041] name[1041,1048] ([1048,1049] {[1049,1050] comment[1053,1098|1055,1098|1053,1055]// string[1101,1105|1102,1104]="a-" :[1105,1106] string[1107,1111|1108,1110]="a-" ,[1111,1112] comment[1115,1138|1117,1138|1115,1117]// name[1141,1144] :[1144,1145] string[1146,1151|1147,1150]="NaN" ,[1151,1152] num[1155,1156] :[1156,1157] string[1158,1161|1159,1160]="1" ,[1161,1162] num[1165,1168] :[1168,1169] string[1170,1175|1171,1174]="1.5" ,[1175,1176] comment[1179,1255|1181,1255|1179,1181]// num[1258,1260]=0.1 :[1260,1261] string[1262,1266|1263,1265]=".1" ,[1266,1267] num[1270,1272]=1 :[1272,1273] string[1274,1278|1275,1277]="1." ,[1278,1279] comment[1282,1355|1284,1355|1282,1284]// comment[1358,1432|1360,1432|1358,1360]// comment[1435,1508|1437,1508|1435,1437]// comment[1511,1574|1513,1574|1511,1513]// num[1577,1580]=1 :[1580,1581] string[1582,1587|1583,1586]="1.0" ,[1587,1588] comment[1589,1593|1591,1593|1589,1591]// num[1596,1617]=1e+21 :[1617,1618] string[1619,1642|1620,1641]="999999999999999999999" ,[1642,1643] comment[1644,1652|1646,1652|1644,1646]// num[1655,1674]=1 :[1674,1675] string[1676,1697|1677,1696]="0.99999999999999999" ,[1697,1698] comment[1699,1703|1701,1703|1699,1701]// num[1706,1709]=100 :[1709,1710] string[1711,1716|1712,1715]="1E2" ,[1716,1717] comment[1718,1724|1720,1724|1718,1720]// num[1727,1731]=1000 :[1731,1732] string[1733,1739|1734,1738]="1e+3" ,[1739,1740] comment[1741,1748|1743,1748|1741,1743]// num[1751,1757] :[1757,1758] string[1759,1767|1760,1766]="1e+100" ,[1767,1768] comment[1769,1839|1771,1839|1769,1771]// num[1842,1846]=2 :[1846,1847] string[1848,1854|1849,1853]="0b10" ,[1854,1855] comment[1856,1860|1858,1860|1856,1858]// num[1863,1867]=8 :[1867,1868] string[1869,1875|1870,1874]="0o10" ,[1875,1876] comment[1877,1881|1879,1881|1877,1879]// num[1884,1887]=15 :[1887,1888] string[1889,1894|1890,1893]="0xf" ,[1894,1895] comment[1896,1901|1898,1901|1896,1898]// num[1904,1906]=2n :[1906,1907] string[1908,1912|1909,1911]="2n" ,[1912,1913] comment[1914,1918|1916,1918|1914,1916]// num[1921,1925]=10n :[1925,1926] string[1927,1933|1928,1932]="0xan" ,[1933,1934] comment[1935,1940|1937,1940|1935,1937]// }[1941,1942] )[1942,1943] comment[1945,1984|1947,1984|1945,1947]// !/~[1985,1986] {[1986,1987] string[1990,1994|1991,1993]="-1" :[1994,1995] null[1996,2000] ,[2000,2001] string[2004,2010|2005,2009]="-1.5" :[2010,2011] null[2012,2016] ,[2016,2017] }[2018,2019] name[2021,2022] =[2023,2024] {[2025,2026] string[2029,2033|2030,2032]="a" :[2033,2034] num[2035,2036] ,[2036,2037] string[2040,2043|2041,2042]="b" :[2043,2044] num[2045,2046] }[2047,2048] end=2049
```

## parses: tree

```
Program[0,2049] sourceType="module"
  body[0]: ExpressionStatement[0,17]
    expression: AssignmentExpression[0,16] operator="="
      left: Identifier[0,1] name="a"
      right: ObjectExpression[4,16]
        properties: Property[8,14] kind="init"
          key: Identifier[8,9] name="a"
          value: Literal[11,14] value="a" raw="\"a\""
  body[1]: ExpressionStatement[19,38]
    expression: AssignmentExpression[19,37] operator="="
      left: Identifier[19,20] name="a"
      right: ObjectExpression[23,37]
        properties: Property[27,35] kind="init"
          key: Literal[27,30] value="b" raw="'b'"
          value: Literal[32,35] value="b" raw="\"b\""
  body[2]: ExpressionStatement[40,138]
    expression: AssignmentExpression[40,137] operator="="
      left: Identifier[40,41] name="a"
      right: ObjectExpression[44,137]
        properties[0]: Property[105,118] kind="init"
          key: Literal[105,113] value="b" raw="'\\u0062'"
          value: Literal[115,118] value="b" raw="\"b\""
        properties[1]: Property[122,135] kind="init"
          key: Literal[122,130] value="1" raw="'\\u0031'"
          value: Literal[132,135] value="1" raw="\"1\""
  body[3]: ExpressionStatement[140,173]
    expression: AssignmentExpression[140,172] operator="="
      left: Identifier[140,141] name="a"
      right: ObjectExpression[144,172]
        properties[0]: Property[148,156] kind="init"
          key: Identifier[148,150] name="c1"
          value: Literal[152,156] value="c1" raw="\"c1\""
        properties[1]: Property[160,170] kind="init"
          key: Literal[160,164] value="c2" raw="'c2'"
          value: Literal[166,170] value="c2" raw="\"c2\""
  body[4]: ExpressionStatement[175,209]
    expression: AssignmentExpression[175,208] operator="="
      left: Identifier[175,176] name="a"
      right: ObjectExpression[179,208]
        properties[0]: Property[183,191] kind="init"
          key: Identifier[183,185] name="d1"
          value: Literal[187,191] value="d1" raw="\"d1\""
        properties[1]: Property[195,206] kind="init"
          key: Literal[195,200] value="d-2" raw="'d-2'"
          value: Literal[202,206] value="d2" raw="\"d2\""
  body[5]: ExpressionStatement[286,523]
    expression: AssignmentExpression[286,523] operator="="
      left: Identifier[286,287] name="a"
      right: ObjectExpression[290,523]
        properties[0]: Property[294,303] kind="init"
          key: Identifier[294,297] name="NaN"
          value: Literal[299,303] raw="null"
        properties[1]: Property[307,314] kind="init"
          key: Literal[307,308] value=1 raw="1"
          value: Literal[310,314] raw="null"
        properties[2]: Property[318,327] kind="init"
          key: Literal[318,321] value=1.5 raw="1.5"
          value: Literal[323,327] raw="null"
        properties[3]: Property[331,339] kind="init"
          key: Literal[331,333] value=0.1 raw=".1"
          value: Literal[335,339] raw="null"
        properties[4]: Property[343,351] kind="init"
          key: Literal[343,345] value=1 raw="1."
          value: Literal[347,351] raw="null"
        properties[5]: Property[355,364] kind="init"
          key: Literal[355,358] value=1 raw="1.0"
          value: Literal[360,364] raw="null"
        properties[6]: Property[368,395] kind="init"
          key: Literal[368,389] value=1e+21 raw="999999999999999999999"
          value: Literal[391,395] raw="null"
        properties[7]: Property[399,424] kind="init"
          key: Literal[399,418] value=1 raw="0.99999999999999999"
          value: Literal[420,424] raw="null"
        properties[8]: Property[428,437] kind="init"
          key: Literal[428,431] value=100 raw="1E2"
          value: Literal[433,437] raw="null"
        properties[9]: Property[441,451] kind="init"
          key: Literal[441,445] value=1000 raw="1e+3"
          value: Literal[447,451] raw="null"
        properties[10]: Property[455,467] kind="init"
          key: Literal[455,461] value=1e+100 raw="1e+100"
          value: Literal[463,467] raw="null"
        properties[11]: Property[471,481] kind="init"
          key: Literal[471,475] value=2 raw="0b10"
          value: Literal[477,481] raw="null"
        properties[12]: Property[485,495] kind="init"
          key: Literal[485,489] value=8 raw="0o10"
          value: Literal[491,495] raw="null"
        properties[13]: Property[499,508] kind="init"
          key: Literal[499,502] value=15 raw="0xf"
          value: Literal[504,508] raw="null"
        properties[14]: Property[512,520] kind="init"
          key: Literal[512,514] value=2n raw="2n"
          value: Literal[516,520] raw="null"
  body[6]: ExpressionStatement[525,1032]
    expression: AssignmentExpression[525,1032] operator="="
      left: Identifier[525,526] name="a"
      right: ObjectExpression[529,1032]
        properties[0]: Property[589,600] kind="init"
          key: Literal[589,594] value="NaN" raw="\"NaN\""
          value: Literal[596,600] raw="null"
        properties[1]: Property[604,613] kind="init"
          key: Literal[604,607] value="1" raw="\"1\""
          value: Literal[609,613] raw="null"
        properties[2]: Property[617,628] kind="init"
          key: Literal[617,622] value="1.5" raw="\"1.5\""
          value: Literal[624,628] raw="null"
        properties[3]: Property[816,826] kind="init"
          key: Literal[816,820] value=".1" raw="\".1\""
          value: Literal[822,826] raw="null"
        properties[4]: Property[830,840] kind="init"
          key: Literal[830,834] value="1." raw="\"1.\""
          value: Literal[836,840] raw="null"
        properties[5]: Property[844,855] kind="init"
          key: Literal[844,849] value="1.0" raw="\"1.0\""
          value: Literal[851,855] raw="null"
        properties[6]: Property[859,888] kind="init"
          key: Literal[859,882] value="999999999999999999999" raw="\"999999999999999999999\""
          value: Literal[884,888] raw="null"
        properties[7]: Property[892,919] kind="init"
          key: Literal[892,913] value="0.99999999999999999" raw="\"0.99999999999999999\""
          value: Literal[915,919] raw="null"
        properties[8]: Property[923,934] kind="init"
          key: Literal[923,928] value="1E2" raw="\"1E2\""
          value: Literal[930,934] raw="null"
        properties[9]: Property[938,950] kind="init"
          key: Literal[938,944] value="1e+3" raw="\"1e+3\""
          value: Literal[946,950] raw="null"
        properties[10]: Property[954,968] kind="init"
          key: Literal[954,962] value="1e+100" raw="\"1e+100\""
          value: Literal[964,968] raw="null"
        properties[11]: Property[972,984] kind="init"
          key: Literal[972,978] value="0b10" raw="\"0b10\""
          value: Literal[980,984] raw="null"
        properties[12]: Property[988,1000] kind="init"
          key: Literal[988,994] value="0o10" raw="\"0o10\""
          value: Literal[996,1000] raw="null"
        properties[13]: Property[1004,1015] kind="init"
          key: Literal[1004,1009] value="0xf" raw="\"0xf\""
          value: Literal[1011,1015] raw="null"
        properties[14]: Property[1019,1029] kind="init"
          key: Literal[1019,1023] value="2n" raw="\"2n\""
          value: Literal[1025,1029] raw="null"
  body[7]: ExpressionStatement[1034,1943]
    expression: CallExpression[1034,1943]
      callee: MemberExpression[1034,1048]
        object: Identifier[1034,1040] name="Object"
        property: Identifier[1041,1048] name="entries"
      arguments: ObjectExpression[1049,1942]
        properties[0]: Property[1101,1111] kind="init"
          key: Literal[1101,1105] value="a-" raw="'a-'"
          value: Literal[1107,1111] value="a-" raw="'a-'"
        properties[1]: Property[1141,1151] kind="init"
          key: Identifier[1141,1144] name="NaN"
          value: Literal[1146,1151] value="NaN" raw="'NaN'"
        properties[2]: Property[1155,1161] kind="init"
          key: Literal[1155,1156] value=1 raw="1"
          value: Literal[1158,1161] value="1" raw="'1'"
        properties[3]: Property[1165,1175] kind="init"
          key: Literal[1165,1168] value=1.5 raw="1.5"
          value: Literal[1170,1175] value="1.5" raw="'1.5'"
        properties[4]: Property[1258,1266] kind="init"
          key: Literal[1258,1260] value=0.1 raw=".1"
          value: Literal[1262,1266] value=".1" raw="'.1'"
        properties[5]: Property[1270,1278] kind="init"
          key: Literal[1270,1272] value=1 raw="1."
          value: Literal[1274,1278] value="1." raw="'1.'"
        properties[6]: Property[1577,1587] kind="init"
          key: Literal[1577,1580] value=1 raw="1.0"
          value: Literal[1582,1587] value="1.0" raw="'1.0'"
        properties[7]: Property[1596,1642] kind="init"
          key: Literal[1596,1617] value=1e+21 raw="999999999999999999999"
          value: Literal[1619,1642] value="999999999999999999999" raw="'999999999999999999999'"
        properties[8]: Property[1655,1697] kind="init"
          key: Literal[1655,1674] value=1 raw="0.99999999999999999"
          value: Literal[1676,1697] value="0.99999999999999999" raw="'0.99999999999999999'"
        properties[9]: Property[1706,1716] kind="init"
          key: Literal[1706,1709] value=100 raw="1E2"
          value: Literal[1711,1716] value="1E2" raw="'1E2'"
        properties[10]: Property[1727,1739] kind="init"
          key: Literal[1727,1731] value=1000 raw="1e+3"
          value: Literal[1733,1739] value="1e+3" raw="'1e+3'"
        properties[11]: Property[1751,1767] kind="init"
          key: Literal[1751,1757] value=1e+100 raw="1e+100"
          value: Literal[1759,1767] value="1e+100" raw="'1e+100'"
        properties[12]: Property[1842,1854] kind="init"
          key: Literal[1842,1846] value=2 raw="0b10"
          value: Literal[1848,1854] value="0b10" raw="'0b10'"
        properties[13]: Property[1863,1875] kind="init"
          key: Literal[1863,1867] value=8 raw="0o10"
          value: Literal[1869,1875] value="0o10" raw="'0o10'"
        properties[14]: Property[1884,1894] kind="init"
          key: Literal[1884,1887] value=15 raw="0xf"
          value: Literal[1889,1894] value="0xf" raw="'0xf'"
        properties[15]: Property[1904,1912] kind="init"
          key: Literal[1904,1906] value=2n raw="2n"
          value: Literal[1908,1912] value="2n" raw="'2n'"
        properties[16]: Property[1921,1933] kind="init"
          key: Literal[1921,1925] value=10n raw="0xan"
          value: Literal[1927,1933] value="0xan" raw="'0xan'"
  body[8]: ExpressionStatement[1985,2019]
    expression: UnaryExpression[1985,2019] prefix operator="!"
      argument: ObjectExpression[1986,2019]
        properties[0]: Property[1990,2000] kind="init"
          key: Literal[1990,1994] value="-1" raw="\"-1\""
          value: Literal[1996,2000] raw="null"
        properties[1]: Property[2004,2016] kind="init"
          key: Literal[2004,2010] value="-1.5" raw="\"-1.5\""
          value: Literal[2012,2016] raw="null"
  body[9]: ExpressionStatement[2021,2048]
    expression: AssignmentExpression[2021,2048] operator="="
      left: Identifier[2021,2022] name="a"
      right: ObjectExpression[2025,2048]
        properties[0]: Property[2029,2036] kind="init"
          key: Literal[2029,2033] value="a" raw="\"\\a\""
          value: Literal[2035,2036] value=1 raw="1"
        properties[1]: Property[2040,2046] kind="init"
          key: Literal[2040,2043] value="b" raw="\"b\""
          value: Literal[2045,2046] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
a = { a: "a" };
a = { b: "b" };
a = { b: "b", 1: "1" };
a = { c1: "c1", c2: "c2" };
a = { d1: "d1", "d-2": "d2" };
a =
  {
    NaN: null,
    1: null,
    1.5: null,
    .1: null,
    1: null,
    1: null,
    1e21: null,
    1: null,
    100: null,
    1e3: null,
    1e100: null,
    2: null,
    8: null,
    15: null,
    2: null
  };
a =
  {
    NaN: null,
    1: null,
    1.5: null,
    ".1": null,
    "1.": null,
    "1.0": null,
    "999999999999999999999": null,
    "0.99999999999999999": null,
    "1E2": null,
    "1e+3": null,
    1e100: null,
    "0b10": null,
    "0o10": null,
    "0xf": null,
    "2n": null
  };
Object.entries(
  {
    "a-": "a-",
    NaN: "NaN",
    1: "1",
    1.5: "1.5",
    .1: ".1",
    1: "1.",
    1: "1.0",
    1e21: "999999999999999999999",
    1: "0.99999999999999999",
    100: "1E2",
    1e3: "1e+3",
    1e100: "1e+100",
    2: "0b10",
    8: "0o10",
    15: "0xf",
    2: "2n",
    10: "0xan"
  }
);
!{ "-1": null, "-1.5": null };
a = { a: 1, b: 2 };
```

## prints {"mode":"minify"}: code

```
a={a:"a"};a={b:"b"};a={b:"b",1:"1"};a={c1:"c1",c2:"c2"};a={d1:"d1","d-2":"d2"};a={NaN:null,1:null,1.5:null,.1:null,1:null,1:null,1e21:null,1:null,100:null,1e3:null,1e100:null,2:null,8:null,15:null,2:null};a={NaN:null,1:null,1.5:null,".1":null,"1.":null,"1.0":null,"999999999999999999999":null,"0.99999999999999999":null,"1E2":null,"1e+3":null,1e100:null,"0b10":null,"0o10":null,"0xf":null,"2n":null};Object.entries({"a-":"a-",NaN:"NaN",1:"1",1.5:"1.5",.1:".1",1:"1.",1:"1.0",1e21:"999999999999999999999",1:"0.99999999999999999",100:"1E2",1e3:"1e+3",1e100:"1e+100",2:"0b10",8:"0o10",15:"0xf",2:"2n",10:"0xan"});!{"-1":null,"-1.5":null};a={a:1,b:2};
```

## prints {"mode":"copy"}: code

```
a = {
  a: "a"
};

a = {
  'b': "b"
};

a = {
  // Escapes should stay as escapes and not be unquoted.
  '\u0062': "b",
  '\u0031': "1"
};

a = {
  c1: "c1",
  'c2': "c2"
};

a = {
  d1: "d1",
  'd-2': "d2"
};

// None of these should become quoted, regardless of the quoteProps value.
a = {
  NaN: null,
  1: null,
  1.5: null,
  .1: null,
  1.: null,
  1.0: null,
  999999999999999999999: null,
  0.99999999999999999: null,
  1E2: null,
  1e+3: null,
  1e+100: null,
  0b10: null,
  0o10: null,
  0xf: null,
  2n: null,
}

a = {
  // These should be unquoted for quoteProps=as-needed.
  "NaN": null,
  "1": null,
  "1.5": null,
  // These should never be unquoted. `1e+100` technically could (it’s the only
  // one where `String(Number(key)) === key`), but we came to the conclusion
  // that it is unexpected.
  ".1": null,
  "1.": null,
  "1.0": null,
  "999999999999999999999": null,
  "0.99999999999999999": null,
  "1E2": null,
  "1e+3": null,
  "1e+100": null,
  "0b10": null,
  "0o10": null,
  "0xf": null,
  "2n": null,
}

Object.entries({
  // To force quotes for quoteProps=consistent.
  'a-': 'a-',
  // These can be quoted:
  NaN: 'NaN',
  1: '1',
  1.5: '1.5',
  // Prettier will normalize these to `0.1` and `1` – then they can be quoted.
  .1: '.1',
  1.: '1.',
  // These should never be quoted. The _actual_ keys are shown as comments.
  // Copy-paste this into the console to verify. If we were to convert these
  // numbers into decimal (which completely valid), “information/intent” is
  // lost. Either way, writing code like this is super confusing.
  1.0: '1.0', // 1
  999999999999999999999: '999999999999999999999', // 1e+21
  0.99999999999999999: '0.99999999999999999', // 1
  1E2: '1E2', // 100
  1e+3: '1e+3', // 1000
  1e+100: '1e+100', // 1e+100 – this one is identical, but would be inconsistent to quote.
  0b10: '0b10', // 2
  0o10: '0o10', // 8
  0xf: '0xf', // 15
  2n: '2n', // 2
  0xan: '0xan', // 10
})

// Negative numbers cannot be unquoted.
!{
  "-1": null,
  "-1.5": null,
}

a = {
  "\a": 1,
  "b": 2
}

```
