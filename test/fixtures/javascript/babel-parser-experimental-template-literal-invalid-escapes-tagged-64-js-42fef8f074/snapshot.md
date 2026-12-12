## tokenizes: tokens

```
name[0,9] `[9,10] template[10,14] ${[14,16] num[16,17] }[17,18] invalidTemplate[18,26] ${[26,28] num[28,29] }[29,30] template[30,35] `[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: ExpressionStatement[0,36]
    expression: TaggedTemplateExpression[0,36]
      tag: Identifier[0,9] name="sampleTag"
      quasi: TemplateLiteral[9,36]
        quasis[0]: TemplateElement[10,14] value={"raw":"left","cooked":"left"}
        quasis[1]: TemplateElement[18,26] value={"raw":"\\u{\\u{0}","cooked":null}
        quasis[2]: TemplateElement[30,35] value={"raw":"right","cooked":"right"} tail
        expressions[0]: Literal[16,17] value=0 raw="0"
        expressions[1]: Literal[28,29] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
sampleTag`left${0}\u{\u{0}${1}right`;
```

## prints {"mode":"copy"}: code

```
sampleTag`left${0}\u{\u{0}${1}right`
```
