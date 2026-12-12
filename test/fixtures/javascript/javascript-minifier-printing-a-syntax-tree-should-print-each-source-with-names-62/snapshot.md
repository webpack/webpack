## tokenizes: tokens

```
!/~[0,1] regexp[1,4|2,3]=/a/ in[5,7] name[8,11] ;[11,12] name[13,14] +/-[15,16] regexp[17,20|18,19]=/x/ in[21,23] name[24,25] ;[25,26] typeof[27,33] regexp[34,37|35,36]=/x/ instanceof[38,48] name[49,50] ;[50,51] name[52,53] =[54,55] !/~[56,57] num[57,59]=1 in[60,62] name[63,64] ;[64,65] name[66,67] =[68,69] +/-[70,71] num[71,73]=1 in[74,76] name[77,78] ;[78,79] ([80,81] name[81,82] ,[82,83] regexp[84,87|85,86]=/x/ )[87,88] in[89,91] name[92,93] ;[93,94] name[95,96] ?[97,98] name[99,100] :[101,102] regexp[103,106|104,105]=/c/ in[107,109] name[110,111] ;[111,112] ([113,114] regexp[114,117|115,116]=/x/ )[117,118] in[119,121] name[122,123] ;[123,124] name[125,126] ([126,127] regexp[127,130|128,129]=/x/ )[130,131] in[132,134] name[135,136] ;[136,137] name[138,139] =[140,141] num[142,144]=1 +/-[145,146] num[147,149]=2 in[150,152] name[153,154] ;[154,155] end=155
```

## parses: tree

```
Program[0,155] sourceType="module"
  body[0]: ExpressionStatement[0,12]
    expression: BinaryExpression[0,11] operator="in"
      left: UnaryExpression[0,4] prefix operator="!"
        argument: Literal[1,4] raw="/a/"
      right: Identifier[8,11] name="obj"
  body[1]: ExpressionStatement[13,26]
    expression: BinaryExpression[13,25] operator="in"
      left: BinaryExpression[13,20] operator="+"
        left: Identifier[13,14] name="a"
        right: Literal[17,20] raw="/x/"
      right: Identifier[24,25] name="b"
  body[2]: ExpressionStatement[27,51]
    expression: BinaryExpression[27,50] operator="instanceof"
      left: UnaryExpression[27,37] prefix operator="typeof"
        argument: Literal[34,37] raw="/x/"
      right: Identifier[49,50] name="y"
  body[3]: ExpressionStatement[52,65]
    expression: AssignmentExpression[52,64] operator="="
      left: Identifier[52,53] name="x"
      right: BinaryExpression[56,64] operator="in"
        left: UnaryExpression[56,59] prefix operator="!"
          argument: Literal[57,59] value=1 raw="1."
        right: Identifier[63,64] name="a"
  body[4]: ExpressionStatement[66,79]
    expression: AssignmentExpression[66,78] operator="="
      left: Identifier[66,67] name="x"
      right: BinaryExpression[70,78] operator="in"
        left: UnaryExpression[70,73] prefix operator="-"
          argument: Literal[71,73] value=1 raw="1."
        right: Identifier[77,78] name="a"
  body[5]: ExpressionStatement[80,94]
    expression: BinaryExpression[80,93] operator="in"
      left: SequenceExpression[81,87]
        expressions[0]: Identifier[81,82] name="a"
        expressions[1]: Literal[84,87] raw="/x/"
      right: Identifier[92,93] name="b"
  body[6]: ExpressionStatement[95,112]
    expression: ConditionalExpression[95,111]
      test: Identifier[95,96] name="a"
      consequent: Identifier[99,100] name="b"
      alternate: BinaryExpression[103,111] operator="in"
        left: Literal[103,106] raw="/c/"
        right: Identifier[110,111] name="d"
  body[7]: ExpressionStatement[113,124]
    expression: BinaryExpression[113,123] operator="in"
      left: Literal[114,117] raw="/x/"
      right: Identifier[122,123] name="b"
  body[8]: ExpressionStatement[125,137]
    expression: BinaryExpression[125,136] operator="in"
      left: CallExpression[125,131]
        callee: Identifier[125,126] name="f"
        arguments: Literal[127,130] raw="/x/"
      right: Identifier[135,136] name="b"
  body[9]: ExpressionStatement[138,155]
    expression: AssignmentExpression[138,154] operator="="
      left: Identifier[138,139] name="x"
      right: BinaryExpression[142,154] operator="in"
        left: BinaryExpression[142,149] operator="+"
          left: Literal[142,144] value=1 raw="1."
          right: Literal[147,149] value=2 raw="2."
        right: Identifier[153,154] name="a"
```

## prints {"mode":"beautify"}: code

```
!/a/ in obj;
a + /x/ in b;
typeof /x/ instanceof y;
x = !1 in a;
x = -1 in a;
(a, /x/) in b;
a ? b : /c/  in d;
/x/  in b;
f(/x/) in b;
x = 1 + 2 in a;
```

## prints {"mode":"minify"}: code

```
!/a/ in obj;a+/x/ in b;typeof/x/ instanceof y;x=!1 in a;x=-1 in a;(a,/x/)in b;a?b:/c/ in d;/x/ in b;f(/x/)in b;x=1+2 in a;
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
!1 in obj,a+/x/ in b,"object"instanceof y,x=!1 in a,x=-1 in a,(a,/x/)in b,a?b:/c/ in d,/x/ in b,f(/x/)in b,x=3 in a;
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
!1 in obj,a+/x/ in b,"object"instanceof y,x=!1 in a,x=-1 in a,(a,/x/)in b,a?b:/c/ in d,/x/ in b,f(/x/)in b,x=3 in a;
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
!1 in obj,a+/x/ in b,"object"instanceof y,x=!1 in a,x=-1 in a,(a,/x/)in b,a?b:/c/ in d,/x/ in b,f(/x/)in b,x=3 in a;
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
!1 in obj,a+/x/ in b,"object"instanceof y,x=!1 in a,x=-1 in a,(a,/x/)in b,a?b:/c/ in d,/x/ in b,f(/x/)in b,x=3 in a

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
!1 in obj,a+/x/ in b,"object"instanceof y,x=!1 in a,x=-1 in a,(a,/x/)in b,a?b:/c/ in d,/x/ in b,f(/x/)in b,x=3 in a;
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
!1 in obj,a+/x/ in b,"object"instanceof y,x=!1 in a,x=-1 in a,(a,/x/)in b,a?b:/c/ in d,/x/ in b,f(/x/)in b,x=3 in a;
```

## prints {"mode":"copy"}: code

```
!/a/ in obj; a + /x/ in b; typeof /x/ instanceof y; x = !1. in a; x = -1. in a; (a, /x/) in b; a ? b : /c/ in d; (/x/) in b; f(/x/) in b; x = 1. + 2. in a;
```
