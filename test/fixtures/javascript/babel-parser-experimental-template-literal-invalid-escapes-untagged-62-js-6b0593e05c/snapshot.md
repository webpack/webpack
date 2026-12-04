## tokenizes: tokens

```
`[0,1] invalidTemplate[1,9] ${[9,11] num[11,12] }[12,13] template[13,18] `[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExpressionStatement[0,19]
    expression: TemplateLiteral[0,19]
      quasis[0]: TemplateElement[1,9] value={"raw":"\\u{\\u{0}","cooked":null}
      quasis[1]: TemplateElement[13,18] value={"raw":"right","cooked":"right"} tail
      expressions: Literal[11,12] value=0 raw="0"
```

## parses: errors

```
warning[1,9]:invalid-escape-sequence-template
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Bad escape sequence in untagged template literal (1:1)
```
