## tokenizes: tokens

```
name[0,9] `[9,10] template[10,14] ${[14,16] num[16,17] }[17,18] invalidTemplate[18,21] ${[21,23] num[23,24] }[24,25] template[25,30] `[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: ExpressionStatement[0,31]
    expression: TaggedTemplateExpression[0,31]
      tag: Identifier[0,9] name="sampleTag"
      quasi: TemplateLiteral[9,31]
        quasis[0]: TemplateElement[10,14] value={"raw":"left","cooked":"left"}
        quasis[1]: TemplateElement[18,21] value={"raw":"\\u0","cooked":null}
        quasis[2]: TemplateElement[25,30] value={"raw":"right","cooked":"right"} tail
        expressions[0]: Literal[16,17] value=0 raw="0"
        expressions[1]: Literal[23,24] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
sampleTag`left${0}\u0${1}right`;
```

## prints {"mode":"copy"}: code

```
sampleTag`left${0}\u0${1}right`
```
