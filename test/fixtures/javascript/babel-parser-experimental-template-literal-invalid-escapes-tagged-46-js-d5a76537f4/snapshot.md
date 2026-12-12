## tokenizes: tokens

```
name[0,9] `[9,10] invalidTemplate[10,13] ${[13,15] num[15,16] }[16,17] template[17,22] `[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ExpressionStatement[0,23]
    expression: TaggedTemplateExpression[0,23]
      tag: Identifier[0,9] name="sampleTag"
      quasi: TemplateLiteral[9,23]
        quasis[0]: TemplateElement[10,13] value={"raw":"\\u{","cooked":null}
        quasis[1]: TemplateElement[17,22] value={"raw":"right","cooked":"right"} tail
        expressions: Literal[15,16] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
sampleTag`\u{${0}right`;
```

## prints {"mode":"copy"}: code

```
sampleTag`\u{${0}right`
```
