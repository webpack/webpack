## tokenizes: tokens

```
name[0,1] ([1,2] `[2,3] template[3,5] `[5,6] +/-[7,8] `[9,10] template[10,18] ${[18,20] name[20,21] }[21,22] template[22,22] `[22,23] )[23,24] ;[24,25] name[26,27] ([27,28] `[28,29] template[29,32] `[32,33] +/-[34,35] `[36,37] template[37,40] ${[40,42] name[42,43] }[43,44] template[44,44] `[44,45] )[45,46] ;[46,47] name[48,49] ([49,50] string[50,54|51,53]="a<" +/-[55,56] `[57,58] template[58,66] ${[66,68] name[68,69] }[69,70] template[70,70] `[70,71] )[71,72] ;[72,73] name[74,75] ([75,76] `[76,77] template[77,79] `[79,80] +/-[81,82] `[83,84] template[84,86] ${[86,88] name[88,89] }[89,90] template[90,90] `[90,91] )[91,92] ;[92,93] name[94,95] ([95,96] `[96,97] template[97,99] `[99,100] +/-[101,102] `[103,104] template[104,105] ${[105,107] name[107,108] }[108,109] template[109,109] `[109,110] )[110,111] ;[111,112] end=113
```

## parses: tree

```
Program[0,113] sourceType="module"
  body[0]: ExpressionStatement[0,25]
    expression: CallExpression[0,24]
      callee: Identifier[0,1] name="f"
      arguments: BinaryExpression[2,23] operator="+"
        left: TemplateLiteral[2,6]
          quasis: TemplateElement[3,5] value={"raw":"a<","cooked":"a<"} tail
        right: TemplateLiteral[9,23]
          quasis[0]: TemplateElement[10,18] value={"raw":"/script>","cooked":"/script>"}
          quasis[1]: TemplateElement[22,22] value={"raw":"","cooked":""} tail
          expressions: Identifier[20,21] name="x"
  body[1]: ExpressionStatement[26,47]
    expression: CallExpression[26,46]
      callee: Identifier[26,27] name="f"
      arguments: BinaryExpression[28,45] operator="+"
        left: TemplateLiteral[28,33]
          quasis: TemplateElement[29,32] value={"raw":"a<!","cooked":"a<!"} tail
        right: TemplateLiteral[36,45]
          quasis[0]: TemplateElement[37,40] value={"raw":"-- ","cooked":"-- "}
          quasis[1]: TemplateElement[44,44] value={"raw":"","cooked":""} tail
          expressions: Identifier[42,43] name="x"
  body[2]: ExpressionStatement[48,73]
    expression: CallExpression[48,72]
      callee: Identifier[48,49] name="f"
      arguments: BinaryExpression[50,71] operator="+"
        left: Literal[50,54] value="a<" raw="\"a<\""
        right: TemplateLiteral[57,71]
          quasis[0]: TemplateElement[58,66] value={"raw":"/SCRIPT>","cooked":"/SCRIPT>"}
          quasis[1]: TemplateElement[70,70] value={"raw":"","cooked":""} tail
          expressions: Identifier[68,69] name="x"
  body[3]: ExpressionStatement[74,93]
    expression: CallExpression[74,92]
      callee: Identifier[74,75] name="f"
      arguments: BinaryExpression[76,91] operator="+"
        left: TemplateLiteral[76,80]
          quasis: TemplateElement[77,79] value={"raw":"a<","cooked":"a<"} tail
        right: TemplateLiteral[83,91]
          quasis[0]: TemplateElement[84,86] value={"raw":"/b","cooked":"/b"}
          quasis[1]: TemplateElement[90,90] value={"raw":"","cooked":""} tail
          expressions: Identifier[88,89] name="x"
  body[4]: ExpressionStatement[94,112]
    expression: CallExpression[94,111]
      callee: Identifier[94,95] name="f"
      arguments: BinaryExpression[96,110] operator="+"
        left: TemplateLiteral[96,100]
          quasis: TemplateElement[97,99] value={"raw":"a!","cooked":"a!"} tail
        right: TemplateLiteral[103,110]
          quasis[0]: TemplateElement[104,105] value={"raw":"-","cooked":"-"}
          quasis[1]: TemplateElement[109,109] value={"raw":"","cooked":""} tail
          expressions: Identifier[107,108] name="x"
```

## prints {"mode":"beautify"}: code

```
f(`a<` + `/script>${x}`);
f(`a<!` + `-- ${x}`);
f("a<" + `/SCRIPT>${x}`);
f(`a<` + `/b${x}`);
f(`a!` + `-${x}`);
```

## prints {"mode":"minify"}: code

```
f(`a<`+`/script>${x}`);f(`a<!`+`-- ${x}`);f("a<"+`/SCRIPT>${x}`);f(`a<`+`/b${x}`);f(`a!`+`-${x}`);
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false}}: code

```
f(`a<`+`/script>${x}`),f(`a<!`+`-- ${x}`),f("a<"+`/SCRIPT>${x}`),f(`a</b${x}`),f(`a!-${x}`);
```

## prints {"mode":"copy"}: code

```
f(`a<` + `/script>${x}`);
f(`a<!` + `-- ${x}`);
f("a<" + `/SCRIPT>${x}`);
f(`a<` + `/b${x}`);
f(`a!` + `-${x}`);

```
