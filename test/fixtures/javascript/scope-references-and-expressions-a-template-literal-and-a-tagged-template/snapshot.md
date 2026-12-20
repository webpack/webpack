## tokenizes: tokens

```
`[0,1] template[1,1] ${[1,3] name[3,4] }[4,5] template[5,5] ${[5,7] name[7,8] .[8,9] name[9,10] }[10,11] template[11,11] `[11,12] ;[12,13] name[14,17] `[17,18] template[18,18] ${[18,20] name[20,21] }[21,22] template[22,22] `[22,23] ;[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body[0]: ExpressionStatement[0,13]
    expression: TemplateLiteral[0,12]
      quasis[0]: TemplateElement[1,1] value={"raw":"","cooked":""}
      quasis[1]: TemplateElement[5,5] value={"raw":"","cooked":""}
      quasis[2]: TemplateElement[11,11] value={"raw":"","cooked":""} tail
      expressions[0]: Identifier[3,4] name="a"
      expressions[1]: MemberExpression[7,10]
        object: Identifier[7,8] name="b"
        property: Identifier[9,10] name="c"
  body[1]: ExpressionStatement[14,24]
    expression: TaggedTemplateExpression[14,23]
      tag: Identifier[14,17] name="tag"
      quasi: TemplateLiteral[17,23]
        quasis[0]: TemplateElement[18,18] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[22,22] value={"raw":"","cooked":""} tail
        expressions: Identifier[20,21] name="d"
```

## prints {"mode":"beautify"}: code

```
`${a}${b.c}`;
tag`${d}`;
```

## prints {"mode":"minify"}: code

```
`${a}${b.c}`;tag`${d}`;
```

## prints {"mode":"copy"}: code

```
`${a}${b.c}`; tag`${d}`;
```
