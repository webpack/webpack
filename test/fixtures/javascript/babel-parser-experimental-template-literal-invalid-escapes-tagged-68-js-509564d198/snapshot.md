## tokenizes: tokens

```
name[0,9] `[9,10] template[10,14] ${[14,16] num[16,17] }[17,18] invalidTemplate[18,28] ${[28,30] num[30,31] }[31,32] template[32,37] `[37,38] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: ExpressionStatement[0,38]
    expression: TaggedTemplateExpression[0,38]
      tag: Identifier[0,9] name="sampleTag"
      quasi: TemplateLiteral[9,38]
        quasis[0]: TemplateElement[10,14] value={"raw":"left","cooked":"left"}
        quasis[1]: TemplateElement[18,28] value={"raw":"\\u{110000}","cooked":null}
        quasis[2]: TemplateElement[32,37] value={"raw":"right","cooked":"right"} tail
        expressions[0]: Literal[16,17] value=0 raw="0"
        expressions[1]: Literal[30,31] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
sampleTag`left${0}\u{110000}${1}right`;
```

## prints {"mode":"copy"}: code

```
sampleTag`left${0}\u{110000}${1}right`
```
