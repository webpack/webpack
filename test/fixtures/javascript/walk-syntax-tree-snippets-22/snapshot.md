## tokenizes: tokens

```
name[0,2] ([2,3] name[3,4] +/-[5,6] ([7,8] string[8,11|9,10]="p" +/-[12,13] name[14,15] +/-[16,17] string[18,21|19,20]="s" )[21,22] ,[22,23] ([24,25] string[25,28|26,27]="p" +/-[29,30] name[31,32] +/-[33,34] string[35,38|36,37]="s" )[38,39] +/-[40,41] name[42,43] ,[43,44] string[45,48|46,47]="a" .[48,49] name[49,55] ([55,56] `[56,57] template[57,57] ${[57,59] name[59,60] }[60,61] template[61,62] `[62,63] )[63,64] ,[64,65] `[66,67] template[67,67] ${[67,69] name[69,70] }[70,71] template[71,72] `[72,73] .[73,74] name[74,80] ([80,81] string[81,84|82,83]="c" )[84,85] )[85,86] ;[86,87] end=87
```

## parses: tree

```
Program[0,87] sourceType="module"
  body: ExpressionStatement[0,87]
    expression: CallExpression[0,86]
      callee: Identifier[0,2] name="fn"
      arguments[0]: BinaryExpression[3,22] operator="+"
        left: Identifier[3,4] name="x"
        right: BinaryExpression[8,21] operator="+"
          left: BinaryExpression[8,15] operator="+"
            left: Literal[8,11] value="p" raw="\"p\""
            right: Identifier[14,15] name="y"
          right: Literal[18,21] value="s" raw="\"s\""
      arguments[1]: BinaryExpression[24,43] operator="+"
        left: BinaryExpression[25,38] operator="+"
          left: BinaryExpression[25,32] operator="+"
            left: Literal[25,28] value="p" raw="\"p\""
            right: Identifier[31,32] name="x"
          right: Literal[35,38] value="s" raw="\"s\""
        right: Identifier[42,43] name="y"
      arguments[2]: CallExpression[45,64]
        callee: MemberExpression[45,55]
          object: Literal[45,48] value="a" raw="\"a\""
          property: Identifier[49,55] name="concat"
        arguments: TemplateLiteral[56,63]
          quasis[0]: TemplateElement[57,57] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[61,62] value={"raw":"b","cooked":"b"} tail
          expressions: Identifier[59,60] name="x"
      arguments[3]: CallExpression[66,85]
        callee: MemberExpression[66,80]
          object: TemplateLiteral[66,73]
            quasis[0]: TemplateElement[67,67] value={"raw":"","cooked":""}
            quasis[1]: TemplateElement[71,72] value={"raw":"b","cooked":"b"} tail
            expressions: Identifier[69,70] name="x"
          property: Identifier[74,80] name="concat"
        arguments: Literal[81,84] value="c" raw="\"c\""
```

## prints {"mode":"beautify"}: code

```
fn(
  x + ("p" + y + "s"),
  "p" + x + "s" + y,
  "a".concat(`${x}b`),
  `${x}b`.concat("c")
);
```

## prints {"mode":"minify"}: code

```
fn(x+("p"+y+"s"),"p"+x+"s"+y,"a".concat(`${x}b`),`${x}b`.concat("c"));
```

## prints {"mode":"copy"}: code

```
fn(x + ("p" + y + "s"), ("p" + x + "s") + y, "a".concat(`${x}b`), `${x}b`.concat("c"));
```
