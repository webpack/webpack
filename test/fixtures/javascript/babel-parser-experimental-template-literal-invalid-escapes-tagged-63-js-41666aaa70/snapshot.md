## tokenizes: tokens

```
name[0,9] `[9,10] template[10,14] ${[14,16] num[16,17] }[17,18] invalidTemplate[18,26] `[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ExpressionStatement[0,27]
    expression: TaggedTemplateExpression[0,27]
      tag: Identifier[0,9] name="sampleTag"
      quasi: TemplateLiteral[9,27]
        quasis[0]: TemplateElement[10,14] value={"raw":"left","cooked":"left"}
        quasis[1]: TemplateElement[18,26] value={"raw":"\\u{\\u{0}","cooked":null} tail
        expressions: Literal[16,17] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
sampleTag`left${0}\u{\u{0}`;
```

## prints {"mode":"copy"}: code

```
sampleTag`left${0}\u{\u{0}`
```
