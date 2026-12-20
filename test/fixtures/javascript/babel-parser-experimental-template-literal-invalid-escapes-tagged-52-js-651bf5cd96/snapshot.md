## tokenizes: tokens

```
name[0,9] `[9,10] template[10,14] ${[14,16] num[16,17] }[17,18] invalidTemplate[18,23] ${[23,25] num[25,26] }[26,27] template[27,32] `[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ExpressionStatement[0,33]
    expression: TaggedTemplateExpression[0,33]
      tag: Identifier[0,9] name="sampleTag"
      quasi: TemplateLiteral[9,33]
        quasis[0]: TemplateElement[10,14] value={"raw":"left","cooked":"left"}
        quasis[1]: TemplateElement[18,23] value={"raw":"\\u{\\\\","cooked":null}
        quasis[2]: TemplateElement[27,32] value={"raw":"right","cooked":"right"} tail
        expressions[0]: Literal[16,17] value=0 raw="0"
        expressions[1]: Literal[25,26] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
sampleTag`left${0}\u{\\${1}right`;
```

## prints {"mode":"copy"}: code

```
sampleTag`left${0}\u{\\${1}right`
```
