## tokenizes: tokens

```
`[0,1] template[1,2] ${[2,4] `[4,5] template[5,6] ${[6,8] name[8,9] }[9,10] template[10,10] `[10,11] }[11,12] template[12,13] `[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: TemplateLiteral[0,14]
      quasis[0]: TemplateElement[1,2] value={"raw":"a","cooked":"a"}
      quasis[1]: TemplateElement[12,13] value={"raw":"d","cooked":"d"} tail
      expressions: TemplateLiteral[4,11]
        quasis[0]: TemplateElement[5,6] value={"raw":"b","cooked":"b"}
        quasis[1]: TemplateElement[10,10] value={"raw":"","cooked":""} tail
        expressions: Identifier[8,9] name="c"
```

## prints {"mode":"beautify"}: code

```
`a${`b${c}`}d`;
```

## prints {"mode":"copy"}: code

```
`a${`b${c}`}d`
```
