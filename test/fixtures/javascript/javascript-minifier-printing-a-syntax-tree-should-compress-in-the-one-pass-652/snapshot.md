## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] string[3,6|4,5]="Ä" .[6,7] name[7,18] ([18,19] )[19,20] ,[20,21] name[21,30] ([30,31] string[31,34|32,33]="%" )[34,35] ,[35,36] name[36,40] .[40,41] name[41,44] ([44,45] )[45,46] ,[46,47] string[47,50|48,49]="a" .[50,51] name[51,57] ([57,58] num[58,60] )[60,61] ,[61,62] string[62,66|63,65]="ab" .[66,67] name[67,73] ([73,74] name[74,75] ([75,76] )[76,77] )[77,78] ,[78,79] num[79,82] .[82,83] name[83,91] ([91,92] num[92,93] )[93,94] ,[94,95] ([95,96] num[96,97] )[97,98] .[98,99] name[99,106] ([106,107] num[107,109] )[109,110] ,[110,111] name[111,119] ([119,120] string[120,124|121,123]="᠎1" )[124,125] ,[125,126] string[126,130|127,129]="ab" .[130,131] name[131,137] ([137,138] string[138,141|139,140]="c" )[141,142] .[142,143] name[143,149] ,[149,150] num[150,152]=1 .[152,153] name[153,160] ([160,161] num[161,162] )[162,163] ][163,164] end=164
```

## parses: tree

```
Program[0,164] sourceType="module"
  body: ExpressionStatement[0,164]
    expression: AssignmentExpression[0,164] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,164]
        elements[0]: CallExpression[3,20]
          callee: MemberExpression[3,18]
            object: Literal[3,6] value="Ä" raw="\"Ä\""
            property: Identifier[7,18] name="toLowerCase"
        elements[1]: CallExpression[21,35]
          callee: Identifier[21,30] name="decodeURI"
          arguments: Literal[31,34] value="%" raw="\"%\""
        elements[2]: CallExpression[36,46]
          callee: MemberExpression[36,44]
            object: Identifier[36,40] name="Math"
            property: Identifier[41,44] name="max"
        elements[3]: CallExpression[47,61]
          callee: MemberExpression[47,57]
            object: Literal[47,50] value="a" raw="\"a\""
            property: Identifier[51,57] name="repeat"
          arguments: Literal[58,60] value=99 raw="99"
        elements[4]: CallExpression[62,78]
          callee: MemberExpression[62,73]
            object: Literal[62,66] value="ab" raw="\"ab\""
            property: Identifier[67,73] name="concat"
          arguments: CallExpression[74,77]
            callee: Identifier[74,75] name="g"
        elements[5]: CallExpression[79,94]
          callee: MemberExpression[79,91]
            object: Literal[79,82] value=1.5 raw="1.5"
            property: Identifier[83,91] name="toString"
          arguments: Literal[92,93] value=2 raw="2"
        elements[6]: CallExpression[95,110]
          callee: MemberExpression[95,106]
            object: Literal[96,97] value=1 raw="1"
            property: Identifier[99,106] name="toFixed"
          arguments: Literal[107,109] value=30 raw="30"
        elements[7]: CallExpression[111,125]
          callee: Identifier[111,119] name="parseInt"
          arguments: Literal[120,124] value="᠎1" raw="\"᠎1\""
        elements[8]: MemberExpression[126,149]
          object: CallExpression[126,142]
            callee: MemberExpression[126,137]
              object: Literal[126,130] value="ab" raw="\"ab\""
              property: Identifier[131,137] name="concat"
            arguments: Literal[138,141] value="c" raw="\"c\""
          property: Identifier[143,149] name="length"
        elements[9]: CallExpression[150,163]
          callee: MemberExpression[150,160]
            object: Literal[150,152] value=1 raw="1."
            property: Identifier[153,160] name="toFixed"
          arguments: Literal[161,162] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
x =
  [
    "Ä".toLowerCase(),
    decodeURI("%"),
    Math.max(),
    "a".repeat(99),
    "ab".concat(g()),
    1.5.toString(2),
    1..toFixed(30),
    parseInt("᠎1"),
    "ab".concat("c").length,
    1..toFixed(1)
  ];
```

## prints {"mode":"minify"}: code

```
x=["Ä".toLowerCase(),decodeURI("%"),Math.max(),"a".repeat(99),"ab".concat(g()),1.5.toString(2),1..toFixed(30),parseInt("᠎1"),"ab".concat("c").length,1..toFixed(1)];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=["ä",decodeURI("%"),Math.max(),"a".repeat(99),"ab".concat(g()),1.5.toString(2),1..toFixed(30),parseInt("᠎1"),3,"1.0"];
```

## prints {"mode":"copy"}: code

```
x=["Ä".toLowerCase(),decodeURI("%"),Math.max(),"a".repeat(99),"ab".concat(g()),1.5.toString(2),(1).toFixed(30),parseInt("᠎1"),"ab".concat("c").length,1..toFixed(1)]
```
