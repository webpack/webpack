## tokenizes: tokens

```
name[0,9] `[9,10] invalidTemplate[10,18] `[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExpressionStatement[0,19]
    expression: TaggedTemplateExpression[0,19]
      tag: Identifier[0,9] name="sampleTag"
      quasi: TemplateLiteral[9,19]
        quasis: TemplateElement[10,18] value={"raw":"\\u{\\u{0}","cooked":null} tail
```

## prints {"mode":"beautify"}: code

```
sampleTag`\u{\u{0}`;
```

## prints {"mode":"copy"}: code

```
sampleTag`\u{\u{0}`
```
