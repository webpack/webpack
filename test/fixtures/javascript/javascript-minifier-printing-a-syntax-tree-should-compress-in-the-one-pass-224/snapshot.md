## tokenizes: tokens

```
name[0,1] =[1,2] string[2,14|3,13]="translate(" .[14,15] name[15,21] ([21,22] name[22,23] .[23,24] name[24,25] ,[25,26] string[26,30|27,29]=", " )[30,31] .[31,32] name[32,38] ([38,39] name[39,40] .[40,41] name[41,42] ,[42,43] string[43,46|44,45]=")" )[46,47] ;[47,48] name[48,49] =[49,50] [[50,51] string[51,53|52,52]="" .[53,54] name[54,60] ([60,61] name[61,62] ,[62,63] num[63,64] ,[64,65] !/~[65,66] num[66,67] ,[67,68] null[68,72] )[72,73] ,[73,74] `[74,75] template[75,76] ${[76,78] name[78,79] }[79,80] template[80,80] `[80,81] .[81,82] name[82,88] ([88,89] name[89,90] )[90,91] ,[91,92] string[92,95|93,94]="a" .[95,96] name[96,102] ([102,103] name[103,104] ,[104,105] name[105,106] )[106,107] ,[107,108] string[108,111|109,110]="a" .[111,112] name[112,118] ([118,119] ...[119,122] name[122,123] )[123,124] ,[124,125] name[125,126] .[126,127] name[127,133] ([133,134] name[134,135] )[135,136] ,[136,137] string[137,140|138,139]="a" .[140,141] name[141,147] ?.[147,149] ([149,150] name[150,151] )[151,152] ][152,153] end=153
```

## parses: tree

```
Program[0,153] sourceType="module"
  body[0]: ExpressionStatement[0,48]
    expression: AssignmentExpression[0,47] operator="="
      left: Identifier[0,1] name="y"
      right: CallExpression[2,47]
        callee: MemberExpression[2,38]
          object: CallExpression[2,31]
            callee: MemberExpression[2,21]
              object: Literal[2,14] value="translate(" raw="\"translate(\""
              property: Identifier[15,21] name="concat"
            arguments[0]: MemberExpression[22,25]
              object: Identifier[22,23] name="o"
              property: Identifier[24,25] name="x"
            arguments[1]: Literal[26,30] value=", " raw="\", \""
          property: Identifier[32,38] name="concat"
        arguments[0]: MemberExpression[39,42]
          object: Identifier[39,40] name="o"
          property: Identifier[41,42] name="y"
        arguments[1]: Literal[43,46] value=")" raw="\")\""
  body[1]: ExpressionStatement[48,153]
    expression: AssignmentExpression[48,153] operator="="
      left: Identifier[48,49] name="z"
      right: ArrayExpression[50,153]
        elements[0]: CallExpression[51,73]
          callee: MemberExpression[51,60]
            object: Literal[51,53] raw="\"\""
            property: Identifier[54,60] name="concat"
          arguments[0]: Identifier[61,62] name="a"
          arguments[1]: Literal[63,64] value=1 raw="1"
          arguments[2]: UnaryExpression[65,67] prefix operator="!"
            argument: Literal[66,67] value=0 raw="0"
          arguments[3]: Literal[68,72] raw="null"
        elements[1]: CallExpression[74,91]
          callee: MemberExpression[74,88]
            object: TemplateLiteral[74,81]
              quasis[0]: TemplateElement[75,76] value={"raw":"a","cooked":"a"}
              quasis[1]: TemplateElement[80,80] value={"raw":"","cooked":""} tail
              expressions: Identifier[78,79] name="b"
            property: Identifier[82,88] name="concat"
          arguments: Identifier[89,90] name="c"
        elements[2]: CallExpression[92,107]
          callee: MemberExpression[92,102]
            object: Literal[92,95] value="a" raw="\"a\""
            property: Identifier[96,102] name="concat"
          arguments[0]: Identifier[103,104] name="b"
          arguments[1]: Identifier[105,106] name="c"
        elements[3]: CallExpression[108,124]
          callee: MemberExpression[108,118]
            object: Literal[108,111] value="a" raw="\"a\""
            property: Identifier[112,118] name="concat"
          arguments: SpreadElement[119,123]
            argument: Identifier[122,123] name="b"
        elements[4]: CallExpression[125,136]
          callee: MemberExpression[125,133]
            object: Identifier[125,126] name="a"
            property: Identifier[127,133] name="concat"
          arguments: Identifier[134,135] name="b"
        elements[5]: ChainExpression[137,152]
          expression: CallExpression[137,152] optional
            callee: MemberExpression[137,147]
              object: Literal[137,140] value="a" raw="\"a\""
              property: Identifier[141,147] name="concat"
            arguments: Identifier[150,151] name="b"
```

## prints {"mode":"beautify"}: code

```
y = "translate(".concat(o.x, ", ").concat(o.y, ")");
z =
  [
    "".concat(a, 1, !0, null),
    `a${b}`.concat(c),
    "a".concat(b, c),
    "a".concat(...b),
    a.concat(b),
    "a".concat?.(b)
  ];
```

## prints {"mode":"minify"}: code

```
y="translate(".concat(o.x,", ").concat(o.y,")");z=["".concat(a,1,!0,null),`a${b}`.concat(c),"a".concat(b,c),"a".concat(...b),a.concat(b),"a".concat?.(b)];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"ecma":2020}: code

```
y=`translate(${o.x}, ${o.y})`,z=[`${a}1truenull`,`a${b}${c}`,`a`.concat(b,c),`a`.concat(...b),a.concat(b),`a`.concat?.(b)];
```

## prints {"mode":"copy"}: code

```
y="translate(".concat(o.x,", ").concat(o.y,")");z=["".concat(a,1,!0,null),`a${b}`.concat(c),"a".concat(b,c),"a".concat(...b),a.concat(b),"a".concat?.(b)]
```
