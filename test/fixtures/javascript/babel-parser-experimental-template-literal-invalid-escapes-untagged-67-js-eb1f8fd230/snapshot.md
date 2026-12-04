## tokenizes: tokens

```
`[0,1] template[1,5] ${[5,7] num[7,8] }[8,9] invalidTemplate[9,19] `[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExpressionStatement[0,20]
    expression: TemplateLiteral[0,20]
      quasis[0]: TemplateElement[1,5] value={"raw":"left","cooked":"left"}
      quasis[1]: TemplateElement[9,19] value={"raw":"\\u{110000}","cooked":null} tail
      expressions: Literal[7,8] value=0 raw="0"
```

## parses: errors

```
warning[9,19]:invalid-escape-sequence-template
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Bad escape sequence in untagged template literal (1:9)
```
