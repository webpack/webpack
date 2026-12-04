## tokenizes: tokens

```
name[0,9] `[9,10] invalidTemplate[10,13] `[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: TaggedTemplateExpression[0,14]
      tag: Identifier[0,9] name="sampleTag"
      quasi: TemplateLiteral[9,14]
        quasis: TemplateElement[10,13] value={"raw":"\\u{","cooked":null} tail
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
sampleTag`\u{`;
```
