## tokenizes: tokens

```
comment[0,80|2,80|0,2]// name[81,82] =[83,84] [[85,86] num[89,91] ,[91,92] num[93,95] ,[95,96] num[97,99] ,[99,100] num[101,103] ,[103,104] num[105,107] ,[107,108] num[109,111] ,[111,112] num[113,115] ,[115,116] num[117,119] ,[119,120] num[121,123] ,[123,124] num[125,127] ,[127,128] num[129,131] ,[131,132] num[133,135] ,[135,136] num[137,139] ,[139,140] num[141,143] ,[143,144] num[145,147] ,[147,148] num[149,151] ,[151,152] num[153,155] ,[155,156] num[157,159] ,[159,160] num[161,167] ,[167,168] ][169,170] ;[170,171] end=172
```

## parses: tree

```
Program[0,172] sourceType="module"
  body: ExpressionStatement[81,171]
    expression: AssignmentExpression[81,170] operator="="
      left: Identifier[81,82] name="c"
      right: ArrayExpression[85,170]
        elements[0]: Literal[89,91] value=66 raw="66"
        elements[1]: Literal[93,95] value=66 raw="66"
        elements[2]: Literal[97,99] value=57 raw="57"
        elements[3]: Literal[101,103] value=45 raw="45"
        elements[4]: Literal[105,107] value=47 raw="47"
        elements[5]: Literal[109,111] value=33 raw="33"
        elements[6]: Literal[113,115] value=53 raw="53"
        elements[7]: Literal[117,119] value=82 raw="82"
        elements[8]: Literal[121,123] value=81 raw="81"
        elements[9]: Literal[125,127] value=76 raw="76"
        elements[10]: Literal[129,131] value=66 raw="66"
        elements[11]: Literal[133,135] value=57 raw="57"
        elements[12]: Literal[137,139] value=45 raw="45"
        elements[13]: Literal[141,143] value=47 raw="47"
        elements[14]: Literal[145,147] value=33 raw="33"
        elements[15]: Literal[149,151] value=53 raw="53"
        elements[16]: Literal[153,155] value=82 raw="82"
        elements[17]: Literal[157,159] value=81 raw="81"
        elements[18]: Literal[161,167] value=223323 raw="223323"
```

## prints {"mode":"beautify"}: code

```
c =
  [
    66,
    66,
    57,
    45,
    47,
    33,
    53,
    82,
    81,
    76,
    66,
    57,
    45,
    47,
    33,
    53,
    82,
    81,
    223323
  ];
```

## prints {"mode":"minify"}: code

```
c=[66,66,57,45,47,33,53,82,81,76,66,57,45,47,33,53,82,81,223323];
```

## prints {"mode":"copy"}: code

```
// --------------- print-width -------------------------------------------------
c = [
  66, 66, 57, 45, 47, 33, 53, 82, 81, 76, 66, 57, 45, 47, 33, 53, 82, 81, 223323,
];

```
