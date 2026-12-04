## tokenizes: tokens

```
`[0,1] invalidTemplate[1,4] `[4,5] ;[5,6] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,6]
    expression: TemplateLiteral[0,5]
      quasis: TemplateElement[1,4] value={"raw":"\\00","cooked":null} tail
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
