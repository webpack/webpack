## tokenizes: tokens

```
`[0,1] invalidTemplate[1,13] `[13,14] ;[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: TemplateLiteral[0,14]
      quasis: TemplateElement[1,13] value={"raw":"bad \\unicode","cooked":null} tail
```

## parses: errors

```
warning[1,13]:invalid-escape-sequence-template
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Bad escape sequence in untagged template literal (1:1)
```
