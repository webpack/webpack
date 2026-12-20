## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,8] comment[8,23|10,21|8,10]/* whitespace[23,28] comment[28,43|30,41|28,30]/* whitespace[43,44] ident[44,51] whitespace[51,52] comment[52,67|54,65|52,54]/* whitespace[67,68] colon[68,69] whitespace[69,70] comment[70,85|72,83|70,72]/* whitespace[85,86] dimension[86,90|86,88|88,90]integer whitespace[90,91] comment[91,106|93,104|91,93]/* whitespace[106,107] dimension[107,111|107,109|109,111]integer whitespace[111,112] comment[112,127|114,125|112,114]/* semicolon[127,128] whitespace[128,129] comment[129,144|131,142|129,131]/* whitespace[144,149] comment[149,164|151,162|149,151]/* whitespace[164,169] ident[169,178] colon[178,179] whitespace[179,180] function[180,190|180,189] comment[190,205|192,203|190,192]/* whitespace[205,206] dimension[206,210|206,208|208,210]integer whitespace[210,211] comment[211,227|213,225|211,213]/* right-parenthesis[227,228] semicolon[228,229] whitespace[229,234] ident[234,239] colon[239,240] whitespace[240,241] comment[241,257|243,255|241,243]/* whitespace[257,258] ident[258,261] whitespace[261,262] comment[262,278|264,276|262,264]/* whitespace[278,279] delim[279,280] ident[280,289] whitespace[289,290] comment[290,306|292,304|290,292]/* whitespace[306,307] semicolon[307,308] whitespace[308,309] comment[309,325|311,323|309,311]/* whitespace[325,330] comment[330,346|332,344|330,332]/* whitespace[346,347] right-curly-bracket[347,348] whitespace[348,350] at-keyword[350,360|351,360] whitespace[360,361] left-curly-bracket[361,362] whitespace[362,367] ident[367,378] colon[378,379] whitespace[379,380] string[380,390|381,389] semicolon[390,391] whitespace[391,396] ident[396,399] colon[399,400] whitespace[400,401] comment[401,417|403,415|401,403]/* whitespace[417,418] function[418,424|418,423] comment[424,440|426,438|424,426]/* whitespace[440,441] string[441,451|442,450] whitespace[451,452] comment[452,468|454,466|452,454]/* right-parenthesis[468,469] comma[469,470] whitespace[470,471] comment[471,487|473,485|471,473]/* whitespace[487,496] comment[496,512|498,510|496,498]/* whitespace[512,513] function[513,517|513,516] string[517,548|518,547] right-parenthesis[548,549] whitespace[549,550] comment[550,566|552,564|550,552]/* whitespace[566,567] semicolon[567,568] whitespace[568,569] comment[569,585|571,583|569,571]/* whitespace[585,586] right-curly-bracket[586,587] whitespace[587,589] delim[589,590] ident[590,593] whitespace[593,594] left-curly-bracket[594,595] comment[595,611|597,609|595,597]/* ident[611,616] comment[616,632|618,630|616,618]/* colon[632,633] comment[633,649|635,647|633,635]/* ident[649,653] comment[653,669|655,667|653,655]/* semicolon[669,670] comment[670,686|672,684|670,672]/* ident[686,695] comment[695,711|697,709|695,697]/* colon[711,712] comment[712,728|714,726|712,714]/* function[728,738|728,737] comment[738,754|740,752|738,740]/* dimension[754,758|754,756|756,758]integer comment[758,774|760,772|758,760]/* right-parenthesis[774,775] comment[775,791|777,789|775,777]/* semicolon[791,792] comment[792,808|794,806|792,794]/* right-curly-bracket[808,809] whitespace[809,810] delim[810,811] ident[811,814] whitespace[814,815] left-curly-bracket[815,816] whitespace[816,817] comment[817,833|819,831|817,819]/* whitespace[833,834] ident[834,839] whitespace[839,840] comment[840,856|842,854|840,842]/* whitespace[856,857] colon[857,858] whitespace[858,859] comment[859,875|861,873|859,861]/* whitespace[875,876] ident[876,880] whitespace[880,881] comment[881,897|883,895|881,883]/* whitespace[897,898] semicolon[898,899] whitespace[899,900] comment[900,916|902,914|900,902]/* whitespace[916,917] ident[917,926] whitespace[926,927] comment[927,943|929,941|927,929]/* whitespace[943,944] colon[944,945] whitespace[945,946] comment[946,962|948,960|946,948]/* whitespace[962,963] function[963,973|963,972] whitespace[973,974] comment[974,990|976,988|974,976]/* whitespace[990,991] dimension[991,995|991,993|993,995]integer whitespace[995,996] comment[996,1012|998,1010|996,998]/* whitespace[1012,1013] right-parenthesis[1013,1014] whitespace[1014,1015] comment[1015,1031|1017,1029|1015,1017]/* whitespace[1031,1032] semicolon[1032,1033] whitespace[1033,1034] comment[1034,1050|1036,1048|1034,1036]/* whitespace[1050,1051] right-curly-bracket[1051,1052] whitespace[1052,1053] delim[1053,1054] ident[1054,1057] whitespace[1057,1058] left-curly-bracket[1058,1059] whitespace[1059,1064] comment[1064,1080|1066,1078|1064,1066]/* whitespace[1080,1085] comment[1085,1101|1087,1099|1085,1087]/* whitespace[1101,1102] ident[1102,1107] whitespace[1107,1109] comment[1109,1125|1111,1123|1109,1111]/* whitespace[1125,1130] comment[1130,1146|1132,1144|1130,1132]/* whitespace[1146,1151] comment[1151,1167|1153,1165|1151,1153]/* whitespace[1167,1168] colon[1168,1169] whitespace[1169,1171] comment[1171,1187|1173,1185|1171,1173]/* whitespace[1187,1192] comment[1192,1208|1194,1206|1192,1194]/* whitespace[1208,1213] comment[1213,1229|1215,1227|1213,1215]/* whitespace[1229,1230] ident[1230,1234] whitespace[1234,1236] comment[1236,1252|1238,1250|1236,1238]/* whitespace[1252,1257] comment[1257,1273|1259,1271|1257,1259]/* whitespace[1273,1278] comment[1278,1294|1280,1292|1278,1280]/* whitespace[1294,1295] semicolon[1295,1296] whitespace[1296,1298] comment[1298,1314|1300,1312|1298,1300]/* whitespace[1314,1319] comment[1319,1335|1321,1333|1319,1321]/* whitespace[1335,1340] comment[1340,1356|1342,1354|1340,1342]/* whitespace[1356,1357] ident[1357,1366] whitespace[1366,1368] comment[1368,1384|1370,1382|1368,1370]/* whitespace[1384,1389] comment[1389,1405|1391,1403|1389,1391]/* whitespace[1405,1410] comment[1410,1426|1412,1424|1410,1412]/* whitespace[1426,1427] colon[1427,1428] whitespace[1428,1429] comment[1429,1445|1431,1443|1429,1431]/* whitespace[1445,1450] comment[1450,1466|1452,1464|1450,1452]/* whitespace[1466,1471] comment[1471,1487|1473,1485|1471,1473]/* whitespace[1487,1488] function[1488,1498|1488,1497] whitespace[1498,1500] comment[1500,1516|1502,1514|1500,1502]/* whitespace[1516,1525] comment[1525,1541|1527,1539|1525,1527]/* whitespace[1541,1550] comment[1550,1566|1552,1564|1550,1552]/* whitespace[1566,1567] dimension[1567,1571|1567,1569|1569,1571]integer whitespace[1571,1573] comment[1573,1589|1575,1587|1573,1575]/* whitespace[1589,1598] comment[1598,1614|1600,1612|1598,1600]/* whitespace[1614,1619] comment[1619,1635|1621,1633|1619,1621]/* whitespace[1635,1636] right-parenthesis[1636,1637] whitespace[1637,1638] comment[1638,1654|1640,1652|1638,1640]/* whitespace[1654,1659] comment[1659,1675|1661,1673|1659,1661]/* whitespace[1675,1680] comment[1680,1696|1682,1694|1680,1682]/* whitespace[1696,1697] semicolon[1697,1698] whitespace[1698,1700] comment[1700,1716|1702,1714|1700,1702]/* whitespace[1716,1721] comment[1721,1737|1723,1735|1721,1723]/* whitespace[1737,1738] right-curly-bracket[1738,1739] whitespace[1739,1741] ident[1741,1745] whitespace[1745,1746] left-curly-bracket[1746,1747] comment[1747,1763|1749,1761|1747,1749]/* right-curly-bracket[1763,1764] whitespace[1764,1765] ident[1765,1769] whitespace[1769,1770] left-curly-bracket[1770,1771] whitespace[1771,1772] comment[1772,1788|1774,1786|1772,1774]/* whitespace[1788,1789] right-curly-bracket[1789,1790] whitespace[1790,1791] ident[1791,1795] whitespace[1795,1796] left-curly-bracket[1796,1797] whitespace[1797,1802] comment[1802,1818|1804,1816|1802,1804]/* whitespace[1818,1819] right-curly-bracket[1819,1820] whitespace[1820,1821] ident[1821,1825] whitespace[1825,1826] left-curly-bracket[1826,1827] whitespace[1827,1832] comment[1832,1848|1834,1846|1832,1834]/* whitespace[1848,1849] right-curly-bracket[1849,1850] whitespace[1850,1851] ident[1851,1855] whitespace[1855,1856] left-curly-bracket[1856,1857] whitespace[1857,1863] comment[1863,1879|1865,1877|1863,1865]/* whitespace[1879,1881] right-curly-bracket[1881,1882] whitespace[1882,1884] delim[1884,1885] ident[1885,1892] whitespace[1892,1893] left-curly-bracket[1893,1894] whitespace[1894,1899] delim[1899,1900] ident[1900,1903] whitespace[1903,1904] left-curly-bracket[1904,1905] right-curly-bracket[1905,1906] whitespace[1906,1907] comment[1907,1923|1909,1921|1907,1909]/* whitespace[1923,1924] right-curly-bracket[1924,1925] whitespace[1925,1927] delim[1927,1928] ident[1928,1936] whitespace[1936,1937] left-curly-bracket[1937,1938] whitespace[1938,1943] comment[1943,1959|1945,1957|1943,1945]/* whitespace[1959,1964] ident[1964,1972] colon[1972,1973] whitespace[1973,1974] ident[1974,1982] semicolon[1982,1983] whitespace[1983,1989] comment[1989,2005|1991,2003|1989,1991]/* whitespace[2005,2010] ident[2010,2017] colon[2017,2018] whitespace[2018,2019] ident[2019,2031] semicolon[2031,2032] whitespace[2032,2038] comment[2038,2054|2040,2052|2038,2040]/* whitespace[2054,2059] ident[2059,2069] colon[2069,2070] whitespace[2070,2071] hash[2071,2075|2072,2075] semicolon[2075,2076] whitespace[2076,2077] right-curly-bracket[2077,2078] whitespace[2078,2079] end=2079
```

## parses: tree

```
Stylesheet[0,2079]
  rules[0]: QualifiedRule[0,348] block[2,348]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[44,127] name="padding" name[44,51] value[86,111]
      value[0]: Dimension[86,90] name="px" value=10 integer name[88,90] value[86,88]
      value[1]: Whitespace[90,91] value=" "
      value[2]: Whitespace[106,107] value=" "
      value[3]: Dimension[107,111] name="px" value=10 integer name[109,111] value[107,109]
    declarations[1]: Declaration[169,228] name="transform" name[169,178] value[180,228]
      value: Function[180,228] name="translate" name[180,189]
        value[0]: Whitespace[205,206] value=" "
        value[1]: Dimension[206,210] name="px" value=10 integer name[208,210] value[206,208]
        value[2]: Whitespace[210,211] value=" "
    declarations[2]: Declaration[234,307] name="color" important name[234,239] value[258,261]
      value: Ident[258,261] value="red"
  rules[1]: AtRule[350,587] name="font-face" name[351,360] block[361,587]
    prelude: Whitespace[360,361] value=" "
    declarations[0]: Declaration[367,390] name="font-family" name[367,378] value[380,390]
      value: String[380,390] value="Prettier" value[381,389]
    declarations[1]: Declaration[396,567] name="src" name[396,399] value[418,549]
      value[0]: Function[418,469] name="local" name[418,423]
        value[0]: Whitespace[440,441] value=" "
        value[1]: String[441,451] value="Prettier" value[442,450]
        value[2]: Whitespace[451,452] value=" "
      value[1]: Comma[469,470] value=","
      value[2]: Whitespace[470,471] value=" "
      value[3]: Whitespace[487,496] value="\n        "
      value[4]: Whitespace[512,513] value=" "
      value[5]: Function[513,549] name="url" name[513,516]
        value: String[517,548] value="http://prettier.com/font.woff" value[518,547]
  rules[2]: QualifiedRule[589,809] block[594,809]
    prelude[0]: Delim[589,590] value="."
    prelude[1]: Ident[590,593] value="foo"
    prelude[2]: Whitespace[593,594] value=" "
    declarations[0]: Declaration[611,669] name="color" name[611,616] value[649,653]
      value: Ident[649,653] value="blue"
    declarations[1]: Declaration[686,791] name="transform" name[686,695] value[728,775]
      value: Function[728,775] name="translate" name[728,737]
        value: Dimension[754,758] name="px" value=10 integer name[756,758] value[754,756]
  rules[3]: QualifiedRule[810,1052] block[815,1052]
    prelude[0]: Delim[810,811] value="."
    prelude[1]: Ident[811,814] value="foo"
    prelude[2]: Whitespace[814,815] value=" "
    declarations[0]: Declaration[834,898] name="color" name[834,839] value[876,880]
      value: Ident[876,880] value="blue"
    declarations[1]: Declaration[917,1032] name="transform" name[917,926] value[963,1014]
      value: Function[963,1014] name="translate" name[963,972]
        value[0]: Whitespace[973,974] value=" "
        value[1]: Whitespace[990,991] value=" "
        value[2]: Dimension[991,995] name="px" value=10 integer name[993,995] value[991,993]
        value[3]: Whitespace[995,996] value=" "
        value[4]: Whitespace[1012,1013] value=" "
  rules[4]: QualifiedRule[1053,1739] block[1058,1739]
    prelude[0]: Delim[1053,1054] value="."
    prelude[1]: Ident[1054,1057] value="foo"
    prelude[2]: Whitespace[1057,1058] value=" "
    declarations[0]: Declaration[1102,1295] name="color" name[1102,1107] value[1230,1234]
      value: Ident[1230,1234] value="blue"
    declarations[1]: Declaration[1357,1697] name="transform" name[1357,1366] value[1488,1637]
      value: Function[1488,1637] name="translate" name[1488,1497]
        value[0]: Whitespace[1498,1500] value="  "
        value[1]: Whitespace[1516,1525] value="\n        "
        value[2]: Whitespace[1541,1550] value="\n        "
        value[3]: Whitespace[1566,1567] value=" "
        value[4]: Dimension[1567,1571] name="px" value=10 integer name[1569,1571] value[1567,1569]
        value[5]: Whitespace[1571,1573] value="  "
        value[6]: Whitespace[1589,1598] value="\n        "
        value[7]: Whitespace[1614,1619] value="\n    "
        value[8]: Whitespace[1635,1636] value=" "
  rules[5]: QualifiedRule[1741,1764] block[1746,1764]
    prelude[0]: Ident[1741,1745] value="body"
    prelude[1]: Whitespace[1745,1746] value=" "
  rules[6]: QualifiedRule[1765,1790] block[1770,1790]
    prelude[0]: Ident[1765,1769] value="body"
    prelude[1]: Whitespace[1769,1770] value=" "
  rules[7]: QualifiedRule[1791,1820] block[1796,1820]
    prelude[0]: Ident[1791,1795] value="body"
    prelude[1]: Whitespace[1795,1796] value="\n"
  rules[8]: QualifiedRule[1821,1850] block[1826,1850]
    prelude[0]: Ident[1821,1825] value="body"
    prelude[1]: Whitespace[1825,1826] value="\n"
  rules[9]: QualifiedRule[1851,1882] block[1856,1882]
    prelude[0]: Ident[1851,1855] value="body"
    prelude[1]: Whitespace[1855,1856] value="\n"
  rules[10]: QualifiedRule[1884,1925] block[1893,1925]
    prelude[0]: Delim[1884,1885] value="."
    prelude[1]: Ident[1885,1892] value="tab-bar"
    prelude[2]: Whitespace[1892,1893] value=" "
    rules: QualifiedRule[1899,1906] block[1904,1906]
      prelude[0]: Delim[1899,1900] value="."
      prelude[1]: Ident[1900,1903] value="tab"
      prelude[2]: Whitespace[1903,1904] value=" "
  rules[11]: QualifiedRule[1927,2078] block[1937,2078]
    prelude[0]: Delim[1927,1928] value="."
    prelude[1]: Ident[1928,1936] value="selector"
    prelude[2]: Whitespace[1936,1937] value=" "
    declarations[0]: Declaration[1964,1982] name="position" name[1964,1972] value[1974,1982]
      value: Ident[1974,1982] value="absolute"
    declarations[1]: Declaration[2010,2031] name="display" name[2010,2017] value[2019,2031]
      value: Ident[2019,2031] value="inline-block"
    declarations[2]: Declaration[2059,2075] name="background" name[2059,2069] value[2071,2075]
      value: Hash[2071,2075] value="000" name[2072,2075]
