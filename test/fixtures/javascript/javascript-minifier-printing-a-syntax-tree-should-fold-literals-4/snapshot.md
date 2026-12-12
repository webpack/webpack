## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] regexp[3,10|4,7|8,10]=/a\b/ig .[10,11] name[11,19] ([19,20] )[20,21] ,[21,22] num[22,24]=1n .[24,25] name[25,33] ([33,34] )[34,35] ,[35,36] num[36,40]=255n .[40,41] name[41,49] ([49,50] num[50,52] )[52,53] ,[53,54] name[54,57] .[57,58] name[58,66] ([66,67] num[67,68] )[68,69] ,[69,70] name[70,78] .[78,79] name[79,87] ([87,88] num[88,89] )[89,90] ,[90,91] num[91,93]=0.5 .[93,94] name[94,102] ([102,103] num[103,104] )[104,105] ][105,106] end=107
```

## parses: tree

```
Program[0,107] sourceType="module"
  body: ExpressionStatement[0,106]
    expression: AssignmentExpression[0,106] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,106]
        elements[0]: CallExpression[3,21]
          callee: MemberExpression[3,19]
            object: Literal[3,10] raw="/a\\b/ig"
            property: Identifier[11,19] name="toString"
        elements[1]: CallExpression[22,35]
          callee: MemberExpression[22,33]
            object: Literal[22,24] value=1n raw="1n"
            property: Identifier[25,33] name="toString"
        elements[2]: CallExpression[36,53]
          callee: MemberExpression[36,49]
            object: Literal[36,40] value=255n raw="255n"
            property: Identifier[41,49] name="toString"
          arguments: Literal[50,52] value=16 raw="16"
        elements[3]: CallExpression[54,69]
          callee: MemberExpression[54,66]
            object: Identifier[54,57] name="NaN"
            property: Identifier[58,66] name="toString"
          arguments: Literal[67,68] value=2 raw="2"
        elements[4]: CallExpression[70,90]
          callee: MemberExpression[70,87]
            object: Identifier[70,78] name="Infinity"
            property: Identifier[79,87] name="toString"
          arguments: Literal[88,89] value=3 raw="3"
        elements[5]: CallExpression[91,105]
          callee: MemberExpression[91,102]
            object: Literal[91,93] value=0.5 raw=".5"
            property: Identifier[94,102] name="toString"
          arguments: Literal[103,104] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
x =
  [
    /a\b/gi.toString(),
    1n.toString(),
    255n.toString(16),
    NaN.toString(2),
    Infinity.toString(3),
    .5.toString(3)
  ];
```

## prints {"mode":"minify"}: code

```
x=[/a\b/gi.toString(),1n.toString(),255n.toString(16),NaN.toString(2),Infinity.toString(3),.5.toString(3)];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=["/a\\b/gi","1","ff","NaN","Infinity",.5.toString(3)];
```

## prints {"mode":"copy"}: code

```
x=[/a\b/ig.toString(),1n.toString(),255n.toString(16),NaN.toString(2),Infinity.toString(3),.5.toString(3)]

```
