## tokenizes: tokens

```
name[0,9] `[9,10] invalidTemplate[10,16] ${[16,18] num[18,19] }[19,20] template[20,25] `[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ExpressionStatement[0,26]
    expression: TaggedTemplateExpression[0,26]
      tag: Identifier[0,9] name="sampleTag"
      quasi: TemplateLiteral[9,26]
        quasis[0]: TemplateElement[10,16] value={"raw":"\\u{-0}","cooked":null}
        quasis[1]: TemplateElement[20,25] value={"raw":"right","cooked":"right"} tail
        expressions: Literal[18,19] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
sampleTag`\u{-0}${0}right`;
```

## prints {"mode":"copy"}: code

```
sampleTag`\u{-0}${0}right`
```