```

## prints {"mode":"beautify"}: code

```
a {
  /* comment 1 */
  /* comment 2 */
  padding/* comment 3 */ : /* comment 4 */ 10px /* comment 5 */ 10px
    /* comment 6 */; /* comment 7 */
  /* comment 8 */
  transform: translate(/* comment 9 */ 10px /* comment 10 */);
  color: /* comment 11 */ red /* comment 12 */ !important /* comment 13 */ ; /* comment 14 */
  /* comment 15 */
}

@font-face {
  font-family: "Prettier";
  src: /* comment 16 */
    local(/* comment 17 */ "Prettier" /* comment 18 */),
    /* comment 19 */ /* comment 20 */ url("http://prettier.com/font.woff")
      /* comment 21 */; /* comment 22 */
}

.foo {
  /* comment 23 */
  color/* comment 24 */:/* comment 25 */ blue /* comment 26 */; /* comment 27 */
  transform/* comment 28 */:/* comment 29 */ translate(
      /* comment 30 */ 10px /* comment 31 */
    )
    /* comment 32 */; /* comment 33 */
}
.foo {
  /* comment 34 */
  color/* comment 35 */ : /* comment 36 */ blue /* comment 37 */; /* comment 38 */
  transform/* comment 39 */ : /* comment 40 */ translate(
      /* comment 41 */ 10px /* comment 42 */
    )
    /* comment 43 */; /* comment 44 */
}
.foo {
  /* comment 45 */
  /* comment 46 */
  color/* comment 47 */
    /* comment 48 */
    /* comment 49 */ :  /* comment 50 */
    /* comment 51 */
    /* comment 52 */ blue
    /* comment 53 */ /* comment 54 */ /* comment 55 */; /* comment 56 */
  /* comment 57 */
  /* comment 58 */
  transform/* comment 59 */
    /* comment 60 */
    /* comment 61 */ : /* comment 62 */
    /* comment 63 */
    /* comment 64 */ translate(
      /* comment 65 */ /* comment 66 */ /* comment 67 */ 10px /* comment 68 */
        /* comment 69 */ /* comment 70 */
    )
    /* comment 71 */ /* comment 72 */ /* comment 73 */; /* comment 74 */
  /* comment 75 */
}

