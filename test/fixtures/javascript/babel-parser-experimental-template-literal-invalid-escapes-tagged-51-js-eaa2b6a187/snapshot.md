## tokenizes: tokens

```
name[0,9] `[9,10] template[10,14] ${[14,16] num[16,17] }[17,18] invalidTemplate[18,23] `[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ExpressionStatement[0,24]
    expression: TaggedTemplateExpression[0,24]
      tag: Identifier[0,9] name="sampleTag"
      quasi: TemplateLiteral[9,24]
        quasis[0]: TemplateElement[10,14] value={"raw":"left","cooked":"left"}
        quasis[1]: TemplateElement[18,23] value={"raw":"\\u{\\\\","cooked":null} tail
        expressions: Literal[16,17] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
sampleTag`left${0}\u{\\`;
```

## prints {"mode":"copy"}: code

```
sampleTag`left${0}\u{\\`
```
