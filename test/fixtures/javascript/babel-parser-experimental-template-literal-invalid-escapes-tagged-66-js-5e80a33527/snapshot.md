## tokenizes: tokens

```
name[0,9] `[9,10] invalidTemplate[10,20] ${[20,22] num[22,23] }[23,24] template[24,29] `[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: ExpressionStatement[0,30]
    expression: TaggedTemplateExpression[0,30]
      tag: Identifier[0,9] name="sampleTag"
      quasi: TemplateLiteral[9,30]
        quasis[0]: TemplateElement[10,20] value={"raw":"\\u{110000}","cooked":null}
        quasis[1]: TemplateElement[24,29] value={"raw":"right","cooked":"right"} tail
        expressions: Literal[22,23] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
sampleTag`\u{110000}${0}right`;
```

## prints {"mode":"copy"}: code

```
sampleTag`\u{110000}${0}right`
```
