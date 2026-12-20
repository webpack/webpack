## tokenizes: tokens

```
name[0,9] `[9,10] template[10,14] ${[14,16] num[16,17] }[17,18] invalidTemplate[18,28] `[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: ExpressionStatement[0,29]
    expression: TaggedTemplateExpression[0,29]
      tag: Identifier[0,9] name="sampleTag"
      quasi: TemplateLiteral[9,29]
        quasis[0]: TemplateElement[10,14] value={"raw":"left","cooked":"left"}
        quasis[1]: TemplateElement[18,28] value={"raw":"\\u{110000}","cooked":null} tail
        expressions: Literal[16,17] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
sampleTag`left${0}\u{110000}`;
```

## prints {"mode":"copy"}: code

```
sampleTag`left${0}\u{110000}`
```
