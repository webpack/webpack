## tokenizes: tokens

```
`[0,1] template[1,5] ${[5,7] num[7,8] }[8,9] invalidTemplate[9,14] ${[14,16] num[16,17] }[17,18] template[18,23] `[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ExpressionStatement[0,24]
    expression: TemplateLiteral[0,24]
      quasis[0]: TemplateElement[1,5] value={"raw":"left","cooked":"left"}
      quasis[1]: TemplateElement[9,14] value={"raw":"\\u{\\\\","cooked":null}
      quasis[2]: TemplateElement[18,23] value={"raw":"right","cooked":"right"} tail
      expressions[0]: Literal[7,8] value=0 raw="0"
      expressions[1]: Literal[16,17] value=1 raw="1"
```

## parses: errors

```
warning[9,14]:invalid-escape-sequence-template
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Bad escape sequence in untagged template literal (1:9)
```
