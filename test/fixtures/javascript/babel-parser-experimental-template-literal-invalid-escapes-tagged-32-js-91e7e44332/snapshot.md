## tokenizes: tokens

```
name[0,9] `[9,10] template[10,14] ${[14,16] num[16,17] }[17,18] invalidTemplate[18,24] ${[24,26] num[26,27] }[27,28] template[28,33] `[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: ExpressionStatement[0,34]
    expression: TaggedTemplateExpression[0,34]
      tag: Identifier[0,9] name="sampleTag"
      quasi: TemplateLiteral[9,34]
        quasis[0]: TemplateElement[10,14] value={"raw":"left","cooked":"left"}
        quasis[1]: TemplateElement[18,24] value={"raw":"\\u000g","cooked":null}
        quasis[2]: TemplateElement[28,33] value={"raw":"right","cooked":"right"} tail
        expressions[0]: Literal[16,17] value=0 raw="0"
        expressions[1]: Literal[26,27] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
sampleTag`left${0}\u000g${1}right`;
```

## prints {"mode":"copy"}: code

```
sampleTag`left${0}\u000g${1}right`
```
