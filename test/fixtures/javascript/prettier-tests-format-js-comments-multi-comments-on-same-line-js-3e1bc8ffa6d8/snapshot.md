## tokenizes: tokens

```
comment[0,40|2,38|0,2]/* name[41,42] ;[42,43] comment[44,49|46,47|44,46]/* comment[49,54|51,52|49,51]/* comment[54,59|56,57|54,56]/* name[60,61] ;[61,62] name[64,65] ;[65,66] comment[66,71|68,69|66,68]/* comment[71,76|73,74|71,73]/* comment[76,81|78,79|76,78]/* name[82,83] ;[83,84] name[86,87] ;[87,88] comment[89,94|91,92|89,91]/* comment[94,99|96,97|94,96]/* comment[99,104|101,102|99,101]/* name[104,105] ;[105,106] name[108,109] ;[109,110] comment[111,117|113,115|111,113]/* comment[117,122|119,120|117,119]/* comment[122,128|124,126|122,124]/* name[129,130] ;[130,131] name[133,134] ;[134,135] comment[135,141|137,139|135,137]/* comment[141,146|143,144|141,143]/* comment[146,152|148,150|146,148]/* name[153,154] ;[154,155] name[157,158] ;[158,159] comment[159,165|161,163|159,161]/* comment[165,170|167,168|165,167]/* comment[170,176|172,174|170,172]/* name[176,177] ;[177,178] comment[180,226|182,224|180,182]/* name[227,228] ;[228,229] comment[230,235|232,233|230,232]/* comment[235,240|237,238|235,237]/* comment[241,246|243,244|241,243]/* name[247,248] ;[248,249] name[251,252] ;[252,253] comment[253,258|255,256|253,255]/* comment[258,263|260,261|258,260]/* comment[264,269|266,267|264,266]/* name[270,271] ;[271,272] name[274,275] ;[275,276] comment[277,282|279,280|277,279]/* comment[282,287|284,285|282,284]/* comment[288,293|290,291|288,290]/* name[293,294] ;[294,295] name[297,298] ;[298,299] comment[300,306|302,304|300,302]/* comment[306,311|308,309|306,308]/* comment[312,318|314,316|312,314]/* name[319,320] ;[320,321] name[323,324] ;[324,325] comment[325,331|327,329|325,327]/* comment[331,336|333,334|331,333]/* comment[337,343|339,341|337,339]/* name[344,345] ;[345,346] name[348,349] ;[349,350] comment[350,356|352,354|350,352]/* comment[356,361|358,359|356,358]/* comment[362,368|364,366|362,364]/* name[368,369] ;[369,370] comment[372,417|374,415|372,374]/* name[418,419] ;[419,420] comment[421,426|423,424|421,423]/* comment[427,432|429,430|427,429]/* comment[432,437|434,435|432,434]/* name[438,439] ;[439,440] name[442,443] ;[443,444] comment[444,449|446,447|444,446]/* comment[450,455|452,453|450,452]/* comment[455,460|457,458|455,457]/* name[461,462] ;[462,463] name[465,466] ;[466,467] comment[468,473|470,471|468,470]/* comment[474,479|476,477|474,476]/* comment[479,484|481,482|479,481]/* name[484,485] ;[485,486] name[488,489] ;[489,490] comment[491,497|493,495|491,493]/* comment[498,503|500,501|498,500]/* comment[503,509|505,507|503,505]/* name[510,511] ;[511,512] name[514,515] ;[515,516] comment[516,522|518,520|516,518]/* comment[523,528|525,526|523,525]/* comment[528,534|530,532|528,530]/* name[535,536] ;[536,537] name[539,540] ;[540,541] comment[541,547|543,545|541,543]/* comment[548,553|550,551|548,550]/* comment[553,559|555,557|553,555]/* name[559,560] ;[560,561] end=562
```

## parses: tree

