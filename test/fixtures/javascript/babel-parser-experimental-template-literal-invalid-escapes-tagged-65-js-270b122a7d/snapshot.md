## tokenizes: tokens

```
name[0,9] `[9,10] invalidTemplate[10,20] `[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExpressionStatement[0,21]
    expression: TaggedTemplateExpression[0,21]
      tag: Identifier[0,9] name="sampleTag"
      quasi: TemplateLiteral[9,21]
        quasis: TemplateElement[10,20] value={"raw":"\\u{110000}","cooked":null} tail
```

## prints {"mode":"beautify"}: code

```
sampleTag`\u{110000}`;
```

## prints {"mode":"copy"}: code

```
sampleTag`\u{110000}`
```
