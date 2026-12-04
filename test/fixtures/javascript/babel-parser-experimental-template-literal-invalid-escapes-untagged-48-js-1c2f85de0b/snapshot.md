## tokenizes: tokens

```
`[0,1] template[1,5] ${[5,7] num[7,8] }[8,9] invalidTemplate[9,12] ${[12,14] num[14,15] }[15,16] template[16,21] `[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExpressionStatement[0,22]
    expression: TemplateLiteral[0,22]
      quasis[0]: TemplateElement[1,5] value={"raw":"left","cooked":"left"}
      quasis[1]: TemplateElement[9,12] value={"raw":"\\u{","cooked":null}
      quasis[2]: TemplateElement[16,21] value={"raw":"right","cooked":"right"} tail
      expressions[0]: Literal[7,8] value=0 raw="0"
      expressions[1]: Literal[14,15] value=1 raw="1"
```

## parses: errors

```
warning[9,12]:invalid-escape-sequence-template
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Bad escape sequence in untagged template literal (1:9)
```
