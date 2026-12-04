## tokenizes: tokens

```
`[0,1] template[1,5] ${[5,7] num[7,8] }[8,9] invalidTemplate[9,11] ${[11,13] num[13,14] }[14,15] template[15,20] `[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExpressionStatement[0,21]
    expression: TemplateLiteral[0,21]
      quasis[0]: TemplateElement[1,5] value={"raw":"left","cooked":"left"}
      quasis[1]: TemplateElement[9,11] value={"raw":"\\1","cooked":null}
      quasis[2]: TemplateElement[15,20] value={"raw":"right","cooked":"right"} tail
      expressions[0]: Literal[7,8] value=0 raw="0"
      expressions[1]: Literal[13,14] value=1 raw="1"
```

## parses: errors

```
warning[9,11]:invalid-escape-sequence-template
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Bad escape sequence in untagged template literal (1:9)
```
