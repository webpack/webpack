## tokenizes: tokens

```
comment[0,50|2,50|0,2]// comment[51,120|53,120|51,53]// num[121,122] ;[122,123] comment[125,202|127,202|125,127]// comment[203,277|205,277|203,205]// comment[278,297|280,297|278,280]// comment[298,300|300,300|298,300]// comment[301,378|303,378|301,303]// comment[379,456|381,456|379,381]// comment[457,476|459,476|457,459]// comment[478,496|480,496|478,480]// string[497,502|498,501]="abc" string[503,508|504,507]="abc" comment[510,520|512,520|510,512]// string[521,525|522,524]="\u0000" comment[527,536|529,536|527,529]// string[537,541|538,540]="🐶" comment[543,559|545,559|543,545]// string[560,562|561,561]="" string[563,565|564,564]="" comment[567,590|569,590|567,569]// string[591,595|592,594]="\"" string[596,599|597,598]="\"" comment[601,624|603,624|601,603]// string[625,628|626,627]="'" string[629,633|630,632]="'" comment[635,658|637,658|635,637]// string[659,663|660,662]="'" string[664,668|665,667]="\"" string[669,673|670,672]="a" string[674,678|675,677]="a" string[679,686|680,685]="hola" string[687,694|688,693]="hola" string[695,726|696,725]="hol\\a (the a is not escaped)" string[727,758|728,757]="hol\\a (the a is not escaped)" string[759,795|760,794]="multiple a unnecessary a escapes" string[796,832|797,831]="multiple a unnecessary a escapes" string[833,901|834,900]="unnecessarily escaped character preceded by escaped backslash \\a" string[902,970|903,969]="unnecessarily escaped character preceded by escaped backslash \\a" string[971,1040|972,1039]="unescaped character preceded by two escaped backslashes       \\\\a" string[1041,1110|1042,1109]="unescaped character preceded by two escaped backslashes       \\\\a" string[1111,1117|1112,1116]="aa" comment[1118,1165|1120,1165|1118,1120]// string[1166,1172|1167,1171]="aa" comment[1173,1220|1175,1220|1173,1175]// string[1221,1266|1222,1265]="escaped ‰ ‰ (should not stay escaped)" comment[1268,1289|1270,1289|1268,1270]// string[1290,1329|1291,1328]="octal escapes \u0000 \u0001 \u0002 \u0003 \u0004 \u0005 \u0006 \u0007" string[1330,1369|1331,1368]="octal escapes \u0000 \u0001 \u0002 \u0003 \u0004 \u0005 \u0006 \u0007" string[1370,1446|1371,1445]="meaningfully escaped alphabetical characters \n \r \u000b \t \b \f ✓ a" string[1447,1523|1448,1522]="meaningfully escaped alphabetical characters \n \r \u000b \t \b \f ✓ a" string[1524,1544|1525,1543]="escaped newline " string[1545,1573|1546,1572]="escaped carriage return " string[1574,1593|1575,1592]="escaped   " string[1594,1613|1595,1612]="escaped   " comment[1615,1630|1617,1630|1615,1617]// string[1631,1636|1632,1635]="\"'" string[1637,1642|1638,1641]="\"'" comment[1644,1684|1646,1684|1644,1646]// string[1685,1691|1686,1690]="\"'" string[1692,1698|1693,1697]="\"'" comment[1700,1741|1702,1741|1700,1702]// string[1742,1749|1743,1748]="\"'\"" string[1750,1756|1751,1755]="\"'\"" comment[1758,1799|1760,1799|1758,1760]// string[1800,1806|1801,1805]="\"''" string[1807,1814|1808,1813]="\"''" comment[1816,1831|1818,1831|1816,1818]// string[1832,1840|1833,1839]="\"\"''" string[1841,1849|1842,1848]="\"\"''" comment[1851,1871|1853,1871|1851,1853]// string[1872,1876|1873,1875]="\\" string[1877,1881|1878,1880]="\\" comment[1883,1897|1885,1897|1883,1885]// string[1898,1928|1899,1927]="\"\\\"\\\\\" ''\\'\\'\\\\'" string[1929,1959|1930,1958]="'\\'\\\\' \"\"\\\"\\\"\\\\\"" comment[1961,1996|1963,1996|1961,1963]// string[1997,2049|1998,2048]="He's sayin': \"How's it goin'?\" Don't ask me why." string[2050,2105|2051,2104]="He's sayin': \"How's it goin'?\" Don't ask me why." comment[2107,2144|2109,2144|2107,2109]// string[2145,2190|2146,2189]="var backslash = \"\\\", doubleQuote = '\"';" string[2191,2235|2192,2234]="var backslash = \"\\\", doubleQuote = '\"';" end=2236
```

## parses: tree

