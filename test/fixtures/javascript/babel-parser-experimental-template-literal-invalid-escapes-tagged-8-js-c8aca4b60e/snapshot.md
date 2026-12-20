## tokenizes: tokens

```
name[0,9] `[9,10] template[10,14] ${[14,16] num[16,17] }[17,18] invalidTemplate[18,20] ${[20,22] num[22,23] }[23,24] template[24,29] `[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: ExpressionStatement[0,30]
    expression: TaggedTemplateExpression[0,30]
      tag: Identifier[0,9] name="sampleTag"
      quasi: TemplateLiteral[9,30]
        quasis[0]: TemplateElement[10,14] value={"raw":"left","cooked":"left"}
        quasis[1]: TemplateElement[18,20] value={"raw":"\\1","cooked":null}
        quasis[2]: TemplateElement[24,29] value={"raw":"right","cooked":"right"} tail
        expressions[0]: Literal[16,17] value=0 raw="0"
        expressions[1]: Literal[22,23] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
sampleTag`left${0}\1${1}right`;
```

## prints {"mode":"copy"}: code

```
sampleTag`left${0}\1${1}right`
```
