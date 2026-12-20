## tokenizes: tokens

```
string[0,8|1,7]="prefix" +/-[8,9] name[9,10] ([10,11] )[11,12] ;[12,13] name[13,14] ([14,15] )[15,16] +/-[16,17] string[17,25|18,24]="suffix" ;[25,26] string[26,28|27,27]="" +/-[28,29] name[29,30] ([30,31] )[31,32] ;[32,33] string[33,36|34,35]="a" +/-[36,37] num[37,38] ;[38,39] `[39,40] template[40,41] ${[41,43] name[43,44] }[44,45] template[45,46] ${[46,48] name[48,49] }[49,50] template[50,51] `[51,52] ;[52,53] `[53,54] template[54,54] ${[54,56] name[56,57] =[57,58] num[58,59] }[59,60] template[60,60] ${[60,62] name[62,63] }[63,64] template[64,64] `[64,65] end=65
```

## parses: tree

```
Program[0,65] sourceType="module"
  body[0]: ExpressionStatement[0,13]
    expression: BinaryExpression[0,12] operator="+"
      left: Literal[0,8] value="prefix" raw="\"prefix\""
      right: CallExpression[9,12]
        callee: Identifier[9,10] name="f"
  body[1]: ExpressionStatement[13,26]
    expression: BinaryExpression[13,25] operator="+"
      left: CallExpression[13,16]
        callee: Identifier[13,14] name="g"
      right: Literal[17,25] value="suffix" raw="\"suffix\""
  body[2]: ExpressionStatement[26,33]
    expression: BinaryExpression[26,32] operator="+"
      left: Literal[26,28] raw="\"\""
      right: CallExpression[29,32]
        callee: Identifier[29,30] name="h"
  body[3]: ExpressionStatement[33,39]
    expression: BinaryExpression[33,38] operator="+"
      left: Literal[33,36] value="a" raw="\"a\""
      right: Literal[37,38] value=1 raw="1"
  body[4]: ExpressionStatement[39,53]
    expression: TemplateLiteral[39,52]
      quasis[0]: TemplateElement[40,41] value={"raw":"a","cooked":"a"}
      quasis[1]: TemplateElement[45,46] value={"raw":"c","cooked":"c"}
      quasis[2]: TemplateElement[50,51] value={"raw":"e","cooked":"e"} tail
      expressions[0]: Identifier[43,44] name="b"
      expressions[1]: Identifier[48,49] name="d"
  body[5]: ExpressionStatement[53,65]
    expression: TemplateLiteral[53,65]
      quasis[0]: TemplateElement[54,54] value={"raw":"","cooked":""}
      quasis[1]: TemplateElement[60,60] value={"raw":"","cooked":""}
      quasis[2]: TemplateElement[64,64] value={"raw":"","cooked":""} tail
      expressions[0]: AssignmentExpression[56,59] operator="="
        left: Identifier[56,57] name="a"
        right: Literal[58,59] value=1 raw="1"
      expressions[1]: Identifier[62,63] name="b"
```

## prints {"mode":"beautify"}: code

```
"prefix" + f();
g() + "suffix";
"" + h();
"a" + 1;
`a${b}c${d}e`;
`${a = 1}${b}`;
```

## prints {"mode":"minify"}: code

```
"prefix"+f();g()+"suffix";""+h();"a"+1;`a${b}c${d}e`;`${a=1}${b}`;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
""+f(),g()+"",""+h(),`${b}${d}`,a=1,`${b}`;
```

## prints {"mode":"copy"}: code

```
"prefix"+f();g()+"suffix";""+h();"a"+1;`a${b}c${d}e`;`${a=1}${b}`
```
