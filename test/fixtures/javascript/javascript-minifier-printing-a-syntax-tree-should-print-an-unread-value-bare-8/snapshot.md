## tokenizes: tokens

```
`[0,1] template[1,2] ${[2,4] name[4,5] }[5,6] template[6,6] `[6,7] ,[7,8] string[8,11|9,10]="2" ,[11,12] string[12,15|13,14]="3" ;[15,16] name[16,17] ([17,18] )[18,19] ,[19,20] `[20,21] template[21,22] ${[22,24] name[24,25] }[25,26] template[26,26] `[26,27] ;[27,28] void[28,32] `[33,34] template[34,35] ${[35,37] name[37,38] }[38,39] template[39,39] ${[39,41] name[41,42] }[42,43] template[43,43] `[43,44] ;[44,45] `[45,46] template[46,46] ${[46,48] name[48,49] ([49,50] )[50,51] }[51,52] template[52,53] `[53,54] ,[54,55] `[55,56] template[56,56] ${[56,58] name[58,59] }[59,60] template[60,60] `[60,61] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body[0]: ExpressionStatement[0,16]
    expression: SequenceExpression[0,15]
      expressions[0]: TemplateLiteral[0,7]
        quasis[0]: TemplateElement[1,2] value={"raw":"1","cooked":"1"}
        quasis[1]: TemplateElement[6,6] value={"raw":"","cooked":""} tail
        expressions: Identifier[4,5] name="a"
      expressions[1]: Literal[8,11] value="2" raw="\"2\""
      expressions[2]: Literal[12,15] value="3" raw="\"3\""
  body[1]: ExpressionStatement[16,28]
    expression: SequenceExpression[16,27]
      expressions[0]: CallExpression[16,19]
        callee: Identifier[16,17] name="x"
      expressions[1]: TemplateLiteral[20,27]
        quasis[0]: TemplateElement[21,22] value={"raw":"1","cooked":"1"}
        quasis[1]: TemplateElement[26,26] value={"raw":"","cooked":""} tail
        expressions: Identifier[24,25] name="b"
  body[2]: ExpressionStatement[28,45]
    expression: UnaryExpression[28,44] prefix operator="void"
      argument: TemplateLiteral[33,44]
        quasis[0]: TemplateElement[34,35] value={"raw":"1","cooked":"1"}
        quasis[1]: TemplateElement[39,39] value={"raw":"","cooked":""}
        quasis[2]: TemplateElement[43,43] value={"raw":"","cooked":""} tail
        expressions[0]: Identifier[37,38] name="c"
        expressions[1]: Identifier[41,42] name="d"
  body[3]: ExpressionStatement[45,61]
    expression: SequenceExpression[45,61]
      expressions[0]: TemplateLiteral[45,54]
        quasis[0]: TemplateElement[46,46] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[52,53] value={"raw":"1","cooked":"1"} tail
        expressions: CallExpression[48,51]
          callee: Identifier[48,49] name="e"
      expressions[1]: TemplateLiteral[55,61]
        quasis[0]: TemplateElement[56,56] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[60,60] value={"raw":"","cooked":""} tail
        expressions: Identifier[58,59] name="f"
```

## prints {"mode":"beautify"}: code

```
`1${a}`, "2", "3";
x(), `1${b}`;
void `1${c}${d}`;
`${e()}1`, `${f}`;
```

## prints {"mode":"minify"}: code

```
`1${a}`,"2","3";x(),`1${b}`;void`1${c}${d}`;`${e()}1`,`${f}`;
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false}}: code

```
`${a}`,x(),`${b}`,`${c}${d}`,`${e()}`,`${f}`;
```

## prints {"mode":"copy"}: code

```
`1${a}`,"2","3";x(),`1${b}`;void `1${c}${d}`;`${e()}1`,`${f}`
```
