## tokenizes: tokens

```
name[0,9] `[9,10] invalidTemplate[10,12] ${[12,14] num[14,15] }[15,16] template[16,21] `[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExpressionStatement[0,22]
    expression: TaggedTemplateExpression[0,22]
      tag: Identifier[0,9] name="sampleTag"
      quasi: TemplateLiteral[9,22]
        quasis[0]: TemplateElement[10,12] value={"raw":"\\1","cooked":null}
        quasis[1]: TemplateElement[16,21] value={"raw":"right","cooked":"right"} tail
        expressions: Literal[14,15] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
sampleTag`\1${0}right`;
```

## prints {"mode":"copy"}: code

```
sampleTag`\1${0}right`
```