body {
  /* comment 76 */
}
body {
  /* comment 77 */
}
body {
  /* comment 78 */
}
body {
  /* comment 79 */
}
body {
  /* comment 80 */
}

.tab-bar {
  .tab {
  } /* comment 81 */
}

.selector {
  /* comment 82 */
  position: absolute;

  /* comment 83 */
  display: inline-block;

  /* comment 84 */
  background: #000;
}

```

## prints {"mode":"minify"}: code

```
a{color:red!important;padding:10px;transform:translate(10px)}@font-face{font-family:Prettier;src:local("Prettier"),url(http://prettier.com/font.woff)}.foo{color:blue;transform:translate(10px)}.selector{background:#000;display:inline-block;position:absolute}
```

## prints {"mode":"copy"}: code

```
a {
    /* comment 1 */
    /* comment 2 */ padding /* comment 3 */ : /* comment 4 */ 10px /* comment 5 */ 10px /* comment 6 */; /* comment 7 */
    /* comment 8 */
    transform: translate(/* comment 9 */ 10px /* comment 10 */);
    color: /* comment 11 */ red /* comment 12 */ !important /* comment 13 */ ; /* comment 14 */
    /* comment 15 */
}

@font-face {
    font-family: "Prettier";
    src: /* comment 16 */ local(/* comment 17 */ "Prettier" /* comment 18 */), /* comment 19 */
        /* comment 20 */ url("http://prettier.com/font.woff") /* comment 21 */ ; /* comment 22 */
}

.foo {/* comment 23 */color/* comment 24 */:/* comment 25 */blue/* comment 26 */;/* comment 27 */transform/* comment 28 */:/* comment 29 */translate(/* comment 30 */10px/* comment 31 */)/* comment 32 */;/* comment 33 */}
.foo { /* comment 34 */ color /* comment 35 */ : /* comment 36 */ blue /* comment 37 */ ; /* comment 38 */ transform /* comment 39 */ : /* comment 40 */ translate( /* comment 41 */ 10px /* comment 42 */ ) /* comment 43 */ ; /* comment 44 */ }
.foo {
    /* comment 45 */
    /* comment 46 */ color  /* comment 47 */
    /* comment 48 */
    /* comment 49 */ :  /* comment 50 */
    /* comment 51 */
    /* comment 52 */ blue  /* comment 53 */
    /* comment 54 */
    /* comment 55 */ ;  /* comment 56 */
    /* comment 57 */
    /* comment 58 */ transform  /* comment 59 */
    /* comment 60 */
    /* comment 61 */ : /* comment 62 */
    /* comment 63 */
    /* comment 64 */ translate(  /* comment 65 */
        /* comment 66 */
        /* comment 67 */ 10px  /* comment 68 */
        /* comment 69 */
    /* comment 70 */ ) /* comment 71 */
    /* comment 72 */
    /* comment 73 */ ;  /* comment 74 */
    /* comment 75 */
}

body {/* comment 76 */}
body { /* comment 77 */ }
body
{
    /* comment 78 */
}
body
{
    /* comment 79 */
}
body
{

    /* comment 80 */

}

.tab-bar {
    .tab {} /* comment 81 */
}

.selector {
    /* comment 82 */
    position: absolute;

    /* comment 83 */
    display: inline-block;

    /* comment 84 */
    background: #000;
}

```
