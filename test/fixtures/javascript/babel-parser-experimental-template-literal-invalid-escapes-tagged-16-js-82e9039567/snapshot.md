## tokenizes: tokens

```
name[0,9] `[9,10] template[10,14] ${[14,16] num[16,17] }[17,18] invalidTemplate[18,22] ${[22,24] num[24,25] }[25,26] template[26,31] `[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ExpressionStatement[0,32]
    expression: TaggedTemplateExpression[0,32]
      tag: Identifier[0,9] name="sampleTag"
      quasi: TemplateLiteral[9,32]
        quasis[0]: TemplateElement[10,14] value={"raw":"left","cooked":"left"}
        quasis[1]: TemplateElement[18,22] value={"raw":"\\xAg","cooked":null}
        quasis[2]: TemplateElement[26,31] value={"raw":"right","cooked":"right"} tail
        expressions[0]: Literal[16,17] value=0 raw="0"
        expressions[1]: Literal[24,25] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
sampleTag`left${0}\xAg${1}right`;
```

## prints {"mode":"copy"}: code

```
sampleTag`left${0}\xAg${1}right`
```
