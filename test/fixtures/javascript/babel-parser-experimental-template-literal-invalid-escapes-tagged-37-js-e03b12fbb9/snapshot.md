## tokenizes: tokens

```
name[0,9] `[9,10] invalidTemplate[10,16] `[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: TaggedTemplateExpression[0,17]
      tag: Identifier[0,9] name="sampleTag"
      quasi: TemplateLiteral[9,17]
        quasis: TemplateElement[10,16] value={"raw":"\\u{-0}","cooked":null} tail
```

## prints {"mode":"beautify"}: code

```
sampleTag`\u{-0}`;
```

## prints {"mode":"copy"}: code

```
sampleTag`\u{-0}`
```