```
Program[0,562] sourceType="module"
  body[0]: ExpressionStatement[41,43]
    expression: Identifier[41,42] name="a"
  body[1]: ExpressionStatement[60,62]
    expression: Identifier[60,61] name="b"
  body[2]: ExpressionStatement[64,66]
    expression: Identifier[64,65] name="a"
  body[3]: ExpressionStatement[82,84]
    expression: Identifier[82,83] name="b"
  body[4]: ExpressionStatement[86,88]
    expression: Identifier[86,87] name="a"
  body[5]: ExpressionStatement[104,106]
    expression: Identifier[104,105] name="b"
  body[6]: ExpressionStatement[108,110]
    expression: Identifier[108,109] name="a"
  body[7]: ExpressionStatement[129,131]
    expression: Identifier[129,130] name="b"
  body[8]: ExpressionStatement[133,135]
    expression: Identifier[133,134] name="a"
  body[9]: ExpressionStatement[153,155]
    expression: Identifier[153,154] name="b"
  body[10]: ExpressionStatement[157,159]
    expression: Identifier[157,158] name="a"
  body[11]: ExpressionStatement[176,178]
    expression: Identifier[176,177] name="b"
  body[12]: ExpressionStatement[227,229]
    expression: Identifier[227,228] name="a"
  body[13]: ExpressionStatement[247,249]
    expression: Identifier[247,248] name="b"
  body[14]: ExpressionStatement[251,253]
    expression: Identifier[251,252] name="a"
  body[15]: ExpressionStatement[270,272]
    expression: Identifier[270,271] name="b"
  body[16]: ExpressionStatement[274,276]
    expression: Identifier[274,275] name="a"
  body[17]: ExpressionStatement[293,295]
    expression: Identifier[293,294] name="b"
  body[18]: ExpressionStatement[297,299]
    expression: Identifier[297,298] name="a"
  body[19]: ExpressionStatement[319,321]
    expression: Identifier[319,320] name="b"
  body[20]: ExpressionStatement[323,325]
    expression: Identifier[323,324] name="a"
  body[21]: ExpressionStatement[344,346]
    expression: Identifier[344,345] name="b"
  body[22]: ExpressionStatement[348,350]
    expression: Identifier[348,349] name="a"
  body[23]: ExpressionStatement[368,370]
    expression: Identifier[368,369] name="b"
  body[24]: ExpressionStatement[418,420]
    expression: Identifier[418,419] name="a"
  body[25]: ExpressionStatement[438,440]
    expression: Identifier[438,439] name="b"
  body[26]: ExpressionStatement[442,444]
    expression: Identifier[442,443] name="a"
  body[27]: ExpressionStatement[461,463]
    expression: Identifier[461,462] name="b"
  body[28]: ExpressionStatement[465,467]
    expression: Identifier[465,466] name="a"
  body[29]: ExpressionStatement[484,486]
    expression: Identifier[484,485] name="b"
  body[30]: ExpressionStatement[488,490]
    expression: Identifier[488,489] name="a"
  body[31]: ExpressionStatement[510,512]
    expression: Identifier[510,511] name="b"
  body[32]: ExpressionStatement[514,516]
    expression: Identifier[514,515] name="a"
  body[33]: ExpressionStatement[535,537]
    expression: Identifier[535,536] name="b"
  body[34]: ExpressionStatement[539,541]
    expression: Identifier[539,540] name="a"
  body[35]: ExpressionStatement[559,561]
    expression: Identifier[559,560] name="b"
```

## prints {"mode":"beautify"}: code

```
a;
b;

a;
b;

a;
b;

a;
b;

a;
b;

a;
b;
a;
b;

a;
b;

a;
b;

a;
b;

a;
b;

a;
b;
a;
b;

a;
b;

a;
b;

a;
b;

a;
b;

a;
b;
```

## prints {"mode":"minify"}: code

```
a;b;a;b;a;b;a;b;a;b;a;b;a;b;a;b;a;b;a;b;a;b;a;b;a;b;a;b;a;b;a;b;a;b;a;b;
```

## prints {"mode":"copy"}: code

```
/*========= All on same line =========*/
a;
/*1*//*2*//*3*/
b;

a;/*1*//*2*//*3*/
b;

a;
/*1*//*2*//*3*/b;

a;
/*
1*//*2*//*3
*/
b;

a;/*
1*//*2*//*3
*/
b;

a;/*
1*//*2*//*3
*/b;

/*========= First two on same line =========*/
a;
/*1*//*2*/
/*3*/
b;

a;/*1*//*2*/
/*3*/
b;

a;
/*1*//*2*/
/*3*/b;

a;
/*
1*//*2*/
/*3
*/
b;

a;/*
1*//*2*/
/*3
*/
b;

a;/*
1*//*2*/
/*3
*/b;

/*========= Last two on same line =========*/
a;
/*1*/
/*2*//*3*/
b;

a;/*1*/
/*2*//*3*/
b;

a;
/*1*/
/*2*//*3*/b;

a;
/*
1*/
/*2*//*3
*/
b;

a;/*
1*/
/*2*//*3
*/
b;

a;/*
1*/
/*2*//*3
*/b;

```
