## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] `[3,4] template[4,4] ${[4,6] string[6,14|7,13]="\ud800" }[14,15] template[15,15] `[15,16] .[16,17] name[17,23] ,[23,24] `[24,25] template[25,26] ${[26,28] num[28,29] }[29,30] template[30,30] `[30,31] .[31,32] name[32,38] ,[38,39] ([39,40] string[40,44|41,43]="12" +/-[44,45] string[45,49|46,48]="34" )[49,50] [[50,51] num[51,52] ][52,53] ,[53,54] ([54,55] string[55,59|56,58]="ab" +/-[59,60] name[60,61] )[61,62] [[62,63] num[63,64] ][64,65] ,[65,66] string[66,69|67,68]="é" [[69,70] num[70,71] ][71,72] ,[72,73] string[73,76|74,75]="a" [[76,77] num[77,78] ][78,79] ][79,80] end=81
```

## parses: tree

```
Program[0,81] sourceType="module"
  body: ExpressionStatement[0,80]
    expression: AssignmentExpression[0,80] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,80]
        elements[0]: MemberExpression[3,23]
          object: TemplateLiteral[3,16]
            quasis[0]: TemplateElement[4,4] value={"raw":"","cooked":""}
            quasis[1]: TemplateElement[15,15] value={"raw":"","cooked":""} tail
            expressions: Literal[6,14] value="\ud800" raw="\"\\ud800\""
          property: Identifier[17,23] name="length"
        elements[1]: MemberExpression[24,38]
          object: TemplateLiteral[24,31]
            quasis[0]: TemplateElement[25,26] value={"raw":"a","cooked":"a"}
            quasis[1]: TemplateElement[30,30] value={"raw":"","cooked":""} tail
            expressions: Literal[28,29] value=1 raw="1"
          property: Identifier[32,38] name="length"
        elements[2]: MemberExpression[39,53] computed
          object: BinaryExpression[40,49] operator="+"
            left: Literal[40,44] value="12" raw="\"12\""
            right: Literal[45,49] value="34" raw="\"34\""
          property: Literal[51,52] value=1 raw="1"
        elements[3]: MemberExpression[54,65] computed
          object: BinaryExpression[55,61] operator="+"
            left: Literal[55,59] value="ab" raw="\"ab\""
            right: Identifier[60,61] name="c"
          property: Literal[63,64] value=0 raw="0"
        elements[4]: MemberExpression[66,72] computed
          object: Literal[66,69] value="é" raw="\"é\""
          property: Literal[70,71] value=1 raw="1"
        elements[5]: MemberExpression[73,79] computed
          object: Literal[73,76] value="a" raw="\"a\""
          property: Literal[77,78] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
x =
  [
    `${"\ud800"}`.length,
    `a${1}`.length,
    ("12" + "34")[1],
    ("ab" + c)[0],
    "é"[1],
    "a"[1]
  ];
```

## prints {"mode":"minify"}: code

```
x=[`${"\ud800"}`.length,`a${1}`.length,("12"+"34")[1],("ab"+c)[0],"é"[1],"a"[1]];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=[1,2,"2",("ab"+c)[0],void 0,"a"[1]];
```

## prints {"mode":"copy"}: code

```
x=[`${"\ud800"}`.length,`a${1}`.length,("12"+"34")[1],("ab"+c)[0],"é"[1],"a"[1]]

```
