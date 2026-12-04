## tokenizes: tokens

```
`[0,1] invalidTemplate[1,4] ${[4,6] num[6,7] }[7,8] template[8,13] `[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: TemplateLiteral[0,14]
      quasis[0]: TemplateElement[1,4] value={"raw":"\\u{","cooked":null}
      quasis[1]: TemplateElement[8,13] value={"raw":"right","cooked":"right"} tail
      expressions: Literal[6,7] value=0 raw="0"
```

## parses: errors

```
warning[1,4]:invalid-escape-sequence-template
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Bad escape sequence in untagged template literal (1:1)
```
