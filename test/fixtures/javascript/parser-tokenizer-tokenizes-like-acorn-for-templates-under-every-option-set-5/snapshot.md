## tokenizes: tokens

```
name[0,3] `[3,4] invalidTemplate[4,6] `[6,7] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: TaggedTemplateExpression[0,7]
      tag: Identifier[0,3] name="tag"
      quasi: TemplateLiteral[3,7]
        quasis: TemplateElement[4,6] value={"raw":"\\8","cooked":null} tail
```

## prints {"mode":"beautify"}: code

```
tag`\8`;
```

## prints {"mode":"copy"}: code

```
tag`\8`
```
