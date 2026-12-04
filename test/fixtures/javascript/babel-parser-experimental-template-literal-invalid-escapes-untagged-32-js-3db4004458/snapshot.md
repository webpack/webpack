## tokenizes: tokens

```
`[0,1] template[1,5] ${[5,7] num[7,8] }[8,9] invalidTemplate[9,15] ${[15,17] num[17,18] }[18,19] template[19,24] `[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ExpressionStatement[0,25]
    expression: TemplateLiteral[0,25]
      quasis[0]: TemplateElement[1,5] value={"raw":"left","cooked":"left"}
      quasis[1]: TemplateElement[9,15] value={"raw":"\\u000g","cooked":null}
      quasis[2]: TemplateElement[19,24] value={"raw":"right","cooked":"right"} tail
      expressions[0]: Literal[7,8] value=0 raw="0"
      expressions[1]: Literal[17,18] value=1 raw="1"
```

## parses: errors

```
warning[9,15]:invalid-escape-sequence-template
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Bad escape sequence in untagged template literal (1:9)
```
