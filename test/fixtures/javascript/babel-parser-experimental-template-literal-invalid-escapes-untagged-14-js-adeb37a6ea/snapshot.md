## tokenizes: tokens

```
`[0,1] invalidTemplate[1,5] ${[5,7] num[7,8] }[8,9] template[9,14] `[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: TemplateLiteral[0,15]
      quasis[0]: TemplateElement[1,5] value={"raw":"\\xAg","cooked":null}
      quasis[1]: TemplateElement[9,14] value={"raw":"right","cooked":"right"} tail
      expressions: Literal[7,8] value=0 raw="0"
```

## parses: errors

```
warning[1,5]:invalid-escape-sequence-template
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Bad escape sequence in untagged template literal (1:1)
```
