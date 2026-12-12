## tokenizes: tokens

```
name[0,5] .[5,6] name[6,15] [[15,16] string[16,20|17,19]="-1" ][20,21] =[22,23] num[24,25] ;[25,26] name[27,32] .[32,33] name[33,42] [[42,43] num[43,44] ][44,45] =[46,47] num[48,49] ;[49,50] name[51,57] .[57,58] name[58,67] [[67,68] num[68,69] ][69,70] =[71,72] num[73,74] ;[74,75] name[76,83] .[83,84] name[84,87] ([87,88] [[88,89] num[89,90] ,[90,91] num[92,93] ][93,94] [[94,95] +/-[95,96] num[96,97] ][97,98] ,[98,99] [[100,101] num[101,102] ,[102,103] num[104,105] ][105,106] [[106,107] num[107,108] ][108,109] ,[109,110] [[111,112] num[112,113] ,[113,114] ,[115,116] num[117,118] ][118,119] [[119,120] num[120,121] ][121,122] ,[122,123] string[124,128|125,127]="ab" [[128,129] num[129,130] ][130,131] ,[131,132] [[133,134] num[134,135] ,[135,136] num[137,138] ][138,139] [[139,140] +/-[140,141] num[141,142] ][142,143] )[143,144] ;[144,145] end=146
```

## parses: tree

```
Program[0,146] sourceType="module"
  body[0]: ExpressionStatement[0,26]
    expression: AssignmentExpression[0,25] operator="="
      left: MemberExpression[0,21] computed
        object: MemberExpression[0,15]
          object: Identifier[0,5] name="Array"
          property: Identifier[6,15] name="prototype"
        property: Literal[16,20] value="-1" raw="\"-1\""
      right: Literal[24,25] value=7 raw="7"
  body[1]: ExpressionStatement[27,50]
    expression: AssignmentExpression[27,49] operator="="
      left: MemberExpression[27,45] computed
        object: MemberExpression[27,42]
          object: Identifier[27,32] name="Array"
          property: Identifier[33,42] name="prototype"
        property: Literal[43,44] value=5 raw="5"
      right: Literal[48,49] value=8 raw="8"
  body[2]: ExpressionStatement[51,75]
    expression: AssignmentExpression[51,74] operator="="
      left: MemberExpression[51,70] computed
        object: MemberExpression[51,67]
          object: Identifier[51,57] name="String"
          property: Identifier[58,67] name="prototype"
        property: Literal[68,69] value=3 raw="3"
      right: Literal[73,74] value=9 raw="9"
  body[3]: ExpressionStatement[76,145]
    expression: CallExpression[76,144]
      callee: MemberExpression[76,87]
        object: Identifier[76,83] name="console"
        property: Identifier[84,87] name="log"
      arguments[0]: MemberExpression[88,98] computed
        object: ArrayExpression[88,94]
          elements[0]: Literal[89,90] value=1 raw="1"
          elements[1]: Literal[92,93] value=2 raw="2"
        property: UnaryExpression[95,97] prefix operator="-"
          argument: Literal[96,97] value=1 raw="1"
      arguments[1]: MemberExpression[100,109] computed
        object: ArrayExpression[100,106]
          elements[0]: Literal[101,102] value=1 raw="1"
          elements[1]: Literal[104,105] value=2 raw="2"
        property: Literal[107,108] value=5 raw="5"
      arguments[2]: MemberExpression[111,122] computed
        object: ArrayExpression[111,119]
          elements[0]: Literal[112,113] value=1 raw="1"
          elements[1]: null
          elements[2]: Literal[117,118] value=2 raw="2"
        property: Literal[120,121] value=1 raw="1"
      arguments[3]: MemberExpression[124,131] computed
        object: Literal[124,128] value="ab" raw="\"ab\""
        property: Literal[129,130] value=3 raw="3"
      arguments[4]: MemberExpression[133,143] computed
        object: ArrayExpression[133,139]
          elements[0]: Literal[134,135] value=1 raw="1"
          elements[1]: Literal[137,138] value=2 raw="2"
        property: UnaryExpression[140,142] prefix operator="-"
          argument: Literal[141,142] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
Array.prototype["-1"] = 7;
Array.prototype[5] = 8;
String.prototype[3] = 9;
console.log([1, 2][-1], [1, 2][5], [1, , 2][1], "ab"[3], [1, 2][-2]);
```

## prints {"mode":"minify"}: code

```
Array.prototype["-1"]=7;Array.prototype[5]=8;String.prototype[3]=9;console.log([1,2][-1],[1,2][5],[1,,2][1],"ab"[3],[1,2][-2]);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
Array.prototype[-1]=7,Array.prototype[5]=8,String.prototype[3]=9,console.log([1,2][-1],[1,2][5],void 0,"ab"[3],void 0);
```

## prints {"mode":"copy"}: code

```
Array.prototype["-1"] = 7;
Array.prototype[5] = 8;
String.prototype[3] = 9;
console.log([1, 2][-1], [1, 2][5], [1, , 2][1], "ab"[3], [1, 2][-2]);

```
