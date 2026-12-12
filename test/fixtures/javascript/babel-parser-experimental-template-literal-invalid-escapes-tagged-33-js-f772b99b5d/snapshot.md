## tokenizes: tokens

```
name[0,9] `[9,10] invalidTemplate[10,14] `[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: TaggedTemplateExpression[0,15]
      tag: Identifier[0,9] name="sampleTag"
      quasi: TemplateLiteral[9,15]
        quasis: TemplateElement[10,14] value={"raw":"\\u{}","cooked":null} tail
```

## prints {"mode":"beautify"}: code

```
sampleTag`\u{}`;
```

## prints {"mode":"copy"}: code

```
sampleTag`\u{}`
```
