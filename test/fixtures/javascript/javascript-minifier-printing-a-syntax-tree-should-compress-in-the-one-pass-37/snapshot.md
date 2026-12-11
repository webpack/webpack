## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] num[10,11] ;[11,12] name[13,18] ([18,19] name[19,20] +/-[21,22] num[23,24] ,[24,25] `[26,27] template[27,27] ${[27,29] name[29,30] }[30,31] template[31,31] `[31,32] ,[32,33] name[34,35] [[35,36] name[36,37] ][37,38] )[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body[0]: VariableDeclaration[0,12] kind="const"
    declarations: VariableDeclarator[6,11]
      id: Identifier[6,7] name="k"
      init: Literal[10,11] value=1 raw="1"
  body[1]: ExpressionStatement[13,39]
    expression: CallExpression[13,39]
      callee: Identifier[13,18] name="print"
      arguments[0]: BinaryExpression[19,24] operator="+"
        left: Identifier[19,20] name="a"
        right: Literal[23,24] value=1 raw="1"
      arguments[1]: TemplateLiteral[26,32]
        quasis[0]: TemplateElement[27,27] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[31,31] value={"raw":"","cooked":""} tail
        expressions: Identifier[29,30] name="k"
      arguments[2]: MemberExpression[34,38] computed
        object: Identifier[34,35] name="o"
        property: Identifier[36,37] name="c"
```

## prints {"mode":"beautify"}: code

```
const k = 1;
print(a + 1, `${k}`, o[c]);
```

## prints {"mode":"minify"}: code

```
const k=1;print(a+1,`${k}`,o[c]);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
const k=1;print(a+1,"1",o[c]);
```

## prints {"mode":"copy"}: code

```
const k = 1; print(a + 1, `${k}`, o[c])
```
