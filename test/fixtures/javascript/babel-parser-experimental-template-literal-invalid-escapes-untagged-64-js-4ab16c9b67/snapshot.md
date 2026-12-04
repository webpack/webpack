## tokenizes: tokens

```
`[0,1] template[1,5] ${[5,7] num[7,8] }[8,9] invalidTemplate[9,17] ${[17,19] num[19,20] }[20,21] template[21,26] `[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ExpressionStatement[0,27]
    expression: TemplateLiteral[0,27]
      quasis[0]: TemplateElement[1,5] value={"raw":"left","cooked":"left"}
      quasis[1]: TemplateElement[9,17] value={"raw":"\\u{\\u{0}","cooked":null}
      quasis[2]: TemplateElement[21,26] value={"raw":"right","cooked":"right"} tail
      expressions[0]: Literal[7,8] value=0 raw="0"
      expressions[1]: Literal[19,20] value=1 raw="1"
```

## parses: errors

```
warning[9,17]:invalid-escape-sequence-template
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Bad escape sequence in untagged template literal (1:9)
```
