## tokenizes: tokens

```
`[0,1] invalidTemplate[1,4] `[4,5] end=5
```

## parses: tree

```
Program[0,5] sourceType="module"
  body: ExpressionStatement[0,5]
    expression: TemplateLiteral[0,5]
      quasis: TemplateElement[1,4] value={"raw":"\\08","cooked":null} tail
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
