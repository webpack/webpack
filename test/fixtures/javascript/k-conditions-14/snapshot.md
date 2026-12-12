## tokenizes: tokens

```
name[0,1] =[2,3] [[4,5] string[5,8|6,7]="$" +/-[9,10] `[11,12] template[12,13] ${[13,15] name[15,16] }[16,17] template[17,18] `[18,19] ,[19,20] string[21,25|22,24]="a$" +/-[26,27] `[28,29] template[29,30] ${[30,32] name[32,33] }[33,34] template[34,35] `[35,36] ,[36,37] `[38,39] template[39,40] `[40,41] +/-[42,43] `[44,45] template[45,46] ${[46,48] name[48,49] }[49,50] template[50,51] `[51,52] ,[52,53] `[54,55] template[55,55] ${[55,57] name[57,58] }[58,59] template[59,60] `[60,61] +/-[62,63] `[64,65] template[65,66] ${[66,68] name[68,69] }[69,70] template[70,71] `[71,72] ,[72,73] `[74,75] template[75,78]="\\$" `[78,79] +/-[80,81] `[82,83] template[83,84] ${[84,86] name[86,87] }[87,88] template[88,89] `[89,90] ,[90,91] `[92,93] template[93,93] ${[93,95] name[95,96] }[96,97] template[97,98] `[98,99] +/-[100,101] string[102,106|103,105]="{a" ,[106,107] `[108,109] template[109,111]="$" `[111,112] +/-[113,114] `[115,116] template[116,117] ${[117,119] name[119,120] }[120,121] template[121,122] `[122,123] ][123,124] ;[124,125] end=126
```

## parses: tree

```
Program[0,126] sourceType="module"
  body: ExpressionStatement[0,125]
    expression: AssignmentExpression[0,124] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[4,124]
        elements[0]: BinaryExpression[5,19] operator="+"
          left: Literal[5,8] value="$" raw="\"$\""
          right: TemplateLiteral[11,19]
            quasis[0]: TemplateElement[12,13] value={"raw":"{","cooked":"{"}
            quasis[1]: TemplateElement[17,18] value={"raw":"}","cooked":"}"} tail
            expressions: Identifier[15,16] name="x"
        elements[1]: BinaryExpression[21,36] operator="+"
          left: Literal[21,25] value="a$" raw="\"a$\""
          right: TemplateLiteral[28,36]
            quasis[0]: TemplateElement[29,30] value={"raw":"{","cooked":"{"}
            quasis[1]: TemplateElement[34,35] value={"raw":"}","cooked":"}"} tail
            expressions: Identifier[32,33] name="x"
        elements[2]: BinaryExpression[38,52] operator="+"
          left: TemplateLiteral[38,41]
            quasis: TemplateElement[39,40] value={"raw":"$","cooked":"$"} tail
          right: TemplateLiteral[44,52]
            quasis[0]: TemplateElement[45,46] value={"raw":"{","cooked":"{"}
            quasis[1]: TemplateElement[50,51] value={"raw":"}","cooked":"}"} tail
            expressions: Identifier[48,49] name="x"
        elements[3]: BinaryExpression[54,72] operator="+"
          left: TemplateLiteral[54,61]
            quasis[0]: TemplateElement[55,55] value={"raw":"","cooked":""}
            quasis[1]: TemplateElement[59,60] value={"raw":"$","cooked":"$"} tail
            expressions: Identifier[57,58] name="y"
          right: TemplateLiteral[64,72]
            quasis[0]: TemplateElement[65,66] value={"raw":"{","cooked":"{"}
            quasis[1]: TemplateElement[70,71] value={"raw":"}","cooked":"}"} tail
            expressions: Identifier[68,69] name="x"
        elements[4]: BinaryExpression[74,90] operator="+"
          left: TemplateLiteral[74,79]
            quasis: TemplateElement[75,78] value={"raw":"\\\\$","cooked":"\\$"} tail
          right: TemplateLiteral[82,90]
            quasis[0]: TemplateElement[83,84] value={"raw":"{","cooked":"{"}
            quasis[1]: TemplateElement[88,89] value={"raw":"}","cooked":"}"} tail
            expressions: Identifier[86,87] name="x"
        elements[5]: BinaryExpression[92,106] operator="+"
          left: TemplateLiteral[92,99]
            quasis[0]: TemplateElement[93,93] value={"raw":"","cooked":""}
            quasis[1]: TemplateElement[97,98] value={"raw":"$","cooked":"$"} tail
            expressions: Identifier[95,96] name="y"
          right: Literal[102,106] value="{a" raw="\"{a\""
        elements[6]: BinaryExpression[108,123] operator="+"
          left: TemplateLiteral[108,112]
            quasis: TemplateElement[109,111] value={"raw":"\\$","cooked":"$"} tail
          right: TemplateLiteral[115,123]
            quasis[0]: TemplateElement[116,117] value={"raw":"{","cooked":"{"}
            quasis[1]: TemplateElement[121,122] value={"raw":"}","cooked":"}"} tail
            expressions: Identifier[119,120] name="x"
```

## prints {"mode":"beautify"}: code

```
x =
  [
    "$" + `{${x}}`,
    "a$" + `{${x}}`,
    `$` + `{${x}}`,
    `${y}$` + `{${x}}`,
    `\\$` + `{${x}}`,
    `${y}$` + "{a",
    `$` + `{${x}}`
  ];
```

## prints {"mode":"minify"}: code

```
x=["$"+`{${x}}`,"a$"+`{${x}}`,`$`+`{${x}}`,`${y}$`+`{${x}}`,`\\$`+`{${x}}`,`${y}$`+"{a",`$`+`{${x}}`];
```

## prints {"mode":"minify","compress":{"toplevel":false,"ecma":2020},"mangle":false,"ecma":2020}: code

```
x=[`\${${x}}`,`a\${${x}}`,`\${${x}}`,`${y}\${${x}}`,`\\\${${x}}`,`${y}\${a`,`\${${x}}`];
```

## prints {"mode":"copy"}: code

```
x = ["$" + `{${x}}`, "a$" + `{${x}}`, `$` + `{${x}}`, `${y}$` + `{${x}}`, `\\$` + `{${x}}`, `${y}$` + "{a", `\$` + `{${x}}`];

```
