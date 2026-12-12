## tokenizes: tokens

```
name[0,9] `[9,10] template[10,14] ${[14,16] num[16,17] }[17,18] invalidTemplate[18,21] `[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExpressionStatement[0,22]
    expression: TaggedTemplateExpression[0,22]
      tag: Identifier[0,9] name="sampleTag"
      quasi: TemplateLiteral[9,22]
        quasis[0]: TemplateElement[10,14] value={"raw":"left","cooked":"left"}
        quasis[1]: TemplateElement[18,21] value={"raw":"\\01","cooked":null} tail
        expressions: Literal[16,17] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
sampleTag`left${0}\01`;
```

## prints {"mode":"copy"}: code

```
sampleTag`left${0}\01`
```