```
Program[0,2236] sourceType="script"
  body[0]: ExpressionStatement[121,123]
    expression: Literal[121,122] value=0 raw="0"
  body[1]: ExpressionStatement[497,502]
    expression: Literal[497,502] value="abc" raw="\"abc\""
  body[2]: ExpressionStatement[503,508]
    expression: Literal[503,508] value="abc" raw="'abc'"
  body[3]: ExpressionStatement[521,525]
    expression: Literal[521,525] value="\u0000" raw="'\\0'"
  body[4]: ExpressionStatement[537,541]
    expression: Literal[537,541] value="🐶" raw="'🐶'"
  body[5]: ExpressionStatement[560,562]
    expression: Literal[560,562] raw="\"\""
  body[6]: ExpressionStatement[563,565]
    expression: Literal[563,565] raw="''"
  body[7]: ExpressionStatement[591,595]
    expression: Literal[591,595] value="\"" raw="\"\\\"\""
  body[8]: ExpressionStatement[596,599]
    expression: Literal[596,599] value="\"" raw="'\"'"
  body[9]: ExpressionStatement[625,628]
    expression: Literal[625,628] value="'" raw="\"'\""
  body[10]: ExpressionStatement[629,633]
    expression: Literal[629,633] value="'" raw="'\\''"
  body[11]: ExpressionStatement[659,663]
    expression: Literal[659,663] value="'" raw="\"\\'\""
  body[12]: ExpressionStatement[664,668]
    expression: Literal[664,668] value="\"" raw="'\\\"'"
  body[13]: ExpressionStatement[669,673]
    expression: Literal[669,673] value="a" raw="\"\\a\""
  body[14]: ExpressionStatement[674,678]
    expression: Literal[674,678] value="a" raw="'\\a'"
  body[15]: ExpressionStatement[679,686]
    expression: Literal[679,686] value="hola" raw="\"hol\\a\""
  body[16]: ExpressionStatement[687,694]
    expression: Literal[687,694] value="hola" raw="'hol\\a'"
  body[17]: ExpressionStatement[695,726]
    expression: Literal[695,726] value="hol\\a (the a is not escaped)" raw="\"hol\\\\a (the a is not escaped)\""
  body[18]: ExpressionStatement[727,758]
    expression: Literal[727,758] value="hol\\a (the a is not escaped)" raw="'hol\\\\a (the a is not escaped)'"
  body[19]: ExpressionStatement[759,795]
    expression: Literal[759,795] value="multiple a unnecessary a escapes" raw="\"multiple \\a unnecessary \\a escapes\""
  body[20]: ExpressionStatement[796,832]
    expression: Literal[796,832] value="multiple a unnecessary a escapes" raw="'multiple \\a unnecessary \\a escapes'"
  body[21]: ExpressionStatement[833,901]
    expression: Literal[833,901] value="unnecessarily escaped character preceded by escaped backslash \\a" raw="\"unnecessarily escaped character preceded by escaped backslash \\\\\\a\""
  body[22]: ExpressionStatement[902,970]
    expression: Literal[902,970] value="unnecessarily escaped character preceded by escaped backslash \\a" raw="'unnecessarily escaped character preceded by escaped backslash \\\\\\a'"
  body[23]: ExpressionStatement[971,1040]
    expression: Literal[971,1040] value="unescaped character preceded by two escaped backslashes       \\\\a" raw="\"unescaped character preceded by two escaped backslashes       \\\\\\\\a\""
  body[24]: ExpressionStatement[1041,1110]
    expression: Literal[1041,1110] value="unescaped character preceded by two escaped backslashes       \\\\a" raw="'unescaped character preceded by two escaped backslashes       \\\\\\\\a'"
  body[25]: ExpressionStatement[1111,1117]
    expression: Literal[1111,1117] value="aa" raw="\"\\a\\a\""
  body[26]: ExpressionStatement[1166,1172]
    expression: Literal[1166,1172] value="aa" raw="'\\a\\a'"
  body[27]: ExpressionStatement[1221,1266]
    expression: Literal[1221,1266] value="escaped ‰ ‰ (should not stay escaped)" raw="'escaped \\u2030 \\‰ (should not stay escaped)'"
  body[28]: ExpressionStatement[1290,1329]
    expression: Literal[1290,1329] value="octal escapes \u0000 \u0001 \u0002 \u0003 \u0004 \u0005 \u0006 \u0007" raw="\"octal escapes \\0 \\1 \\2 \\3 \\4 \\5 \\6 \\7\""
  body[29]: ExpressionStatement[1330,1369]
    expression: Literal[1330,1369] value="octal escapes \u0000 \u0001 \u0002 \u0003 \u0004 \u0005 \u0006 \u0007" raw="'octal escapes \\0 \\1 \\2 \\3 \\4 \\5 \\6 \\7'"
  body[30]: ExpressionStatement[1370,1446]
    expression: Literal[1370,1446] value="meaningfully escaped alphabetical characters \n \r \u000b \t \b \f ✓ a" raw="\"meaningfully escaped alphabetical characters \\n \\r \\v \\t \\b \\f \\u2713 \\x61\""
  body[31]: ExpressionStatement[1447,1523]
    expression: Literal[1447,1523] value="meaningfully escaped alphabetical characters \n \r \u000b \t \b \f ✓ a" raw="'meaningfully escaped alphabetical characters \\n \\r \\v \\t \\b \\f \\u2713 \\x61'"
  body[32]: ExpressionStatement[1524,1544]
    expression: Literal[1524,1544] value="escaped newline " raw="'escaped newline \\\n'"
  body[33]: ExpressionStatement[1545,1573]
    expression: Literal[1545,1573] value="escaped carriage return " raw="'escaped carriage return \\\n'"
  body[34]: ExpressionStatement[1574,1593]
    expression: Literal[1574,1593] value="escaped   " raw="'escaped \\u2028 \\ '"
  body[35]: ExpressionStatement[1594,1613]
    expression: Literal[1594,1613] value="escaped   " raw="'escaped \\u2029 \\ '"
  body[36]: ExpressionStatement[1631,1636]
    expression: Literal[1631,1636] value="\"'" raw="\"\\\"'\""
  body[37]: ExpressionStatement[1637,1642]
    expression: Literal[1637,1642] value="\"'" raw="'\"\\''"
  body[38]: ExpressionStatement[1685,1691]
    expression: Literal[1685,1691] value="\"'" raw="\"\\\"\\'\""
  body[39]: ExpressionStatement[1692,1698]
    expression: Literal[1692,1698] value="\"'" raw="'\\\"\\''"
  body[40]: ExpressionStatement[1742,1749]
    expression: Literal[1742,1749] value="\"'\"" raw="\"\\\"'\\\"\""
  body[41]: ExpressionStatement[1750,1756]
    expression: Literal[1750,1756] value="\"'\"" raw="'\"\\'\"'"
  body[42]: ExpressionStatement[1800,1806]
    expression: Literal[1800,1806] value="\"''" raw="\"\\\"''\""
  body[43]: ExpressionStatement[1807,1814]
    expression: Literal[1807,1814] value="\"''" raw="'\"\\'\\''"
  body[44]: ExpressionStatement[1832,1840]
    expression: Literal[1832,1840] value="\"\"''" raw="\"\\\"\\\"''\""
  body[45]: ExpressionStatement[1841,1849]
    expression: Literal[1841,1849] value="\"\"''" raw="'\"\"\\'\\''"
  body[46]: ExpressionStatement[1872,1876]
    expression: Literal[1872,1876] value="\\" raw="'\\\\'"
  body[47]: ExpressionStatement[1877,1881]
    expression: Literal[1877,1881] value="\\" raw="\"\\\\\""
  body[48]: ExpressionStatement[1898,1928]
    expression: Literal[1898,1928] value="\"\\\"\\\\\" ''\\'\\'\\\\'" raw="\"\\\"\\\\\\\"\\\\\\\\\\\" '\\'\\\\'\\\\\\'\\\\\\\\'\""
  body[49]: ExpressionStatement[1929,1959]
    expression: Literal[1929,1959] value="'\\'\\\\' \"\"\\\"\\\"\\\\\"" raw="'\\'\\\\\\'\\\\\\\\\\' \"\\\"\\\\\"\\\\\\\"\\\\\\\\\"'"
  body[50]: ExpressionStatement[1997,2049]
    expression: Literal[1997,2049] value="He's sayin': \"How's it goin'?\" Don't ask me why." raw="\"He's sayin': \\\"How's it goin'?\\\" Don't ask me why.\""
  body[51]: ExpressionStatement[2050,2105]
    expression: Literal[2050,2105] value="He's sayin': \"How's it goin'?\" Don't ask me why." raw="'He\\'s sayin\\': \"How\\'s it goin\\'?\" Don\\'t ask me why.'"
  body[52]: ExpressionStatement[2145,2190]
    expression: Literal[2145,2190] value="var backslash = \"\\\", doubleQuote = '\"';" raw="\"var backslash = \\\"\\\\\\\", doubleQuote = '\\\"';\""
  body[53]: ExpressionStatement[2191,2235]
    expression: Literal[2191,2235] value="var backslash = \"\\\", doubleQuote = '\"';" raw="'var backslash = \"\\\\\", doubleQuote = \\'\"\\';'"
```

## prints {"mode":"beautify"}: code

```
throws: Octal literal in strict mode (55:18)
```
