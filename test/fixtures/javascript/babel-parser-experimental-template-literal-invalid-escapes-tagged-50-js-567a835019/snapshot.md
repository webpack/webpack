## tokenizes: tokens

```
name[0,9] `[9,10] invalidTemplate[10,15] ${[15,17] num[17,18] }[18,19] template[19,24] `[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ExpressionStatement[0,25]
    expression: TaggedTemplateExpression[0,25]
      tag: Identifier[0,9] name="sampleTag"
      quasi: TemplateLiteral[9,25]
        quasis[0]: TemplateElement[10,15] value={"raw":"\\u{\\\\","cooked":null}
        quasis[1]: TemplateElement[19,24] value={"raw":"right","cooked":"right"} tail
        expressions: Literal[17,18] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
sampleTag`\u{\\${0}right`;
```

## prints {"mode":"copy"}: code

```
sampleTag`\u{\\${0}right`
```
