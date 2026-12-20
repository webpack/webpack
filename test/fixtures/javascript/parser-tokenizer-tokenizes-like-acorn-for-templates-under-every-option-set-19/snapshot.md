## tokenizes: tokens

```
`[0,1] template[1,1] ${[1,3] name[3,4] }[4,5] template[5,5] `[5,6] /[7,8] num[9,10] ;[10,11] `[12,13] template[13,13] ${[13,15] regexp[15,19|16,18]=/re/ }[19,20] template[20,20] `[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body[0]: ExpressionStatement[0,11]
    expression: BinaryExpression[0,10] operator="/"
      left: TemplateLiteral[0,6]
        quasis[0]: TemplateElement[1,1] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[5,5] value={"raw":"","cooked":""} tail
        expressions: Identifier[3,4] name="a"
      right: Literal[9,10] value=2 raw="2"
  body[1]: ExpressionStatement[12,21]
    expression: TemplateLiteral[12,21]
      quasis[0]: TemplateElement[13,13] value={"raw":"","cooked":""}
      quasis[1]: TemplateElement[20,20] value={"raw":"","cooked":""} tail
      expressions: Literal[15,19] raw="/re/"
```

## prints {"mode":"beautify"}: code

```
`${a}` / 2;
`${/re/}`;
```

## prints {"mode":"minify"}: code

```
`${a}`/2;`${/re/}`;
```

## prints {"mode":"copy"}: code

```
`${a}` / 2; `${/re/}`
```
