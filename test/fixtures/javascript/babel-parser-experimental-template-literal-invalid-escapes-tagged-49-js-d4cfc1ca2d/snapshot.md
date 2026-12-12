## tokenizes: tokens

```
name[0,9] `[9,10] invalidTemplate[10,15] `[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: TaggedTemplateExpression[0,16]
      tag: Identifier[0,9] name="sampleTag"
      quasi: TemplateLiteral[9,16]
        quasis: TemplateElement[10,15] value={"raw":"\\u{\\\\","cooked":null} tail
```

## prints {"mode":"beautify"}: code

```
sampleTag`\u{\\`;
```

## prints {"mode":"copy"}: code

```
sampleTag`\u{\\`
```
