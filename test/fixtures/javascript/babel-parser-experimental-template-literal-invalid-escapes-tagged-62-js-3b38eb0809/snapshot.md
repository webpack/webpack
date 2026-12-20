## tokenizes: tokens

```
name[0,9] `[9,10] invalidTemplate[10,18] ${[18,20] num[20,21] }[21,22] template[22,27] `[27,28] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: ExpressionStatement[0,28]
    expression: TaggedTemplateExpression[0,28]
      tag: Identifier[0,9] name="sampleTag"
      quasi: TemplateLiteral[9,28]
        quasis[0]: TemplateElement[10,18] value={"raw":"\\u{\\u{0}","cooked":null}
        quasis[1]: TemplateElement[22,27] value={"raw":"right","cooked":"right"} tail
        expressions: Literal[20,21] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
sampleTag`\u{\u{0}${0}right`;
```

## prints {"mode":"copy"}: code

```
sampleTag`\u{\u{0}${0}right`
```
