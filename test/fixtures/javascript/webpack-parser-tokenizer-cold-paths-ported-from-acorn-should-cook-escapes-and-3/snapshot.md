## tokenizes: tokens

```
`[0,1] invalidTemplate[1,7] `[7,8] ;[8,9] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: TemplateLiteral[0,8]
      quasis: TemplateElement[1,7] value={"raw":"bad \\8","cooked":null} tail
```

## parses: errors

```
warning[1,7]:invalid-escape-sequence-template
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Bad escape sequence in untagged template literal (1:1)
```
