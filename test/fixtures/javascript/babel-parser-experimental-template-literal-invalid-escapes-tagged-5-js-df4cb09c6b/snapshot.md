## tokenizes: tokens

```
name[0,9] `[9,10] invalidTemplate[10,12] `[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: TaggedTemplateExpression[0,13]
      tag: Identifier[0,9] name="sampleTag"
      quasi: TemplateLiteral[9,13]
        quasis: TemplateElement[10,12] value={"raw":"\\1","cooked":null} tail
```

## prints {"mode":"beautify"}: code

```
sampleTag`\1`;
```

## prints {"mode":"copy"}: code

```
sampleTag`\1`
```
