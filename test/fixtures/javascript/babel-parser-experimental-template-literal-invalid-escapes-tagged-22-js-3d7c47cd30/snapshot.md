## tokenizes: tokens

```
name[0,9] `[9,10] invalidTemplate[10,14] ${[14,16] num[16,17] }[17,18] template[18,23] `[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ExpressionStatement[0,24]
    expression: TaggedTemplateExpression[0,24]
      tag: Identifier[0,9] name="sampleTag"
      quasi: TemplateLiteral[9,24]
        quasis[0]: TemplateElement[10,14] value={"raw":"\\u0g","cooked":null}
        quasis[1]: TemplateElement[18,23] value={"raw":"right","cooked":"right"} tail
        expressions: Literal[16,17] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
sampleTag`\u0g${0}right`;
```

## prints {"mode":"copy"}: code

```
sampleTag`\u0g${0}right`
```
